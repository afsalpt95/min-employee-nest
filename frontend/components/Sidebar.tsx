"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  FiMenu,
  FiX,
  FiHome,
  FiUsers,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const menuSections = [
  {
    title: "Main",
    items: [
      { title: "Dashboard", href: "/", icon: FiHome },
      { title: "Employees", href: "/employee", icon: FiUsers },
    ],
  },
];

const Sidebar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false); // mobile
  const [isCollapsed, setIsCollapsed] = useState(false); // desktop shrink

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 z-50 h-screen 
        ${isCollapsed ? "w-20" : "w-64"}
        bg-primary text-white transform transition-all duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/20">
          {!isCollapsed && (
            <span className="text-lg font-semibold">Admin Panel</span>
          )}

          {/* Desktop Collapse Button */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:block text-white"
          >
            {isCollapsed ? (
              <FiChevronRight size={20} />
            ) : (
              <FiChevronLeft size={20} />
            )}
          </button>

          {/* Mobile Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden text-white"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-6">
          {menuSections.map((section) => (
            <div key={section.title}>
              {!isCollapsed && (
                <p className="text-xs uppercase text-white/60 mb-2">
                  {section.title}
                </p>
              )}

              <ul className="space-y-2">
                {section.items.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  const Icon = item.icon;

                  return (
                    <li key={item.title}>
                      <Link
                        href={item.href}
                        onClick={() => isMobile && setIsOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition
                          ${
                            isActive
                              ? "bg-white text-primary font-semibold"
                              : "hover:bg-hover-primary"
                          }`}
                      >
                        <Icon size={20} />

                        {!isCollapsed && <span>{item.title}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* Mobile Open Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-primary text-white p-2 rounded-lg shadow"
      >
        <FiMenu className="cursor-pointer" size={20} />
      </button>
    </>
  );
};

export default Sidebar;
