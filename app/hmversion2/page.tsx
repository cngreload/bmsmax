import { BrainNavbar } from "@/components/hmv2/BrainNavbar";
import { BrainHero } from "@/components/hmv2/BrainHero";
import { BrainFeature } from "@/components/hmv2/BrainFeature";
import { BrainReviews } from "@/components/hmv2/BrainReviews";

export const metadata = {
    title: "بارمان محور | نسخه پیشرفته",
    description: "سامانه های هوشمندسازی صنعتی و سلامت",
};

export default function BrainPage ()
{
    return (
        <main className="min-h-screen bg-[#0D0C11] text-white font-sans selection:bg-[#932366] selection:text-white overflow-x-hidden">
            <BrainNavbar />

            <BrainHero />

            {/* Feature 1: CNG (Mapped to Brain.fm "Deep Focus" Section) */ }
            <BrainFeature
                title="هوشمندسازی جایگاه‌های"
                highlight="CNG"
                description="سامانه ICTS با استانداردهای صنعتی، تمام فرآیندهای جایگاه سوخت را از نازل تا پرداخت بانکی یکپارچه می‌کند. بدون خطا، بدون قطعی."
                glowColor="blue"
                align="right"
                stats={ [
                    { value: "۴۵۰+", label: "جایگاه فعال" },
                    { value: "۱۰۰٪", label: "پایداری شبکه" }
                ] }
            />

            {/* Feature 2: Clinicans (Mapped to Brain.fm "ADHD" Section) */ }
            <BrainFeature
                title="مدیریت مدرن"
                highlight="کلینیک‌های سلامت"
                description="پلتفرم Clinicans با رابط کاربری ساده و قدرتمند، نوبت‌دهی، پرونده الکترونیک و حسابداری پزشکان را متحول می‌کند."
                glowColor="purple"
                align="left"
                stats={ [
                    { value: "۵۰k+", label: "پرونده بیمار" },
                    { value: "۳۰٪", label: "افزایش درآمد" }
                ] }
            />

            {/* Feature 3: R&D (Mapped to Brain.fm "Science" Section) */ }
            <BrainFeature
                title="توسعه یافته توسط"
                highlight="متخصصین بومی"
                description="ما فقط نرم‌افزار نمی‌نویسیم؛ ما سخت‌افزار اختصاصی می‌سازیم. کنترلرهای صنعتی و بردهای الکترونیکی بارمان در قلب تجهیزات شما می‌تپند."
                glowColor="red"
                align="right"
            />

            <BrainReviews />

            {/* Final CTA - Brain.fm Style */ }
            <section className="relative py-32 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#932366]/20 to-transparent pointer-events-none"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <h2 className="text-5xl font-extrabold text-white mb-8">
                        آینده کسب‌وکارتان را <br />
                        <span className="text-[#00C2FF]">امروز بسازید</span>
                    </h2>
                    <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">
                        <button className="rounded-full bg-white text-black px-10 py-4 text-lg font-bold hover:scale-105 transition-transform">
                            درخواست دمو رایگان
                        </button>
                        <button className="rounded-full border border-white/20 bg-white/5 text-white px-10 py-4 text-lg font-bold hover:bg-white/10 backdrop-blur-sm transition-all">
                            تماس با مشاوران
                        </button>
                    </div>
                    <p className="mt-8 text-gray-500 text-sm">
                        تضمین بازگشت سرمایه در ۶ ماه اول • پشتیبانی ۲۴/۷
                    </p>
                </div>
            </section>

            {/* Brain.fm Minimal Footer */ }
            <footer className="border-t border-white/10 bg-[#0D0C11] py-12 text-center text-sm text-gray-500">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                        © ۱۴۰۳ بارمان محور اسپادانا. تمامی حقوق محفوظ است.
                    </div>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">حریم خصوصی</a>
                        <a href="#" className="hover:text-white transition-colors">قوانین و مقررات</a>
                        <a href="#" className="hover:text-white transition-colors">پشتیبانی</a>
                    </div>
                </div>
            </footer>

        </main>
    );
}