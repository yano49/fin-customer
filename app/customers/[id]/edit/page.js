"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function CustomerForm({ params, isEdit = false }) {
  const router = useRouter();
  const [loading, setLoading] = useState(isEdit);
  const [form, setForm] = useState({
    name: "",
    dateOfBirth: "",
    memberNumber: "",
    interests: "",
  });

  // If editing, load existing customer
  useEffect(() => {
    if (isEdit) {
      (async () => {
        const res = await fetch(`/api/customers/${params.id}`, { cache: "no-store" });
        const c = await res.json();
        setForm({
          name: c.name,
          dateOfBirth: c.dateOfBirth
            ? new Date(c.dateOfBirth).toISOString().slice(0, 10)
            : "",
          memberNumber: String(c.memberNumber ?? ""),
          interests: c.interests ?? "",
        });
        setLoading(false);
      })();
    }
  }, [isEdit, params?.id]);

  const submit = async (e) => {
    e.preventDefault();
    const method = isEdit ? "PUT" : "POST";
    const url = isEdit ? `/api/customers/${params.id}` : "/api/customers";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        dateOfBirth: new Date(form.dateOfBirth),
        memberNumber: Number(form.memberNumber),
        interests: form.interests,
      }),
    });

    router.push("/customers");
  };

  if (loading) return <div className="p-6 text-gray-500">Loading...</div>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-xl">
      <h1 className="text-2xl font-semibold mb-6">
        {isEdit ? "Edit Customer" : "Add Customer"}
      </h1>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Name</label>
          <input
            className="w-full border rounded-lg p-2"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">Date of Birth</label>
          <input
            type="date"
            className="w-full border rounded-lg p-2"
            value={form.dateOfBirth}
            onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">Member Number</label>
          <input
            className="w-full border rounded-lg p-2"
            inputMode="numeric"
            value={form.memberNumber}
            onChange={(e) => setForm({ ...form, memberNumber: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">Interests</label>
          <input
            className="w-full border rounded-lg p-2"
            value={form.interests}
            onChange={(e) => setForm({ ...form, interests: e.target.value })}
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          {isEdit ? "Save Changes" : "Create"}
        </button>
      </form>
    </div>
  );
}
