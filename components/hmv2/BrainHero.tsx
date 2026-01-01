"use client";
import { useState, useEffect } from "react";
import { Play } from "lucide-react";
import { Reveal } from "@/components/hmv2/Reveal"; // Reusing the reveal from before

const words = [
    { text: "کنترل دقیق", color: "text-blue-400" },
    { text: "مدیریت هوشمند", color: "text-purple-400" },
    { text: "تصمیم‌سازی", color: "text-pink-400" },
    { text: "آسایش خیال", color: "text-cyan-400" },
];

export function BrainHero ()
{
    const [ index, setIndex ] = useState( 0 );

    useEffect( () =>
    {
        const interval = setInterval( () =>
        {
            setIndex( ( prev ) => ( prev + 1 ) % words.length );
        }, 2500 );
        return () => clearInterval( interval );
    }, [] );

    return (
        <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0D0C11] pt-32 lg:pt-0">

            {/* Background Ambience (Holographic Glows) */ }
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4A25AA] opacity-20 blur-[120px]"></div>
            <div className="pointer-events-none absolute left-[20%] top-[30%] -z-10 h-[500px] w-[500px] rounded-full bg-[#00C2FF] opacity-10 blur-[100px]"></div>

            <div className="container relative z-10 mx-auto px-6 text-center lg:px-12">
                <Reveal>
                    <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-7xl lg:text-8xl">
                        فناوری طراحی شده <br className="hidden md:block" />
                        برای <br className="md:hidden" />
                        <span className={ `inline-block min-w-[300px] transition-all duration-500 ${ words[ index ].color }` }>
                            { words[ index ].text }
                        </span>
                    </h1>
                </Reveal>

                <Reveal delay={ 0.2 }>
                    <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-[#D4D2EA]/80">
                        سامانه‌های بومی بارمان محور اسپادانا، زیرساخت‌های حیاتی انرژی و سلامت شما را با قدرت هوش مصنوعی پایش و مدیریت می‌کنند.
                    </p>
                </Reveal>

                <Reveal delay={ 0.4 }>
                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <button className="group flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-bold text-black transition-all hover:scale-105 hover:bg-gray-100">
                            <span>شروع همکاری</span>
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white transition-transform group-hover:translate-x-1">
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </button>
                        <button className="flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-lg font-medium text-white backdrop-blur-sm transition-all hover:bg-white/10">
                            <Play className="h-5 w-5 fill-current" />
                            مشاهده دمو
                        </button>
                    </div>
                </Reveal>
            </div>

            {/* Infinite Marquee Slider (Brain.fm Activity Bar) */ }
            <div className="mt-24 w-full border-y border-white/5 bg-white/[0.02] py-6 backdrop-blur-sm">
                <div className="relative flex w-full overflow-hidden">
                    <div className="flex min-w-full animate-scroll gap-12 whitespace-nowrap px-12">
                        { [ ...Array( 2 ) ].map( ( _, i ) => (
                            <div key={ i } className="flex gap-12">
                                <ActivityItem icon="⚡" label="پایش انرژی" />
                                <ActivityItem icon="🏥" label="مدیریت کلینیک" />
                                <ActivityItem icon="⛽" label="هوشمندسازی جایگاه" />
                                <ActivityItem icon="📊" label="تحلیل داده" />
                                <ActivityItem icon="🛡️" label="امنیت سایبری" />
                                <ActivityItem icon="🌐" label="اینترنت اشیاء" />
                                <ActivityItem icon="💳" label="پرداخت الکترونیک" />
                                <ActivityItem icon="🏭" label="اتوماسیون صنعتی" />
                            </div>
                        ) ) }
                    </div>
                </div>
            </div>
        </section>
    );
}

function ActivityItem ( { icon, label }: { icon: string; label: string; } )
{
    return (
        <div className="flex items-center gap-3 opacity-60 transition-opacity hover:opacity-100 cursor-default">
            <span className="text-2xl">{ icon }</span>
            <span className="text-sm font-bold uppercase tracking-widest text-white">{ label }</span>
        </div>
    );
}