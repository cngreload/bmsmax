"use client";

import { useEffect, useState } from "react";
import
{
    SiLaravel,
    SiSharp,
    SiNextdotjs,
    SiDotnet,
    SiPostgresql,
    SiDocker,
    SiRedis,
} from "react-icons/si";
import { LuCpu, LuGlobe } from "react-icons/lu"; // Fixed: LuBarChart exists
import { BsBarChartLineFill } from "react-icons/bs";

// Tech stack with your original short descriptions and correct icons
const techItems = [
    { id: 1, label: "Laravel", description: "هسته‌ی وب‌سرویس‌ها", icon: SiLaravel },
    { id: 2, label: "C# .NET", description: "توسعه‌ی صنعتی", icon: SiSharp },
    { id: 3, label: "Microcoding", description: "کنترلرهای میدانی", icon: LuCpu },
    { id: 4, label: "Next.js", description: "فرانت‌اند مدرن", icon: SiNextdotjs },
    { id: 5, label: ".NET", description: "زیرساخت صنعتی", icon: SiDotnet },
    { id: 6, label: "PostgreSQL", description: "پایگاه داده", icon: SiPostgresql },
    { id: 7, label: "Docker", description: "زیرساخت کانتینری", icon: SiDocker },
    { id: 8, label: "Redis", description: "کش و پردازش سریع", icon: SiRedis },
    { id: 9, label: "IoT", description: "اینترنت اشیاء", icon: LuGlobe },
    { id: 10, label: "Analytics", description: "هوش تجاری", icon: BsBarChartLineFill },
] as const;

const CARD_COUNT = 3;
const BASE_INTERVAL_MS = 4800;
const CARD_STAGGER_MS = 1200;

export default function TechStrip ()
{
    const [ cardIndices, setCardIndices ] = useState<number[]>( () =>
        Array.from( { length: CARD_COUNT }, ( _, i ) => i )
    );

    useEffect( () =>
    {
        const intervals = Array.from( { length: CARD_COUNT }, ( _, cardIdx ) =>
        {
            const delay = BASE_INTERVAL_MS + cardIdx * CARD_STAGGER_MS;
            return setInterval( () =>
            {
                setCardIndices( ( prev ) =>
                    prev.map( ( val, idx ) =>
                        idx === cardIdx ? ( val + 1 ) % techItems.length : val
                    )
                );
            }, delay );
        } );

        return () => intervals.forEach( clearInterval );
    }, [] );

    const visibleItems = cardIndices.map( ( idx ) => techItems[ idx ] );

    return (
        <section className="border-y border-border/40 bg-secondary/20 py-10 md:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Title */ }
                <div className="mb-8 text-center">
                    <h2 className="text-lg md:text-xl font-bold tracking-tight text-foreground">
                        پشته‌ی فناوری بارمان
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                        ترکیبی از فناوری‌های مدرن و صنعتی برای هوشمندسازی پایدار و امن
                    </p>
                </div>

                {/* 3 Cards – Always horizontal row, shrinks naturally on mobile */ }
                <div className="grid grid-cols-3 gap-3 md:gap-6">
                    { visibleItems.map( ( item, cardIndex ) =>
                    {
                        const Icon = item.icon;
                        const key = `${ cardIndex }-${ item.id }`;

                        return (
                            <div
                                key={ key }
                                className="flex h-full flex-col items-center justify-start rounded-[22px] bg-white px-3 py-5 text-center shadow-sm transition-all duration-300 hover:shadow-lg sm:px-5 sm:py-7"
                                style={ {
                                    background: "linear-gradient(white, white) padding-box, radial-gradient(circle at center, rgba(120,119,198,0.15) 0%, transparent 70%) border-box",
                                    border: "1px solid transparent",
                                } }
                            >
                                {/* Icon */ }
                                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-md sm:h-12 sm:w-12">
                                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                                </div>

                                {/* Label + Description */ }
                                <div className="space-y-1.5">
                                    <div className="text-xs font-bold text-foreground sm:text-sm">
                                        { item.label }
                                    </div>
                                    <div className="text-[10px] leading-relaxed text-muted-foreground sm:text-xs">
                                        { item.description }
                                    </div>
                                </div>
                            </div>
                        );
                    } ) }
                </div>
            </div>
        </section>
    );
}