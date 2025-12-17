<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Production;
use Illuminate\Http\Request;

class ProductionController extends Controller
{
    public function index(Request $request)
    {
        $query = Production::query()->with(['materialConsumptions.material', 'product']);

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('from_date')) {
            $query->whereDate('created_at', '>=', $request->from_date);
        }

        if ($request->has('to_date')) {
            $query->whereDate('created_at', '<=', $request->to_date);
        }

        $productions = $query->orderByDesc('created_at')->get();

        return response()->json($productions);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'batch_number' => 'required|unique:productions',
            'quantity' => 'required|integer|min:1',
            'status' => 'sometimes|in:pending,in_progress,completed,cancelled',
            'started_at' => 'nullable|date',
            'completed_at' => 'nullable|date',
        ]);

        // Set product_name to empty string for backward compatibility
        $validated['product_name'] = '';

        $production = Production::create($validated);

        return response()->json($production, 201);
    }

    public function show(Production $production)
    {
        $production->load('materialConsumptions.material');
        return response()->json($production);
    }

    public function update(Request $request, Production $production)
    {
        $validated = $request->validate([
            'product_id' => 'sometimes|exists:products,id',
            'batch_number' => 'sometimes|unique:productions,batch_number,' . $production->id,
            'quantity' => 'sometimes|integer|min:1',
            'status' => 'sometimes|in:pending,in_progress,completed,cancelled',
            'started_at' => 'nullable|date',
            'completed_at' => 'nullable|date',
        ]);

        $production->update($validated);

        return response()->json($production);
    }

    public function destroy(Production $production)
    {
        $production->delete();
        return response()->json(['message' => 'Production deleted successfully']);
    }
}
