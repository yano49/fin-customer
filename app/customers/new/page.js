"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewCustomerPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", dateOfBirth: "", memberNumber: "", interests: "" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    // simple client-side validation
    if (!form.name || !form.dateOfBirth || !form.memberNumber || !form.interests) {
      setError("⚠️ Please fill in all fields before submitting.");
      return;
    }

    const res = await fetch("/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        dateOfBirth: new Date(form.dateOfBirth),
        memberNumber: Number(form.memberNumber),
        interests: form.interests,
      }),
    });

    if (res.ok) {
      router.push("/customers"); // go back to customers list
    } else {
      const { message } = await res.json().catch(() => ({ message: "Unknown error" }));
      setError(`❌ Failed to save: ${message}`);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4 text-purple-700">➕ Add New Customer</h1>
      {error && <p className="text-red-600 mb-3">{error}</p>}
      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full border p-2 rounded"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="w-full border p-2 rounded"
          type="date"
          value={form.dateOfBirth}
          onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
        />
        <input
          className="w-full border p-2 rounded"
          type="number"
          placeholder="Member Number"
          value={form.memberNumber}
          onChange={(e) =>
            setForm({ ...form, memberNumber: e.target.value ? Number(e.target.value) : "" })
          }
        />
        <input
          className="w-full border p-2 rounded"
          placeholder="Interests (comma-separated)"
          value={form.interests}
          onChange={(e) => setForm({ ...form, interests: e.target.value })}
        />
        <button
          className="px-4 py-2 bg-purple-700 text-white rounded hover:bg-purple-800 transition"
          type="submit"
        >
          Save
        </button>
      </form>
    </div>
  );
}
