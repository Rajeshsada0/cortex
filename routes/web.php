<?php

use App\Http\Controllers\Admin\AdminCsqWebController;
use App\Http\Controllers\Admin\AdminDashboardWebController;
use App\Http\Controllers\Admin\AdminInquiryWebController;
use App\Http\Controllers\Admin\AdminPathwayWebController;
use App\Http\Controllers\Admin\AdminQuestionWebController;
use App\Http\Controllers\Admin\AdminRatingWebController;
use App\Http\Controllers\Admin\AdminSettingsWebController;
use App\Http\Controllers\Admin\AdminSubjectWebController;
use App\Http\Controllers\Admin\AdminTopicWebController;
use App\Http\Controllers\Admin\AdminUserWebController;
use App\Http\Controllers\Api\V1\AppRatingController;
use App\Http\Controllers\Api\V1\SupportInquiryController;
use App\Http\Controllers\Web\BookmarkWebController;
use App\Http\Controllers\Web\CsqWebController;
use App\Http\Controllers\Web\DashboardWebController;
use App\Http\Controllers\Web\DirectoryWebController;
use App\Http\Controllers\Web\FlashcardWebController;
use App\Http\Controllers\Web\GoogleAuthWebController;
use App\Http\Controllers\Web\PlayWebController;
use App\Http\Controllers\Web\MockExamWebController;
use App\Http\Controllers\Web\QBankWebController;
use App\Http\Controllers\Web\SpacedRepetitionWebController;
use App\Http\Controllers\Web\StudyPlannerWebController;
use App\Http\Controllers\Web\GuestPracticeWebController;
use App\Http\Controllers\Web\ExamReportDownloadController;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

// Welcome landing page
Route::inertia('/', 'welcome')->name('home');

// Google OAuth 2.0 ("Continue with Google")
Route::get('/auth/google/redirect', [GoogleAuthWebController::class, 'redirect'])->name('auth.google.redirect');
Route::get('/auth/google/callback', [GoogleAuthWebController::class, 'callback'])->name('auth.google.callback');

// Public Practice Features
Route::get('/choose', fn () => redirect('/'))->name('choose');
Route::get('/subjects', [GuestPracticeWebController::class, 'subjects'])->name('public.subjects.index');
Route::get('/subjects/{slug}', [GuestPracticeWebController::class, 'subjectDetail'])->name('public.subjects.show');
Route::get('/about-medai', [GuestPracticeWebController::class, 'aboutMedAi'])->name('about-medai');
Route::match(['get', 'post'], '/practice/guest-launch', [GuestPracticeWebController::class, 'launchGuestPractice'])->name('practice.guest-launch');

// Public Legal, Trust & Information Pages
Route::inertia('/privacy-policy', 'legal/privacy-policy')->name('legal.privacy');
Route::redirect('/privacy', '/privacy-policy');
Route::inertia('/terms', 'legal/terms')->name('legal.terms');
Route::redirect('/terms-and-conditions', '/terms');
Route::redirect('/tnc', '/terms');
Route::inertia('/medical-disclaimer', 'legal/medical-disclaimer')->name('legal.disclaimer');
Route::redirect('/disclaimer', '/medical-disclaimer');
Route::inertia('/refund-policy', 'legal/refund-policy')->name('legal.refund');
Route::redirect('/refund', '/refund-policy');
Route::inertia('/cookie-policy', 'legal/cookie-policy')->name('legal.cookies');
Route::redirect('/cookies', '/cookie-policy');
Route::inertia('/contact', 'legal/contact')->name('legal.contact');
Route::redirect('/contact-us', '/contact');
Route::inertia('/about', 'legal/about')->name('legal.about');
Route::redirect('/about-us', '/about');
Route::inertia('/faq', 'legal/faq')->name('legal.faq');
Route::redirect('/help', '/faq');

// Medical Flashcards Learning Hub & Spaced Review Deck
Route::get('/flashcards', FlashcardWebController::class)->name('flashcards.index');
Route::get('/flashcards/decks', [FlashcardWebController::class, 'getDecks'])->name('flashcards.decks');
Route::post('/flashcards/decks', [FlashcardWebController::class, 'storeDeck'])->name('flashcards.decks.store');
Route::delete('/flashcards/decks/{id}', [FlashcardWebController::class, 'deleteDeck'])->name('flashcards.decks.destroy');
Route::get('/flashcards/cards', [FlashcardWebController::class, 'getCards'])->name('flashcards.cards');
Route::post('/flashcards/cards', [FlashcardWebController::class, 'storeCard'])->name('flashcards.cards.store');
Route::delete('/flashcards/cards/{id}', [FlashcardWebController::class, 'deleteCard'])->name('flashcards.cards.destroy');
Route::post('/flashcards/review', [FlashcardWebController::class, 'reviewCard'])->name('flashcards.review');

// Medical Gaming Hub & Clinical Recall Games (Medle, Synapses, Image Rush, Probe)
Route::get('/play', PlayWebController::class)->name('play.index');

// Public / Candidate Support Inquiries & Community Ratings
Route::post('/support/inquiry', [SupportInquiryController::class, 'store'])->name('support.inquiry.store');
Route::post('/app-rating', [AppRatingController::class, 'store'])->name('app.rating.store');
Route::get('/app-ratings/summary', [AppRatingController::class, 'summary'])->name('app.rating.summary');

// Standalone Printable / Downloadable Exam Report Scorecard
Route::get('/download/{id}', [ExamReportDownloadController::class, 'download'])->name('exam.download');

// Quick 1-click demo login helper for Dr. Cortex
Route::get('/demo-login', function () {
    $user = User::where('email', 'dr.cortex@example.com')->first() ?? User::first();
    if ($user) {
        Auth::login($user);
    }

    if ($user && $user->is_admin) {
        return redirect()->route('admin.dashboard');
    }

    return redirect()->route('dashboard');
})->name('demo-login');

// Unified Dashboard (Inertia Web + JSON API for Mobile Flutter App)
Route::get('/dashboard', DashboardWebController::class)->name('dashboard');

Route::middleware(['auth', 'candidate'])->group(function () {
    // Q-Bank & Interactive MCQ Runner
    Route::get('/qbank', [QBankWebController::class, 'index'])->name('qbank.index');
    Route::get('/qbank/runner', [QBankWebController::class, 'runner'])->name('qbank.runner');
    Route::get('/pyq', [QBankWebController::class, 'pyq'])->name('pyq.index');
    Route::get('/high-yield', [QBankWebController::class, 'highYield'])->name('high-yield.index');

    // 19-Subject Medical Directory
    Route::get('/directory', DirectoryWebController::class)->name('directory.index');

    // Standardized Mock Exam Hall
    Route::get('/mock-exam', [MockExamWebController::class, 'index'])->name('mock-exam.index');
    Route::post('/mock-exam/launch', [MockExamWebController::class, 'launch'])->name('mock-exam.launch');
    Route::get('/mock-exam/{id}/hall', [MockExamWebController::class, 'hall'])->name('mock-exam.hall');
    Route::get('/mock-exam/{id}/result', [MockExamWebController::class, 'result'])->name('mock-exam.result');

    // Spaced Repetition Queue Review
    Route::get('/spaced-repetition', SpacedRepetitionWebController::class)->name('spaced-repetition.index');

    // Study Planner
    Route::get('/planner', StudyPlannerWebController::class)->name('planner.index');

    // Clinical Bookmarks & Notes Notebook
    Route::get('/bookmarks', [BookmarkWebController::class, 'index'])->name('bookmarks.index');

    // Clinical Scenario Question (CSQ) Computerized Mock Examination
    Route::get('/csq', [CsqWebController::class, 'index'])->name('csq.index');
    Route::get('/csq/runner', [CsqWebController::class, 'runner'])->name('csq.runner');
    Route::post('/csq/submit', [CsqWebController::class, 'submit'])->name('csq.submit');
});

// Admin Console & Content Management System
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminDashboardWebController::class, 'index'])->name('dashboard');

    // Subject Curriculum
    Route::get('/subjects', [AdminSubjectWebController::class, 'index'])->name('subjects.index');
    Route::post('/subjects', [AdminSubjectWebController::class, 'store'])->name('subjects.store');
    Route::put('/subjects/{subject}', [AdminSubjectWebController::class, 'update'])->name('subjects.update');
    Route::delete('/subjects/{subject}', [AdminSubjectWebController::class, 'destroy'])->name('subjects.destroy');

    // Topic & Subtopic Hierarchy
    Route::get('/topics', [AdminTopicWebController::class, 'index'])->name('topics.index');
    Route::post('/topics', [AdminTopicWebController::class, 'store'])->name('topics.store');
    Route::put('/topics/{topic}', [AdminTopicWebController::class, 'update'])->name('topics.update');
    Route::delete('/topics/{topic}', [AdminTopicWebController::class, 'destroy'])->name('topics.destroy');
    Route::post('/topics/{topic}/subtopics', [AdminTopicWebController::class, 'storeSubtopic'])->name('subtopics.store');
    Route::delete('/subtopics/{subtopic}', [AdminTopicWebController::class, 'destroySubtopic'])->name('subtopics.destroy');

    // MCQ Questions Bank
    Route::get('/questions', [AdminQuestionWebController::class, 'index'])->name('questions.index');
    Route::get('/questions/create', [AdminQuestionWebController::class, 'create'])->name('questions.create');
    Route::post('/questions', [AdminQuestionWebController::class, 'store'])->name('questions.store');
    Route::post('/questions/upload-image', [AdminQuestionWebController::class, 'uploadImage'])->name('questions.upload-image');
    Route::get('/questions/import', [AdminQuestionWebController::class, 'importView'])->name('questions.import');
    Route::post('/questions/import', [AdminQuestionWebController::class, 'importProcess'])->name('questions.import.process');
    Route::get('/questions/import/template/{format}', [AdminQuestionWebController::class, 'downloadTemplate'])->name('questions.import.template');
    Route::get('/questions/{question}/edit', [AdminQuestionWebController::class, 'edit'])->name('questions.edit');
    Route::put('/questions/{question}', [AdminQuestionWebController::class, 'update'])->name('questions.update');
    Route::delete('/questions/{question}', [AdminQuestionWebController::class, 'destroy'])->name('questions.destroy');
    Route::post('/questions/{question}/toggle-active', [AdminQuestionWebController::class, 'toggleActive'])->name('questions.toggle-active');

    // Exam Pathways & Blueprints
    Route::get('/pathways', [AdminPathwayWebController::class, 'index'])->name('pathways.index');
    Route::post('/pathways', [AdminPathwayWebController::class, 'store'])->name('pathways.store');
    Route::put('/pathways/{pathway}', [AdminPathwayWebController::class, 'update'])->name('pathways.update');
    Route::delete('/pathways/{pathway}', [AdminPathwayWebController::class, 'destroy'])->name('pathways.destroy');

    // Clinical Scenario Questions (CSQ) Stations
    Route::get('/csq', [AdminCsqWebController::class, 'index'])->name('csq.index');
    Route::get('/csq/create', [AdminCsqWebController::class, 'create'])->name('csq.create');
    Route::post('/csq', [AdminCsqWebController::class, 'store'])->name('csq.store');
    Route::get('/csq/{csq}/edit', [AdminCsqWebController::class, 'edit'])->name('csq.edit');
    Route::put('/csq/{csq}', [AdminCsqWebController::class, 'update'])->name('csq.update');
    Route::delete('/csq/{csq}', [AdminCsqWebController::class, 'destroy'])->name('csq.destroy');
    Route::post('/csq/{csq}/toggle-active', [AdminCsqWebController::class, 'toggleActive'])->name('csq.toggle-active');

    // User Directory & Role Assignment
    Route::get('/users', [AdminUserWebController::class, 'index'])->name('users.index');
    Route::post('/users/{user}/toggle-admin', [AdminUserWebController::class, 'toggleAdmin'])->name('users.toggle-admin');

    // Candidate Support Inquiries & Helpdesk
    Route::get('/inquiries', [AdminInquiryWebController::class, 'index'])->name('inquiries.index');
    Route::post('/inquiries', [AdminInquiryWebController::class, 'store'])->name('inquiries.store');
    Route::get('/inquiries/export', [AdminInquiryWebController::class, 'export'])->name('inquiries.export');
    Route::patch('/inquiries/{inquiry}/status', [AdminInquiryWebController::class, 'updateStatus'])->name('inquiries.update-status');
    Route::delete('/inquiries/{inquiry}', [AdminInquiryWebController::class, 'destroy'])->name('inquiries.destroy');

    // Candidate Ratings & Community Reviews
    Route::get('/ratings', [AdminRatingWebController::class, 'index'])->name('ratings.index');
    Route::delete('/ratings/{rating}', [AdminRatingWebController::class, 'destroy'])->name('ratings.destroy');

    // Super Admin Global Platform Settings
    Route::get('/settings', [AdminSettingsWebController::class, 'index'])->name('settings.index');
    Route::post('/settings', [AdminSettingsWebController::class, 'update'])->name('settings.update');
    Route::post('/settings/reset-logo', [AdminSettingsWebController::class, 'resetLogo'])->name('settings.reset-logo');
    Route::post('/settings/reset-favicon', [AdminSettingsWebController::class, 'resetFavicon'])->name('settings.reset-favicon');

    // 1-Click Storage Link Generator for Live Deployments
    Route::get('/storage-link', function () {
        try {
            \Illuminate\Support\Facades\Artisan::call('storage:link');
            $output = \Illuminate\Support\Facades\Artisan::output();
            return response()->json([
                'success' => true,
                'message' => 'Storage symlink created successfully (public/storage -> storage/app/public)',
                'output' => trim($output),
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'error' => $e->getMessage(),
            ], 500);
        }
    })->name('storage-link');
});

// Fallback asset server for live environments where symlink() is missing or disabled
Route::get('/storage/{path}', function (string $path) {
    $basePath = realpath(storage_path('app/public'));
    $fullPath = realpath(storage_path('app/public/'.$path));
    if (! $basePath || ! $fullPath || ! str_starts_with($fullPath, $basePath) || is_dir($fullPath)) {
        abort(404);
    }
    return response()->file($fullPath, [
        'Cache-Control' => 'public, max-age=86400',
    ]);
})->where('path', '.*')->name('storage.fallback');

require __DIR__.'/settings.php';

