import { NextResponse } from "next/server";
export async function POST(req:Request){const body=await req.json();return NextResponse.json({success:true,status:"paid_mock",reference:`PAY-${Date.now()}`,amount:body.amount??99,message:"تم تنفيذ دفع تجريبي. اربط Paymob أو Stripe هنا في بيئة الإنتاج."});}
