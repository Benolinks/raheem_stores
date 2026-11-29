import { useState } from "react";
import Header from "../componenets/header";
import PageLayout from "../componenets/pageLayout";


const SettingsPage: React.FC = () => {
  const [shopName, setShopName] = useState<string>("Rehman Stores");
  const [address, setAddress] = useState<string>(
    "14 Market Lane, Neighbourhood Quarter, Mumbai 400001"
  );
  const [phone, setPhone] = useState<string>("+91 98201 44510");

  const [gstNumber, setGstNumber] = useState<string>("27AABCR4821K1Z5");
  const [defaultGst, setDefaultGst] = useState<string>("5");

  const [footerMessage, setFooterMessage] = useState<string>(
    "Thank you for shopping with us!"
  );

  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const triggerToast = (message: string) => {
    setToastText(message);
    window.clearTimeout((window as unknown as { __posToast?: number }).__posToast);
    (window as unknown as { __posToast?: number }).__posToast = window.setTimeout(
      () => setToastText(null),
      2600
    );
  };

  return (


    <PageLayout>


   
    <div
      className="min-h-screen bg-[#F7F1E1] text-[#17201B] p-4 sm:p-6 lg:p-8"
      style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
    >
    {/* ============  Header ================ */}
        <Header/>
    {/* ============  Header ================ */}

        
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h1
            className="text-2xl sm:text-[28px] font-normal text-[#17201B]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Settings
          </h1>
        </div>

        {toastText && (
          <div
            role="status"
            aria-live="polite"
            className="bg-[#0F3D2E] text-[#F7F1E1] px-4 py-3 rounded-[10px] text-[13px] font-medium"
          >
            {toastText}
          </div>
        )}

        {/* 1. Shop Details */}
        <section
          aria-labelledby="section-shop-details"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
        >
          <p
            id="section-shop-details"
            className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C8932F] mb-4"
          >
            Shop Details
          </p>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="shop-name"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
              >
                Shop Name
              </label>
              <input
                id="shop-name"
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
              />
            </div>

            <div>
              <label
                htmlFor="shop-address"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
              >
                Address
              </label>
              <textarea
                id="shop-address"
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full p-3 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
              />
            </div>

            <div>
              <label
                htmlFor="shop-phone"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
              >
                Phone
              </label>
              <input
                id="shop-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => triggerToast("Shop details saved.")}
              className="min-h-[44px] px-6 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
            >
              Save
            </button>
          </div>
        </section>

        {/* 2. Tax */}
        <section
          aria-labelledby="section-tax"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
        >
          <p
            id="section-tax"
            className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C8932F] mb-4"
          >
            Tax
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="gst-number"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
              >
                GST Number
              </label>
              <input
                id="gst-number"
                type="text"
                value={gstNumber}
                onChange={(e) => setGstNumber(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
              />
            </div>

            <div>
              <label
                htmlFor="default-gst"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
              >
                Default GST %
              </label>
              <input
                id="default-gst"
                type="number"
                min={0}
                max={28}
                step="0.5"
                value={defaultGst}
                onChange={(e) => setDefaultGst(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => triggerToast("Tax settings saved.")}
              className="min-h-[44px] px-6 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
            >
              Save
            </button>
          </div>
        </section>

        {/* 3. Receipt */}
        <section
          aria-labelledby="section-receipt"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
        >
          <p
            id="section-receipt"
            className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C8932F] mb-4"
          >
            Receipt
          </p>

          <div>
            <label
              htmlFor="receipt-footer"
              className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
            >
              Receipt Footer Message
            </label>
            <textarea
              id="receipt-footer"
              rows={2}
              value={footerMessage}
              onChange={(e) => setFooterMessage(e.target.value)}
              className="w-full p-3 bg-[#FFFFFF] border border-[#E3DCC6] rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25"
            />
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => triggerToast("Receipt settings saved.")}
              className="min-h-[44px] px-6 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
            >
              Save
            </button>
          </div>
        </section>

        {/* 4. Appearance */}
        <section
          aria-labelledby="section-appearance"
          className="bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
        >
          <p
            id="section-appearance"
            className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C8932F] mb-4"
          >
            Appearance
          </p>

          <div className="flex items-center justify-between gap-4 min-h-[44px]">
            <span className="text-[14px] font-medium text-[#17201B]">Dark Mode</span>
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              aria-label="Dark Mode"
              onClick={() => setDarkMode((prev) => !prev)}
              className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer border ${
                darkMode
                  ? "bg-[#C8932F] border-[#C8932F]"
                  : "bg-[#F7F1E1] border-[#E3DCC6]"
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-[#FFFFFF] border border-[#E3DCC6] transition-transform ${
                  darkMode ? "translate-x-6" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => triggerToast("Appearance settings saved.")}
              className="min-h-[44px] px-6 py-2 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold transition-colors cursor-pointer"
            >
              Save
            </button>
          </div>
        </section>
      </div>
    </div>
     </PageLayout>
  );
};

export default SettingsPage;