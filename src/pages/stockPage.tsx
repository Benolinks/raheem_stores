import React, { useEffect, useRef, useState } from "react";
import PageLayout from "../componenets/pageLayout";
import Header from "../componenets/header";

interface StockItem {
  id: string;
  product: string;
  category: string;
  stock: number;
}

const INITIAL_STOCK: StockItem[] = [
  { id: "s1", product: "Tata Tea Gold 500g", category: "Grocery", stock: 3 },
  { id: "s2", product: "Amul Pure Ghee 500ml", category: "Dairy", stock: 0 },
  { id: "s3", product: "Basmati Rice 5kg", category: "Grocery", stock: 18 },
  { id: "s4", product: "Marie Gold Biscuits", category: "Snacks", stock: 4 },
  { id: "s5", product: "Sunflower Oil 2L", category: "Grocery", stock: 12 },
  { id: "s6", product: "Paneer Fresh 500g", category: "Dairy", stock: 0 },
];

const StockPage: React.FC = () => {
  const [items, setItems] = useState<StockItem[]>(INITIAL_STOCK);
  const [search, setSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Low" | "Out">("All");
  const [modalItem, setModalItem] = useState<StockItem | null>(null);
  const [addQty, setAddQty] = useState<number>(5);
  const [toast, setToast] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2500);
  };

  const totalProducts = items.length;
  const lowStockCount = items.filter((i) => i.stock > 0 && i.stock <= 5).length;
  const outOfStockCount = items.filter((i) => i.stock === 0).length;

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      !search.trim() ||
      item.product.toLowerCase().includes(search.trim().toLowerCase()) ||
      item.category.toLowerCase().includes(search.trim().toLowerCase());
    if (!matchesSearch) return false;
    if (statusFilter === "Low") return item.stock > 0 && item.stock <= 5;
    if (statusFilter === "Out") return item.stock === 0;
    return true;
  });

  const handleUpdateStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalItem || addQty < 1) return;
    setItems((prev) =>
      prev.map((row) =>
        row.id === modalItem.id ? { ...row, stock: row.stock + addQty } : row
      )
    );
    setModalItem(null);
    setAddQty(5);
    showToast("Stock updated.");
  };

  return (

    <PageLayout>
    <div
      className="min-h-screen bg-[#F7F1E1] text-[#17201B] p-4 sm:p-6 lg:p-8"
      style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
    >

         {/* Header section for al componenets  */}
        <Header/>
        {/* ========== */}

      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h1
            className="text-2xl sm:text-[28px] font-normal text-[#17201B]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Stock
          </h1>
        </div>

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="bg-[#0F3D2E] text-[#F7F1E1] px-4 py-3 rounded-[10px] text-[13px] font-medium"
          >
            {toast}
          </div>
        )}

        {/* Three Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)] flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#C8932F]/15 text-[#C8932F] flex items-center justify-center font-bold shrink-0">
              #
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
                Total Products
              </p>
              <p
                className="mt-1 text-2xl text-[#17201B]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {totalProducts}
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)] flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#C8932F]/15 text-[#C8932F] flex items-center justify-center font-bold shrink-0">
              !
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
                Low Stock
              </p>
              <p
                className="mt-1 text-2xl text-[#C8932F]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {lowStockCount}
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)] flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#C8932F]/15 text-[#C8932F] flex items-center justify-center font-bold shrink-0">
              0
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
                Out of Stock
              </p>
              <p
                className="mt-1 text-2xl text-[#A4442E]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {outOfStockCount}
              </p>
            </div>
          </div>
        </div>

        {/* Main Table Card */}
        <section
          aria-label="Inventory stock list"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-5 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)] space-y-5"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search product or category..."
              className="flex-1 min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
            />
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "All" | "Low" | "Out")
              }
              className="min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
            >
              <option value="All">All</option>
              <option value="Low">Low</option>
              <option value="Out">Out</option>
            </select>
          </div>

          {filteredItems.length === 0 ? (
            <p className="py-10 text-center text-[14px] text-[#17201B]/75">
              Everything is well stocked.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[13px]">
                <thead>
                  <tr className="bg-[#0F3D2E] text-[#F7F1E1] text-left">
                    <th className="py-3 px-4 font-semibold rounded-tl-[8px]">Product</th>
                    <th className="py-3 px-4 font-semibold">Category</th>
                    <th className="py-3 px-4 font-semibold text-right">
                      Current Stock
                    </th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right rounded-tr-[8px]">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((row) => {
                    const isOut = row.stock === 0;
                    const isLow = row.stock > 0 && row.stock <= 5;
                    return (
                      <tr
                        key={row.id}
                        className={`border-b border-[#E3DCC6] ${
                          isLow || isOut ? "bg-[#C8932F]/[0.04]" : "bg-[#FFFFFF]"
                        }`}
                      >
                        <td className="py-3.5 px-4 font-medium text-[#17201B]">
                          {row.product}
                        </td>
                        <td className="py-3.5 px-4 text-[12px] text-[#17201B]/65">
                          {row.category}
                        </td>
                        <td
                          className={`py-3.5 px-4 text-right ${
                            isLow || isOut ? "font-bold" : "font-normal"
                          } text-[#17201B]`}
                        >
                          {row.stock}
                        </td>
                        <td className="py-3.5 px-4">
                          {isOut ? (
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#A4442E] text-[#FFFFFF]">
                              Out of stock
                            </span>
                          ) : isLow ? (
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#C8932F]/20 text-[#17201B] border border-[#C8932F]">
                              Low
                            </span>
                          ) : (
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#F7F1E1] text-[#17201B] border border-[#E3DCC6]">
                              In stock
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setModalItem(row);
                              setAddQty(5);
                            }}
                            className="min-h-[36px] px-3 py-1 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[12px] font-bold cursor-pointer"
                          >
                            Add Stock
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {modalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Update Stock"
          className="fixed inset-0 z-50 bg-[#17201B]/45 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-lg">
            <h2
              className="text-xl text-[#17201B] mb-1"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {modalItem.product}
            </h2>
            <p className="text-[13px] text-[#17201B]/70 mb-5">
              Current stock: {modalItem.stock}
            </p>

            <form onSubmit={handleUpdateStock} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                  Quantity to Add
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAddQty((q) => Math.max(1, q - 1))}
                    className="w-11 h-11 rounded-[8px] border border-[#E3DCC6] bg-[#F7F1E1] text-[#17201B] font-bold cursor-pointer"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={1}
                    value={addQty}
                    onChange={(e) =>
                      setAddQty(Math.max(1, parseInt(e.target.value || "1", 10)))
                    }
                    className="flex-1 min-h-[44px] px-3 py-2 text-center bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                  />
                  <button
                    type="button"
                    onClick={() => setAddQty((q) => q + 1)}
                    className="w-11 h-11 rounded-[8px] border border-[#E3DCC6] bg-[#F7F1E1] text-[#17201B] font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalItem(null)}
                  className="min-h-[44px] px-4 py-2 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] text-[14px] font-medium hover:bg-[#F7F1E1] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#17543F] hover:bg-[#0F3D2E] text-[#F7F1E1] text-[16px] font-bold cursor-pointer"
                >
                  Update Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>

     </PageLayout>
  );
};

export default StockPage;