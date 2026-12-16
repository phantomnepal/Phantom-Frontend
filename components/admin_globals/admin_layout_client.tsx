"use client";

import { useState } from "react";
import Sidebar from "./sidebar/sidebar";

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mt-10">
      <Sidebar />

      <main>{children}</main>
    </div>
  );
}
