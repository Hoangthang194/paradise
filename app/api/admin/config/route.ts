import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("paradise_db")
      .select("*")
      .order("updated_at", { ascending: false });

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Lỗi khi lấy dữ liệu từ database" },
        { status: 500 }
      );
    }

    // Nếu data rỗng hoặc undefined, dùng mảng trống để tránh lỗi reduce
    const safeData = Array.isArray(data) ? data : [];

    // Chuyển array thành object với menu_id làm key
    const config: Record<string, string> = safeData.reduce((acc, item) => {
      if (item.menu_id && item.image_url) {
        acc[item.menu_id] = item.image_url;
      }
      return acc;
    }, {});

    return NextResponse.json({
      success: true,
      config,
    });
  } catch (err) {
    console.error("Error reading config:", err);
    return NextResponse.json(
      { error: "Lỗi khi đọc config" },
      { status: 500 }
    );
  }
}
