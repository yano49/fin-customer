"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export default function CustomerDetail() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCustomer() {
      const res = await fetch(`/api/customers/${id}`);
      const data = await res.json();
      setCustomer(data);
      setLoading(false);
    }
    fetchCustomer();
  }, [id]);

  if (loading) return <p className="p-6 text-gray-500">Loading...</p>;
  if (!customer || customer.error)
    return <p className="p-6 text-red-500">❌ Customer not found</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-purple-700">
        {customer.name}
      </h1>

      <div className="space-y-2 text-gray-700">
        <p>
          <b>Date of Birth:</b>{" "}
          {new Date(customer.dateOfBirth).toLocaleDateString()}
        </p>
        <p>
          <b>Member Number:</b> {customer.memberNumber}
        </p>
        <p>
          <b>Interests:</b> {customer.interests}
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        <Link
          href="/customers"
          className="px-3 py-2 border rounded-lg hover:bg-gray-100"
        >
          ⬅ Back
        </Link>
        <Link
          href={`/customers/${customer._id}/edit`}
          className="px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          ✏️ Edit
        </Link>
      </div>
    </div>
  );
}
