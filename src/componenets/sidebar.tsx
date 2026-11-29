import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

import { MdSpaceDashboard } from "react-icons/md";
import { CiCirclePlus } from "react-icons/ci";
import { AiOutlineProduct } from "react-icons/ai";
import { GrNavigate } from "react-icons/gr";
import { GoStack } from "react-icons/go";
import { FiUsers } from "react-icons/fi";
import { GrNotes } from "react-icons/gr";
import { BsFileEarmarkBarGraph } from "react-icons/bs";
import { CiSettings } from "react-icons/ci";


export type NavItemLabel =
  | "Dashboard"
  | "New Sale"
  | "Products"
  | "Categories"
  | "Stock"
  | "Customers"
  | "Sales History"
  | "Reports"
  | "Settings";

interface SidebarProps {
  onSelectNav?: (item: NavItemLabel) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const NAV_ITEMS: { label: NavItemLabel; href: string }[] = [
  { label: "Dashboard", href: "/" },
  { label: "New Sale", href: "/newSalePage" },
  { label: "Products", href: "/productsPage" },
  { label: "Categories", href: "/categoriesPage" },
  { label: "Stock", href: "/stockPage" },
  { label: "Customers", href: "/customersPage" },
  { label: "Sales History", href: "/salesHistoryPage" },
  { label: "Reports", href: "/reportsPage" },
  { label: "Settings", href: "/settingsPage" },
];

const renderNavIcon = (label: NavItemLabel) => {
  switch (label) {
    case "Dashboard":
      return (
       <MdSpaceDashboard  className="text-2xl"/>
      );
    case "New Sale":
      return (
        <CiCirclePlus   className="text-2xl"/>

      );
    case "Products":
      return (
        <AiOutlineProduct   className="text-2xl"/>
      );
    case "Categories":
      return (
     <GrNavigate  className="text-2xl" />
      );
    case "Stock":
      return (
       <GoStack  className="text-2xl" />
      );
    case "Customers":
      return (
      <FiUsers  className="text-2xl" />

      );
    case "Sales History":
      return (
      <GrNotes   className="text-2xl"/>
      );
    case "Reports":
      return (
      <BsFileEarmarkBarGraph   className="text-2xl"/>
      );
    case "Settings":
      return (
       <CiSettings  className="text-2xl" />
      );
  }
};

export const Sidebar: React.FC<SidebarProps> = ({
  onSelectNav,
  isOpen = false,
  onClose,
}) => {
  const sidebarRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen && onClose) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleClick = (label: NavItemLabel) => {
    if (onSelectNav) {
      onSelectNav(label);
    }
    if (window.innerWidth < 1024 && onClose) {
      onClose();
    }
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-20 lg:hidden bg-[#17201B]/45"
        />
      )}

      <aside
        ref={sidebarRef}
        id="pos-sidebar"
        aria-label="Main Navigation"
        className={`fixed top-14 bottom-0 left-0 z-30 w-[240px] bg-[#0F3D2E] py-5 flex flex-col justify-between overflow-y-auto transition-transform duration-200 ease-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
      >
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              end={item.href === "/"}
              onClick={() => handleClick(item.label)}
              className={({ isActive }) =>
                `flex items-center gap-3 min-h-[44px] px-5 py-2.5 text-[14px] no-underline border-l-[3px] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#17543F] text-[#F7F1E1] font-semibold border-l-[#C8932F]"
                    : "text-[#F7F1E1]/85 font-medium border-l-transparent hover:bg-[#17543F] hover:text-[#F7F1E1]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={isActive ? "text-[#C8932F]" : "text-current"}>
                    {renderNavIcon(item.label)}
                  </span>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="px-5 pt-6 mt-6 border-t border-[#E3DCC6]/15">
          <p className="text-[11px] uppercase tracking-[0.08em] text-[#F7F1E1]/55">
            Register 01
          </p>
          <p className="text-[13px] mt-0.5 flex items-center gap-2 text-[#F7F1E1]">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C8932F]" />
            Counter open &amp; ready
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;