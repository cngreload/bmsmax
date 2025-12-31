"use client";
import { ArrowLeft, Activity, Calendar, Users, PieChart } from "lucide-react";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function ClinicansHero ()
{
    const container = useRef( null );

    useGSAP(
        () =>
        {
            const tl = gsap.timeline( { defaults: { ease: "power3.out" } } );
            tl.fromTo( ".clin-fade", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 } );
            tl.fromTo( ".dash-el", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, stagger: 0.05 }, "-=0.4" );
        },
        { scope: container }
    );

    return (
        <section ref={ container } className="relative pt-24 pb-20 md:pt-32 bg-gradient-to-b from-white to-emerald-50/30">
            <div className="container px-4">
                <div className="text-center max-w-4xl mx-auto space-y-6 mb-16">
                    <span className="clin-fade inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold tracking-wide border border-emerald-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        پلتفرم بومی مدیریت هوشمند کلینیک
                    </span>
                    <h1 className="clin-fade text-4xl md:text-6xl font-extrabold text-foreground leading-[1.3]">
                        یک پلتفرم، <span className="text-emerald-600">تمام مدیریت کلینیک</span>
                    </h1>
                    <p className="clin-fade text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                        از نوبت‌دهی آنلاین و پرونده الکترونیک تا مدیریت مالی و باشگاه مشتریان.
                        کلینیکانز آشفتگی را به نظم تبدیل می‌کند تا شما بر درمان تمرکز کنید.
                    </p>
                    <div className="clin-fade flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-emerald-700 transition-all hover:-translate-y-0.5">
                            درخواست دمو رایگان
                            <ArrowLeft className="w-4 h-4" />
                        </button>
                        <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-8 py-3.5 text-sm font-bold text-foreground hover:bg-emerald-50 transition-colors">
                            مشاهده نمونه پنل
                        </button>
                    </div>
                </div>
                {/* Abstract CSS Dashboard Mockup */ }
                <div className="clin-fade relative max-w-5xl mx-auto rounded-2xl border border-border/60 bg-white/50 backdrop-blur-xl shadow-2xl p-2 md:p-3">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-px w-24 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
                    <div className="bg-slate-50 rounded-xl border border-border overflow-hidden h-[300px] md:h-[500px] relative">
                        {/* Sidebar */ }
                        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-64 border-l border-border bg-white p-4 hidden md:flex flex-col gap-4">
                            <div className="dash-el w-32 h-8 bg-slate-100 rounded-lg mb-4" />
                            { [ 1, 2, 3, 4, 5 ].map( ( i ) => (
                                <div key={ i } className="dash-el w-full h-10 bg-slate-50 rounded-lg" />
                            ) ) }
                        </div>
                        {/* Header */ }
                        <div className="absolute top-0 right-0 md:right-64 left-0 h-16 border-b border-border bg-white flex items-center justify-between px-6">
                            <div className="dash-el w-32 h-4 bg-slate-100 rounded" />
                            <div className="dash-el w-8 h-8 bg-emerald-100 rounded-full" />
                        </div>
                        {/* Main Content Area */ }
                        <div className="absolute top-16 right-0 md:right-64 left-0 bottom-0 p-6 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden">
                            {/* Stats Cards */ }
                            <div className="dash-el bg-white p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center mb-2">
                                    <Users size={ 16 } />
                                </div>
                                <div className="w-16 h-3 bg-slate-100 rounded mb-2" />
                                <div className="w-24 h-8 bg-slate-200 rounded" />
                            </div>
                            <div className="dash-el bg-white p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
                                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-500 flex items-center justify-center mb-2">
                                    <Activity size={ 16 } />
                                </div>
                                <div className="w-16 h-3 bg-slate-100 rounded mb-2" />
                                <div className="w-24 h-8 bg-slate-200 rounded" />
                            </div>
                            <div className="dash-el bg-white p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
                                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-500 flex items-center justify-center mb-2">
                                    <Calendar size={ 16 } />
                                </div>
                                <div className="w-16 h-3 bg-slate-100 rounded mb-2" />
                                <div className="w-24 h-8 bg-slate-200 rounded" />
                            </div>
                            {/* Large Chart Area */ }
                            <div className="dash-el md:col-span-2 bg-white rounded-xl border border-border shadow-sm p-4 relative overflow-hidden">
                                <div className="flex justify-between items-center mb-6">
                                    <div className="w-32 h-4 bg-slate-100 rounded" />
                                    <PieChart className="text-slate-300" size={ 20 } />
                                </div>
                                <div className="flex items-end gap-2 h-32 w-full px-2">
                                    { [ 40, 60, 45, 70, 50, 80, 65, 85 ].map( ( h, i ) => (
                                        <div key={ i } style={ { height: `${ h }%` } } className="flex-1 bg-emerald-500/80 rounded-t-sm" />
                                    ) ) }
                                </div>
                            </div>
                            {/* List Area */ }
                            <div className="dash-el bg-white rounded-xl border border-border shadow-sm p-4 space-y-3">
                                <div className="w-20 h-4 bg-slate-100 rounded mb-2" />
                                { [ 1, 2, 3 ].map( ( i ) => (
                                    <div key={ i } className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100" />
                                        <div className="w-full h-2 bg-slate-50 rounded" />
                                    </div>
                                ) ) }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}