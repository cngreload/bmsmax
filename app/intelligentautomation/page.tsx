import type { Metadata } from "next";
import Link from "next/link";
import CoopHero from "@/components/cooperation/coop-hero";
import { Handshake, Zap, Shield, Cpu, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
    title: "همکاری و سرمایه‌گذاری | پلتفرم WIT",
    description: "فرصت‌های سرمایه‌گذاری و همکاری استراتژیک بر بستر پلتفرم هوشمند WIT بارمان محور اسپادانا.",
};

const areas = [
    { icon: Zap, title: "انرژی و نیرو", desc: "مدیریت مصرف و هوشمندسازی شبکه توزیع" },
    { icon: Handshake, title: "سلامت و درمان", desc: "توسعه ماژول‌های تخصصی پرونده الکترونیک" },
    { icon: Cpu, title: "صنعت ۴.۰", desc: "اتوماسیون خطوط و مانیتورینگ صنعتی" },
    { icon: Shield, title: "شهر هوشمند", desc: "زیرساخت‌های شهری و حمل‌ونقل عمومی" },
];

export default function CooperationPage ()
{
    return (
        <div className="flex flex-col min-h-screen">
            <CoopHero />

            {/* Value Proposition */ }
            <section className="py-20 bg-white">
                <div className="container px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-right">
                            <h2 className="text-3xl font-bold text-foreground">چرا بارمان شریک مطمئنی است؟</h2>
                            <p className="text-muted-foreground leading-8">
                                ما برخلاف استارتاپ‌های نرم‌افزاری صرف، ریشه در سخت‌افزار و صنعت داریم.
                                پلتفرم WIT حاصل سال‌ها تجربه در محیط‌های عملیاتی خشن (مانند جایگاه‌های سوخت) است
                                که پایداری و امنیت آن در عمل اثبات شده است.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-sm text-foreground">
                                    <span className="w-2 h-2 bg-primary rounded-full" />
                                    مالکیت کامل کدهای منبع و نقشه‌های سخت‌افزاری
                                </li>
                                <li className="flex items-center gap-3 text-sm text-foreground">
                                    <span className="w-2 h-2 bg-primary rounded-full" />
                                    تیم فنی مسلط به Full-Stack IoT (از سنسور تا سرور)
                                </li>
                                <li className="flex items-center gap-3 text-sm text-foreground">
                                    <span className="w-2 h-2 bg-primary rounded-full" />
                                    انعطاف‌پذیری در مدل‌های همکاری (JV، لایسنس، پروژه)
                                </li>
                            </ul>
                        </div>
                        <div className="bg-slate-50 rounded-3xl p-8 border border-border">
                            <h3 className="font-bold text-lg mb-6">حوزه‌های اولویت‌دار برای توسعه</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                { areas.map( ( area, i ) => (
                                    <div key={ i } className="bg-white p-4 rounded-xl border border-border/60 hover:border-primary/40 transition-colors">
                                        <area.icon className="w-6 h-6 text-primary mb-3" />
                                        <div className="font-bold text-sm mb-1">{ area.title }</div>
                                        <div className="text-xs text-muted-foreground">{ area.desc }</div>
                                    </div>
                                ) ) }
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Models */ }
            <section className="py-20 bg-slate-50 border-t border-border">
                <div className="container px-4 text-center">
                    <h2 className="text-3xl font-bold text-foreground mb-12">مدل‌های همکاری</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-3xl border border-border shadow-sm hover:-translate-y-1 transition-transform">
                            <h3 className="text-xl font-bold text-primary mb-4">سرمایه‌گذاری (VC)</h3>
                            <p className="text-sm text-muted-foreground leading-7">
                                ورود به عنوان سهام‌دار جهت تسریع رشد محصولات فعلی (Clinicans/ICTS) و فتح بازارهای منطقه.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-3xl border border-border shadow-sm hover:-translate-y-1 transition-transform">
                            <h3 className="text-xl font-bold text-primary mb-4">سرمایه‌گذاری مشترک (JV)</h3>
                            <p className="text-sm text-muted-foreground leading-7">
                                تأمین زیرساخت فنی از ما، دانش بازار و عملیات از شما برای خلق یک محصول جدید در صنعت هدف.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-3xl border border-border shadow-sm hover:-translate-y-1 transition-transform">
                            <h3 className="text-xl font-bold text-primary mb-4">پروژه‌های کلان (B2G)</h3>
                            <p className="text-sm text-muted-foreground leading-7">
                                اجرای پروژه‌های ملی هوشمندسازی با مدل‌های BOT یا BOO در کنار پیمانکاران بزرگ صنعتی.
                            </p>
                        </div>
                    </div>

                    <div className="mt-16">
                        <Link
                            href="/contact-us?subject=Cooperation"
                            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-sm font-bold text-white shadow-soft-lg hover:bg-primary/90 transition-all"
                        >
                            شروع گفتگو
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}