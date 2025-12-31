import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import CngPilotVideo from "./cng-pilot-video";

export default function ProductBands ()
{
    return (
        <section className="container py-12 space-y-16">
            {/* Band 1: ICTS (CNG) */ }
            <div className="grid md:grid-cols-12 gap-8 items-center rounded-3xl border border-border bg-white p-6 md:p-10 shadow-sm">
                <div className="md:col-span-7 space-y-6 text-right">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-primary-soft px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        سامانه هوشمند ICTS
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                        سامانه هوشمند کنترل و مانیتورینگ جایگاه‌های CNG
                    </h3>

                    <p className="text-sm text-muted-foreground leading-7">
                        راهکار جامع نظارت لحظه‌ای، ارتقای ایمنی و مدیریت داده در صنعت سوخت.
                        جایگزینی هوشمند برای روش‌های سنتی با تکیه بر سخت‌افزار صنعتی بومی.
                    </p>

                    <ul className="space-y-2 text-sm text-foreground/80">
                        <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-accent" />
                            شناسایی خودکار خودروهای پرخطر
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-accent" />
                            پایش لحظه‌ای دیسپنسرها و مخازن
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-accent" />
                            داشبورد مدیریتی تحت‌وب برای مدیران
                        </li>
                    </ul>

                    <div className="pt-2">
                        <Link
                            href="/cng-automation"
                            className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
                        >
                            مشاهده جزئیات سامانه
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                <div className="md:col-span-5 w-full">
                    <CngPilotVideo src="/CNG_Station_Automation.mp4" />
                </div>
            </div>

            {/* Band 2: Clinicans */ }
            <div className="grid md:grid-cols-12 gap-8 items-center rounded-3xl border border-border bg-gradient-to-br from-white to-secondary/30 p-6 md:p-10 shadow-sm">
                <div className="md:col-span-5 order-2 md:order-1 relative min-h-[250px] bg-slate-100 rounded-2xl border border-border/50 overflow-hidden flex items-center justify-center group">
                    <div className="text-center p-6">
                        <div className="text-4xl font-bold text-primary/20 mb-2">Clinicans</div>
                        <div className="text-sm text-muted-foreground">Dashboards Preview</div>
                    </div>
                    {/* Abstract overlay */ }
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" />
                </div>

                <div className="md:col-span-7 order-1 md:order-2 space-y-6 text-right">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        پلتفرم سلامت دیجیتال
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                        Clinicans؛ پلتفرم یکپارچه مدیریت کلینیک
                    </h3>

                    <p className="text-sm text-muted-foreground leading-7">
                        از نوبت‌دهی تا پرونده الکترونیک و مدیریت مالی. کلینیکانز آشفتگی را به نظم تبدیل می‌کند
                        و به پزشکان اجازه می‌دهد بر درمان تمرکز کنند.
                    </p>

                    <div className="pt-2">
                        <Link
                            href="/clinicans"
                            className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-6 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                        >
                            آشنایی با امکانات کلینیکانز
                        </Link>
                    </div>
                </div>
            </div>

            {/* Band 3: Cooperation */ }
            <div className="rounded-3xl bg-primary text-white p-8 md:p-12 text-center space-y-6 shadow-soft-lg">
                <h3 className="text-2xl md:text-3xl font-bold">
                    همکاری و سرمایه‌گذاری بر بستر فناوری بارمان
                </h3>
                <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base leading-7">
                    ما زیرساختی منعطف و بومی ساخته‌ایم که آماده‌ی ورود به صنایع جدید است.
                    اگر به دنبال شریک فناوری برای توسعه محصولات هوشمند هستید، با ما همراه شوید.
                </p>
                <div className="pt-4">
                    <Link
                        href="/intelligentautomation"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-primary px-8 py-3 text-sm font-bold hover:bg-white/90 transition-colors shadow-lg"
                    >
                        فرصت‌های همکاری
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}