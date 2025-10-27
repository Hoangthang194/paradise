"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import Image from "next/image"

interface MenuImage {
  id: string
  title: string
  currentImage: string
  newImage?: string
}

interface UpdateInfoProps {
  id: number; 
  phoneNumber: string;
  address: string;
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [menuImages, setMenuImages] = useState<MenuImage[]>([
    { id: "breakfast", title: "Breakfast", currentImage: "/menu2.jpg" },
    { id: "lunch", title: "Lunch", currentImage: "/menu4.jpg" },
    { id: "dinner", title: "Dinner", currentImage: "/menu1.jpg" },
    { id: "drinks", title: "Drinks", currentImage: "/menu3.jpg" },
  ])

  const [phoneNumber, setPhoneNumber] = useState(""); 
  const [address, setAddress] = useState(""); 
  const [id, setId] = useState<number | null>(null); // id cũng lưu vào state


  // Load current config on component mount
  useEffect(() => {
  const load = async () => {
    try {
      // Load config
      const configRes = await fetch('/api/admin/config');
      if (configRes.ok) {
        const configData = await configRes.json();
        setMenuImages(prev => 
          prev.map(menu => ({
            ...menu,
            currentImage: configData.config[menu.id] || menu.currentImage
          }))
        );
      }

      // Load data phone/address
      const infoRes = await fetch("/api/admin/change-info");
      if (!infoRes.ok) throw new Error("Không thể load dữ liệu");

      const result = await infoRes.json();
      console.log("Loaded info data:", result);
      const item = result.data?.[0];
      if (item) {
        setPhoneNumber(item.phone_number || "");
        setAddress(item.address || "");
        setId(item.id || null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  load();
}, []);

  const [uploading, setUploading] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  const router = useRouter()

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth")
    if (auth === "true") {
      setIsAuthenticated(true)
    } else {
      router.push("/admin/login")
    }
    setIsLoading(false)
  }, [router])

  const handleImageUpload = async (menuId: string, file: File) => {
    setUploading(menuId)
    setMessage("")

    try {
      const formData = new FormData()
      formData.append("image", file)
      formData.append("menuId", menuId)

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      })

      if (response.ok) {
        const result = await response.json()
        setMenuImages(prev => 
          prev.map(menu => 
            menu.id === menuId 
              ? { ...menu, currentImage: result.imageUrl, newImage: undefined }
              : menu
          )
        )
        setMessage(`✅ Đã cập nhật ảnh cho ${menuImages.find(m => m.id === menuId)?.title}`)
      } else {
        setMessage("❌ Lỗi khi upload ảnh")
      }
    } catch (error) {
      setMessage("❌ Lỗi khi upload ảnh")
    } finally {
      setUploading(null)
    }
  }

  const handleUpdateInfo = async (id: number | null, phoneNumber: string, address: string) => {
    setMessage("")
    try {
      const formData = new FormData()
      formData.append("id", id?.toString() || "")
      formData.append("phoneNumber", phoneNumber)
      formData.append("address", address)
      const response = await fetch("/api/admin/change-info", {
        method: "POST",
        body: formData,
      })
      if (response.ok) {
        const result = await response.json()
        setMessage(`✅ Đã cập nhật thông tin cho ${result.data?.name}`)
      } else {
        setMessage("❌ Lỗi khi cập nhật thông tin")
      }
    } catch (error) {
      setMessage("❌ Lỗi khi cập nhật thông tin")
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    router.push("/admin/login")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 to-yellow-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-poppins">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-yellow-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-pacifico text-primary mb-2">Admin Dashboard</h1>
              <p className="text-gray-600 font-poppins">Quản lý ảnh menu Paradise Beach Restaurant</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-poppins"
            >
              Đăng xuất
            </button>
          </div>
        </motion.div>

        {/* Message */}
        {message && (
          <motion.div
            className="bg-white rounded-lg shadow-lg p-4 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="font-poppins">{message}</p>
          </motion.div>
        )}

        <div className="mb-8">
            <h2 className="text-2xl font-pacifico text-primary mb-4">Cập nhật thông tin</h2>

            <div className="bg-white rounded-xl shadow-lg p-6 mx-auto flex flex-wrap items-center gap-4">
              <input
                type="text"
                placeholder="Số điện thoại"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="border border-gray-300 rounded-md p-2 flex-1 min-w-[200px]"
              />
              <input
                type="text"
                placeholder="Địa chỉ"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="border border-gray-300 rounded-md p-2 flex-1 min-w-[200px]"
              />
              <button
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                onClick={() => handleUpdateInfo(id, phoneNumber, address)}
              >
                Cập nhật
              </button>
            </div>


          </div>


        {/* Menu Images Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {menuImages.map((menu, index) => (
            <motion.div
              key={menu.id}
              className="bg-white rounded-2xl shadow-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-xl font-pacifico text-primary mb-4">{menu.title}</h3>
              
              {/* Current Image */}
              <div className="mb-4">
                <label className="block text-sm font-poppins font-medium text-gray-700 mb-2">
                  Ảnh hiện tại:
                </label>
                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                  <Image
                    src={menu.currentImage}
                    alt={menu.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Upload New Image */}
              <div>
                <label className="block text-sm font-poppins font-medium text-gray-700 mb-2">
                  Upload ảnh mới:
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      handleImageUpload(menu.id, file)
                    }
                  }}
                  disabled={uploading === menu.id}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
                {uploading === menu.id && (
                  <div className="mt-2 flex items-center text-primary">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin mr-2"></div>
                    <span className="text-sm font-poppins">Đang upload...</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instructions */}
        <motion.div
          className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-pacifico text-blue-800 mb-2">Hướng dẫn sử dụng:</h3>
          <ul className="text-sm font-poppins text-blue-700 space-y-1">
            <li>• Chọn file ảnh từ máy tính (JPG, PNG, WebP)</li>
            <li>• Ảnh sẽ được tự động upload và lưu vào thư mục public</li>
            <li>• Ảnh mới sẽ thay thế ảnh cũ trong menu</li>
            <li>• Kích thước ảnh khuyến nghị: 800x600px trở lên</li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}
