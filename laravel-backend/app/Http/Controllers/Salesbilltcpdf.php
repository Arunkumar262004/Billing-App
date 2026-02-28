<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use TCPDF;
use App\Models\Sales;
use Illuminate\Support\Facades\DB;

class PdfController extends Controller
{
    public function downloadPDF($id)
    {
        $sale_products = DB::select("SELECT * FROM sales_items WHERE sale_id = ?", [$id]);
        $sale = Sales::find($id);

        if (!$sale) {
            return response()->json(['error' => 'Sale not found'], 404);
        }

        // ── Document setup (same as original) ──────────────────
        $pdf = new TCPDF('P', 'mm', 'A5', true, 'UTF-8', false);
        $pdf->SetCreator('Laravel TCPDF');
        $pdf->SetAuthor('Cloud Bill');
        $pdf->SetTitle('Sales Bill #' . $id);
        $pdf->SetMargins(15, 15, 15);
        $pdf->setPrintHeader(false);
        $pdf->setPrintFooter(false);
        $pdf->SetAutoPageBreak(false, 0);
        $pdf->AddPage();

        // ── Full-page border (same as original) ────────────────
        $pdf->SetLineWidth(0.5);
        $pdf->SetDrawColor(0, 0, 0);
        $w = $pdf->getPageWidth() - 10;
        $h = $pdf->getPageHeight() - 10;
        $pdf->Rect(5, 5, $w, $h, 'D');

        // ── Column definitions (same as original) ──────────────
        $col1_x = 6;
        $col1_w = 66;
        $col2_x = $col1_x + $col1_w;
        $col2_w = 20;
        $col3_x = $col2_x + $col2_w;
        $col3_w = 25;
        $col4_x = $col3_x + $col3_w;
        $col4_w = 25;

        // ══════════════════════════════════════════════════════
        // HEADER — BLACK (was grey)
        // ══════════════════════════════════════════════════════

        // Left black block
        $pdf->SetFillColor(17, 17, 17);
        $pdf->Rect(5, 5, 90, 26, 'F');

        // "BILL TO" label
        $pdf->SetTextColor(150, 150, 150);
        $pdf->SetFont('helvetica', '', 7);
        $pdf->MultiCell(80, 5, 'BILL TO', 0, 'L', false, 1, 9, 9);

        // Customer name
        $pdf->SetTextColor(255, 255, 255);
        $pdf->SetFont('helvetica', 'B', 10.5);
        $pdf->MultiCell(80, 6, $sale->customer_name, 0, 'L', false, 1, 9, 14);

        // Right black block
        $pdf->SetFillColor(17, 17, 17);
        $pdf->Rect(95, 5, 48, 26, 'F');

        // "SALES BILL" title
        $pdf->SetTextColor(255, 255, 255);
        $pdf->SetFont('helvetica', 'B', 10.5);
        $pdf->MultiCell(42, 7, 'SALES BILL', 0, 'C', false, 1, 97, 7);

        // Bill No & Date
        $pdf->SetTextColor(150, 150, 150);
        $pdf->SetFont('helvetica', '', 7.5);
        $pdf->MultiCell(42, 5, 'No : #' . str_pad($id, 4, '0', STR_PAD_LEFT), 0, 'L', false, 1, 98, 16);
        $pdf->MultiCell(42, 5, date('d M Y', strtotime($sale->created_at)), 0, 'L', false, 1, 98, 21);

        // ══════════════════════════════════════════════════════
        // TABLE HEADER — black (same positions as original)
        // ══════════════════════════════════════════════════════
        $y = 33;
        $pdf->SetTextColor(255, 255, 255);
        $pdf->SetFont('helvetica', 'B', 9);
        $pdf->SetFillColor(17, 17, 17);

        $pdf->MultiCell($col1_w, 7, 'Product Name', 1, 'L', true, 0, $col1_x, $y);
        $pdf->MultiCell($col2_w, 7, 'Qty',          1, 'C', true, 0, $col2_x, $y);
        $pdf->MultiCell($col3_w, 7, 'Price',         1, 'C', true, 0, $col3_x, $y);
        $pdf->MultiCell($col4_w, 7, 'Total',         1, 'C', true, 0, $col4_x, $y);

        // ══════════════════════════════════════════════════════
        // TABLE ROWS (same as original + alternating shade)
        // ══════════════════════════════════════════════════════
        $y += 7;
        $pdf->SetTextColor(0, 0, 0);
        $pdf->SetFont('helvetica', '', 9);
        $grand_total_val = 0;
        $row_index = 0;

        foreach ($sale_products as $sale_prod) {
            // Alternating row background
            if ($row_index % 2 === 0) {
                $pdf->SetFillColor(247, 246, 243);
                $pdf->Rect($col1_x, $y, $col1_w + $col2_w + $col3_w + $col4_w, 7, 'F');
            }
            $pdf->SetTextColor(17, 17, 17);
            $pdf->MultiCell($col1_w, 7, $sale_prod->item_name . ' - ' . $sale_prod->item_code, 1, 'L', false, 0, $col1_x, $y);
            $pdf->MultiCell($col2_w, 7, $sale_prod->qty,                                         1, 'C', false, 0, $col2_x, $y);
            $pdf->MultiCell($col3_w, 7, number_format($sale_prod->price, 2),                     1, 'R', false, 0, $col3_x, $y);
            $pdf->MultiCell($col4_w, 7, number_format($sale_prod->total, 2),                     1, 'R', false, 0, $col4_x, $y);
            $grand_total_val += $sale_prod->total;
            $y += 7;
            $row_index++;
        }

        // ══════════════════════════════════════════════════════
        // GRAND TOTAL — outstanding black row
        // ══════════════════════════════════════════════════════
        $pdf->SetFillColor(17, 17, 17);
        $pdf->SetTextColor(255, 255, 255);
        $pdf->SetFont('helvetica', 'B', 10);
        $pdf->MultiCell($col1_w + $col2_w + $col3_w, 9, 'GRAND TOTAL', 1, 'R', true, 0, $col1_x, $y);
        $pdf->MultiCell($col4_w, 9, 'Rs. ' . number_format($grand_total_val, 2), 1, 'R', true, 0, $col4_x, $y);

        // ══════════════════════════════════════════════════════
        // 2 INFO BOXES — same size, side by side below table
        // ══════════════════════════════════════════════════════
        $boxY  = $y + 13;
        $boxW  = 63;
        $boxH  = 28;
        $box1X = 6;
        $box2X = $box1X + $boxW + 5;

        // ── Box 1: Payment Info ────────────────────────────────
        $pdf->SetDrawColor(17, 17, 17);
        $pdf->SetLineWidth(0.4);
        $pdf->Rect($box1X, $boxY, $boxW, $boxH, 'D');

        // Box 1 header
        $pdf->SetFillColor(17, 17, 17);
        $pdf->Rect($box1X, $boxY, $boxW, 7, 'F');
        $pdf->SetTextColor(255, 255, 255);
        $pdf->SetFont('helvetica', 'B', 7.5);
        $pdf->MultiCell($boxW, 7, 'PAYMENT INFO', 0, 'C', false, 1, $box1X, $boxY);

        // Box 1 rows
        $lY = $boxY + 9;
        $pdf->SetTextColor(80, 80, 80);
        $pdf->SetFont('helvetica', '', 7.5);
        $pdf->MultiCell($boxW - 4, 5, 'Method   :  Cash / Bank Transfer', 0, 'L', false, 1, $box1X + 2, $lY);
        $lY += 5;
        $pdf->MultiCell($boxW - 4, 5, 'Status     :  Paid', 0, 'L', false, 1, $box1X + 2, $lY);
        $lY += 5;
        $pdf->SetTextColor(17, 17, 17);
        $pdf->SetFont('helvetica', 'B', 7.5);
        $pdf->MultiCell($boxW - 4, 5, 'Amount  :  Rs. ' . number_format($grand_total_val, 2), 0, 'L', false, 1, $box1X + 2, $lY);

        // ── Box 2: Bill Summary ────────────────────────────────
        $pdf->SetDrawColor(17, 17, 17);
        $pdf->SetLineWidth(0.4);
        $pdf->Rect($box2X, $boxY, $boxW, $boxH, 'D');

        // Box 2 header
        $pdf->SetFillColor(17, 17, 17);
        $pdf->Rect($box2X, $boxY, $boxW, 7, 'F');
        $pdf->SetTextColor(255, 255, 255);
        $pdf->SetFont('helvetica', 'B', 7.5);
        $pdf->MultiCell($boxW, 7, 'BILL SUMMARY', 0, 'C', false, 1, $box2X, $boxY);

        // Box 2 rows
        $total_items = count($sale_products);
        $total_qty   = array_sum(array_column($sale_products, 'qty'));

        $lY = $boxY + 9;
        $pdf->SetTextColor(80, 80, 80);
        $pdf->SetFont('helvetica', '', 7.5);
        $pdf->MultiCell($boxW - 4, 5, 'Total Items   :  ' . $total_items, 0, 'L', false, 1, $box2X + 2, $lY);
        $lY += 5;
        $pdf->MultiCell($boxW - 4, 5, 'Total Qty       :  ' . $total_qty, 0, 'L', false, 1, $box2X + 2, $lY);
        $lY += 5;
        $pdf->SetTextColor(17, 17, 17);
        $pdf->SetFont('helvetica', 'B', 7.5);
        $pdf->MultiCell($boxW - 4, 5, 'Bill No           :  #' . str_pad($id, 4, '0', STR_PAD_LEFT), 0, 'L', false, 1, $box2X + 2, $lY);

        // ══════════════════════════════════════════════════════
        // QR BARCODE — bottom right corner
        // ══════════════════════════════════════════════════════
        $qrY    = $boxY + $boxH + 4;
        $qrData = 'BILL#' . str_pad($id, 4, '0', STR_PAD_LEFT)
                . '|CUSTOMER:' . $sale->customer_name
                . '|TOTAL:Rs.' . number_format($grand_total_val, 2)
                . '|DATE:' . date('d-m-Y', strtotime($sale->created_at))
                . '|ITEMS:' . $total_items;

        // "Scan to verify" label
        $pdf->SetTextColor(150, 150, 150);
        $pdf->SetFont('helvetica', '', 6);
        $pdf->MultiCell(30, 4, 'Scan to verify', 0, 'C', false, 1, 108, $qrY);

        // QR code
        $qrStyle = [
            'border'  => false,
            'padding' => 0,
            'fgcolor' => [17, 17, 17],
            'bgcolor' => [255, 255, 255],
        ];
        $pdf->write2DBarcode($qrData, 'QRCODE,H', 108, $qrY + 4, 26, 26, $qrStyle, 'N');

        // ── Footer ─────────────────────────────────────────────
        $footerY = $pdf->getPageHeight() - 14;
        $pdf->SetDrawColor(200, 200, 200);
        $pdf->SetLineWidth(0.2);
        $pdf->Line(6, $footerY, $pdf->getPageWidth() - 6, $footerY);

        $pdf->SetTextColor(170, 170, 170);
        $pdf->SetFont('helvetica', 'I', 7);
        $pdf->MultiCell(0, 5, 'Thank you for your business!   —   Cloud Bill', 0, 'C', false, 1, 6, $footerY + 2);

        // ── Output ─────────────────────────────────────────────
        $pdfContent = $pdf->Output("sale-$id.pdf", 'S');

        return response($pdfContent)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', "inline; filename=\"sale-$id.pdf\"");
    }
}