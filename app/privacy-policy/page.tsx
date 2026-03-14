import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata: Metadata = {
    title: "Privacy Policy | Paradise Beach Bar & Cinema Danang",
    description: "Official Privacy Policy for Paradise Beach Bar & Cinema Danang.",
}

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-background text-foreground font-poppins">
            <Header />
            <main className="max-w-4xl mx-auto py-24 px-6 pt-32">
                <h1 className="text-4xl font-pacifico font-bold mb-8 text-primary">Privacy Policy</h1>

                <div className="space-y-6 text-foreground/80 leading-relaxed">
                    <section>
                        <p className="italic">Last Updated: March 14, 2026</p>
                        <p className="mt-4">
                            At **Paradise Beach Bar & Cinema Danang**, we value your privacy. This policy outlines how we handle information at our venue located at 270 Võ Nguyên Giáp, Đà Nẵng.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground">1. Data Collection</h2>
                        <p>
                            We collect information provided voluntarily via our website or social media for reservations. We also use cookies via Google Maps and Vercel Analytics.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground">2. Usage</h2>
                        <p>
                            Information is used solely to manage your bookings and improve our cinema and dining experience.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground">3. Contact</h2>
                        <p>For privacy concerns, contact hoangtran.tw.2963@gmail.com or call 0946 188 848.</p>
                    </section>
                </div>
            </main>
            <Footer data={null} />
        </div>
    )
}
