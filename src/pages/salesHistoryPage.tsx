import { useEffect, useRef, useState } from "react";
import Header from "../componenets/header";
import PageLayout from "../componenets/pageLayout";

type PaymentMethod = "Cash" | "UPI" | "Card" | "Udhaar";

interface BillItem {
  name: string;
  qty: number;
  rate: number;
}

interface SaleBill {
  id: string;
  billNo: string;
  date: string;
  time: string;
  customer: string;
  itemsCount: number;
  subtotal: number;
  discount: number;
  gst: number;
  total: number;
  payment: PaymentMethod;
  lineItems: BillItem[];
}

const INITIAL_BILLS: SaleBill[] = [
  {
    id: "1",
    billNo: "RS-1024",
    date: "2026-11-27",
    time: "05:18 PM",
    customer: "Farhan Siddiqui",
    itemsCount: 4,
    subtotal: 680.0,
    discount: 20.0,
    gst: 33.0,
    total: 693.0,
    payment: "UPI",
    lineItems: [
      { name: "Basmati Rice 5kg", qty: 1, rate: 420.0 },
      { name: "Toor Dal 1kg", qty: 1, rate: 160.0 },
      { name: "Tata Tea Gold 250g", qty: 1, rate: 65.0 },
      { name: "Refined Sugar 1kg", qty: 1, rate: 35.0 },
    ],
  },
  {
    id: "2",
    billNo: "RS-1023",
    date: "2026-11-27",
    time: "04:05 PM",
    customer: "Walk-in",
    itemsCount: 2,
    subtotal: 240.0,
    discount: 0.0,
    gst: 12.0,
    total: 252.0,
    payment: "Cash",
    lineItems: [
      { name: "Amul Pure Ghee 200ml", qty: 1, rate: 165.0 },
      { name: "Marie Gold Biscuits", qty: 3, rate: 25.0 },
    ],
  },
  {
    id: "3",
    billNo: "RS-1022",
    date: "2026-11-27",
    time: "02:42 PM",
    customer: "Amina Begum",
    itemsCount: 5,
    subtotal: 1120.0,
    discount: 50.0,
    gst: 53.5,
    total: 1123.5,
    payment: "Udhaar",
    lineItems: [
      { name: "Sunflower Oil 2L", qty: 1, rate: 340.0 },
      { name: "Whole Wheat Atta 10kg", qty: 1, rate: 460.0 },
      { name: "Turmeric Powder 200g", qty: 2, rate: 85.0 },
      { name: "Rock Salt 1kg", qty: 1, rate: 150.0 },
    ],
  },
  {
    id: "4",
    billNo: "RS-1021",
    date: "2026-11-27",
    time: "01:12 PM",
    customer: "Walk-in",
    itemsCount: 3,
    subtotal: 510.0,
    discount: 0.0,
    gst: 25.5,
    total: 535.5,
    payment: "Card",
    lineItems: [
      { name: "Paneer Fresh 500g", qty: 2, rate: 180.0 },
      { name: "Desi Eggs (12 pcs)", qty: 2, rate: 75.0 },
    ],
  },
  {
    id: "5",
    billNo: "RS-1020",
    date: "2026-11-26",
    time: "07:49 PM",
    customer: "Tariq Mahmood",
    itemsCount: 3,
    subtotal: 460.0,
    discount: 10.0,
    gst: 22.5,
    total: 472.5,
    payment: "UPI",
    lineItems: [
      { name: "Filter Coffee 250g", qty: 1, rate: 220.0 },
      { name: "Almonds Roasted 200g", qty: 1, rate: 190.0 },
      { name: "Cardamom Pods 50g", qty: 1, rate: 50.0 },
    ],
  },
  {
    id: "6",
    billNo: "RS-1019",
    date: "2026-11-26",
    time: "06:14 PM",
    customer: "Walk-in",
    itemsCount: 2,
    subtotal: 190.0,
    discount: 0.0,
    gst: 9.5,
    total: 199.5,
    payment: "Cash",
    lineItems: [
      { name: "Dishwash Bar Pack", qty: 2, rate: 45.0 },
      { name: "Laundry Detergent 1kg", qty: 1, rate: 100.0 },
    ],
  },
];

const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const paymentBadgeStyle = (payment: PaymentMethod): string => {
  switch (payment) {
    case "Cash":
      return "bg-[#0F3D2E] text-[#F7F1E1] border border-[#0F3D2E]";
    case "UPI":
      return "bg-[#FFFFFF] text-[#0F3D2E] border border-[#0F3D2E]";
    case "Card":
      return "bg-[#F7F1E1] text-[#17201B] border border-[#E3DCC6]";
    case "Udhaar":
      return "bg-[#FFFFFF] text-[#17201B] border border-[#C8932F]";
  }
};

export const SalesPage: React.FunctionComponent = () => {
  const [fromDate, setFromDate] = useState<string>("2026-11-01");
  const [toDate, setToDate] = useState<string>("2026-11-27");
  const [paymentFilter, setPaymentFilter] = useState<string>("All");
  const [billSearch, setBillSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const totalPages = 8;
  const [selectedBill, setSelectedBill] = useState<SaleBill | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const printTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (printTimerRef.current !== null) {
        window.clearTimeout(printTimerRef.current);
      }
    };
  }, []);

  const filteredBills = INITIAL_BILLS.filter((bill) => {
    const matchesFrom = !fromDate || bill.date >= fromDate;
    const matchesTo = !toDate || bill.date <= toDate;
    const matchesPayment =
      paymentFilter === "All" || bill.payment === paymentFilter;
    const matchesQuery =
      !billSearch.trim() ||
      bill.billNo.toLowerCase().includes(billSearch.trim().toLowerCase()) ||
      bill.customer.toLowerCase().includes(billSearch.trim().toLowerCase());
    return matchesFrom && matchesTo && matchesPayment && matchesQuery;
  });

  const handleReset = () => {
    setFromDate("2026-11-01");
    setToDate("2026-11-27");
    setPaymentFilter("All");
    setBillSearch("");
    setPage(1);
    searchInputRef.current?.focus();
  };

  return (
    <PageLayout>


    
    <div
      className="min-h-screen bg-[#F7F1E1] text-[#17201B] p-4 sm:p-6 lg:p-8"
      style={{
        fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif",
        fontSize: "14px",
      }}
    >

         {/* Header section for al componenets  */}
        <Header/>
        {/* ========== */}

      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1
            className="text-2xl sm:text-[28px] font-normal text-[#17201B]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Sales History
          </h1>
        </div>

        <section
          aria-label="Sales filters"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-5 sm:p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                From Date
              </label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => {
                  setFromDate(e.target.value);
                  setPage(1);
                }}
                className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                To Date
              </label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => {
                  setToDate(e.target.value);
                  setPage(1);
                }}
                className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                Payment Method
              </label>
              <select
                value={paymentFilter}
                onChange={(e) => {
                  setPaymentFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
              >
                <option value="All">All</option>
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="Udhaar">Udhaar</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                Bill Number
              </label>
              <input
                ref={searchInputRef}
                type="text"
                value={billSearch}
                onChange={(e) => {
                  setBillSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="e.g. RS-1024"
                className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] placeholder:text-[#17201B]/45 focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
              />
            </div>

            <div className="flex items-center">
              <button
                type="button"
                onClick={handleReset}
                className="w-full min-h-[44px] px-4 py-2 bg-[#FFFFFF] text-[#17201B] border border-[#E3DCC6] rounded-[8px] text-[14px] font-medium hover:bg-[#F7F1E1] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25 transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>
        </section>

        <section
          aria-label="Recorded bills"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-5 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
        >
          {filteredBills.length === 0 ? (
            <div className="py-12 text-center">
              <p
                className="italic text-[16px] text-[#17201B]/75"
                style={{ fontFamily: "Georgia, serif" }}
              >
                No bills in this range.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[13px]">
                <thead>
                  <tr className="bg-[#0F3D2E] text-[#F7F1E1] text-left">
                    <th className="py-3 px-4 font-semibold rounded-tl-[8px]">
                      Bill No.
                    </th>
                    <th className="py-3 px-4 font-semibold">Date &amp; Time</th>
                    <th className="py-3 px-4 font-semibold">Customer</th>
                    <th className="py-3 px-4 font-semibold text-right">Items</th>
                    <th className="py-3 px-4 font-semibold text-right">Total</th>
                    <th className="py-3 px-4 font-semibold">Payment</th>
                    <th className="py-3 px-4 font-semibold text-right rounded-tr-[8px]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBills.map((bill, idx) => (
                    <tr
                      key={bill.id}
                      className={`border-b border-[#E3DCC6] hover:bg-[#C8932F]/[0.06] transition-colors ${
                        idx % 2 === 1 ? "bg-[#F7F1E1]/35" : "bg-[#FFFFFF]"
                      }`}
                    >
                      <td
                        className="py-3.5 px-4 font-normal text-[#17201B] whitespace-nowrap"
                        style={{ fontFamily: "Georgia, serif" }}
                      >
                        {bill.billNo}
                      </td>
                      <td className="py-3.5 px-4 text-[#17201B] whitespace-nowrap">
                        {bill.date} · {bill.time}
                      </td>
                      <td className="py-3.5 px-4 text-[#17201B]">
                        {bill.customer}
                      </td>
                      <td className="py-3.5 px-4 text-right text-[#17201B]">
                        {bill.itemsCount}
                      </td>
                      <td
                        className="py-3.5 px-4 text-right text-[#17201B] whitespace-nowrap"
                        style={{ fontFamily: "Georgia, serif" }}
                      >
                        {formatINR(bill.total)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[12px] font-medium ${paymentBadgeStyle(
                            bill.payment
                          )}`}
                        >
                          {bill.payment}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedBill(bill)}
                            className="min-h-[36px] px-3 py-1 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] hover:bg-[#F7F1E1] text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                            aria-label={`View bill ${bill.billNo}`}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              aria-hidden="true"
                            >
                              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                            <span>View</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedBill(bill);
                              printTimerRef.current = window.setTimeout(() => {
                                window.print();
                              }, 80);
                            }}
                            className="min-h-[36px] px-3 py-1 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] hover:bg-[#F7F1E1] text-[12px] font-medium cursor-pointer"
                          >
                            Reprint
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-[#E3DCC6] flex flex-wrap items-center justify-between gap-4 text-[13px]">
            <span className="text-[#17201B]/75">
              Page {page} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="min-h-[40px] px-4 py-1.5 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] disabled:opacity-40 hover:bg-[#F7F1E1] cursor-pointer"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="min-h-[40px] px-4 py-1.5 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] disabled:opacity-40 hover:bg-[#F7F1E1] cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </section>
      </div>

      {selectedBill && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Read-only receipt ${selectedBill.billNo}`}
          className="fixed inset-0 z-50 bg-[#17201B]/45 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-lg">
            <div className="text-center border-b border-dashed border-[#E3DCC6] pb-4">
              <p
                className="text-xl text-[#C8932F]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Rehman Stores
              </p>
              <p className="text-[12px] text-[#17201B]/70 mt-1">
                14 Market Lane, Neighbourhood Quarter
              </p>
              <p className="text-[12px] text-[#17201B]/70">
                GSTIN: 27AABCR4821K1Z5 · Read-Only Archive Copy
              </p>
            </div>

            <div className="py-3 border-b border-dashed border-[#E3DCC6] flex items-center justify-between text-[13px]">
              <span
                className="font-normal text-[#17201B]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {selectedBill.billNo}
              </span>
              <span className="text-[#17201B]/75">
                {selectedBill.date} · {selectedBill.time}
              </span>
            </div>

            <div className="py-3 border-b border-dashed border-[#E3DCC6] space-y-2 text-[13px]">
              {selectedBill.lineItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-[#17201B]">
                    {item.name} × {item.qty}
                  </span>
                  <span
                    className="text-[#17201B] tabular-nums"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    {formatINR(item.qty * item.rate)}
                  </span>
                </div>
              ))}
            </div>

            <div className="py-3 space-y-1.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#17201B]/75">Subtotal</span>
                <span style={{ fontFamily: "Georgia, serif" }}>
                  {formatINR(selectedBill.subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#17201B]/75">Discount</span>
                <span style={{ fontFamily: "Georgia, serif" }}>
                  −{formatINR(selectedBill.discount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#17201B]/75">GST</span>
                <span style={{ fontFamily: "Georgia, serif" }}>
                  +{formatINR(selectedBill.gst)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E3DCC6] flex justify-between items-baseline">
                <span className="font-semibold text-[#17201B]">Grand Total</span>
                <span
                  className="text-lg text-[#C8932F]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {formatINR(selectedBill.total)}
                </span>
              </div>
              <p className="pt-1 text-[12px] text-[#17201B]/75">
                Paid via {selectedBill.payment} · Customer:{" "}
                {selectedBill.customer}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E3DCC6] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedBill(null)}
                className="min-h-[44px] px-4 py-2 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] text-[14px] font-medium hover:bg-[#F7F1E1] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold cursor-pointer"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </PageLayout>
  );
};

export default SalesPage;