import { Link } from "react-router-dom";

interface ReceiptLine {
  item: string;
  qty: number;
  rate: number;
}

const RECEIPT_LINES: ReceiptLine[] = [
  { item: "Basmati Rice 5kg", qty: 1, rate: 420.0 },
  { item: "Amul Ghee 200ml", qty: 1, rate: 165.0 },
  { item: "Tata Tea Gold 250g", qty: 2, rate: 65.0 },
];

const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const ReceiptPage: React.FC = () => {
  const subtotal = RECEIPT_LINES.reduce((s, r) => s + r.qty * r.rate, 0);
  const discount = 15.0;
  const gst = 35.0;
  const grandTotal = subtotal - discount + gst;

  const zigzagSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="8" viewBox="0 0 16 8"><polygon points="0,0 8,8 16,0" fill="#FFFFFF"/><polyline points="0,0 8,8 16,0" fill="none" stroke="#E3DCC6" stroke-width="1.5"/></svg>`
  );

  return (
        
    <div
      className="min-h-screen bg-[#F7F1E1] text-[#17201B] py-10 px-4 flex flex-col items-center justify-center"
      style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
    >
    
      <article
        aria-label="Printed receipt RS-1024"
        className="w-[300px] bg-[#FFFFFF] border-x border-t border-[#E3DCC6] rounded-t-[10px] p-6 pb-8 shadow-[0_4px_20px_rgba(23,32,27,0.05)] relative"
        style={{
          borderBottom: "none",
        }}
      >
        {/* Shop Header */}
        <header className="text-center">
          <h1
            className="text-[22px] font-normal text-[#C8932F]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Rehman Stores
          </h1>
          <p className="text-[11px] text-[#17201B]/75 mt-1">
            14 Market Lane, Neighbourhood Quarter
          </p>
          <p className="text-[11px] text-[#17201B]/75">
            Tel: +91 98201 44510 · GST: 27AABCR4821K1Z5
          </p>
        </header>

        <hr className="my-4 border-0 border-t border-dashed border-[#E3DCC6]" />

        {/* Bill No. & Timestamp */}
        <div className="flex items-center justify-between text-[12px]">
          <span
            className="text-[14px] text-[#17201B]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            RS-1024
          </span>
          <span className="text-[#17201B]/75">27 Nov 2026 · 05:18 PM</span>
        </div>

        <hr className="my-4 border-0 border-t border-dashed border-[#E3DCC6]" />

        {/* Itemised Table */}
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-[#E3DCC6] text-[#17201B]/75 text-right">
              <th className="py-1.5 text-left font-semibold">Item</th>
              <th className="py-1.5 font-semibold">Qty</th>
              <th className="py-1.5 font-semibold">Rate</th>
              <th className="py-1.5 font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            {RECEIPT_LINES.map((line, i) => (
              <tr key={i} className="border-b border-[#E3DCC6]/60 text-right">
                <td className="py-2 text-left text-[#17201B]">{line.item}</td>
                <td className="py-2 text-[#17201B]">{line.qty}</td>
                <td
                  className="py-2 text-[#17201B]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {formatINR(line.rate)}
                </td>
                <td
                  className="py-2 text-[#17201B]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {formatINR(line.qty * line.rate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <hr className="my-4 border-0 border-t border-dashed border-[#E3DCC6]" />

        {/* Totals Block */}
        <div className="space-y-1.5 text-[13px]" style={{ fontFamily: "Georgia, serif" }}>
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount (−)</span>
            <span>−{formatINR(discount)}</span>
          </div>
          <div className="flex justify-between">
            <span>GST (+)</span>
            <span>+{formatINR(gst)}</span>
          </div>
          <div className="pt-2 border-t border-[#E3DCC6] flex justify-between items-baseline text-[17px] text-[#C8932F]">
            <span>Grand Total</span>
            <span>{formatINR(grandTotal)}</span>
          </div>
        </div>

        <p className="mt-4 text-[12px] text-[#17201B]">Paid via UPI</p>

        <p
          className="mt-4 text-center italic text-[13px] text-[#17201B]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Thank you for shopping with us!
        </p>

        <p className="mt-2 text-center text-[11px] text-[#17201B]/65">
          Bill saved. Stock updated.
        </p>

        {/* Jagged Zigzag Bottom Edge */}
        <div
          aria-hidden="true"
          className="w-full h-2.5 absolute left-0 -bottom-2.5"
          style={{
            backgroundImage: `url("data:image/svg+xml,${zigzagSvg}")`,
            backgroundRepeat: "repeat-x",
          }}
        />
      </article>

      {/* Non-printed Action Buttons */}
      <div className="mt-8 flex items-center gap-3 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="min-h-[44px] px-6 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold cursor-pointer"
        >
          Print
        </button>

        <Link to="/newSalePage">
        <button
          type="button"
          className="min-h-[44px] px-5 py-2 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] hover:bg-[#F7F1E1] text-[#17201B] text-[14px] font-medium cursor-pointer"
        >
          New Sale
        </button>
        
        </Link>
      </div>
    </div>
  
  );
};

export default ReceiptPage;