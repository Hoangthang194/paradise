import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata: Metadata = {
    title: "Sitemap | Paradise Beach Bar & Cinema Danang",
}

export default function Sitemap() {
    return (
        <div className="min-h-screen bg-background text-foreground font-poppins">
            <Header />
            <main className="max-w-4xl mx-auto py-24 px-6 pt-32">
                <h1 className="text-4xl font-pacifico font-bold mb-8 text-primary">Sitemap</h1>
                <ul className="space-y-4">
                    <li><a href="/" className="text-primary hover:underline">Home</a></li>
                    <li><a href="/about" className="text-primary hover:underline">About Us</a></li>
                    <li><a href="/menu" className="text-primary hover:underline">Our Menu</a></li>
                    <li><a href="/gallery" className="text-primary hover:underline">Gallery</a></li>
                    <li><a href="/contact" className="text-primary hover:underline">Contact</a></li>
                    <li><a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a></li>
                    <li><a href="/terms-of-service" className="text-primary hover:underline">Terms of Service</a></li>
                </ul>
            </main>
            <Footer data={null} />
        </div>
    )
}
