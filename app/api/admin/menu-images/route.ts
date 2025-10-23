import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('paradise_db')
      .select('*')
      .order('updated_at', { ascending: false })

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json(
        { error: "Lỗi khi lấy dữ liệu từ database" },
        { status: 500 }
      )
    }

    // Convert array to object with menu_id as keys
    const menuImages = data.reduce((acc: Record<string, string>, item) => {
      acc[item.menu_id] = item.image_url
      return acc
    }, {})

    return NextResponse.json({
      success: true,
      images: menuImages
    })

  } catch (error) {
    console.error("Error reading menu images:", error)
    return NextResponse.json(
      { error: "Lỗi khi đọc danh sách ảnh" },
      { status: 500 }
    )
  }
}
