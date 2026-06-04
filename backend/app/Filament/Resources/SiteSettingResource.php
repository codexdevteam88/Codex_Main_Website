<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SiteSettingResource\Pages;
use App\Models\SiteSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Forms\Components\Tabs;
use Filament\Forms\Components\Tabs\Tab;

/**
 * Singleton site settings with structured hero/about/footer editors.
 */
class SiteSettingResource extends Resource
{
    protected static ?string $model = SiteSetting::class;

    protected static ?string $navigationIcon = 'heroicon-o-cog-6-tooth';

    protected static ?string $navigationGroup = 'Settings';

    protected static ?string $navigationLabel = 'Site Settings';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Tabs::make('Site Settings')->tabs([
                Tab::make('General')->schema([
                    Forms\Components\TextInput::make('company_name_en')->label('Company Name (EN)')->required(),
                    Forms\Components\TextInput::make('company_name_ar')->label('Company Name (AR)'),
                    Forms\Components\TextInput::make('internal_name_en')->label('Internal Name (EN)'),
                    Forms\Components\TextInput::make('internal_name_ar')->label('Internal Name (AR)'),
                    Forms\Components\TextInput::make('tagline_en')->label('Tagline (EN)'),
                    Forms\Components\TextInput::make('tagline_ar')->label('Tagline (AR)'),
                    Forms\Components\TextInput::make('location_en')->label('Location (EN)'),
                    Forms\Components\TextInput::make('location_ar')->label('Location (AR)'),
                    Forms\Components\TextInput::make('whatsapp')->tel(),
                    Forms\Components\TextInput::make('email')->email(),
                    Forms\Components\TextInput::make('phone')->tel(),
                    Forms\Components\TextInput::make('website_url')->url(),
                    Forms\Components\Toggle::make('store_contact_messages')->label('Store Contact Messages in DB'),
                ]),
                Tab::make('Hero')->schema([
                    Forms\Components\TextInput::make('hero_headline_en')->label('Headline (EN)')->required(),
                    Forms\Components\TextInput::make('hero_headline_ar')->label('Headline (AR)'),
                    Forms\Components\TextInput::make('hero_subheadline_en')->label('Subheadline (EN)'),
                    Forms\Components\TextInput::make('hero_subheadline_ar')->label('Subheadline (AR)'),
                    Forms\Components\TextInput::make('hero_cta_text_en')->label('CTA Text (EN)'),
                    Forms\Components\TextInput::make('hero_cta_text_ar')->label('CTA Text (AR)'),
                    Forms\Components\TextInput::make('hero_cta_url')->label('CTA URL')->url(),
                    Forms\Components\FileUpload::make('hero_background_image')
                        ->label('Background Image')
                        ->disk('public')
                        ->directory('site/hero')
                        ->image()
                        ->visibility('public'),
                ])->columns(2),
                Tab::make('About')->schema([
                    Forms\Components\TextInput::make('about_title_en')->label('Title (EN)'),
                    Forms\Components\TextInput::make('about_title_ar')->label('Title (AR)'),
                    Forms\Components\RichEditor::make('about_body_en')->label('Body (EN)')->columnSpanFull(),
                    Forms\Components\RichEditor::make('about_body_ar')->label('Body (AR)')->columnSpanFull(),
                    Forms\Components\FileUpload::make('about_image')
                        ->label('Image')
                        ->disk('public')
                        ->directory('site/about')
                        ->image()
                        ->visibility('public'),
                    Forms\Components\Repeater::make('about_stats')
                        ->label('Stats')
                        ->schema([
                            Forms\Components\TextInput::make('value')->required(),
                            Forms\Components\TextInput::make('label_en')->label('Label (EN)')->required(),
                            Forms\Components\TextInput::make('label_ar')->label('Label (AR)'),
                            Forms\Components\TextInput::make('icon')->default('CheckCircle2'),
                        ])
                        ->columns(2)
                        ->columnSpanFull()
                        ->defaultItems(0)
                        ->collapsible(),
                ]),
                Tab::make('Contact & Footer')->schema([
                    Forms\Components\KeyValue::make('contact_content'),
                    Forms\Components\TextInput::make('footer_copyright_en')->label('Copyright (EN)'),
                    Forms\Components\TextInput::make('footer_copyright_ar')->label('Copyright (AR)'),
                    Forms\Components\Repeater::make('footer_extra_links')
                        ->label('Extra Links')
                        ->schema([
                            Forms\Components\TextInput::make('label_en')->label('Label (EN)')->required(),
                            Forms\Components\TextInput::make('label_ar')->label('Label (AR)'),
                            Forms\Components\TextInput::make('url')->url()->required(),
                        ])
                        ->columns(3)
                        ->columnSpanFull()
                        ->defaultItems(0)
                        ->collapsible(),
                ]),
                Tab::make('Integrations')->schema([
                    Forms\Components\TextInput::make('slack_webhook_url')
                        ->label('Slack Webhook URL')
                        ->url()
                        ->placeholder('https://hooks.slack.com/services/...')
                        ->helperText('Optional. Contact form submissions are posted here in addition to email.')
                        ->columnSpanFull(),
                    Forms\Components\Toggle::make('turnstile_enabled')
                        ->label('Enable Cloudflare Turnstile')
                        ->live(),
                    Forms\Components\TextInput::make('turnstile_site_key')
                        ->label('Turnstile Site Key')
                        ->visible(fn (Forms\Get $get): bool => (bool) $get('turnstile_enabled')),
                    Forms\Components\TextInput::make('turnstile_secret_key')
                        ->label('Turnstile Secret Key')
                        ->password()
                        ->revealable()
                        ->visible(fn (Forms\Get $get): bool => (bool) $get('turnstile_enabled')),
                    Forms\Components\TextInput::make('ga_measurement_id')
                        ->label('Google Analytics 4 Measurement ID')
                        ->placeholder('G-XXXXXXXXXX'),
                    Forms\Components\TextInput::make('gtm_id')
                        ->label('Google Tag Manager ID')
                        ->placeholder('GTM-XXXXXXX'),
                    Forms\Components\Textarea::make('live_chat_script')
                        ->label('Live Chat Script')
                        ->helperText('Paste third-party chat widget script (Crisp, Tawk.to, etc.).')
                        ->rows(4)
                        ->columnSpanFull(),
                ]),
                Tab::make('Assets')->schema([
                    Forms\Components\TextInput::make('logo_path'),
                    Forms\Components\TextInput::make('favicon_path'),
                ]),
            ])->columnSpanFull(),
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ManageSiteSettings::route('/'),
        ];
    }

    public static function canCreate(): bool
    {
        return false;
    }
}
