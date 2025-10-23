import { NextRequest, NextResponse } from "next/server"
import cloudinary from "@/config/cloudinary"
import { supabase } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("image") as File
    const menuId = formData.get("menuId") as string

    if (!file) {
      return NextResponse.json({ error: "Không có file được upload" }, { status: 400 })
    }

    if (!menuId) {
      return NextResponse.json({ error: "Thiếu menuId" }, { status: 400 })
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Chỉ chấp nhận file ảnh (JPG, PNG, WebP)" }, { status: 400 })
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "File quá lớn (tối đa 5MB)" }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Upload to Cloudinary
    const uploadResponse = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "paradise-menu",
          public_id: `menu_${menuId}`,
        },
        (error, result) => {
          if (error) reject(error)
          resolve(result)
        }
      )
      uploadStream.end(buffer)
    })

    // Update menu URL in Supabase
    const { error: upsertError } = await supabase
      .from('paradise_db')
      .upsert({
        menu_id: menuId,
        image_url: (uploadResponse as any).secure_url,
        updated_at: new Date().toISOString()
      })

    if (upsertError) {
      console.error("Supabase error:", upsertError)
      return NextResponse.json(
        { error: "Lỗi khi cập nhật database" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      imageUrl: (uploadResponse as any).secure_url,
      message: "Upload thành công"
    })

  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json(
      { error: "Lỗi server khi upload file" },
      { status: 500 }
    )
  }
}
