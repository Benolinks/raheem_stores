import { useEffect, useRef, useState } from "react";
import Header from "../componenets/header";
import PageLayout from "../componenets/pageLayout";


interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  udhaarBalance: number;
  lastVisit: string;
}

const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: "c1",
    name: "Farhan Siddiqui",
    phone: "+91 98201 11223",
    udhaarBalance: 850.0,
    lastVisit: "2026-11-27",
  },
  {
    id: "c2",
    name: "Amina Begum",
    phone: "+91 98201 44556",
    udhaarBalance: 1420.0,
    lastVisit: "2026-11-27",
  },
  {
    id: "c3",
    name: "Tariq Mahmood",
    phone: "+91 98201 77889",
    udhaarBalance: 0.0,
    lastVisit: "2026-11-26",
  },
  {
    id: "c4",
    name: "Nadia Qureshi",
    phone: "+91 98201 99001",
    udhaarBalance: 930.0,
    lastVisit: "2026-11-24",
  },
];

const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const CustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<CustomerRecord[]>(INITIAL_CUSTOMERS);
  const [search, setSearch] = useState<string>("");
  const [isAddOpen, setIsAddOpen] = useState<boolean>(false);
  const [newName, setNewName] = useState<string>("");
  const [newPhone, setNewPhone] = useState<string>("");
  const [settleTarget, setSettleTarget] = useState<CustomerRecord | null>(null);
  const [settleAmount, setSettleAmount] = useState<string>("");
  const [toast, setToast] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isAddOpen) {
      nameInputRef.current?.focus();
    }
  }, [isAddOpen]);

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
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      c.phone.includes(search.trim())
  );

  const totalUdhaar = customers.reduce((sum, c) => sum + c.udhaarBalance, 0);

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;
    const created: CustomerRecord = {
      id: `c-${Date.now()}`,
      name: newName.trim(),
      phone: newPhone.trim(),
      udhaarBalance: 0,
      lastVisit: "2026-11-27",
    };
    setCustomers((prev) => [created, ...prev]);
    setNewName("");
    setNewPhone("");
    setIsAddOpen(false);
    showToast("Customer added.");
  };

  const handleSettleUdhaar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settleTarget) return;
    const parsed = parseFloat(settleAmount);
    if (Number.isNaN(parsed) || parsed <= 0) return;
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === settleTarget.id
          ? {
              ...c,
              udhaarBalance: Math.max(0, Number((c.udhaarBalance - parsed).toFixed(2))),
              lastVisit: "2026-11-27",
            }
          : c
      )
    );
    setSettleTarget(null);
    setSettleAmount("");
    showToast("Udhaar updated.");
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
            Customers
          </h1>
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="min-h-[44px] px-5 py-2.5 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
          >
            Add Customer
          </button>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
              Total Customers
            </p>
            <p
              className="mt-2 text-2xl text-[#17201B]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {customers.length}
            </p>
          </div>
          <div className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-[0_2px_10px_rgba(23,32,27,0.04)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B]/70">
              Udhaar Outstanding
            </p>
            <p
              className="mt-2 text-2xl text-[#17201B]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {formatINR(totalUdhaar)}
            </p>
          </div>
        </div>

        <section
          aria-label="Customer ledger"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-5 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)] space-y-5"
        >
          <div className="max-w-sm">
            <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
              Search Customer
            </label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Name or phone..."
              className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[#0F3D2E] text-[#F7F1E1] text-left">
                  <th className="py-3 px-4 font-semibold rounded-tl-[8px]">Customer</th>
                  <th className="py-3 px-4 font-semibold">Phone</th>
                  <th className="py-3 px-4 font-semibold">Last Visit</th>
                  <th className="py-3 px-4 font-semibold text-right">Udhaar Due</th>
                  <th className="py-3 px-4 font-semibold text-right rounded-tr-[8px]">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-b border-[#E3DCC6] hover:bg-[#C8932F]/[0.05]"
                  >
                    <td className="py-3.5 px-4 font-medium text-[#17201B]">
                      {customer.name}
                    </td>
                    <td className="py-3.5 px-4 text-[#17201B]/80">{customer.phone}</td>
                    <td className="py-3.5 px-4 text-[#17201B]/80">
                      {customer.lastVisit}
                    </td>
                    <td
                      className="py-3.5 px-4 text-right text-[#17201B] whitespace-nowrap"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      {formatINR(customer.udhaarBalance)}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        disabled={customer.udhaarBalance <= 0}
                        onClick={() => {
                          setSettleTarget(customer);
                          setSettleAmount(customer.udhaarBalance.toFixed(2));
                        }}
                        className="min-h-[36px] px-3 py-1 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] hover:bg-[#F7F1E1] disabled:opacity-40 text-[12px] font-medium text-[#17201B] cursor-pointer"
                      >
                        Record Payment
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {isAddOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add Customer"
          className="fixed inset-0 z-50 bg-[#17201B]/45 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-lg">
            <h2
              className="text-xl text-[#17201B] mb-5"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Add Customer
            </h2>
            <form onSubmit={handleAddCustomer} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                  Customer Name
                </label>
                <input
                  ref={nameInputRef}
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                />
              </div>
              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="min-h-[44px] px-4 py-2 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] text-[14px] font-medium hover:bg-[#F7F1E1] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold cursor-pointer"
                >
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {settleTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Record Udhaar Payment"
          className="fixed inset-0 z-50 bg-[#17201B]/45 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 shadow-lg">
            <h2
              className="text-lg text-[#17201B] mb-1"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {settleTarget.name}
            </h2>
            <p className="text-[13px] text-[#17201B]/75 mb-4">
              Pending Udhaar:{" "}
              <span style={{ fontFamily: "Georgia, serif" }}>
                {formatINR(settleTarget.udhaarBalance)}
              </span>
            </p>
            <form onSubmit={handleSettleUdhaar} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5">
                  Received Amount (₹)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  max={settleTarget.udhaarBalance}
                  required
                  value={settleAmount}
                  onChange={(e) => setSettleAmount(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSettleTarget(null)}
                  className="min-h-[44px] px-4 py-2 rounded-[8px] border border-[#E3DCC6] bg-[#FFFFFF] text-[#17201B] text-[14px] font-medium hover:bg-[#F7F1E1] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[14px] font-bold cursor-pointer"
                >
                  Update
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

export default CustomersPage;