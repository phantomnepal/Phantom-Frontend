"use client";

import { useState } from "react";
import Sidebar from "./sidebar/sidebar";

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {


  return (
    <div className="flex">
     
        <Sidebar />
 

      <main>
        {children}
      </main>
    </div>
  );
}