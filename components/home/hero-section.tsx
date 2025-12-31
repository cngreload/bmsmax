"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function HeroSection ()
{
    const containerRef = useRef<HTMLDivElement>( null );

    useGSAP( () =>
    {
        const tl = gsap.timeline( { defaults: { ease: "power3.out" } } );

        tl.fromTo(
            ".hero-badge",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 }
        )
            .fromTo(
                ".hero-title",
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.1 },
                "-=0.6"
            )
            .fromTo(
                ".hero-desc",
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                "-=0.8"
            )
            .fromTo(
                ".hero-cta",
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
                "-=0.6"
            );
    }, { scope: containerRef } );

    return (
        <section ref={ containerRef } className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
            {/* Background Decor (Sublime White Glow) */ }
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />

            <div className="container px-4 text-center">
                {/* Supertitle Badge */ }
                <div className="flex justify-center mb-6">
                    <span className="hero-badge inline-flex items-center rounded-full border border-primary/20 bg-primary-soft px-4 py-1.5 text-xs md:text-sm font-medium text-primary">
                        سامانه‌های بومی هوشمندسازی کسب‌وکار و صنعت
                    </span>
                </div>

                {/* Main Title */ }
                <h1 className="hero-title max-w-4xl mx-auto text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.2]">
                    هوشمندسازی <span className="text-primary relative inline-block">
                        دارایی‌های حیاتی
                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent/30 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                        </svg>
                    </span>
                    <br className="hidden md:block" />
                    <span className="block mt-2 md:mt-4 text-2xl md:text-5xl lg:text-6xl font-bold text-foreground/90">
                        از انرژی تا سلامت
                    </span>
                </h1>

                {/* Subtitle */ }
                <p className="hero-desc mt-6 md:mt-8 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
                    شرکت بارمان محور اسپادانا، پیشگام در طراحی و استقرار راهکارهای جامع اتوماسیون صنعتی
                    و پلتفرم‌های دیجیتال؛ تبدیل داده‌های میدان به تصمیم‌های مدیریتی.
                </p>

                {/* CTAs */ }
                <div className="hero-cta mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/cng-automation"
                        className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-soft-lg hover:bg-primary/90 transition-all hover:-translate-y-0.5"
                    >
                        راهکار هوشمند CNG
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    </Link>

                    <Link
                        href="/clinicans"
                        className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-border bg-white px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary/50 transition-colors"
                    >
                        پلتفرم Clinicans
                    </Link>
                </div>
            </div>
        </section>
    );
}