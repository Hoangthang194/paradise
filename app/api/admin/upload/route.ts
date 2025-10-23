import { NextRequest, NextResponse } from "next/server"
import { writeFile, mkdir, readFile } from "fs/promises"
import { join } from "path"
import { existsSync } from "fs"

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

    // Create filename based on menuId
    const fileExtension = file.name.split('.').pop()
    const filename = `menu_${menuId}.${fileExtension}`
    const filepath = join(process.cwd(), "public", filename)

    // Ensure public directory exists
    const publicDir = join(process.cwd(), "public")
    if (!existsSync(publicDir)) {
      await mkdir(publicDir, { recursive: true })
    }

    // Write file
    await writeFile(filepath, buffer)

    // Update menu-config.json
    const configPath = join(process.cwd(), "public", "menu-config.json")
    let config = {}
    
    try {
      if (existsSync(configPath)) {
        const configData = await readFile(configPath, 'utf-8')
        config = JSON.parse(configData)
      } else {
        // If config file doesn't exist, create default
        config = {
          breakfast: "/menu2.jpg",
          lunch: "/menu4.jpg", 
          dinner: "/menu1.jpg",
          drinks: "/menu3.jpg"
        }
      }
    } catch (error) {
      // If config file doesn't exist, create default
      config = {
        breakfast: "/menu2.jpg",
        lunch: "/menu4.jpg", 
        dinner: "/menu1.jpg",
        drinks: "/menu3.jpg"
      }
    }

    // Update the specific menu image path
    (config as any)[menuId] = `/${filename}`

    // Write updated config
    await writeFile(configPath, JSON.stringify(config, null, 2))

    return NextResponse.json({
      success: true,
      imagePath: `/${filename}`,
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
