// app/api/medicines/route.js
import { NextResponse } from 'next/server';
import { supabase } from "@/lib/supabase"; // Changed import to supabase

export async function GET() {
  try {
    // Fetch medicines using the Supabase client
    // Note: '"desc"' is quoted because 'desc' is a reserved SQL keyword.
    const { data: medicines, error: dbError } = await supabase
      .from('medicines')
      .select('id, name, price, img, "desc"')
      .order('name', { ascending: true });

    if (dbError) {
      console.error("Error fetching medicines from DB:", JSON.stringify(dbError));
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    return NextResponse.json(medicines);
  } catch (error) {
    console.error("Error fetching medicines from DB:", error);
    return NextResponse.json({ error: "An unexpected error occurred", message: error.message }, { status: 500 });
  }
}