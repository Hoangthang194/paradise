import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata: Metadata = {
    title: "Terms of Service | Paradise Beach Bar & Cinema Danang",
    description: "Official Terms of Service for Paradise Beach Bar & Cinema Danang.",
}

export default function TermsOfService() {
    return (
        <div className="min-h-screen bg-background text-foreground font-poppins">
            <Header />
            <main className="max-w-4xl mx-auto py-24 px-6 pt-32">
                <h1 className="text-4xl font-pacifico font-bold mb-8 text-primary">Terms of Service</h1>

                <div className="space-y-6 text-foreground/80 leading-relaxed">
                    <section>
                        <h2 className="text-2xl font-bold text-foreground">1. Use of Venue</h2>
                        <p>By visiting Paradise Beach Bar & Cinema Danang, you agree to follow our house rules for a safe cinema and dining environment.</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-foreground">2. Reservations</h2>
                        <p>All bookings are subject to availability. Please arrive 15 minutes early for cinema screenings.</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-foreground">3. Location</h2>
                        <p>We are located at 270 Võ Nguyên Giáp, Bắc Mỹ Phú, Ngũ Hành Sơn, Đà Nẵng 550000.</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-foreground">4. Contact</h2>
                        <p>If you have any questions about these terms, please contact us at hoangtran.tw.2963@gmail.com.</p>
                    </section>
                </div>
            </main>
            <Footer data={null} />
        </div>
    )
}
