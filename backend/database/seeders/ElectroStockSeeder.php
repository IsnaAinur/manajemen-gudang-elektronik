<?php

namespace Database\Seeders;

use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class ElectroStockSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        // 1. Users (Admin + Petugas Aktif + Petugas Nonaktif sesuai Wireframe A5)
        $adminId = DB::table('users')->insertGetId([
            'name' => 'Budi Santoso',
            'email' => 'budi.admin@electrostock.id',
            'password' => Hash::make('password123'),
            'role' => 'admin',
            'nip' => 'ADM-2024-001',
            'is_active' => true,
            'last_login_at' => $now->copy()->subHours(2),
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $petugasId = DB::table('users')->insertGetId([
            'name' => 'Ahmad Fauzi',
            'email' => 'ahmad.fauzi@electrostock.id',
            'password' => Hash::make('password123'),
            'role' => 'petugas',
            'nip' => 'GW-2024-004',
            'is_active' => true,
            'last_login_at' => $now->copy()->subHour(),
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('users')->insert([
            'name' => 'Siti Rahmawati',
            'email' => 'siti.rahma@electrostock.id',
            'password' => Hash::make('password123'),
            'role' => 'petugas',
            'nip' => 'GW-2024-005',
            'is_active' => false,
            'last_login_at' => $now->copy()->subDays(6),
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        // 2. Categories (5 kategori sesuai Wireframe A3)
        $catKomponenId = DB::table('categories')->insertGetId([
            'name' => 'Komponen Komputer',
            'description' => 'Motherboard, Processor, RAM, SSD, VGA, PSU',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $catMonitorId = DB::table('categories')->insertGetId([
            'name' => 'Monitor & Display',
            'description' => 'Monitor Gaming, Office, Curved Display',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $catKeyboardId = DB::table('categories')->insertGetId([
            'name' => 'Keyboard & Mouse',
            'description' => 'Mechanical, Membrane, Wireless, Gaming Mouse',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('categories')->insert([
            'name' => 'Kabel & Adapter',
            'description' => 'HDMI 2.1, DisplayPort, LAN UTP, Type-C',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $catPrinterId = DB::table('categories')->insertGetId([
            'name' => 'Printer & Tinta',
            'description' => 'InkTank, Laser, DotMatrix, Botol Tinta Refill',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        // 3. Suppliers (sesuai Wireframe A4)
        $supTrikomselId = DB::table('suppliers')->insertGetId([
            'name' => 'PT. Trikomsel Nusantara',
            'category_note' => 'Distributor Resmi Komponen',
            'phone' => '021-5548910',
            'email' => 'sales@trikomsel.co.id',
            'address' => 'Kawasan Industri Pulogadung Blok B No. 4, Jakarta Timur',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $supHarrismaId = DB::table('suppliers')->insertGetId([
            'name' => 'PT. Harrisma Buana Jaya',
            'category_note' => 'Distributor Monitor & Printer',
            'phone' => '021-3841123',
            'email' => 'inbound@harrisma.com',
            'address' => 'Komplek Ruko Roxy Mas Blok E2/12, Jakarta Pusat',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        // 4. Items (3 item di bawah min_stock agar Alert Stok = 3 Item)
        $ssdId = DB::table('items')->insertGetId([
            'sku' => 'ELK-001',
            'name' => 'SSD NVMe Samsung 980 Pro 1TB',
            'specification' => 'PCIe 4.0 M.2 2280',
            'category_id' => $catKomponenId,
            'unit' => 'Unit',
            'purchase_price' => 1350000,
            'selling_price' => 1650000,
            'stock' => 45,
            'min_stock' => 10,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $keyboardId = DB::table('items')->insertGetId([
            'sku' => 'ELK-002',
            'name' => 'Keyboard Mech Keychron K2 V2',
            'specification' => 'Wireless Gateron Brown',
            'category_id' => $catKeyboardId,
            'unit' => 'Unit',
            'purchase_price' => 1100000,
            'selling_price' => 1350000,
            'stock' => 3,
            'min_stock' => 8,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $monitorId = DB::table('items')->insertGetId([
            'sku' => 'ELK-003',
            'name' => 'Monitor LG UltraGear 27GN800',
            'specification' => '27 Inch QHD 144Hz IPS',
            'category_id' => $catMonitorId,
            'unit' => 'Unit',
            'purchase_price' => 3400000,
            'selling_price' => 3950000,
            'stock' => 4,
            'min_stock' => 5,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $mouseId = DB::table('items')->insertGetId([
            'sku' => 'ELK-004',
            'name' => 'Mouse Logitech G502 HERO',
            'specification' => 'HERO 25K Gaming Sensor',
            'category_id' => $catKeyboardId,
            'unit' => 'Pcs',
            'purchase_price' => 520000,
            'selling_price' => 680000,
            'stock' => 50,
            'min_stock' => 10,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('items')->insert([
            'sku' => 'ELK-006',
            'name' => 'Printer Epson EcoTank L3210',
            'specification' => 'All-in-One InkTank',
            'category_id' => $catPrinterId,
            'unit' => 'Unit',
            'purchase_price' => 2150000,
            'selling_price' => 2550000,
            'stock' => 5,
            'min_stock' => 6,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        // 5. Transaksi 4 minggu terakhir (pakai tanggal relatif agar chart Dashboard terisi)
        $d1 = $now->copy()->subDays(22);
        $d2 = $now->copy()->subDays(15);
        $d3 = $now->copy()->subDays(8);
        $d4 = $now->copy()->subDays(1);

        $in1 = 'IN-' . $d1->format('Ymd') . '-001';
        $in2 = 'IN-' . $d2->format('Ymd') . '-001';
        $in3 = 'IN-' . $d4->format('Ymd') . '-001';

        DB::table('incoming_transactions')->insert([
            [
                'transaction_no' => $in1,
                'transaction_date' => $d1->toDateString(),
                'supplier_id' => $supTrikomselId,
                'item_id' => $ssdId,
                'quantity' => 25,
                'purchase_price' => 1350000,
                'delivery_note' => 'SJ-TK-88219 | Kemasan utuh & segel',
                'status' => 'completed',
                'user_id' => $petugasId,
                'created_at' => $d1,
                'updated_at' => $d1,
            ],
            [
                'transaction_no' => $in2,
                'transaction_date' => $d2->toDateString(),
                'supplier_id' => $supHarrismaId,
                'item_id' => $mouseId,
                'quantity' => 50,
                'purchase_price' => 520000,
                'delivery_note' => 'SJ-HB-11024 | Lengkap',
                'status' => 'completed',
                'user_id' => $petugasId,
                'created_at' => $d2,
                'updated_at' => $d2,
            ],
            [
                'transaction_no' => $in3,
                'transaction_date' => $d4->toDateString(),
                'supplier_id' => $supTrikomselId,
                'item_id' => $ssdId,
                'quantity' => 25,
                'purchase_price' => 1350000,
                'delivery_note' => 'SJ-TK-88901 | Restok akhir bulan',
                'status' => 'completed',
                'user_id' => $petugasId,
                'created_at' => $d4,
                'updated_at' => $d4,
            ],
        ]);

        $out1 = 'OUT-' . $d2->format('Ymd') . '-001';
        $out2 = 'OUT-' . $d3->format('Ymd') . '-001';
        $out3 = 'OUT-' . $d4->format('Ymd') . '-001';

        DB::table('outgoing_transactions')->insert([
            [
                'transaction_no' => $out1,
                'transaction_date' => $d2->toDateString(),
                'destination' => 'Divisi IT Internal Holding',
                'item_id' => $ssdId,
                'quantity' => 5,
                'request_doc' => 'REQ-IT-09',
                'status' => 'completed',
                'user_id' => $petugasId,
                'created_at' => $d2,
                'updated_at' => $d2,
            ],
            [
                'transaction_no' => $out2,
                'transaction_date' => $d3->toDateString(),
                'destination' => 'Toko Cabang Mall Ambassador',
                'item_id' => $keyboardId,
                'quantity' => 2,
                'request_doc' => 'DO-Ambass-8870',
                'status' => 'completed',
                'user_id' => $petugasId,
                'created_at' => $d3,
                'updated_at' => $d3,
            ],
            [
                'transaction_no' => $out3,
                'transaction_date' => $d4->toDateString(),
                'destination' => 'Toko Cabang Mall Ambassador',
                'item_id' => $monitorId,
                'quantity' => 2,
                'request_doc' => 'DO-Ambass-8891 | Dikirim via kurir internal',
                'status' => 'completed',
                'user_id' => $petugasId,
                'created_at' => $d4,
                'updated_at' => $d4,
            ],
        ]);

        // 6. Audit Logs
        DB::table('audit_logs')->insert([
            [
                'type' => 'in',
                'action' => 'create',
                'transaction_no' => $in1,
                'item_id' => $ssdId,
                'quantity_change' => 25,
                'related_party' => 'PT. Trikomsel Nusantara',
                'user_id' => $petugasId,
                'note' => 'Input barang masuk awal',
                'logged_at' => $d1,
                'created_at' => $d1,
                'updated_at' => $d1,
            ],
            [
                'type' => 'in',
                'action' => 'create',
                'transaction_no' => $in2,
                'item_id' => $mouseId,
                'quantity_change' => 50,
                'related_party' => 'PT. Harrisma Buana Jaya',
                'user_id' => $petugasId,
                'note' => 'Input barang masuk',
                'logged_at' => $d2,
                'created_at' => $d2,
                'updated_at' => $d2,
            ],
            [
                'type' => 'out',
                'action' => 'create',
                'transaction_no' => $out1,
                'item_id' => $ssdId,
                'quantity_change' => -5,
                'related_party' => 'Divisi IT Internal Holding',
                'user_id' => $petugasId,
                'note' => 'Pengeluaran ke divisi internal',
                'logged_at' => $d2->copy()->addHour(),
                'created_at' => $d2,
                'updated_at' => $d2,
            ],
            [
                'type' => 'out',
                'action' => 'create',
                'transaction_no' => $out2,
                'item_id' => $keyboardId,
                'quantity_change' => -2,
                'related_party' => 'Toko Cabang Mall Ambassador',
                'user_id' => $petugasId,
                'note' => 'Pengeluaran ke cabang',
                'logged_at' => $d3,
                'created_at' => $d3,
                'updated_at' => $d3,
            ],
            [
                'type' => 'in',
                'action' => 'create',
                'transaction_no' => $in3,
                'item_id' => $ssdId,
                'quantity_change' => 25,
                'related_party' => 'PT. Trikomsel Nusantara',
                'user_id' => $petugasId,
                'note' => 'Restok barang masuk',
                'logged_at' => $d4,
                'created_at' => $d4,
                'updated_at' => $d4,
            ],
            [
                'type' => 'out',
                'action' => 'create',
                'transaction_no' => $out3,
                'item_id' => $monitorId,
                'quantity_change' => -2,
                'related_party' => 'Toko Cabang Mall Ambassador',
                'user_id' => $petugasId,
                'note' => 'Dikirim via kurir internal',
                'logged_at' => $d4->copy()->addMinutes(30),
                'created_at' => $d4,
                'updated_at' => $d4,
            ],
        ]);
    }
}