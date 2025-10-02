"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CustomersPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/customers", { cache: "no-store" });
    const json = await res.json();
    setRows(json);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm("Delete this customer?")) return;
    await fetch(`/api/customers/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">👥 Customers</h1>
        <Link
          href="/customers/new"
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
        >
          + Add Customer
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : rows.length === 0 ? (
        <div className="text-center py-10 text-gray-500 border rounded-lg">
          No customers yet. Click “Add Customer” to create one.
        </div>
      ) : (
        <div className="grid gap-4">
          {rows.map((c) => (
            <div
              key={c._id}
              className="border rounded-xl shadow-sm p-5 flex items-center justify-between bg-white hover:shadow-md transition"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  <Link href={`/customers/${c._id}`}>{c.name}</Link>
                </h2>
                <p className="text-sm text-gray-500">
                  DOB: {new Date(c.dateOfBirth).toLocaleDateString()} | Member #{c.memberNumber}
                </p>
                <p className="text-sm text-gray-600">Interests: {c.interests}</p>
              </div>
              <div className="flex gap-2">
                <Link
                  href={`/customers/${c._id}/edit`}
                  className="px-3 py-1 text-sm border rounded-lg hover:bg-gray-100"
                >
                  ✏️ Edit
                </Link>
                <button
                  onClick={() => remove(c._id)}
                  className="px-3 py-1 text-sm border border-red-500 text-red-600 rounded-lg hover:bg-red-50"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
