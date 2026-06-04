<?php

use App\Http\Controllers\Api\BlogSettingController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\FaqController;
use App\Http\Controllers\Api\IndustryController;
use App\Http\Controllers\Api\LegalPageController;
use App\Http\Controllers\Api\MarketingServiceController;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\ProcessStepController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\SectionController;
use App\Http\Controllers\Api\SeoSettingController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\SiteSettingController;
use App\Http\Controllers\Api\SocialLinkController;
use App\Http\Controllers\Api\TechnologyController;
use App\Http\Controllers\Api\ThemeSettingController;
use App\Http\Controllers\Api\WhyChooseItemController;
use Illuminate\Support\Facades\Route;

Route::get('/site-settings', [SiteSettingController::class, 'show']);
Route::get('/theme-settings', [ThemeSettingController::class, 'show']);
Route::get('/seo', [SeoSettingController::class, 'show']);
Route::get('/sections', [SectionController::class, 'index']);
Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/{slug}', [ServiceController::class, 'show']);
Route::get('/technologies', [TechnologyController::class, 'index']);
Route::get('/industries', [IndustryController::class, 'index']);
Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{slug}', [ProjectController::class, 'show']);
Route::get('/clients', [ClientController::class, 'index']);
Route::get('/process-steps', [ProcessStepController::class, 'index']);
Route::get('/why-choose-us', [WhyChooseItemController::class, 'index']);
Route::get('/marketing-services', [MarketingServiceController::class, 'index']);
Route::get('/faqs', [FaqController::class, 'index']);
Route::get('/social-links', [SocialLinkController::class, 'index']);
Route::get('/legal-pages', [LegalPageController::class, 'index']);
Route::get('/legal-pages/{slug}', [LegalPageController::class, 'show']);
Route::get('/blog-settings', [BlogSettingController::class, 'show']);
Route::get('/posts', [PostController::class, 'index'])->name('api.posts.index');
Route::get('/posts/tags', [PostController::class, 'tags'])->name('api.posts.tags');
Route::get('/posts/{slug}', [PostController::class, 'show'])->name('api.posts.show');

Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:contact');
