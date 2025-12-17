<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Material;
use Illuminate\Http\Request;

class MaterialController extends Controller
{
    public function index()
    {
        $materials = Material::orderBy('name')->get();
        return response()->json($materials);
    }

    public function getLowStock()
    {
        $lowStockMaterials = Material::whereColumn('stock_quantity', '<', 'min_stock_level')
            ->orderBy('stock_quantity')
            ->get();

        return response()->json($lowStockMaterials);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'code' => 'required|string|unique:materials',
            'unit' => 'required|string',
            'stock_quantity' => 'required|numeric|min:0',
            'min_stock_level' => 'required|numeric|min:0',
        ]);

        $material = Material::create($validated);

        return response()->json([
            'message' => 'Material created successfully',
            'material' => $material,
        ], 201);
    }

    public function show(Material $material)
    {
        $material->load('materialConsumptions.production');
        return response()->json($material);
    }

    public function update(Request $request, Material $material)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'code' => 'sometimes|string|unique:materials,code,' . $material->id,
            'unit' => 'sometimes|string',
            'stock_quantity' => 'sometimes|numeric|min:0',
            'min_stock_level' => 'sometimes|numeric|min:0',
        ]);

        $material->update($validated);

        return response()->json([
            'message' => 'Material updated successfully',
            'material' => $material,
        ]);
    }

    public function destroy(Material $material)
    {
        // Check if material has consumption records
        if ($material->materialConsumptions()->count() > 0) {
            return response()->json([
                'message' => 'Cannot delete material with existing consumption records',
            ], 400);
        }

        $material->delete();

        return response()->json([
            'message' => 'Material deleted successfully',
        ]);
    }
}
