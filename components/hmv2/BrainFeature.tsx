"use client";
import { Reveal } from "@/components/hmv2/Reveal";

interface BrainFeatureProps
{
    title: string;
    highlight: string;
    description: string;
    imageSrc?: string; // We'll use CSS placeholders if no image
    glowColor: "purple" | "blue" | "red";
    align: "left" | "right";
    stats?: { value: string; label: string; }[];
}

export function BrainFeature ( { title, highlight, description, glowColor, align, stats }: BrainFeatureProps )
{
    const isRight = align === "right";

    // Glow color mapping based on Brain.fm's exact glows
    const glows = {
        purple: "bg-[#932366]",
        blue: "bg-[#00C2FF]",
        red: "bg-[#FF3366]",
    };

    return (
        <section className="relative overflow-hidden bg-[#0D0C11] py-32">
            <div className="container mx-auto px-6 lg:px-12">
                <div className={ `flex flex-col gap-16 lg:flex-row lg:items-center ${ isRight ? "" : "lg:flex-row-reverse" }` }>

                    {/* Text Content */ }
                    <div className="flex-1 space-y-8 z-10">
                        <Reveal>
                            <h2 className="text-4xl font-bold leading-[1.1] text-white lg:text-6xl">
                                { title } <br />
                                <span className="relative inline-block">
                                    <span className="relative z-10">{ highlight }</span>
                                    {/* Underline Highlight Effect */ }
                                    <span className={ `absolute bottom-2 left-0 -z-0 h-4 w-full ${ glows[ glowColor ] } opacity-60 blur-lg` }></span>
                                </span>
                            </h2>
                        </Reveal>
                        <Reveal delay={ 0.2 }>
                            <p className="max-w-xl text-xl leading-relaxed text-[#D4D2EA]/80">
                                { description }
                            </p>
                        </Reveal>

                        { stats && (
                            <Reveal delay={ 0.4 }>
                                <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                                    { stats.map( ( stat, i ) => (
                                        <div key={ i }>
                                            <div className="text-3xl font-bold text-white">{ stat.value }</div>
                                            <div className="text-sm text-[#D4D2EA]/60">{ stat.label }</div>
                                        </div>
                                    ) ) }
                                </div>
                            </Reveal>
                        ) }
                    </div>

                    {/* Visual Content (Glass Card + Glow) */ }
                    <div className="relative flex-1">
                        {/* Background Aura */ }
                        <div className={ `absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full ${ glows[ glowColor ] } opacity-20 blur-[100px]` }></div>

                        <Reveal delay={ 0.3 } className="relative z-10">
                            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-2 backdrop-blur-2xl shadow-2xl">
                                <div className="relative aspect-square w-full rounded-2xl bg-[#0D0C11]/50 overflow-hidden flex items-center justify-center">
                                    {/* Placeholder for Product UI - Replacing specific images with CSS Graphics */ }
                                    <div className="relative h-full w-full p-8">
                                        {/* Mock UI Elements */ }
                                        <div className="absolute top-8 right-8 h-3 w-3 rounded-full bg-red-500"></div>
                                        <div className="absolute top-8 right-14 h-3 w-3 rounded-full bg-yellow-500"></div>
                                        <div className="absolute top-8 right-20 h-3 w-3 rounded-full bg-green-500"></div>

                                        <div className="mt-12 space-y-4">
                                            <div className="h-32 w-full rounded-xl bg-gradient-to-r from-white/5 to-white/10 animate-pulse"></div>
                                            <div className="flex gap-4">
                                                <div className="h-20 w-1/2 rounded-xl bg-white/5"></div>
                                                <div className="h-20 w-1/2 rounded-xl bg-white/5"></div>
                                            </div>
                                            <div className="h-8 w-2/3 rounded-lg bg-white/5"></div>
                                        </div>

                                        {/* Floating "Status" Card */ }
                                        <div className="absolute bottom-12 left-8 right-8 rounded-xl border border-white/10 bg-[#0D0C11]/80 p-4 backdrop-blur-md shadow-lg flex items-center gap-4">
                                            <div className={ `h-10 w-10 rounded-full ${ glows[ glowColor ] } flex items-center justify-center text-white font-bold` }>
                                                %
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-400">بازدهی سیستم</div>
                                                <div className="text-lg font-bold text-white">۹۸.۵٪ افزایش</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                </div>
            </div>
        </section>
    );
}