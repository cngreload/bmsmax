"use client";

import { Cpu, Server, Wifi, Shield, Code, Database, Radio, Monitor } from "lucide-react";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const hardware = [
    { icon: Cpu, title: "کنترلر مرکزی صنعتی", desc: "طراحی مدارهای محافظت‌شده با قابلیت اطمینان بالا" },
    { icon: Server, title: "ماژول‌های I/O تخصصی", desc: "جمع‌آوری داده از دیسپنسرها و سنسورها" },
    { icon: Radio, title: "واحد تگ و شناسایی", desc: "RFID Reader جهت شناسایی خودروهای مجاز" },
    { icon: Wifi, title: "ماژول ارتباطات", desc: "ارتباط امن و چندمسیره با سرور مرکزی" },
    { icon: Monitor, title: "HMI / رابط محلی", desc: "نمایشگر صنعتی لمسی برای اپراتور" },
];

const software = [
    { title: "هسته نرم‌افزاری جایگاه (Site)", desc: "مدیریت بلادرنگ منطق کنترل و ایمنی در لبه" },
    { title: "سامانه مرکزی و پایگاه داده", desc: "تجمیع داده‌های ملی با معماری Microservices" },
    { title: "داشبورد مدیریتی تحت‌وب", desc: "گزارش‌گیری زنده، نمودارها و مدیریت کاربران" },
    { title: "موتور قوانین و آلارم", desc: "تشخیص هوشمند ناهنجاری‌ها و ارسال اعلان" },
    { title: "لایه یکپارچه‌سازی (API)", desc: "اتصال به سیمفا، سامانه‌های پرداخت و دولت الکترونیک" },
];

const features = [
    { icon: Code, title: "میکروکد اختصاصی", desc: "توسعه کامل Firmware توسط تیم بارمان" },
    { icon: Shield, title: "امنیت و پدافند", desc: "معماری مقاوم در برابر نفوذ و حملات سایبری" },
    { icon: Database, title: "هوش تجاری (BI)", desc: "تحلیل داده‌های کلان برای تصمیم‌سازی" },
];

export default function TechSpecs ()
{
    const container = useRef( null );

    useGSAP( () =>
    {
        gsap.from( ".hw-card", {
            scrollTrigger: { trigger: "#hardware-grid", start: "top 80%" },
            y: 30, opacity: 0, stagger: 0.1, duration: 0.6
        } );
    }, { scope: container } );

    return (
        <div ref={ container } className="space-y-24 py-16">

            {/* 2.5 Hardware */ }
            <section className="container px-4">
                <div className="mb-10 text-center md:text-right border-r-4 border-primary pr-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">معرفی سخت‌افزار ICTS</h2>
                    <p className="text-muted-foreground">طراحی صنعتی، مقاوم در برابر نویز و شرایط محیطی سخت جایگاه‌ها</p>
                </div>

                <div id="hardware-grid" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    { hardware.map( ( item, i ) => (
                        <div key={ i } className="hw-card flex flex-col items-center text-center p-6 bg-secondary/20 rounded-2xl border border-border hover:bg-white hover:shadow-md transition-all">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-4">
                                <item.icon size={ 24 } />
                            </div>
                            <h3 className="text-sm font-bold text-foreground mb-2">{ item.title }</h3>
                            <p className="text-xs text-muted-foreground leading-5">{ item.desc }</p>
                        </div>
                    ) ) }
                </div>
            </section>

            {/* 2.6 Software */ }
            <section className="bg-primary text-white py-16 my-10 rounded-3xl mx-4 lg:mx-auto max-w-7xl shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

                <div className="container px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold mb-4">اکوسیستم نرم‌افزاری ICTS</h2>
                            <p className="text-blue-100 leading-relaxed">
                                نرم‌افزار ما فقط یک رابط کاربری نیست؛ مغز متفکر جایگاه است.
                                از لایه Embedded در کنترلر تا داشبورد ابری، همه چیز برای پایداری و سرعت طراحی شده است.
                            </p>
                        </div>
                        <ul className="space-y-4">
                            { software.map( ( sw, i ) => (
                                <li key={ i } className="flex items-start gap-3">
                                    <div className="mt-1.5 w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                    <div>
                                        <strong className="block text-sm md:text-base font-bold">{ sw.title }</strong>
                                        <span className="text-xs md:text-sm text-blue-200">{ sw.desc }</span>
                                    </div>
                                </li>
                            ) ) }
                        </ul>
                    </div>

                    {/* Abstract Software Visualization */ }
                    <div className="relative h-full min-h-[300px] bg-white/10 rounded-2xl border border-white/20 p-6 flex flex-col justify-center items-center backdrop-blur-sm">
                        <div className="text-center space-y-2">
                            <div className="text-4xl font-bold tracking-widest opacity-30">DASHBOARD</div>
                            <div className="w-full h-px bg-white/30 my-4" />
                            <div className="grid grid-cols-2 gap-4 opacity-50">
                                <div className="h-16 bg-white/20 rounded-lg" />
                                <div className="h-16 bg-white/20 rounded-lg" />
                                <div className="h-32 bg-white/20 rounded-lg col-span-2" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2.7 Key Features Cards */ }
            <section className="container px-4">
                <div className="grid md:grid-cols-3 gap-6">
                    { features.map( ( feat, i ) => (
                        <div key={ i } className="group relative overflow-hidden rounded-3xl bg-slate-50 border border-slate-100 p-8 hover:bg-white hover:shadow-soft-lg transition-all duration-300">
                            <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                                <feat.icon size={ 40 } />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-2">{ feat.title }</h3>
                            <p className="text-sm text-muted-foreground leading-7">{ feat.desc }</p>
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />
                        </div>
                    ) ) }
                </div>
            </section>
        </div>
    );
}