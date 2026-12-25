"use client";

import sidebarItems from "./sidebar_items";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import api from "@/lib/axios/axios-server";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Sidebar() {
  const pathname = usePathname();
  const router  = useRouter()

  // Stores the currently expanded parent menu
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // Automatically expand the parent of the active child route
  useEffect(() => {
    const activeParent = sidebarItems.find((item) =>
      item.children?.some((child) => child.href === pathname),
    );

    setOpenMenu(activeParent ? activeParent.label : null);
  }, [pathname]);

  // Toggle parent menu
  const handleMenuClick = (label: string) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };
 const handleLogout = async () => {
  try {

    //this api revokes the refresh token from django
    const response = await api.post("/api/backend/admin/logout/");

    // this api will delete the refresh and the access tokens from the browser
    await api.post("/api/auth/logout/");

    //redirect success message
    toast.success(response.data.message);

    router.push("/admin/login");

  } catch (error) {
    toast.error("Unable to logout. Please try again.");
  }
};

  return (
    <div className="fixed inset-0 z-50 pointer-events-none  ">
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          exit={{ x: -300 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="pointer-events-auto w-64 min-h-screen rounded-tr-2xl rounded-br-2xl border border-white bg-gray-200 shadow-xl p-6 flex flex-col justify-between "
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            {/* Sidebar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[var(--primary-text)]">
                Menu
              </h2>
            </div>

            {/* Navigation Items */}
            <ul className="space-y-3 text-white">
              {sidebarItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isOpen = openMenu === item.label;

                const isParentActive =
                  pathname === item.href ||
                  pathname.startsWith(item.href + "/");

                return (
                  <li key={item.href}>
                    {/* Main Menu Item */}
                    <div
                      className={`flex items-center justify-between font-semibold border-b border-gray/20 px-3 py-3 rounded-md text-black transition-colors ${
                        isParentActive
                          ? " text-[var(--primary-text)] bg-[var(--primary-text)]/60"
                          : "hover:bg-[var(--primary-text)]/60"
                      }`}
                    >
                      {hasChildren ? (
                        <button
                          type="button"
                          onClick={() => handleMenuClick(item.label)}
                          className="flex items-center justify-between w-full"
                        >
                          <span>{item.label}</span>

                          {isOpen ? (
                            <FiChevronDown size={18} />
                          ) : (
                            <FiChevronRight size={18} />
                          )}
                        </button>
                      ) : (
                        <Link href={item.href} className="w-full">
                          {item.label}
                        </Link>
                      )}
                    </div>

                    {/* Submenu Items */}
                    <AnimatePresence initial={false}>
                      {hasChildren && isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.25,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden ml-4 mt-2 space-y-2"
                        >
                          {item.children!.map((child) => {
                            const isChildActive = pathname === child.href;

                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className={`block text-sm px-4 py-2 rounded-md transition-colors  ${
                                    isChildActive
                                      ? " text-[var(--primary-text)] font-semibold"
                                      : "text-black hover:bg-[var(--primary-text)]/40 hover:text-white"
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <button onClick={handleLogout} className=" bg-[var(--primary-text)]/60 font-semibold hover:bg-[var(--primary-text)]/80  px-4 py-2 rounded-md cursor-pointer w-full">
              Log out
            </button>
          </div>
        </motion.div>
   
    </div>
  );
}
