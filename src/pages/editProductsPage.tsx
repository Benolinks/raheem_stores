import { useNavigate } from "react-router-dom";
import PageLayout from "../componenets/pageLayout";
 import Header from "../componenets/header";

const EditProductsPage = () => {
  const navigate = useNavigate();

  return (
    <PageLayout>
      <div
        className="min-h-screen text-[#17201B]"
        style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
      >
         {/* Header section for al componenets  */}
        <Header/>
        {/* ========== */}
        <div className="mx-auto max-w-3xl space-y-6">
          <div>
            <p className="text-[12px] text-[#17201B]/65">Home / Products / Edit Product</p>
            <h1
              className="mt-1 text-2xl font-normal text-[#17201B] sm:text-[28px]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Edit Product
            </h1>
          </div>

          <section
            aria-label="Edit Product"
            className="mx-auto max-w-[560px] rounded-[10px] border border-[#E3DCC6] bg-white p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)] sm:p-8"
          >
            <form onSubmit={(event) => event.preventDefault()} className="space-y-5">
              <div>
                <label htmlFor="prod-name" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em]">
                  Product Name
                </label>
                <input id="prod-name" name="name" type="text" className="w-full min-h-[44px] rounded-[8px] border border-[#E3DCC6] bg-white px-3 py-2 text-[14px] focus:border-[#C8932F] focus:outline-none focus:ring-2 focus:ring-[#C8932F]/25" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="prod-price" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em]">
                    Selling Price
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-[14px]" style={{ fontFamily: "Georgia, serif" }}>₹</span>
                    <input id="prod-price" name="price" type="number" step="0.01" min="0" className="w-full min-h-[44px] rounded-[8px] border border-[#E3DCC6] bg-white py-2 pl-7 pr-3 text-[14px] focus:border-[#C8932F] focus:outline-none focus:ring-2 focus:ring-[#C8932F]/25" />
                  </div>
                  <p className="mt-1 text-[12px] text-[#17201B]/65">Selling price in ₹.</p>
                </div>

                <div>
                  <label htmlFor="prod-stock" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em]">
                    Stock Quantity
                  </label>
                  <input id="prod-stock" name="stockQty" type="number" min="0" className="w-full min-h-[44px] rounded-[8px] border border-[#E3DCC6] bg-white px-3 py-2 text-[14px] focus:border-[#C8932F] focus:outline-none focus:ring-2 focus:ring-[#C8932F]/25" />
                </div>
              </div>

              <div>
                <label htmlFor="prod-category" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em]">
                  Category
                </label>
                <select id="prod-category" name="category" className="w-full min-h-[44px] rounded-[8px] border border-[#E3DCC6] bg-white px-3 py-2 text-[14px] focus:border-[#C8932F] focus:outline-none focus:ring-2 focus:ring-[#C8932F]/25">
                  <option value="">Select category</option>
                  <option value="Grocery">Grocery</option>
                  <option value="Dairy">Dairy</option>
                  <option value="Snacks">Snacks</option>
                  <option value="Beverages">Beverages</option>
                </select>
              </div>

              <div>
                <label htmlFor="prod-sku" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em]">
                  Barcode / SKU (Optional)
                </label>
                <input id="prod-sku" name="sku" type="text" className="w-full min-h-[44px] rounded-[8px] border border-[#E3DCC6] bg-white px-3 py-2 text-[14px] focus:border-[#C8932F] focus:outline-none focus:ring-2 focus:ring-[#C8932F]/25" />
              </div>

              <div>
                <label htmlFor="prod-desc" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em]">
                  Description (Optional)
                </label>
                <textarea id="prod-desc" name="description" rows={3} className="w-full rounded-[8px] border border-[#E3DCC6] bg-white p-3 text-[14px] focus:border-[#C8932F] focus:outline-none focus:ring-2 focus:ring-[#C8932F]/25" />
              </div>

              <div className="flex items-center justify-between gap-4 pt-3">
                <button type="submit" className="min-h-[44px] cursor-pointer rounded-[8px] bg-[#0F3D2E] px-6 py-2.5 text-[16px] font-bold text-[#F7F1E1] transition-colors hover:bg-[#17543F]">
                  Save Product
                </button>
                <button type="button" onClick={() => navigate("/productsPage")} className="min-h-[44px] cursor-pointer rounded-[8px] border border-[#E3DCC6] bg-white px-5 py-2.5 text-[14px] font-medium text-[#17201B] transition-colors hover:bg-[#F7F1E1]">
                  Cancel
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </PageLayout>
  );
};

export default EditProductsPage;
