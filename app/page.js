import * as React from "react";
import Box from "@mui/material/Box";
import Link from "next/link";

export default function AppLayout({ children }) {
  return (
    <main>
      {/* Header */}
      <Box component="section" className="border-b border-gray-300 p-5 text-center bg-gray-50">
        <h1 className="text-2xl font-bold text-purple-700">Customer Management</h1>
        
        {/* Navigation */}
        <nav className="mt-3 flex justify-center space-x-6">
          <Link href="/customers" className="text-blue-600 hover:underline">
            Customers
          </Link>
          <Link href="/customers/new" className="text-green-600 hover:underline">
            Add New
          </Link>
        </nav>
      </Box>

      {/* Page Content */}
      <div className="p-6">{children}</div>
    </main>
  );
}
