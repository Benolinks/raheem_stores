import { useState } from "react";
import PageLayout from "../componenets/pageLayout";
import Header from "../componenets/header";

interface LowStockAlertRow {
  product: string;
  stockLeft: number;
}

const INITIAL_ALERTS: LowStockAlertRow[] = [
  { product: "Tata Tea Gold 500g", stockLeft: 3 },
  { product: "Amul Pure Ghee 500ml", stockLeft: 0 },
  { product: "Marie Gold Biscuits", stockLeft: 4 },
  { product: "Fresh Paneer 200g", stockLeft: 0 },
];

 const DashboardPage: React.FC = () => {
  const [emptyAlerts, setEmptyAlerts] = useState<boolean>(false);

  const alerts = emptyAlerts ? [] : INITIAL_ALERTS;

  return (
    
    <PageLayout>
        
        {/* Header section for al componenets  */}
        <Header/>
      
      <div
        className="text-[#17201B]"
        style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
      >
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1
            className="text-2xl sm:text-[28px] font-normal text-[#17201B]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Dashboard
          </h1>
          <button
            type="button"
            onClick={() => setEmptyAlerts((prev) => !prev)}
            className="min-h-[38px] px-3.5 py-1.5 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[12px] font-medium text-[#17201B] hover:bg-[#F7F1E1] cursor-pointer"
          >
            {emptyAlerts ? "Show Low Stock" : "Preview Empty State"}
          </button>
        </div>

        {/* Top Row: Four Equal Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
            <div className="w-9 h-9 rounded-full bg-[#C8932F]/15 text-[#C8932F] flex items-center justify-center font-bold mb-4">
              ₹
            </div>
            <p
              className="text-2xl text-[#17201B]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              ₹12,450
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
              Today's Sales
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
            <div className="w-9 h-9 rounded-full bg-[#C8932F]/15 text-[#C8932F] flex items-center justify-center font-bold mb-4">
              #
            </div>
            <p
              className="text-2xl text-[#17201B]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              34
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
              Bills Today
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
            <div className="w-9 h-9 rounded-full bg-[#C8932F]/15 text-[#C8932F] flex items-center justify-center font-bold mb-4">
              !
            </div>
            <p
              className="text-2xl text-[#17201B]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              6
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
              Low-Stock Items
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
            <div className="w-9 h-9 rounded-full bg-[#C8932F]/15 text-[#C8932F] flex items-center justify-center font-bold mb-4">
              ₹
            </div>
            <p
              className="text-2xl text-[#17201B]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              ₹3,200
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
              Udhaar Outstanding
            </p>
          </div>
        </div>

        {/* Bottom Row: Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Low Stock Alerts */}
          <section
            aria-label="Low Stock Alerts"
            className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
          >
            <h2 className="text-[16px] font-semibold text-[#17201B] mb-5">
              Low Stock Alerts
            </h2>

            {alerts.length === 0 ? (
              <p
                className="py-10 text-center italic text-[15px] text-[#17201B]/75"
                style={{ fontFamily: "Georgia, serif" }}
              >
                All stocked up. Nothing low today.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-[#0F3D2E] text-[#F7F1E1] text-left">
                      <th className="py-3 px-4 font-semibold rounded-tl-[8px]">
                        Product
                      </th>
                      <th className="py-3 px-4 font-semibold text-right">
                        Stock Left
                      </th>
                      <th className="py-3 px-4 font-semibold text-right rounded-tr-[8px]">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {alerts.map((row, i) => (
                      <tr key={i} className="border-b border-[#E3DCC6]">
                        <td className="py-3 px-4 font-medium text-[#17201B]">
                          {row.product}
                        </td>
                        <td className="py-3 px-4 text-right text-[#17201B]">
                          {row.stockLeft}
                        </td>
                        <td className="py-3 px-4 text-right">
                          {row.stockLeft === 0 ? (
                            <span className="inline-block items-center flex text-center px-3 py-0.5 rounded-full text-[11px] font-medium bg-[#A4442E] text-[#FFFFFF]">
                              Out of Stock
                            </span>
                          ) : (
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#C8932F]/20 text-[#17201B] border border-[#C8932F]">
                              Low
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Right: Quick Actions 2x2 Grid */}
          <section
            aria-label="Quick Actions"
            className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
          >
            <h2 className="text-[16px] font-semibold text-[#17201B] mb-5">
              Quick Actions
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "New Sale", icon: "+" },
                { label: "Add Product", icon: "□" },
                { label: "Add Stock", icon: "↑" },
                { label: "View Reports", icon: "▤" },
              ].map((action) => (
                <button
                  key={action.label}
                  type="button"
                  className="min-h-[104px] p-4 rounded-[10px] border border-[#E3DCC6] bg-[#FFFFFF] hover:-translate-y-0.5 hover:border-[#C8932F] transition-all flex flex-col items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-full bg-[#C8932F]/15 text-[#C8932F] flex items-center justify-center text-[16px] font-bold">
                    {action.icon}
                  </span>
                  <span className="text-[14px] font-medium text-[#17201B]">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
      </div>
    </PageLayout>
  );
};

export default DashboardPage;