<?php



namespace App\Filament\Resources;



use App\Filament\Concerns\HasBilingualFields;

use App\Filament\Resources\PostResource\Pages;

use App\Models\Post;

use App\Support\PostReadingTime;

use Filament\Forms;

use Filament\Forms\Form;

use Filament\Forms\Get;

use Filament\Resources\Resource;

use Filament\Tables;

use Filament\Tables\Table;

use Illuminate\Support\Str;



/**

 * Full blog post CMS with bilingual content and complete SEO fields.

 */

class PostResource extends Resource

{

    use HasBilingualFields;



    protected static ?string $model = Post::class;



    protected static ?string $navigationIcon = 'heroicon-o-newspaper';



    protected static ?string $navigationGroup = 'Blog';



    protected static ?string $navigationLabel = 'Posts';



    protected static ?int $navigationSort = 1;



    public static function form(Form $form): Form

    {

        return $form->schema([

            Forms\Components\Tabs::make('Post')->tabs([

                Forms\Components\Tabs\Tab::make('Content')->schema([

                    ...static::bilingualTextInput('title', 'Title'),

                    Forms\Components\TextInput::make('slug')

                        ->required()

                        ->unique(ignoreRecord: true)

                        ->helperText('URL: /blog/{slug}')

                        ->dehydrateStateUsing(fn ($state, Get $get) => $state ?: Str::slug($get('title_en'))),

                    ...static::bilingualTextarea('excerpt', 'Excerpt / Summary'),

                    Forms\Components\Tabs::make('body')->tabs([

                        Forms\Components\Tabs\Tab::make('English')->schema([

                            Forms\Components\RichEditor::make('content_en')

                                ->label('Content (EN)')

                                ->required()

                                ->columnSpanFull()

                                ->toolbarButtons([

                                    'bold', 'italic', 'underline', 'strike',

                                    'h2', 'h3', 'bulletList', 'orderedList',

                                    'link', 'blockquote', 'redo', 'undo',

                                ]),

                        ]),

                        Forms\Components\Tabs\Tab::make('Arabic')->schema([

                            Forms\Components\RichEditor::make('content_ar')

                                ->label('Content (AR)')

                                ->columnSpanFull()

                                ->toolbarButtons([

                                    'bold', 'italic', 'underline', 'strike',

                                    'h2', 'h3', 'bulletList', 'orderedList',

                                    'link', 'blockquote', 'redo', 'undo',

                                ]),

                        ]),

                    ])->columnSpanFull(),

                    Forms\Components\FileUpload::make('featured_image')

                        ->label('Featured Image')

                        ->image()

                        ->disk('public')

                        ->directory('blog')

                        ->imageEditor()

                        ->helperText('Used in listings and as default social share image.'),

                    Forms\Components\TagsInput::make('tags')

                        ->label('Tags / Topics')

                        ->helperText('Comma-separated topics for organization and SEO context.'),

                ]),

                Forms\Components\Tabs\Tab::make('SEO')->schema([

                    ...static::bilingualTextInput('meta_title', 'Meta Title'),

                    ...static::bilingualTextarea('meta_description', 'Meta Description'),

                    ...static::bilingualTextInput('meta_keywords', 'Meta Keywords'),

                    ...static::bilingualTextInput('focus_keyword', 'Focus Keyword'),

                    Forms\Components\FileUpload::make('og_image')

                        ->label('Social Share Image (OG)')

                        ->image()

                        ->disk('public')

                        ->directory('blog/og')

                        ->imageEditor()

                        ->helperText('1200×630 recommended. Falls back to featured image if empty.'),

                    Forms\Components\TextInput::make('canonical_url')

                        ->label('Canonical URL')

                        ->url()

                        ->placeholder('https://codexdevteam.com/blog/your-post')

                        ->helperText('Leave empty to use the default /blog/{slug} URL.'),

                    Forms\Components\Grid::make(2)->schema([

                        Forms\Components\Toggle::make('robots_index')

                            ->label('Allow search indexing')

                            ->default(true),

                        Forms\Components\Toggle::make('robots_follow')

                            ->label('Allow following links')

                            ->default(true),

                    ]),

                    Forms\Components\TextInput::make('reading_time_minutes')

                        ->label('Reading Time (minutes)')

                        ->numeric()

                        ->minValue(1)

                        ->helperText('Auto-calculated on save if left empty.'),

                ]),

                Forms\Components\Tabs\Tab::make('Publishing')->schema([

                    Forms\Components\TextInput::make('author_name')

                        ->default('Codex Development Team')

                        ->required(),

                    Forms\Components\DateTimePicker::make('published_at')

                        ->label('Publish Date')

                        ->helperText('Post is visible only when published and active.'),

                    Forms\Components\Toggle::make('is_active')

                        ->label('Published / Active')

                        ->default(true),

                    Forms\Components\TextInput::make('sort_order')

                        ->numeric()

                        ->default(0),

                ]),

            ])->columnSpanFull(),

        ]);

    }



    public static function table(Table $table): Table

    {

        return $table->columns([

            static::bilingualTableColumn('title', 'Title'),

            Tables\Columns\TextColumn::make('slug')

                ->copyable()

                ->searchable(),

            Tables\Columns\TextColumn::make('focus_keyword_en')

                ->label('Focus KW')

                ->toggleable(),

            Tables\Columns\TextColumn::make('author_name')

                ->toggleable(),

            Tables\Columns\TextColumn::make('published_at')

                ->dateTime()

                ->sortable(),

            Tables\Columns\TextColumn::make('reading_time_minutes')

                ->label('Min read')

                ->suffix(' min')

                ->toggleable(),

            Tables\Columns\IconColumn::make('is_active')

                ->label('Active')

                ->boolean(),

            Tables\Columns\IconColumn::make('robots_index')

                ->label('Index')

                ->boolean()

                ->toggleable(isToggledHiddenByDefault: true),

        ])

            ->defaultSort('published_at', 'desc')

            ->filters([

                Tables\Filters\TernaryFilter::make('is_active')->label('Active'),

            ])

            ->actions([

                Tables\Actions\EditAction::make(),

            ])

            ->bulkActions([

                Tables\Actions\BulkActionGroup::make([

                    Tables\Actions\DeleteBulkAction::make(),

                ]),

            ]);

    }



    public static function getPages(): array

    {

        return [

            'index' => Pages\ListPosts::route('/'),

            'create' => Pages\CreatePost::route('/create'),

            'edit' => Pages\EditPost::route('/{record}/edit'),

        ];

    }

}


