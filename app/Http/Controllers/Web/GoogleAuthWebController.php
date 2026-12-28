<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class GoogleAuthWebController extends Controller
{
    public function redirect(Request $request): RedirectResponse
    {
        $clientId = (string) config('services.google.client_id', '');
        $clientSecret = (string) config('services.google.client_secret', '');

        if ($clientId === '' || $clientSecret === '') {
            return redirect()->route('login')->with(
                'status',
                'Google Sign-In is not configured yet. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET on the server.'
            );
        }

        $redirectUri = config('services.google.redirect') ?: url('/auth/google/callback');
        $state = Str::random(40);
        $request->session()->put('google_oauth_state', $state);
        $request->session()->put('google_oauth_pathway', (string) $request->query('pathway', 'MECEE_PG'));

        $params = http_build_query([
            'client_id' => $clientId,
            'redirect_uri' => $redirectUri,
            'response_type' => 'code',
            'scope' => 'openid email profile',
            'state' => $state,
            'access_type' => 'online',
            'prompt' => 'select_account',
        ]);

        return redirect()->away('https://accounts.google.com/o/oauth2/v2/auth?' . $params);
    }

    public function callback(Request $request): RedirectResponse
    {
        if ($request->filled('error')) {
            return redirect()->route('login')->with('status', 'Google sign-in was cancelled.');
        }

        $expectedState = (string) $request->session()->pull('google_oauth_state', '');
        $receivedState = (string) $request->query('state', '');

        if ($expectedState === '' || ! hash_equals($expectedState, $receivedState)) {
            return redirect()->route('login')->with('status', 'Invalid Google sign-in session. Please try again.');
        }

        $code = (string) $request->query('code', '');
        if ($code === '') {
            return redirect()->route('login')->with('status', 'Missing authorization code from Google.');
        }

        $clientId = (string) config('services.google.client_id', '');
        $clientSecret = (string) config('services.google.client_secret', '');
        $redirectUri = config('services.google.redirect') ?: url('/auth/google/callback');

        try {
            $tokenRes = Http::asForm()
                ->timeout(15)
                ->post('https://oauth2.googleapis.com/token', [
                    'code' => $code,
                    'client_id' => $clientId,
                    'client_secret' => $clientSecret,
                    'redirect_uri' => $redirectUri,
                    'grant_type' => 'authorization_code',
                ]);

            if (! $tokenRes->successful()) {
                Log::warning('Google OAuth token exchange failed', ['status' => $tokenRes->status(), 'body' => $tokenRes->body()]);
                return redirect()->route('login')->with('status', 'Unable to verify Google login. Please try again.');
            }

            $accessToken = (string) ($tokenRes->json('access_token') ?? '');
            if ($accessToken === '') {
                return redirect()->route('login')->with('status', 'Google did not return an access token.');
            }

            $profileRes = Http::withToken($accessToken)
                ->timeout(15)
                ->get('https://openidconnect.googleapis.com/v1/userinfo');

            if (! $profileRes->successful()) {
                return redirect()->route('login')->with('status', 'Unable to retrieve your Google profile.');
            }

            $profile = $profileRes->json();
            $googleId = (string) ($profile['sub'] ?? '');
            $email = strtolower(trim((string) ($profile['email'] ?? '')));
            $emailVerified = filter_var($profile['email_verified'] ?? false, FILTER_VALIDATE_BOOLEAN);
            $name = trim((string) ($profile['name'] ?? ''));
            $avatar = trim((string) ($profile['picture'] ?? ''));

            if ($googleId === '' || $email === '' || ! $emailVerified) {
                return redirect()->route('login')->with('status', 'Your Google account must have a verified email address.');
            }

            $pathway = (string) $request->session()->pull('google_oauth_pathway', 'MECEE_PG');
            if ($pathway === '') {
                $pathway = 'MECEE_PG';
            }

            $user = User::where('google_id', $googleId)->first()
                ?? User::where('email', $email)->first();

            if (! $user) {
                $user = User::create([
                    'name' => $name !== '' ? $name : 'Dr. ' . ucfirst(strtok($email, '@')),
                    'email' => $email,
                    'google_id' => $googleId,
                    'avatar' => $avatar !== '' ? $avatar : null,
                    'password' => Hash::make(Str::random(32)),
                    'email_verified_at' => now(),
                    'active_pathway' => $pathway,
                    'daily_study_hours' => 6,
                    'daily_mcq_target' => 100,
                ]);
            } else {
                $dirty = false;
                if (empty($user->google_id)) {
                    $user->google_id = $googleId;
                    $dirty = true;
                }
                if (empty($user->email_verified_at)) {
                    $user->email_verified_at = now();
                    $dirty = true;
                }
                if (empty($user->getRawOriginal('avatar')) && $avatar !== '') {
                    $user->avatar = $avatar;
                    $dirty = true;
                }
                if ($dirty) {
                    $user->save();
                }
            }

            Auth::login($user, true);
            $request->session()->regenerate();

            if ($user->is_admin) {
                return redirect()->intended(route('admin.dashboard'));
            }

            return redirect()->intended(route('dashboard'));
        } catch (\Throwable $e) {
            Log::error('Google OAuth callback error', ['error' => $e->getMessage()]);
            return redirect()->route('login')->with('status', 'Google sign-in failed unexpectedly. Please try again.');
        }
    }
}
