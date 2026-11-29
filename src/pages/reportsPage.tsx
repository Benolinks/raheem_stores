import React, { useState } from "react";
import PageLayout from '../componenets/pageLayout';
import Header from "../componenets/header";

interface PaymentBreakdownRow {
  method: "Cash" | "UPI" | "Card" | "Udhaar";
  amount: number;
}

interface DailyDayPoint {
  day: number;
  label: string;
  sales: number;
  isBest?: boolean;
}

interface TopSellingItem {
  rank: number;
  name: string;
  qtySold: number;
  revenue: number;
}

const DAILY_PAYMENTS: PaymentBreakdownRow[] = [
  { method: "Cash", amount: 5120.0 },
  { method: "UPI", amount: 4680.0 },
  { method: "Card", amount: 1450.0 },
  { method: "Udhaar", amount: 1200.0 },
];

const MONTHLY_DAYS: DailyDayPoint[] = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  if (day === 14) {
    return { day, label: "14 Nov", sales: 19450, isBest: true };
  }
  const base = 7800 + ((day * 1370) % 7600);
  return {
    day,
    label:
      day === 1 || day === 10 || day === 20 || day === 30
        ? `${day} Nov`
        : `${day}`,
    sales: base,
  };
});

const TOP_ITEMS: TopSellingItem[] = [
  { rank: 1, name: "Whole Wheat Atta 10kg", qtySold: 64, revenue: 29440.0 },
  { rank: 2, name: "Basmati Rice 5kg", qtySold: 49, revenue: 20580.0 },
  { rank: 3, name: "Sunflower Oil 2L", qtySold: 53, revenue: 18020.0 },
  { rank: 4, name: "Amul Pure Ghee 500ml", qtySold: 42, revenue: 15960.0 },
  { rank: 5, name: "Tata Tea Gold 500g", qtySold: 76, revenue: 11400.0 },
];

const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const ReportsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"Daily" | "Monthly">("Daily");
  const [selectedDate, setSelectedDate] = useState<string>("2026-11-27");
  const [selectedMonth, setSelectedMonth] = useState<string>("2026-11");
  const [hoveredDay, setHoveredDay] = useState<DailyDayPoint | null>(null);

  const dailyTotal = DAILY_PAYMENTS.reduce((sum, row) => sum + row.amount, 0);
  const maxMonthlySales = Math.max(...MONTHLY_DAYS.map((d) => d.sales));

  const handleExportCsv = () => {
    const rows =
      activeTab === "Daily"
        ? [
            ["Date", "Payment Method", "Amount (INR)"],
            ...DAILY_PAYMENTS.map((r) => [
              selectedDate,
              r.method,
              r.amount.toFixed(2),
            ]),
          ]
        : [
            ["Rank", "Item", "Qty Sold", "Revenue (INR)"],
            ...TOP_ITEMS.map((item) => [
              String(item.rank),
              `"${item.name}"`,
              String(item.qtySold),
              item.revenue.toFixed(2),
            ]),
          ];
    const csvContent =
      "data:text/csv;charset=utf-8," +
      rows.map((e) => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `rehman-stores-${activeTab.toLowerCase()}-report.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
            Reports
          </h1>
          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-[44px] px-5 py-2.5 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
          >
            Export CSV
          </button>
        </div>

        <div className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#E3DCC6] p-1.5 rounded-[10px]">
          {(["Daily", "Monthly"] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-[40px] px-5 py-1.5 rounded-[8px] text-[14px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#0F3D2E] text-[#F7F1E1]"
                    : "bg-transparent text-[#17201B] hover:bg-[#F7F1E1]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {activeTab === "Daily" ? (
          <div className="space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-5 shadow-[0_2px_10px_rgba(23,32,27,0.04)] flex flex-wrap items-center justify-between gap-4">
              <div>
                <label
                  htmlFor="daily-report-date"
                  className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
                >
                  Report Date
                </label>
                <input
                  id="daily-report-date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                />
              </div>
              <p className="text-[13px] text-[#17201B]/70">
                Showing ledger summary for{" "}
                <span className="font-medium text-[#17201B]">
                  {selectedDate}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
                  Total Sales
                </p>
                <p
                  className="mt-2 text-2xl text-[#17201B]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {formatINR(dailyTotal)}
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
                  Bills Count
                </p>
                <p
                  className="mt-2 text-2xl text-[#17201B]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  34
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
                  Discount Given
                </p>
                <p
                  className="mt-2 text-2xl text-[#17201B]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {formatINR(480.0)}
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
                  GST Collected
                </p>
                <p
                  className="mt-2 text-2xl text-[#17201B]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {formatINR(622.5)}
                </p>
              </div>
            </div>

            <section
              aria-label="Payment Breakdown"
              className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
            >
              <h2 className="text-[16px] font-semibold text-[#17201B] mb-5">
                Payment Breakdown
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-[#0F3D2E] text-[#F7F1E1] text-left">
                      <th className="py-3 px-4 font-semibold rounded-tl-[8px]">
                        Method
                      </th>
                      <th className="py-3 px-4 font-semibold text-right">
                        Amount
                      </th>
                      <th className="py-3 px-4 font-semibold rounded-tr-[8px] w-1/2">
                        Share of Day
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {DAILY_PAYMENTS.map((row) => {
                      const pct =
                        dailyTotal > 0 ? (row.amount / dailyTotal) * 100 : 0;
                      return (
                        <tr
                          key={row.method}
                          className="border-b border-[#E3DCC6] hover:bg-[#C8932F]/[0.05]"
                        >
                          <td className="py-3.5 px-4 font-medium text-[#17201B]">
                            {row.method}
                          </td>
                          <td
                            className="py-3.5 px-4 text-right text-[#17201B] whitespace-nowrap"
                            style={{ fontFamily: "Georgia, serif" }}
                          >
                            {formatINR(row.amount)}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 h-2.5 bg-[#F7F1E1] border border-[#E3DCC6] rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-[#C8932F] rounded-full"
                                  style={{ width: `${pct.toFixed(1)}%` }}
                                />
                              </div>
                              <span className="text-[12px] text-[#17201B]/75 w-12 text-right tabular-nums">
                                {pct.toFixed(0)}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-6">
            <section
              aria-label="Monthly sales chart"
              className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-[16px] font-semibold text-[#17201B]">
                    30-Day Daily Sales
                  </h2>
                  <p className="text-[13px] text-[#17201B]/70 mt-0.5">
                    {hoveredDay
                      ? `${hoveredDay.label}: ${formatINR(hoveredDay.sales)}`
                      : "Hover a bar to inspect daily revenue"}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="monthly-report-picker"
                    className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1"
                  >
                    Month
                  </label>
                  <input
                    id="monthly-report-picker"
                    type="month"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="min-h-[42px] px-3 py-1.5 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                  />
                </div>
              </div>

              <div className="flex items-stretch gap-3">
                <div
                  className="flex flex-col justify-between text-[12px] text-[#17201B]/75 pr-2 select-none"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  <span>{formatINR(maxMonthlySales)}</span>
                  <span>{formatINR(maxMonthlySales / 2)}</span>
                  <span>₹0.00</span>
                </div>

                <div className="flex-1 overflow-x-auto">
                  <div className="min-w-[540px]">
                    <div className="h-52 flex items-end gap-1.5 border-b border-l border-[#E3DCC6] px-2 pt-2">
                      {MONTHLY_DAYS.map((pt) => {
                        const heightPct = Math.max(
                          8,
                          Math.round((pt.sales / maxMonthlySales) * 100)
                        );
                        const isHovered = hoveredDay?.day === pt.day;
                        return (
                          <button
                            key={pt.day}
                            type="button"
                            onMouseEnter={() => setHoveredDay(pt)}
                            onMouseLeave={() => setHoveredDay(null)}
                            onFocus={() => setHoveredDay(pt)}
                            onBlur={() => setHoveredDay(null)}
                            aria-label={`${pt.label}: ${formatINR(pt.sales)}`}
                            className="flex-1 h-full flex items-end cursor-pointer focus:outline-none"
                          >
                            <span
                              className={`w-full rounded-t-[3px] transition-colors ${
                                isHovered
                                  ? "bg-[#C8932F]"
                                  : "bg-[#0F3D2E] hover:bg-[#C8932F]"
                              }`}
                              style={{ height: `${heightPct}%` }}
                            />
                          </button>
                        );
                      })}
                    </div>

                    <div
                      className="flex justify-between text-[12px] text-[#17201B]/75 pt-2 px-1"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      <span>1 Nov</span>
                      <span>10 Nov</span>
                      <span>14 Nov</span>
                      <span>20 Nov</span>
                      <span>30 Nov</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[13px] text-[#17201B]/80">
                Your best day this month: 14 Nov.
              </p>
            </section>

            <section
              aria-label="Top Selling Items"
              className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
            >
              <h2 className="text-[16px] font-semibold text-[#17201B] mb-5">
                Top Selling Items
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-[#0F3D2E] text-[#F7F1E1] text-left">
                      <th className="py-3 px-4 font-semibold rounded-tl-[8px] w-16">
                        #
                      </th>
                      <th className="py-3 px-4 font-semibold">Item</th>
                      <th className="py-3 px-4 font-semibold text-right">
                        Qty Sold
                      </th>
                      <th className="py-3 px-4 font-semibold text-right rounded-tr-[8px]">
                        Revenue
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {TOP_ITEMS.map((item) => (
                      <tr
                        key={item.rank}
                        className="border-b border-[#E3DCC6] hover:bg-[#C8932F]/[0.05]"
                      >
                        <td
                          className="py-3.5 px-4 text-[#17201B]"
                          style={{ fontFamily: "Georgia, serif" }}
                        >
                          {item.rank}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-[#17201B]">
                          {item.name}
                        </td>
                        <td className="py-3.5 px-4 text-right text-[#17201B]">
                          {item.qtySold}
                        </td>
                        <td
                          className="py-3.5 px-4 text-right text-[#17201B] whitespace-nowrap"
                          style={{ fontFamily: "Georgia, serif" }}
                        >
                          {formatINR(item.revenue)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>

   

    </PageLayout>
  );
};

export default ReportsPage;