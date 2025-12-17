<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MaterialConsumption;
use Illuminate\Http\Request;

class MaterialConsumptionController extends Controller
{
    public function index(Request $request)
    {
        $query = MaterialConsumption::with(['production', 'material']);

        if ($request->has('production_id')) {
            $query->where('production_id', $request->production_id);
        }

        $consumptions = $query->orderByDesc('created_at')->get();

        return response()->json($consumptions);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'production_id' => 'required|exists:productions,id',
            'material_id' => 'required|exists:materials,id',
            'quantity_used' => 'required|numeric|min:0',
        ]);

        $consumption = MaterialConsumption::create($validated);
        $consumption->load(['production', 'material']);

        return response()->json([
            'message' => 'Material consumption recorded successfully',
            'consumption' => $consumption,
        ], 201);
    }

    public function show(MaterialConsumption $materialConsumption)
    {
        $materialConsumption->load(['production', 'material']);
        return response()->json($materialConsumption);
    }

    public function update(Request $request, MaterialConsumption $materialConsumption)
    {
        $validated = $request->validate([
            'material_id' => 'sometimes|exists:materials,id',
            'quantity_used' => 'sometimes|numeric|min:0',
        ]);

        $materialConsumption->update($validated);
        $materialConsumption->load(['production', 'material']);

        return response()->json([
            'message' => 'Material consumption updated successfully',
            'consumption' => $materialConsumption,
        ]);
    }

    public function destroy(MaterialConsumption $materialConsumption)
    {
        $materialConsumption->delete();

        return response()->json([
            'message' => 'Material consumption deleted successfully',
        ]);
    }
}
