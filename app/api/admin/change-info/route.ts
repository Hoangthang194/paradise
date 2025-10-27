import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(request: NextRequest) {
    const formData = await request.formData()
    const idString = await formData.get("id");
    const id = Number(idString);
    const phoneNumber = await formData.get("phoneNumber") as string;
    const address = await formData.get("address") as string;
    console.log("Received data:", { id, phoneNumber, address });
    if (!id || !phoneNumber || !address) {
        return NextResponse.json({ error: "Thiếu thông tin cần thiết" }, { status: 400 })
    }

    const { data, error } = await supabase
      ?.from("info_db")
      .update({
        phone_number: phoneNumber,
        address: address,
      })
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ message: "Cập nhật thành công", data });
}

export async function GET(request: NextRequest) {
  try {
    // Lấy dữ liệu từ Supabase với type = 'paradise'
    const { data, error } = await supabase
      .from("info_db")
      .select("*")
      .eq("type", "paradise");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (err) {
    return NextResponse.json({ error: "Có lỗi xảy ra" }, { status: 500 });
  }
}