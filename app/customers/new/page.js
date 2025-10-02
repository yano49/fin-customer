"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewCustomerPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name:"", dateOfBirth:"", memberNumber:"", interests:"" });

  const submit = async (e) => {
    e.preventDefault();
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
    if (res.ok) router.push("/customers");
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Add Customer</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border p-2" placeholder="Name"
          value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <input className="w-full border p-2" type="date"
          value={form.dateOfBirth} onChange={e=>setForm({...form,dateOfBirth:e.target.value})}/>
        <input className="w-full border p-2" placeholder="Member Number" inputMode="numeric"
          value={form.memberNumber} onChange={e=>setForm({...form,memberNumber:e.target.value})}/>
        <input className="w-full border p-2" placeholder="Interests (comma-separated)"
          value={form.interests} onChange={e=>setForm({...form,interests:e.target.value})}/>
        <button className="px-3 py-2 bg-black text-white rounded" type="submit">Save</button>
      </form>
    </div>
  );
}
