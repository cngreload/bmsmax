"use client";
import { FileText, ArrowLeft } from "lucide-react";
import CngPilotVideo from "@/components/home/cng-pilot-video";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function CngHero ()
{
    const container = useRef( null );

    useGSAP(
        () =>
        {
            const tl = gsap.timeline( { defaults: { ease: "power3.out" } } );
            tl.fromTo( ".cng-fade", { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.8 } );
        },
        { scope: container }
    );

    return (
        <section ref={ container } className="relative pt-24 pb-16 md:pt-32 md:pb-20">
            <div className="container px-4">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    {/* Text Content */ }
                    <div className="lg:col-span-6 text-right space-y-6">
                        <span className="cng-fade inline-block px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-bold tracking-wide">
                            سامانه بومی هوشمندسازی جایگاه‌های CNG (ICTS)
                        </span>
                        <h1 className="cng-fade text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.3]">
                            استاندارد جدید <br />
                            <span className="text-primary">پایش و کنترل جایگاه‌ها</span>
                        </h1>
                        <p className="cng-fade text-lg text-muted-foreground leading-relaxed">
                            راهکار جامع و یکپارچه برای مدیریت ایمنی، مالی و فنی جایگاه‌های سوخت گاز طبیعی.
                            جایگزینی هوشمند برای روش‌های سنتی با تکیه بر دانش بومی.
                        </p>
                        <div className="cng-fade flex flex-wrap gap-4 pt-4">
                            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-bold text-white shadow-lg hover:bg-primary/90 transition-all hover:-translate-y-0.5">
                                درخواست دمو
                                <ArrowLeft className="w-4 h-4" />
                            </button>
                            <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-8 py-3 text-sm font-bold text-foreground hover:bg-secondary transition-colors">
                                <FileText className="w-4 h-4" />
                                دانلود کاتالوگ PDF
                            </button>
                        </div>
                    </div>
                    {/* Video Section */ }
                    <div className="cng-fade lg:col-span-6 w-full">
                        <div className="relative rounded-3xl p-2 bg-gradient-to-br from-gray-100 to-white border border-white shadow-2xl">
                            <CngPilotVideo src="/CNG_Station_Automation.mp4" />
                            {/* Decorative elements */ }
                            <div className="absolute -z-10 -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
                            <div className="absolute -z-10 -top-6 -left-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}