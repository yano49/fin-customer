import dbConnect from "@/lib/db";
import Customer from "@/models/Customer";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  await dbConnect();
  const customer = await Customer.findById(params.id);
  return NextResponse.json(customer);
}

export async function PUT(req, { params }) {
  await dbConnect();
  const body = await req.json();
  const updated = await Customer.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
  return NextResponse.json(updated);
}

export async function DELETE(req, { params }) {
  await dbConnect();
  await Customer.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}
