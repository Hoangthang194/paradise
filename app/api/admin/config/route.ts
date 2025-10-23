import { NextResponse } from "next/server"
import { readFile } from "fs/promises"
import { join } from "path"
import { existsSync } from "fs"

export async function GET() {
  try {
    const configPath = join(process.cwd(), "public", "menu-config.json")
    
    if (!existsSync(configPath)) {
      // Return default config if file doesn't exist
      return NextResponse.json({
        success: true,
        config: {
          breakfast: "/menu2.jpg",
          lunch: "/menu4.jpg", 
          dinner: "/menu1.jpg",
          drinks: "/menu3.jpg"
        }
      })
    }

    const configData = await readFile(configPath, 'utf-8')
    const config = JSON.parse(configData)

    return NextResponse.json({
      success: true,
      config: config
    })

  } catch (error) {
    console.error("Error reading config:", error)
    return NextResponse.json(
      { error: "Lỗi khi đọc config" },
      { status: 500 }
    )
  }
}
