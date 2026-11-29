import React, { useEffect, useRef, useState } from "react";
import PageLayout from "../componenets/pageLayout";
import Header from "../componenets/header";
import { LuBadgeX } from "react-icons/lu";
import { FaPenAlt } from "react-icons/fa";
import { TiTickOutline } from "react-icons/ti";

interface CategoryRow {
  id: string;
  name: string;
  productsCount: number;
}

const INITIAL_CATEGORIES: CategoryRow[] = [
  { id: "cat-1", name: "Grocery", productsCount: 18 },
  { id: "cat-2", name: "Dairy", productsCount: 9 },
  { id: "cat-3", name: "Snacks", productsCount: 12 },
  { id: "cat-4", name: "Beverages", productsCount: 9 },
];

 const CategoriesPage: React.FunctionComponent = () => {
  const [categories, setCategories] = useState<CategoryRow[]>(INITIAL_CATEGORIES);
  const [newName, setNewName] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>("");
  const [deleteTarget, setDeleteTarget] = useState<CategoryRow | null>(null);

  const addInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    addInputRef.current?.focus();
  }, []);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      setErrorMsg("Category name is required.");
      return;
    }
    if (
      categories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())
    ) {
      setErrorMsg("That category already exists.");
      return;
    }
    setCategories((prev) => [
      ...prev,
      { id: `cat-${Date.now()}`, name: trimmed, productsCount: 0 },
    ]);
    setNewName("");
    setErrorMsg(null);
  };

  const handleSaveInline = (id: string) => {
    const trimmed = editingText.trim();
    if (!trimmed) return;
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, name: trimmed } : c))
    );
    setEditingId(null);
    setEditingText("");
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id));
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
        {/* ========== */}
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1
            className="text-2xl sm:text-[28px] font-normal text-[#17201B]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Categories
          </h1>
          <button
            type="button"
            onClick={() => addInputRef.current?.focus()}
            className="min-h-[44px] px-5 py-2.5 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
          >
            Add Category
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Card: Add New Category */}
          <section
            aria-label="Add New Category"
            className="lg:col-span-5 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
          >
            <h2 className="text-[16px] font-semibold text-[#17201B] mb-4">
              Add New Category
            </h2>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label
                  htmlFor="category-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
                >
                  Category Name
                </label>
                <input
                  ref={addInputRef}
                  id="category-name"
                  type="text"
                  value={newName}
                  onChange={(e) => {
                    setNewName(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Category name"
                  className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                />
                <p className="mt-1.5 text-[12px] text-[#17201B]/65">
                  e.g. Grocery, Snacks, Dairy.
                </p>
                {errorMsg && (
                  <p className="mt-1.5 text-[12px] text-[#A4442E]">{errorMsg}</p>
                )}
              </div>

              <button
                type="submit"
                className="min-h-[44px] px-5 py-2.5 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
              >
                Add Category
              </button>
            </form>
          </section>

          {/* Right Card: Categories Table */}
          <section
            aria-label="Categories list"
            className="lg:col-span-7 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
          >
            {categories.length === 0 ? (
              <p
                className="py-10 text-center italic text-[16px] text-[#17201B]/75"
                style={{ fontFamily: "Georgia, serif" }}
              >
                No categories yet — add your first one.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-[#0F3D2E] text-[#F7F1E1] text-left">
                      <th className="py-3 px-4 font-semibold rounded-tl-[8px]">
                        Category Name
                      </th>
                      <th className="py-3 px-4 font-semibold text-right">
                        Products Count
                      </th>
                      <th className="py-3 px-4 font-semibold text-right rounded-tr-[8px]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((cat) => (
                      <tr
                        key={cat.id}
                        className="border-b border-[#E3DCC6] hover:bg-[#C8932F]/[0.05]"
                      >
                        <td className="py-3.5 px-4 font-medium text-[#17201B]">
                          {editingId === cat.id ? (
                            <input
                              type="text"
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  handleSaveInline(cat.id);
                                }
                                if (e.key === "Escape") {
                                  setEditingId(null);
                                }
                              }}
                              className="w-full min-h-[36px] px-2.5 py-1 bg-[#FFFFFF] border border-[#C8932F] rounded-[6px] text-[13px] focus:outline-none"
                            />
                          ) : (
                            cat.name
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right text-[#17201B]">
                          {cat.productsCount}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          {editingId === cat.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleSaveInline(cat.id)}
                                aria-label="Save category name"
                                className="w-8 h-8 rounded-[6px] bg-[#17543F] text-[#F7F1E1] font-bold inline-flex items-center justify-center cursor-pointer"
                              >
                                <TiTickOutline />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                aria-label="Cancel edit"
                                className="w-8 h-8 rounded-[6px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] inline-flex items-center justify-center cursor-pointer"
                              >
                                <LuBadgeX />
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingId(cat.id);
                                  setEditingText(cat.name);
                                }}
                                aria-label={`Edit ${cat.name}`}
                                className="w-8 h-8 rounded-[6px] border border-[#E3DCC6] bg-[#FFFFFF] hover:bg-[#F7F1E1] text-[#17201B] inline-flex items-center justify-center cursor-pointer"
                              >
                              <FaPenAlt />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(cat)}
                                aria-label={`Delete ${cat.name}`}
                                className="w-8 h-8 rounded-[6px] border border-[#E3DCC6] bg-[#FFFFFF] hover:bg-[#F7F1E1] text-[#A4442E] inline-flex items-center justify-center cursor-pointer"
                              >
                                🗑
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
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
              Delete this category?
            </h2>
            <p className="text-[13px] text-[#17201B]/75 mb-6">
              Remove &ldquo;{deleteTarget.name}&rdquo; from Rehman Stores?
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

export default CategoriesPage;