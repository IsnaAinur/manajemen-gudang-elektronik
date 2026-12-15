<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Category;
use App\Models\IncomingTransaction;
use App\Models\Item;
use App\Models\OutgoingTransaction;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        $now = Carbon::now();
        $startOfMonth = $now->copy()->startOfMonth();
        $endOfMonth = $now->copy()->endOfMonth();

        // 1. Kartu Ringkasan
        $totalItems = Item::count();
        $newItemsThisMonth = Item::whereBetween('created_at', [$startOfMonth, $endOfMonth])->count();
        $totalCategories = Category::count();

        $lowStockItems = Item::with('category:id,name')
            ->whereColumn('stock', '<=', 'min_stock')
            ->orderBy('stock')
            ->get()
            ->map(function (Item $item) {
                return [
                    'id' => $item->id,
                    'sku' => $item->sku,
                    'name' => $item->name,
                    'category' => $item->category?->name ?? '-',
                    'unit' => $item->unit,
                    'stock' => (int) $item->stock,
                    'min_stock' => (int) $item->min_stock,
                    'status' => $item->stock <= 0 ? 'HABIS' : 'MENIPIS!',
                ];
            })
            ->values();

        $incomingThisMonth = (int) IncomingTransaction::where('status', 'completed')
            ->whereBetween('transaction_date', [$startOfMonth->toDateString(), $endOfMonth->toDateString()])
            ->sum('quantity');

        $incomingSuppliersCount = IncomingTransaction::where('status', 'completed')
            ->whereBetween('transaction_date', [$startOfMonth->toDateString(), $endOfMonth->toDateString()])
            ->distinct('supplier_id')
            ->count('supplier_id');

        $outgoingThisMonth = (int) OutgoingTransaction::where('status', 'completed')
            ->whereBetween('transaction_date', [$startOfMonth->toDateString(), $endOfMonth->toDateString()])
            ->sum('quantity');

        $outgoingDestinationsCount = OutgoingTransaction::where('status', 'completed')
            ->whereBetween('transaction_date', [$startOfMonth->toDateString(), $endOfMonth->toDateString()])
            ->distinct('destination')
            ->count('destination');

        // 2. Grafik Arus Barang 4 Minggu Terakhir (Mgg-1 s/d Mgg-4)
        $weeklyChart = [];
        for ($i = 3; $i >= 0; $i--) {
            $weekEnd = $now->copy()->subDays($i * 7)->toDateString();
            $weekStart = $now->copy()->subDays(($i * 7) + 6)->toDateString();

            $inQty = (int) IncomingTransaction::where('status', 'completed')
                ->whereBetween('transaction_date', [$weekStart, $weekEnd])
                ->sum('quantity');

            $outQty = (int) OutgoingTransaction::where('status', 'completed')
                ->whereBetween('transaction_date', [$weekStart, $weekEnd])
                ->sum('quantity');

            $weeklyChart[] = [
                'label' => 'Mgg-' . (4 - $i),
                'period' => Carbon::parse($weekStart)->format('d/m') . ' - ' . Carbon::parse($weekEnd)->format('d/m'),
                'incoming' => $inQty,
                'outgoing' => $outQty,
            ];
        }

        // 3. Aktivitas Gudang Terbaru (Log Transaksi + Peringatan Stok Otomatis)
        $auditActivities = AuditLog::with('item:id,sku,name,unit')
            ->orderByDesc('logged_at')
            ->limit(4)
            ->get()
            ->map(function (AuditLog $log) {
                $prefix = $log->quantity_change >= 0 ? '+' : '';
                return [
                    'tag' => $log->type === 'in' ? 'INBOUND' : 'OUTBOUND',
                    'title' => sprintf(
                        '%s%d %s %s',
                        $prefix,
                        $log->quantity_change,
                        $log->item?->unit ?? 'Unit',
                        $log->item?->name ?? '-'
                    ),
                    'meta' => $log->related_party . ' · ' . $log->logged_at?->format('d M H:i') . ' WIB',
                ];
            });

        $alertActivities = $lowStockItems->take(2)->map(function (array $item) use ($now) {
            return [
                'tag' => 'ALERT',
                'title' => sprintf('Stok %s sisa %d %s!', $item['name'], $item['stock'], strtolower($item['unit'])),
                'meta' => 'Sistem Otomatis · ' . $now->format('d M H:i') . ' WIB',
            ];
        });

        $recentActivities = $auditActivities->take(3)->concat($alertActivities)->values();

        return response()->json([
            'summary' => [
                'total_items' => $totalItems,
                'new_items_this_month' => $newItemsThisMonth,
                'total_categories' => $totalCategories,
                'low_stock_count' => $lowStockItems->count(),
                'incoming_this_month' => $incomingThisMonth,
                'incoming_suppliers_count' => $incomingSuppliersCount,
                'outgoing_this_month' => $outgoingThisMonth,
                'outgoing_destinations_count' => $outgoingDestinationsCount,
            ],
            'weekly_chart' => $weeklyChart,
            'recent_activities' => $recentActivities,
            'low_stock_items' => $lowStockItems,
        ]);
    }
}