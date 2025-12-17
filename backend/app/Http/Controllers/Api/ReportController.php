<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MaterialConsumption;
use App\Models\Production;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function dailyReport(Request $request)
    {
        $date = $request->input('date', now()->format('Y-m-d'));

        $productions = Production::whereDate('created_at', $date)
            ->with('materialConsumptions.material')
            ->get();

        $summary = [
            'date' => $date,
            'total_batches' => $productions->count(),
            'completed_batches' => $productions->where('status', 'completed')->count(),
            'in_progress_batches' => $productions->where('status', 'in_progress')->count(),
            'total_quantity' => $productions->sum('quantity'),
            'productions' => $productions,
        ];

        return response()->json($summary);
    }

    public function weeklyReport(Request $request)
    {
        $startDate = $request->input('start_date', now()->startOfWeek()->format('Y-m-d'));
        $endDate = $request->input('end_date', now()->endOfWeek()->format('Y-m-d'));

        $productions = Production::whereBetween('created_at', [$startDate, $endDate])
            ->with('materialConsumptions.material')
            ->get();

        $dailyBreakdown = Production::whereBetween('created_at', [$startDate, $endDate])
            ->select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('count(*) as batch_count'),
                DB::raw('sum(quantity) as total_quantity')
            )
            ->groupBy('date')
            ->get();

        $summary = [
            'start_date' => $startDate,
            'end_date' => $endDate,
            'total_batches' => $productions->count(),
            'completed_batches' => $productions->where('status', 'completed')->count(),
            'total_quantity' => $productions->sum('quantity'),
            'daily_breakdown' => $dailyBreakdown,
            'productions' => $productions,
        ];

        return response()->json($summary);
    }

    public function consumptionReport(Request $request)
    {
        $startDate = $request->input('start_date', now()->subDays(30)->format('Y-m-d'));
        $endDate = $request->input('end_date', now()->format('Y-m-d'));

        $consumption = MaterialConsumption::whereBetween('created_at', [$startDate, $endDate])
            ->select('material_id', DB::raw('sum(quantity_used) as total_used'))
            ->with('material:id,name,code,unit')
            ->groupBy('material_id')
            ->orderByDesc('total_used')
            ->get();

        return response()->json([
            'start_date' => $startDate,
            'end_date' => $endDate,
            'consumption' => $consumption,
        ]);
    }
}
