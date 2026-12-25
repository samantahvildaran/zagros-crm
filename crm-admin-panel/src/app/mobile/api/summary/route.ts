import { NextResponse } from "next/server";
export async function GET(){ return NextResponse.json({ ok:true, scope:"mobile", data:{ salesToday:854, newCustomers:128, pendingTasks:6 } }); }
