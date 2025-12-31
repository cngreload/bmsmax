"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import
{
    CalendarCheck, FileText, Wallet, MessageCircle,
    PieChart, Settings
} from "lucide-react";

const features = [
    {
        icon: CalendarCheck,
        title: "نوبت‌دهی و پذیرش",
        items: [ "تقویم هوشمند پزشکان", "نوبت‌دهی آنلاین 24/7", "سیستم یادآوری پیامکی خودکار", "مدیریت لیست انتظار" ]
    },
    {
        icon: FileText,
        title: "پرونده الکترونیک (EHR)",
        items: [ "سوابق کامل درمانی و تصاویر", "قلم نوری و نسخه‌نویسی سریع", "فرم‌های رضایت‌نامه دیجیتال", "دسترسی امن با سطوح مختلف" ]
    },
    {
        icon: Wallet,
        title: "مالی و حسابداری",
        items: [ "صدور فاکتور و بیمه", "محاسبه خودکار سهم پزشک", "مدیریت هزینه‌های کلینیک", "اتصال به کارت‌خوان (PC-POS)" ]
    },
    {
        icon: MessageCircle,
        title: "ارتباط با مراجع (CRM)",
        items: [ "باشگاه مشتریان و وفاداری", "کمپین‌های پیامکی هدفمند", "نظرسنجی خودکار پس از ویزیت", "پیگیری درمان (Follow-up)" ]
    },
    {
        icon: PieChart,
        title: "هوش تجاری و گزارش‌ها",
        items: [ "داشبورد مدیریتی زنده", "گزارش عملکرد پرسنل", "تحلیل رفتار مراجعین", "نمودار رشد درآمد ماهانه" ]
    },
    {
        icon: Settings,
        title: "مدیریت و تنظیمات",
        items: [ "تعریف خدمات و تعرفه‌ها", "مدیریت چند شعبه‌ای", "سطوح دسترسی کاربران", "پشتیبان‌گیری خودکار ابری" ]
    }
];

export default function FeaturesList ()
{
    const container = useRef( null );

    useGSAP( () =>
    {
        const cards = gsap.utils.toArray<HTMLElement>( ".feat-card" );
        gsap.from( cards, {
            scrollTrigger: { trigger: container.current, start: "top 80%" },
            y: 50,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1
        } );
    }, { scope: container } );

    return (
        <section ref={ container } className="py-20 bg-slate-50">
            <div className="container px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-foreground mb-4">ماژول‌های کاربردی کلینیکانز</h2>
                    <p className="text-muted-foreground">ابزارهایی که برای رشد کلینیک شما طراحی شده‌اند</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    { features.map( ( f, i ) => (
                        <div key={ i } className="feat-card bg-white rounded-3xl p-8 border border-border/60 hover:border-emerald-200 transition-colors">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                    <f.icon size={ 24 } />
                                </div>
                                <h3 className="text-lg font-bold text-foreground">{ f.title }</h3>
                            </div>
                            <ul className="space-y-3">
                                { f.items.map( ( item, idx ) => (
                                    <li key={ idx } className="flex items-center gap-3 text-sm text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                        { item }
                                    </li>
                                ) ) }
                            </ul>
                        </div>
                    ) ) }
                </div>
            </div>
        </section>
    );
}