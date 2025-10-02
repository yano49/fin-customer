"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function EditCustomer({ params }) {
  const router = useRouter();
  const { id } = params;
  const [form, setForm] = useState({ name:"", dateOfBirth:"", memberNumber:"", interests:"" });

  useEffect(() => {
    async function fetchCustomer() {
      const res = await fetch(`/api/customers/${id}`);
      const data = await res.json();
      setForm({
        name: data.name,
        dateOfBirth: new Date(data.dateOfBirth).toISOString().split("T")[0],
        memberNumber: data.memberNumber,
        interests: data.interests
      });
    }
    fetchCustomer();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    await fetch(`/api/customers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        dateOfBirth: new Date(form.dateOfBirth),
        memberNumber: Number(form.memberNumber)
      }),
    });
    router.push("/customers");
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Edit Customer</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border p-2" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <input className="w-full border p-2" type="date" value={form.dateOfBirth} onChange={e=>setForm({...form,dateOfBirth:e.target.value})}/>
        <input className="w-full border p-2" value={form.memberNumber} onChange={e=>setForm({...form,memberNumber:e.target.value})}/>
        <input className="w-full border p-2" value={form.interests} onChange={e=>setForm({...form,interests:e.target.value})}/>
        <button className="px-3 py-2 bg-blue-600 text-white rounded" type="submit">Update</button>
      </form>
    </div>
  );
}
