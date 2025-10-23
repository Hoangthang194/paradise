import { NextResponse } from "next/server"
import { readdir } from "fs/promises"
import { join } from "path"

export async function GET() {
  try {
    const publicDir = join(process.cwd(), "public")
    
    // Get all menu images
    const files = await readdir(publicDir)
    const menuImages = files
      .filter(file => file.startsWith("menu_") && (file.endsWith(".jpg") || file.endsWith(".jpeg") || file.endsWith(".png") || file.endsWith(".webp")))
      .map(file => {
        const menuId = file.replace("menu_", "").split(".")[0]
        return {
          id: menuId,
          filename: file,
          path: `/${file}`
        }
      })
      .reduce((acc, img) => {
        acc[img.id] = img.path
        return acc
      }, {} as {[key: string]: string})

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
