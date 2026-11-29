import { useState, type ReactNode } from "react";
import { FiSidebar } from "react-icons/fi";
import Sidebar from "./sidebar";

interface PageLayoutProps {
  children: ReactNode;
}

const PageLayout = ({ children }: PageLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F1E1] text-[#17201B] ">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <button
        type="button"
        aria-label="Toggle navigation menu"
        aria-expanded={sidebarOpen}
        aria-controls="pos-sidebar"
        onClick={() => setSidebarOpen((open) => !open)}
        className="fixed left-4 top-2 z-50 inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#F7F1E1] hover:bg-[#17543F] focus:outline-none focus:ring-2 focus:ring-[#C8932F] lg:hidden "
        style={{ backgroundColor: "#17201B" }}
      >
        <FiSidebar size={22} aria-hidden="true" 
        
        />
      </button>

      <main className="min-h-screen pt-14 lg:pl-[240px]">
        <div className="min-h-[calc(100vh-3.5rem)] px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default PageLayout;
