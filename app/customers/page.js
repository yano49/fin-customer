"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCustomers() {
      try {
        const res = await fetch("/api/customers");
        const data = await res.json();
        setCustomers(data);
      } catch (err) {
        console.error("Failed to fetch customers", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCustomers();
  }, []);

  if (loading) return <p className="text-center mt-10">⏳ Loading customers...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-purple-700 mb-4">👥 Customers</h1>
      <Link
        href="/customers/new"
        className="inline-block mb-4 px-4 py-2 bg-purple-700 text-white rounded hover:bg-purple-800"
      >
        ➕ Add New Customer
      </Link>

      {customers.length === 0 ? (
        <p className="text-gray-600">No customers found.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300 shadow-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Name</th>
              <th className="border p-2">Date of Birth</th>
              <th className="border p-2">Member Number</th>
              <th className="border p-2">Interests</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c._id} className="hover:bg-gray-50">
                <td className="border p-2">{c.name}</td>
                <td className="border p-2">
                  {new Date(c.dateOfBirth).toLocaleDateString()}
                </td>
                <td className="border p-2">{c.memberNumber}</td>
                <td className="border p-2">{c.interests}</td>
                <td className="border p-2 text-center">
                  <Link
                    href={`/customers/${c._id}`}
                    className="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                  >
                    View
                  </Link>
                  <Link
                    href={`/customers/${c._id}/edit`}
                    className="ml-2 px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
