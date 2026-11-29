import React, { useState } from "react";
import PageLayout from '../componenets/pageLayout';
import Header from "../componenets/header";
import { Link } from "react-router-dom";

interface ProductRow {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

const INITIAL_PRODUCTS: ProductRow[] = Array.from({ length: 48 }, (_, index) => {
  const num = index + 1;
  const categories = ["Grocery", "Dairy", "Snacks", "Beverages"];
  const cat = categories[index % categories.length];
  const stock = num === 2 || num === 11 ? 0 : num === 1 || num === 4 ? 3 : 10 + (num % 20);
  return {
    id: `p-${num}`,
    name: `Store Item #${num}`,
    category: cat,
    price: 45 + index * 12.5,
    stock,
  };
});

const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

 const ProductsPage: React.FunctionComponent = () => {
  const [products, setProducts] = useState<ProductRow[]>(INITIAL_PRODUCTS);
  const [search, setSearch] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [page, setPage] = useState<number>(1);
  const pageSize = 12;
  const [deleteTarget, setDeleteTarget] = useState<ProductRow | null>(null);

  const filtered = products.filter((item) => {
    const matchesSearch =
      !search.trim() ||
      item.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory =
      categoryFilter === "All" || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
     <PageLayout>
    <div
      className="min-h-screen bg-[#F7F1E1] text-[#17201B] p-4 sm:p-6 lg:p-8"
      style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
    >

        {/* Header section for al componenets  */}
        <Header/>
    {/* ========= */}

      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1
            className="text-2xl sm:text-[28px] font-normal text-[#17201B]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Products
          </h1>

          <Link to="/addProductsPage">
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategoryFilter("All");
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
          >
            Add Product
          </button>
           </Link>

        </div>

        {/* Toolbar */}
        <section
          aria-label="Product filters"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-5 shadow-[0_2px_10px_rgba(23,32,27,0.04)] flex flex-col sm:flex-row gap-4"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Filter by product name..."
            className="flex-1 min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
          />
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
          >
            <option value="All">All Categories</option>
            <option value="Grocery">Grocery</option>
            <option value="Dairy">Dairy</option>
            <option value="Snacks">Snacks</option>
            <option value="Beverages">Beverages</option>
          </select>
        </section>

        {/* Main Table Card */}
        <section
          aria-label="Products table"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-5 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
        >
          {pageRows.length === 0 ? (
            <p
              className="py-12 text-center italic text-[16px] text-[#17201B]/75"
              style={{ fontFamily: "Georgia, serif" }}
            >
              No products found — add your first product.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[13px]">
                <thead>
                  <tr className="bg-[#0F3D2E] text-[#F7F1E1] text-left">
                    <th className="py-3 px-4 font-semibold rounded-tl-[8px]">
                      Product Name
                    </th>
                    <th className="py-3 px-4 font-semibold">Category</th>
                    <th className="py-3 px-4 font-semibold text-right">Price</th>
                    <th className="py-3 px-4 font-semibold text-right">Stock</th>
                    <th className="py-3 px-4 font-semibold text-right rounded-tr-[8px]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((item, idx) => (
                    <tr
                      key={item.id}
                      className={`border-b border-[#E3DCC6] hover:bg-[#C8932F]/[0.06] ${
                        idx % 2 === 1 ? "bg-[#F7F1E1]/30" : "bg-[#FFFFFF]"
                      }`}
                    >
                      <td className="py-3.5 px-4 font-medium text-[#17201B]">
                        {item.name}
                      </td>
                      <td className="py-3.5 px-4 text-[#17201B]/80">
                        {item.category}
                      </td>
                      <td
                        className="py-3.5 px-4 text-right text-[#17201B] whitespace-nowrap"
                        style={{ fontFamily: "Georgia, serif" }}
                      >
                        {formatINR(item.price)}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <span
                          className="mr-2 text-[#17201B]"
                          style={{ fontFamily: "Georgia, serif" }}
                        >
                          {item.stock}
                        </span>
                        {item.stock === 0 && (
                          <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#A4442E] text-[#FFFFFF]">
                            Out
                          </span>
                        )}
                        {item.stock > 0 && item.stock <= 5 && (
                          <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#C8932F]/20 text-[#17201B] border border-[#C8932F]">
                            Low
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                            <Link to="/editProductsPage">
                            <button
                            type="button"
                            aria-label={`Edit ${item.name}`}
                            className="w-8 h-8 rounded-[6px] border border-[#E3DCC6] bg-[#FFFFFF] hover:bg-[#F7F1E1] text-[#17201B] inline-flex items-center justify-center cursor-pointer"
                          >
                            ✎
                          </button>
                            </Link>
                          
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            aria-label={`Delete ${item.name}`}
                            className="w-8 h-8 rounded-[6px] border border-[#E3DCC6] bg-[#FFFFFF] hover:bg-[#F7F1E1] text-[#A4442E] inline-flex items-center justify-center cursor-pointer"
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-[#E3DCC6] flex flex-wrap items-center justify-between gap-4 text-[13px]">
            <span className="text-[#17201B]/75">
              Showing {pageRows.length} of {filtered.length} products
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="min-h-[38px] px-3.5 py-1 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] disabled:opacity-40 hover:bg-[#F7F1E1] cursor-pointer"
              >
                Prev
              </button>
              <span className="px-2 text-[#17201B]">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="min-h-[38px] px-3.5 py-1 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] disabled:opacity-40 hover:bg-[#F7F1E1] cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </section>
      </div>

      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#17201B]/45 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-lg">
            <h2
              className="text-lg text-[#17201B] mb-2"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Delete this product?
            </h2>
            <p className="text-[13px] text-[#17201B]/75 mb-6">
              Remove {deleteTarget.name} from the catalogue?
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="min-h-[44px] px-4 py-2 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] text-[14px] font-medium hover:bg-[#F7F1E1] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#A4442E] text-[#FFFFFF] text-[14px] font-bold cursor-pointer"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
   

    </PageLayout>
  );
};

export default ProductsPage;