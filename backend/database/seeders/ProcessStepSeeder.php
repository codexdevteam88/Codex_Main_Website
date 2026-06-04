<?php

namespace Database\Seeders;

use App\Models\ProcessStep;
use Illuminate\Database\Seeder;

class ProcessStepSeeder extends Seeder
{
    public function run(): void
    {
        $steps = require database_path('seeders/data/process_steps.php');

        foreach ($steps as $index => $step) {
            ProcessStep::updateOrCreate(
                ['step_number' => $step['step_number']],
                array_merge($step, [
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }
    }
}
