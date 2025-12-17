<?php

namespace Database\Seeders;

use App\Models\Material;
use App\Models\MaterialConsumption;
use App\Models\Product;
use App\Models\Production;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Seed Products first
        $productsData = [
            ['name' => 'Paracetamol 500mg Tablets', 'code' => 'PROD-001', 'description' => 'Pain relief tablets', 'unit' => 'tablets', 'standard_batch_size' => 10000, 'active' => true],
            ['name' => 'Ibuprofen 400mg Tablets', 'code' => 'PROD-002', 'description' => 'Anti-inflammatory tablets', 'unit' => 'tablets', 'standard_batch_size' => 8000, 'active' => true],
            ['name' => 'Aspirin 100mg Tablets', 'code' => 'PROD-003', 'description' => 'Low dose aspirin', 'unit' => 'tablets', 'standard_batch_size' => 12000, 'active' => true],
            ['name' => 'Multivitamin Capsules', 'code' => 'PROD-004', 'description' => 'Daily vitamin supplement', 'unit' => 'capsules', 'standard_batch_size' => 5000, 'active' => true],
            ['name' => 'Antibiotic Capsules 250mg', 'code' => 'PROD-005', 'description' => 'Broad spectrum antibiotic', 'unit' => 'capsules', 'standard_batch_size' => 6000, 'active' => true],
            ['name' => 'Antacid Tablets', 'code' => 'PROD-006', 'description' => 'Heartburn relief', 'unit' => 'tablets', 'standard_batch_size' => 7000, 'active' => true],
            ['name' => 'Cough Syrup 100ml', 'code' => 'PROD-007', 'description' => 'Cough suppressant syrup', 'unit' => 'bottles', 'standard_batch_size' => 2000, 'active' => true],
        ];

        foreach ($productsData as $productData) {
            Product::create($productData);
        }

        // Seed Materials
        $materials = [
            ['name' => 'Paracetamol Active Ingredient', 'code' => 'MAT-001', 'unit' => 'kg', 'stock_quantity' => 500.00, 'min_stock_level' => 100.00],
            ['name' => 'Ibuprofen Active Ingredient', 'code' => 'MAT-002', 'unit' => 'kg', 'stock_quantity' => 350.00, 'min_stock_level' => 80.00],
            ['name' => 'Aspirin Active Ingredient', 'code' => 'MAT-003', 'unit' => 'kg', 'stock_quantity' => 280.00, 'min_stock_level' => 75.00],
            ['name' => 'Microcrystalline Cellulose', 'code' => 'MAT-004', 'unit' => 'kg', 'stock_quantity' => 1200.00, 'min_stock_level' => 300.00],
            ['name' => 'Starch', 'code' => 'MAT-005', 'unit' => 'kg', 'stock_quantity' => 800.00, 'min_stock_level' => 200.00],
            ['name' => 'Magnesium Stearate', 'code' => 'MAT-006', 'unit' => 'kg', 'stock_quantity' => 150.00, 'min_stock_level' => 50.00],
            ['name' => 'Lactose Monohydrate', 'code' => 'MAT-007', 'unit' => 'kg', 'stock_quantity' => 950.00, 'min_stock_level' => 250.00],
            ['name' => 'Povidone', 'code' => 'MAT-008', 'unit' => 'kg', 'stock_quantity' => 180.00, 'min_stock_level' => 60.00],
            ['name' => 'Sodium Starch Glycolate', 'code' => 'MAT-009', 'unit' => 'kg', 'stock_quantity' => 220.00, 'min_stock_level' => 70.00],
            ['name' => 'Colloidal Silicon Dioxide', 'code' => 'MAT-010', 'unit' => 'kg', 'stock_quantity' => 90.00, 'min_stock_level' => 30.00],
            ['name' => 'Talc Powder', 'code' => 'MAT-011', 'unit' => 'kg', 'stock_quantity' => 420.00, 'min_stock_level' => 100.00],
            ['name' => 'Gelatin Capsule Shells', 'code' => 'MAT-012', 'unit' => 'pieces', 'stock_quantity' => 500000, 'min_stock_level' => 100000],
            ['name' => 'Film Coating Material', 'code' => 'MAT-013', 'unit' => 'kg', 'stock_quantity' => 300.00, 'min_stock_level' => 80.00],
            ['name' => 'Purified Water', 'code' => 'MAT-014', 'unit' => 'liters', 'stock_quantity' => 5000.00, 'min_stock_level' => 1000.00],
            ['name' => 'Ethanol USP', 'code' => 'MAT-015', 'unit' => 'liters', 'stock_quantity' => 800.00, 'min_stock_level' => 200.00],
        ];

        foreach ($materials as $material) {
            Material::create($material);
        }

        // Seed Productions
        $statuses = ['pending', 'in_progress', 'completed', 'cancelled'];

        for ($i = 1; $i <= 40; $i++) {
            $createdAt = now()->subDays(rand(0, 30));
            $status = $statuses[array_rand($statuses)];

            $startedAt = null;
            $completedAt = null;

            if (in_array($status, ['in_progress', 'completed', 'cancelled'])) {
                $startedAt = $createdAt->copy()->addHours(rand(1, 24));
            }

            if (in_array($status, ['completed', 'cancelled'])) {
                $completedAt = $startedAt->copy()->addHours(rand(4, 48));
            }

            $production = Production::create([
                'product_id' => rand(1, 7), // Random product from 1-7
                'batch_number' => 'BATCH-' . str_pad($i, 5, '0', STR_PAD_LEFT),
                'product_name' => '', // Keep for backward compatibility but use product_id
                'quantity' => rand(1000, 10000),
                'status' => $status,
                'started_at' => $startedAt,
                'completed_at' => $completedAt,
                'created_at' => $createdAt,
                'updated_at' => $createdAt,
            ]);

            // Create material consumption for each production
            $numMaterials = rand(3, 6);
            $usedMaterialIds = [];

            for ($j = 0; $j < $numMaterials; $j++) {
                do {
                    $materialId = rand(1, 15);
                } while (in_array($materialId, $usedMaterialIds));

                $usedMaterialIds[] = $materialId;

                MaterialConsumption::create([
                    'production_id' => $production->id,
                    'material_id' => $materialId,
                    'quantity_used' => rand(10, 500) / 10, // Random decimal values
                    'created_at' => $production->created_at,
                    'updated_at' => $production->created_at,
                ]);
            }
        }
    }
}
