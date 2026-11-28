// Membentuk dokumen HTML struk yang rapi, aman dicetak, dan membuka jendela pencetakan browser.
import { formatRupiah } from './cart-utils.js'

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

export function buildReceiptHtml(order) {
  const rows = order.items.map((item) => `
    <tr>
      <td>
        <div class="item-name">${escapeHtml(item.name)}</div>
        <div class="item-unit">${formatRupiah(item.price)} / porsi</div>
      </td>
      <td class="number">${item.quantity}</td>
      <td class="number">${formatRupiah(item.price * item.quantity)}</td>
    </tr>
  `).join('')

  const totalQty = order.items.reduce((sum, item) => sum + item.quantity, 0)

  return `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Struk ${escapeHtml(order.id)} - Ayam Pak Gondesss</title>
    <style>
      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        padding: 24px 16px;
        background: #f3eeec;
        color: #1b1817;
        font: 13px/1.5 'Segoe UI', Arial, sans-serif;
      }

      .receipt-sheet {
        max-width: 420px;
        margin: 0 auto;
        background: #ffffff;
        border: 1px solid #e4dad6;
        border-radius: 12px;
        padding: 24px 20px;
        box-shadow: 0 12px 30px rgba(27, 24, 23, 0.08);
      }

      header {
        text-align: center;
        border-bottom: 1.5px dashed #bfb5b1;
        padding-bottom: 14px;
        margin-bottom: 14px;
      }

      h1 {
        margin: 0 0 4px;
        font-size: 20px;
        font-weight: 800;
        color: #1b1817;
      }

      .store-info {
        margin: 2px 0;
        font-size: 12px;
        color: #5f5755;
      }

      .receipt-badge {
        display: inline-block;
        margin-top: 8px;
        padding: 3px 10px;
        border-radius: 999px;
        background: #fbecee;
        color: #c41e2a;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
      }

      dl {
        display: grid;
        grid-template-columns: 105px 1fr;
        gap: 4px 10px;
        margin: 0 0 14px;
        padding-bottom: 14px;
        border-bottom: 1.5px dashed #bfb5b1;
        font-size: 12.5px;
      }

      dt {
        color: #5f5755;
        font-weight: 600;
      }

      dd {
        margin: 0;
        text-align: right;
        font-weight: 600;
        color: #1b1817;
        overflow-wrap: anywhere;
      }

      table {
        width: 100%;
        border-collapse: collapse;
      }

      th {
        padding: 6px 4px 8px;
        border-bottom: 1px solid #1b1817;
        font-size: 11.5px;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #5f5755;
        text-align: left;
      }

      td {
        padding: 9px 4px;
        border-bottom: 1px dashed #e4dad6;
        vertical-align: top;
      }

      .item-name {
        font-weight: 600;
        color: #1b1817;
      }

      .item-unit {
        font-size: 11.5px;
        color: #5f5755;
      }

      .number {
        text-align: right;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      tfoot td {
        padding-top: 10px;
        padding-bottom: 4px;
        border-top: 1.5px solid #1b1817;
        border-bottom: 0;
        font-size: 14px;
        font-weight: 800;
      }

      .total-amount {
        color: #c41e2a;
        font-size: 15px;
      }

      .notes {
        margin: 14px 0 0;
        padding: 10px 12px;
        background: #faf7f6;
        border: 1px solid #e4dad6;
        border-radius: 8px;
        font-size: 12px;
        overflow-wrap: anywhere;
      }

      .thanks {
        margin: 16px 0 0;
        padding-top: 14px;
        border-top: 1.5px dashed #bfb5b1;
        text-align: center;
        font-size: 12px;
        color: #5f5755;
      }

      .thanks strong {
        display: block;
        color: #1b1817;
        margin-bottom: 2px;
      }

      @page {
        margin: 10mm;
      }

      @media print {
        body {
          background: #ffffff;
          padding: 0;
        }

        .receipt-sheet {
          max-width: 100%;
          border: 0;
          border-radius: 0;
          box-shadow: none;
          padding: 0;
        }
      }
    </style>
  </head>
  <body>
    <main class="receipt-sheet">
      <header>
        <h1>Ayam Pak Gondesss</h1>
        <p class="store-info">Jl. Dr. Susilo Raya No. 42, Grogol, Jakarta Barat</p>
        <p class="store-info">WA: +62 812-3456-7890 &bull; 10.00 - 22.00 WIB</p>
        <span class="receipt-badge">STRUK PESANAN</span>
      </header>
      <dl>
        <dt>No. Pesanan</dt><dd>${escapeHtml(order.id)}</dd>
        <dt>Tanggal</dt><dd>${escapeHtml(new Date(order.createdAt).toLocaleString('id-ID'))}</dd>
        <dt>Pelanggan</dt><dd>${escapeHtml(order.customer)}</dd>
        <dt>Telepon</dt><dd>${escapeHtml(order.phone)}</dd>
        <dt>Layanan</dt><dd>${escapeHtml(order.service)}</dd>
      </dl>
      <table>
        <thead>
          <tr>
            <th>Menu</th>
            <th class="number">Qty</th>
            <th class="number">Jumlah</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
        <tfoot>
          <tr>
            <td>Total (${totalQty} item)</td>
            <td></td>
            <td class="number total-amount">${formatRupiah(order.total)}</td>
          </tr>
        </tfoot>
      </table>
      ${order.notes ? `<p class="notes"><strong>Catatan:</strong> ${escapeHtml(order.notes)}</p>` : ''}
      <p class="thanks">
        <strong>Terima kasih telah memesan!</strong>
        Simpan struk ini sebagai bukti pesanan Anda.
      </p>
    </main>
  </body>
</html>`
}

export function printReceipt(order) {
  const printWindow = window.open('', '_blank', 'width=520,height=740')
  if (!printWindow) {
    return false
  }

  printWindow.document.open()
  printWindow.document.write(buildReceiptHtml(order))
  printWindow.document.close()
  printWindow.onafterprint = () => printWindow.close()
  window.setTimeout(() => {
    printWindow.focus()
    printWindow.print()
  }, 300)
  return true
}
