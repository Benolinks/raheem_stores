import { useEffect, useRef, useState } from "react";
import Header from "../componenets/header";
import PageLayout from "../componenets/pageLayout";
import { CiSearch } from "react-icons/ci";

interface PosProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

interface CartRow {
  product: PosProduct;
  qty: number;
}

type PaymentType = "Cash" | "UPI" | "Card" | "Udhaar";

const PRODUCTS: PosProduct[] = [
  { id: "1", name: "Tata Tea Gold 500g", category: "Grocery", price: 245.0, stock: 3 },
  { id: "2", name: "Amul Pure Ghee 500ml", category: "Dairy", price: 380.0, stock: 8 },
  { id: "3", name: "Basmati Rice 5kg", category: "Grocery", price: 420.0, stock: 14 },
  { id: "4", name: "Marie Gold Biscuits", category: "Snacks", price: 25.0, stock: 12 },
  { id: "5", name: "Sunflower Oil 1L", category: "Grocery", price: 175.0, stock: 9 },
  { id: "6", name: "Fresh Paneer 200g", category: "Dairy", price: 90.0, stock: 6 },
];

const CATEGORIES = ["All", "Grocery", "Dairy", "Snacks"];

const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

 const NewSalePage: React.FunctionComponent = () => {
  const [query, setQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [cart, setCart] = useState<CartRow[]>([]);
  const [discountPct, setDiscountPct] = useState<string>("0");
  const [gstPct, setGstPct] = useState<string>("5");
  const [payment, setPayment] = useState<PaymentType>("Cash");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [toast, setToast] = useState<string | null>(null);
  const [toastType, setToastType] = useState<"info" | "error">("info");

  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string, type: "info" | "error") => {
    setToast(msg);
    setToastType(type);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  };

  const visibleProducts = PRODUCTS.filter((p) => {
    const matchesCat =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      !query.trim() || p.name.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (product: PosProduct) => {
    const existing = cart.find((c) => c.product.id === product.id);
    const currentQty = existing ? existing.qty : 0;
    if (currentQty + 1 > product.stock) {
      showToast(`Only ${product.stock} in stock.`, "error");
      return;
    }
    if (existing) {
      setCart((prev) =>
        prev.map((c) =>
          c.product.id === product.id ? { ...c, qty: c.qty + 1 } : c
        )
      );
    } else {
      setCart((prev) => [...prev, { product, qty: 1 }]);
    }
  };

  const updateQty = (productId: string, delta: number) => {
    const row = cart.find((c) => c.product.id === productId);
    if (!row) return;
    const nextQty = row.qty + delta;
    if (nextQty > row.product.stock) {
      showToast(`Only ${row.product.stock} in stock.`, "error");
      return;
    }
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((c) => c.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((c) => (c.product.id === productId ? { ...c, qty: nextQty } : c))
    );
  };

  const removeRow = (productId: string) => {
    setCart((prev) => prev.filter((c) => c.product.id !== productId));
  };

  const subtotal = cart.reduce((sum, r) => sum + r.product.price * r.qty, 0);
  const discRate = Math.max(0, parseFloat(discountPct) || 0);
  const taxRate = Math.max(0, parseFloat(gstPct) || 0);
  const discounted = subtotal - (subtotal * discRate) / 100;
  const total = discounted + (discounted * taxRate) / 100;

  const handleCompleteSale = () => {
    if (cart.length === 0) return;
    if (payment === "Udhaar" && (!customerName.trim() || !customerPhone.trim())) {
      showToast("Customer name and phone required for Udhaar.", "error");
      return;
    }
    setCart([]);
    setCustomerName("");
    setCustomerPhone("");
    showToast("Bill saved. Stock updated.", "info");
  };

  return (

    <PageLayout>

  
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#17201B] p-4 sm:p-6"
      style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
    >

      {/* Header section for al componenets  */}
        <Header/>
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-[8px] text-[13px] font-medium shadow-md ${
            toastType === "error"
              ? "bg-[#A4442E] text-[#FFFFFF]"
              : "bg-[#0F3D2E] text-[#F7F1E1]"
          }`}
        >
          {toast}
        </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 60% (7 cols) Product Area */}
        <section aria-label="Products catalog" className="lg:col-span-7 space-y-4">
          <h1
            className="text-2xl sm:text-[28px] font-normal text-[#17201B]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            New Sale
          </h1>

          {/* Search Bar */}
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#17201B]/60 cursor-pointer"
              onClick={()=>{
                alert("welcome")
              }}
            >
              <CiSearch  className="text-2xl"/>
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="     Search products..."
              className="w-full min-h-[48px] pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
            />
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0F3D2E] text-[#F7F1E1] border border-[#0F3D2E]"
                      : "bg-[#FFFFFF] text-[#17201B] border border-[#E3DCC6] hover:bg-[#F7F1E1]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-1">
            {visibleProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => addToCart(product)}
                className="text-left bg-[#FFFFFF] border border-[#E3DCC6] hover:border-[#C8932F] rounded-[10px] p-4 shadow-[0_2px_8px_rgba(23,32,27,0.03)] flex flex-col justify-between gap-2 cursor-pointer transition-colors"
              >
                <span className="font-medium text-[#17201B]">{product.name}</span>
                <div className="flex items-baseline justify-between gap-2 pt-2">
                  <span
                    className="text-[16px] text-[#17201B]"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    {formatINR(product.price)}
                  </span>
                  <span className="text-[12px] text-[#17201B]/60">
                    {product.stock} left
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Right 40% (5 cols) Cart Panel */}
        <aside
          aria-label="Current bill cart"
          className="lg:col-span-5 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)] flex flex-col justify-between space-y-5"
        >
          <div className="space-y-3">
            <h2 className="text-[16px] font-semibold text-[#17201B]">Current Bill</h2>

            {cart.length === 0 ? (
              <p className="py-8 text-center text-[13px] text-[#17201B]/65">
                Tap a product card to start a bill.
              </p>
            ) : (
              <div className="space-y-3">
                {cart.map((row) => (
                  <div
                    key={row.product.id}
                    className="flex items-center justify-between gap-2 pb-3 border-b border-[#E3DCC6]/70"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-medium text-[#17201B] truncate">
                        {row.product.name}
                      </p>
                      <div className="mt-1 inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQty(row.product.id, -1)}
                          className="w-7 h-7 rounded-[6px] border border-[#E3DCC6] bg-[#F7F1E1] text-[#17201B] font-bold cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-1.5 text-[13px]">{row.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(row.product.id, 1)}
                          className="w-7 h-7 rounded-[6px] border border-[#E3DCC6] bg-[#F7F1E1] text-[#17201B] font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <span
                      className="text-[13px] text-[#17201B] whitespace-nowrap"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      {formatINR(row.product.price * row.qty)}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeRow(row.product.id)}
                      aria-label={`Remove ${row.product.name}`}
                      className="w-7 h-7 text-[#17201B]/65 hover:text-[#A4442E] cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <hr className="border-0 border-t border-dashed border-[#E3DCC6]" />

          {/* Bill Summary */}
          <div className="space-y-3 text-[13px]">
            <div className="flex justify-between items-center">
              <span className="text-[#17201B]/75">Subtotal</span>
              <span style={{ fontFamily: "Georgia, serif" }}>
                {formatINR(subtotal)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1">
                  Discount %
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={discountPct}
                  onChange={(e) => setDiscountPct(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 border border-[#E3DCC6] rounded-[8px] text-[13px] focus:outline-none focus:border-[#C8932F]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1">
                  GST %
                </label>
                <input
                  type="number"
                  min={0}
                  max={28}
                  value={gstPct}
                  onChange={(e) => setGstPct(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 border border-[#E3DCC6] rounded-[8px] text-[13px] focus:outline-none focus:border-[#C8932F]"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-between items-baseline">
              <span className="font-semibold text-[#17201B]">Total</span>
              <span
                className="text-2xl text-[#C8932F]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {formatINR(total)}
              </span>
            </div>
          </div>

          {/* Segmented Payment Control */}
          <div className="grid grid-cols-4 gap-1.5 bg-[#F7F1E1] p-1 rounded-[8px] border border-[#E3DCC6]">
            {(["Cash", "UPI", "Card", "Udhaar"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPayment(mode)}
                className={`min-h-[38px] rounded-[6px] text-[12px] font-semibold cursor-pointer ${
                  payment === mode
                    ? "bg-[#0F3D2E] text-[#F7F1E1]"
                    : "text-[#17201B] hover:bg-[#FFFFFF]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Customer Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1">
                Customer Name{payment === "Udhaar" ? " *" : ""}
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Optional"
                className="w-full min-h-[40px] px-3 py-1.5 border border-[#E3DCC6] rounded-[8px] text-[13px] focus:outline-none focus:border-[#C8932F]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1">
                Phone{payment === "Udhaar" ? " *" : ""}
              </label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Optional"
                className="w-full min-h-[40px] px-3 py-1.5 border border-[#E3DCC6] rounded-[8px] text-[13px] focus:outline-none focus:border-[#C8932F]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleCompleteSale}
            className="w-full min-h-[50px] py-3 rounded-[8px] bg-[#C8932F] text-[#0F3D2E] text-[18px] font-bold hover:opacity-95 cursor-pointer"
          >
            Complete Sale
          </button>
        </aside>
      </div>
    </div>
      </PageLayout>
  );
};

export default NewSalePage;