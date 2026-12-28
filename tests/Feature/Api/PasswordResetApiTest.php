<?php

use App\Models\PasswordResetCode;
use App\Models\PersonalAccessToken;
use App\Models\User;
use App\Notifications\ResetPasswordCodeNotification;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;

uses(RefreshDatabase::class);

test('POST /api/v1/auth/forgot-password sends a 6-digit code and stores it hashed', function () {
    Notification::fake();

    $user = User::factory()->create(['email' => 'doctor@example.com']);

    $response = $this->postJson('/api/v1/auth/forgot-password', [
        'email' => 'DOCTOR@example.com',
    ]);

    $response->assertOk()
        ->assertJsonPath('success', true)
        ->assertJsonPath('expires_in_minutes', PasswordResetCode::EXPIRES_IN_MINUTES);

    $record = PasswordResetCode::where('email', 'doctor@example.com')->first();
    expect($record)->not->toBeNull();
    expect($record->used_at)->toBeNull();
    expect($record->attempts)->toBe(0);

    Notification::assertSentTo($user, ResetPasswordCodeNotification::class, function ($notification) use ($record) {
        expect($notification->code)->toMatch('/^\d{6}$/');
        expect($record->code_hash)->not->toBe($notification->code);
        expect(Hash::check($notification->code, $record->code_hash))->toBeTrue();

        return true;
    });
});

test('POST /api/v1/auth/forgot-password returns generic success for unknown emails', function () {
    Notification::fake();

    $response = $this->postJson('/api/v1/auth/forgot-password', [
        'email' => 'nonexistent@example.com',
    ]);

    $response->assertOk()
        ->assertJsonPath('success', true);

    Notification::assertNothingSent();
    expect(PasswordResetCode::count())->toBe(0);
});

test('POST /api/v1/auth/forgot-password enforces resend cooldown', function () {
    Notification::fake();

    User::factory()->create(['email' => 'cooldown@example.com']);

    $this->postJson('/api/v1/auth/forgot-password', [
        'email' => 'cooldown@example.com',
    ])->assertOk();

    $this->postJson('/api/v1/auth/forgot-password', [
        'email' => 'cooldown@example.com',
    ])->assertStatus(429)
        ->assertJsonPath('success', false)
        ->assertJsonStructure(['retry_after']);
});

test('POST /api/v1/auth/verify-reset-code validates code and enforces max attempts', function () {
    Notification::fake();

    $user = User::factory()->create(['email' => 'verify@example.com']);

    $this->postJson('/api/v1/auth/forgot-password', [
        'email' => $user->email,
    ])->assertOk();

    $sentCode = null;
    Notification::assertSentTo($user, ResetPasswordCodeNotification::class, function ($notification) use (&$sentCode) {
        $sentCode = $notification->code;

        return true;
    });

    // Wrong code increments attempts
    $wrongCode = $sentCode === '000000' ? '111111' : '000000';
    $this->postJson('/api/v1/auth/verify-reset-code', [
        'email' => $user->email,
        'code' => $wrongCode,
    ])->assertStatus(422)
        ->assertJsonPath('success', false);

    expect(PasswordResetCode::first()->attempts)->toBe(1);

    // Valid code succeeds
    $this->postJson('/api/v1/auth/verify-reset-code', [
        'email' => $user->email,
        'code' => $sentCode,
    ])->assertOk()
        ->assertJsonPath('success', true);

    // Exceeding attempts locks out the code
    PasswordResetCode::query()->update(['attempts' => PasswordResetCode::MAX_ATTEMPTS]);

    $this->postJson('/api/v1/auth/verify-reset-code', [
        'email' => $user->email,
        'code' => $sentCode,
    ])->assertStatus(422)
        ->assertJsonPath('success', false);
});

test('POST /api/v1/auth/reset-password rejects expired code', function () {
    $user = User::factory()->create(['email' => 'expired@example.com']);

    PasswordResetCode::create([
        'email' => $user->email,
        'code_hash' => Hash::make('123456'),
        'attempts' => 0,
        'expires_at' => now()->subMinute(),
        'created_at' => now()->subMinutes(20),
    ]);

    $this->postJson('/api/v1/auth/reset-password', [
        'email' => $user->email,
        'code' => '123456',
        'password' => 'NewSecurePass1!',
        'password_confirmation' => 'NewSecurePass1!',
    ])->assertStatus(422)
        ->assertJsonPath('success', false);
});

test('POST /api/v1/auth/reset-password updates password, revokes tokens, and prevents replay', function () {
    Notification::fake();

    $user = User::factory()->create([
        'email' => 'reset@example.com',
        'password' => Hash::make('OldPassword1!'),
    ]);

    PersonalAccessToken::create([
        'user_id' => $user->id,
        'name' => 'android_test',
        'token' => 'cortex_old_token_123456',
        'last_used_at' => now(),
    ]);

    $this->postJson('/api/v1/auth/forgot-password', [
        'email' => $user->email,
    ])->assertOk();

    $sentCode = null;
    Notification::assertSentTo($user, ResetPasswordCodeNotification::class, function ($notification) use (&$sentCode) {
        $sentCode = $notification->code;

        return true;
    });

    // Reset password succeeds
    $this->postJson('/api/v1/auth/reset-password', [
        'email' => $user->email,
        'code' => $sentCode,
        'password' => 'BrandNewPass99!',
        'password_confirmation' => 'BrandNewPass99!',
    ])->assertOk()
        ->assertJsonPath('success', true);

    // Existing API token revoked
    expect(PersonalAccessToken::where('user_id', $user->id)->count())->toBe(0);

    // Code cannot be replayed
    $this->postJson('/api/v1/auth/reset-password', [
        'email' => $user->email,
        'code' => $sentCode,
        'password' => 'AnotherPass99!',
        'password_confirmation' => 'AnotherPass99!',
    ])->assertStatus(422)
        ->assertJsonPath('success', false);

    // Old password fails, new password succeeds on login
    $this->postJson('/api/v1/auth/login', [
        'email' => $user->email,
        'password' => 'OldPassword1!',
    ])->assertStatus(401);

    $this->postJson('/api/v1/auth/login', [
        'email' => $user->email,
        'password' => 'BrandNewPass99!',
    ])->assertOk()
        ->assertJsonPath('success', true);
});
