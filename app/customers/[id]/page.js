import Link from "next/link";

async function getCustomer(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/customers/${id}`, { cache: "no-store" });
  return res.json();
}

export default async function CustomerDetail({ params }) {
  const c = await getCustomer(params.id);
  if (c?.error) return <div className="p-6 text-gray-500">Customer not found</div>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <h1 className="text-2xl font-bold mb-4">{c.name}</h1>
      <div className="space-y-2 text-gray-700">
        <p><b>Date of Birth:</b> {new Date(c.dateOfBirth).toLocaleDateString()}</p>
        <p><b>Member Number:</b> {c.memberNumber}</p>
        <p><b>Interests:</b> {c.interests}</p>
      </div>
      <div className="mt-6 flex gap-3">
        <Link href="/customers" className="px-3 py-2 border rounded-lg hover:bg-gray-100">⬅ Back</Link>
        <Link href={`/customers/${c._id}/edit`} className="px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
          ✏️ Edit
        </Link>
      </div>
    </div>
  );
}
