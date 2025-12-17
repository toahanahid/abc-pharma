<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Material;
use App\Models\MaterialConsumption;
use App\Models\Production;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function getStats()
    {
        $totalProductions = Production::count();
        $activeBatches = Production::whereIn('status', ['pending', 'in_progress'])->count();
        $materialsCount = Material::count();
        $lowStockCount = Material::whereColumn('stock_quantity', '<', 'min_stock_level')->count();

        return response()->json([
            'total_productions' => $totalProductions,
            'active_batches' => $activeBatches,
            'materials_count' => $materialsCount,
            'low_stock_count' => $lowStockCount,
        ]);
    }

    public function getProductionStatus()
    {
        $statusCounts = Production::select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->get();

        return response()->json($statusCounts);
    }

    public function getMaterialConsumption()
    {
        $topMaterials = MaterialConsumption::select('material_id', DB::raw('sum(quantity_used) as total_used'))
            ->with('material:id,name,unit')
            ->groupBy('material_id')
            ->orderByDesc('total_used')
            ->limit(10)
            ->get();

        return response()->json($topMaterials);
    }
}
