import React, { useEffect, useRef, useState } from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";


interface HeaderProps {
  shopName?: string;
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

const Header: React.FunctionComponent<HeaderProps> = ({
  shopName = "Raheem Stores",
  isSidebarOpen = false,
  onToggleSidebar,
}) => {
  const [internalOpen, setInternalOpen] = useState<boolean>(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  const openState = onToggleSidebar ? isSidebarOpen : internalOpen;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && !onToggleSidebar) {
        setInternalOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [onToggleSidebar]);

  const handleToggle = () => {
    if (onToggleSidebar) {
      onToggleSidebar();
    } else {
      setInternalOpen((prev) => !prev);
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 h-[56px] bg-[#0F3D2E] border-b border-[#E3DCC6]/15 flex items-center justify-between px-4 lg:px-6"
      style={{
        fontFamily: "Inter, 'Segoe UI', system-ui, -apple-system, sans-serif",
        fontSize: "14px",
      }}
    >
      {/* Left: Mobile Menu Button + Brass Georgia Wordmark */}
      <div className="flex items-center gap-3">
        <button
          ref={menuBtnRef}
          type="button"
          onClick={handleToggle}
          aria-label="Toggle navigation menu"
          aria-expanded={openState}
          aria-controls="pos-sidebar"
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 -ml-2 rounded-lg text-[#F7F1E1] hover:bg-[#17543F] focus:outline-none focus:ring-2 focus:ring-[#C8932F] cursor-pointer"
        >
      
        </button>

        <Link
          to="/"
          className="text-[28px] xl:text-[32px] tracking-[-0.01em] no-underline select-none text-[#C8932F] mx-9"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          {shopName}
           </Link>
      </div>

      {/* Right: User Name + Role Badge */}
      <div className="flex items-center gap-3">
        <span className="hidden sm:inline text-[13px] font-medium text-[#F7F1E1] mx-6 ">
          <FaRegUserCircle 
          className="text-3xl text-[#C8932F]"
          />
        </span>
       
      </div>
    </header>
  );
};

export default Header;