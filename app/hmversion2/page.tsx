"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import
{
    Activity, Zap, Cpu, Server, ShieldCheck,
    ArrowRight, Menu, Play, CheckCircle2, BarChart3,
    Settings, Terminal, Globe, Share2,
    Monitor, Fuel, Home, Code2, Scan, Smartphone
} from "lucide-react";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin( ScrollTrigger );

// --- 1. UI Components ---

const Badge = ( {
    children,
    color = "cyan",
    className,
    icon: Icon
}: {
    children: React.ReactNode;
    color?: "cyan" | "amber" | "purple" | "blue";
    className?: string;
    icon?: React.ElementType;
} ) => (
    <span className={ cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase ring-1 ring-inset backdrop-blur-md shadow-lg",
        color === "cyan" && "bg-cyan-950/40 text-cyan-400 ring-cyan-500/40 shadow-cyan-500/10",
        color === "amber" && "bg-amber-950/40 text-amber-400 ring-amber-500/40 shadow-amber-500/10",
        color === "purple" && "bg-purple-950/40 text-purple-400 ring-purple-500/40 shadow-purple-500/10",
        color === "blue" && "bg-blue-950/40 text-blue-400 ring-blue-500/40 shadow-blue-500/10",
        className
    ) }>
        { Icon && <Icon className="w-3 h-3" /> }
        { children }
    </span>
);

const Section = ( { children, className, id }: { children: React.ReactNode; className?: string; id?: string; } ) => (
    <section id={ id } className={ cn( "relative w-full max-w-[1400px] mx-auto px-6 lg:px-12", className ) }>
        { children }
    </section>
);

const DataCard = ( {
    label,
    value,
    icon: Icon,
    trend,
    trendColor = "text-emerald-400"
}: {
    label: string;
    value: string;
    icon: React.ElementType;
    trend?: string;
    trendColor?: string;
} ) => (
    <div className="bg-industrial-surface/60 border border-white/10 p-5 rounded-2xl backdrop-blur-md group hover:border-cyan-500/40 hover:bg-white/[0.03] transition-all duration-300 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <Icon className="w-16 h-16 text-white" />
        </div>
        <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-2 bg-white/5 rounded-lg border border-white/5 group-hover:border-white/10 transition-colors">
                <Icon className="w-5 h-5 text-cyan-400" />
            </div>
            { trend && <span className={ cn( "text-[10px] font-mono font-bold bg-white/5 px-2 py-0.5 rounded-full", trendColor ) }>{ trend }</span> }
        </div>
        <div className="relative z-10">
            <div className="text-2xl font-bold text-white font-mono tracking-tight group-hover:scale-105 transition-transform origin-right">{ value }</div>
            <div className="text-[11px] text-slate-400 mt-1 uppercase tracking-widest font-medium">{ label }</div>
        </div>
    </div>
);

// --- 2. Advanced Navigation ---
const Navbar = () =>
{
    const [ scrolled, setScrolled ] = useState( false );
    useEffect( () =>
    {
        const handleScroll = () => setScrolled( window.scrollY > 50 );
        window.addEventListener( "scroll", handleScroll );
        return () => window.removeEventListener( "scroll", handleScroll );
    }, [] );

    return (
        <nav className={ cn(
            "fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-6 lg:px-12 transition-all duration-500",
            scrolled ? "bg-[#030712]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl" : "bg-transparent border-b border-white/5"
        ) }>
            <div className="flex items-center gap-12">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="h-10 w-10 relative bg-gradient-to-br from-cyan-600 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold shadow-[0_0_25px_rgba(6,182,212,0.4)] group-hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] transition-all duration-500 border border-white/10">
                        <span className="text-xl">B</span>
                    </div>
                    <div className="hidden lg:flex flex-col">
                        <span className="text-lg font-bold text-white leading-none tracking-wide font-sans">بارمان محور اسپادانا</span>
                        <span className="text-[10px] text-cyan-500 tracking-wide leading-none mt-1.5 font-semibold font-mono uppercase">Corporate Ecosystem</span>
                    </div>
                </Link>

                <div className="hidden xl:flex items-center gap-1">
                    { [
                        { name: "سامانه ICTS", href: "#icts" },
                        { name: "پلتفرم Clinicans", href: "#clinicans" },
                        { name: "صنعت ۴", href: "#industry4" },
                        { name: "اخبار", href: "#news" }
                    ].map( ( link ) => (
                        <Link key={ link.name } href={ link.href } className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-all">
                            { link.name }
                        </Link>
                    ) ) }
                </div>
            </div>

            <div className="flex items-center gap-6">
                <Link href="#contact" className="hidden lg:block text-sm font-bold text-white hover:text-cyan-400 transition-colors">تماس با ما</Link>
                <button className="hidden lg:flex bg-white text-black hover:bg-cyan-50 px-6 py-2.5 rounded-full text-sm font-bold transition-all items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transform hover:scale-105">
                    شروع همکاری
                    <ArrowRight className="w-4 h-4" />
                </button>
                <button className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"><Menu /></button>
            </div>
        </nav>
    );
};

// --- 3. Main Content ---

export default function HMVersion2Page ()
{
    useGSAP( () =>
    {
        // Holo Reveal Animation
        gsap.utils.toArray<HTMLElement>( ".holo-reveal" ).forEach( ( elem ) =>
        {
            gsap.fromTo( elem,
                { y: 50, opacity: 0, filter: "blur(12px)" },
                { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: elem, start: "top 90%" } }
            );
        } );

        // Image Parallax
        gsap.utils.toArray<HTMLElement>( ".parallax-img" ).forEach( ( elem ) =>
        {
            gsap.to( elem, {
                yPercent: -15,
                ease: "none",
                scrollTrigger: { trigger: elem, start: "top bottom", end: "bottom top", scrub: true }
            } );
        } );
    }, [] );

    return (
        <main className="min-h-screen bg-[#030712] text-slate-300 font-sans overflow-x-hidden selection:bg-cyan-500/30 scroll-smooth" dir="rtl">
            <Navbar />

            {/* === HERO SECTION: THE BRAIN === */ }
            <div className="relative pt-36 lg:pt-52 pb-24 overflow-hidden">
                {/* Background Visuals */ }
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>
                <div className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-blue-700/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>

                <Section className="grid lg:grid-cols-12 gap-16 items-center z-10">
                    {/* Text Content */ }
                    <div className="lg:col-span-7 space-y-8 holo-reveal">
                        <div className="flex items-center gap-3">
                            <Badge color="cyan" icon={ Cpu }>سامانه‌های بومی هوشمندسازی</Badge>
                            <span className="hidden sm:inline-block h-px w-8 bg-cyan-500/30"></span>
                            <span className="text-xs font-mono text-cyan-500/60 uppercase tracking-widest hidden sm:inline-block">EST. 2012 • ISFAHAN</span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.15] tracking-tight text-white">
                            هوشمندسازی <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-gradient-x">
                                دارایی‌های حیاتی؛
                            </span>
                            <br />
                            <span className="text-3xl lg:text-5xl text-slate-500 font-light mt-2 block">از انرژی تا سلامت</span>
                        </h1>

                        <div className="space-y-6 text-lg text-slate-400 leading-relaxed text-justify max-w-2xl border-r-2 border-white/10 pr-6">
                            <p>
                                بارمان زیرساختی بومی برای پایش، کنترل و مدیریت دیجیتال ساخته است؛ زیرساختی که امروز در <span className="text-white font-medium">جایگاه‌های سوخت CNG</span> و <span className="text-white font-medium">کلینیک‌های سلامت</span> در حال کار است.
                            </p>
                            <p className="text-base text-slate-500">
                                در بارمان‌محور اسپادانا، هوشمندسازی را از میدان واقعی آغاز کرده‌ایم؛ از طراحی سخت‌افزار تا نرم‌افزار مرکزی، ما قلب تپنده‌ی کنترل و مانیتورینگ را در اختیار می‌گیریم.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 pt-6">
                            <Link href="#icts">
                                <button className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full text-base font-bold shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:scale-105 transition-all duration-300">
                                    <span>سامانه هوشمند CNG</span>
                                    <div className="bg-black text-white p-1 rounded-full group-hover:rotate-45 transition-transform"><ArrowRight className="w-4 h-4" /></div>
                                </button>
                            </Link>
                            <Link href="#clinicans">
                                <button className="flex items-center gap-3 px-8 py-4 rounded-full text-base font-medium text-white border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all hover:border-white/20">
                                    <Activity className="w-5 h-5 text-purple-400" />
                                    پلتفرم سلامت
                                </button>
                            </Link>
                        </div>

                        {/* Industrial Metrics */ }
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 border-t border-white/5">
                            <DataCard label="پایش و کنترل" value="Industrial" icon={ Zap } trend="ACTIVE" />
                            <DataCard label="سلامت دیجیتال" value="HealthTech" icon={ Activity } trend="GROWTH" trendColor="text-purple-400" />
                            <DataCard label="هوش تجاری" value="Data-Driven" icon={ BarChart3 } />
                            <DataCard label="امنیت سایبری" value="Native Sec" icon={ ShieldCheck } trend="SECURE" />
                        </div>
                    </div>

                    {/* Hero Visual: The Digital Twin Terminal */ }
                    <div className="lg:col-span-5 relative holo-reveal perspective-1000">
                        <div className="relative z-10 w-full aspect-[4/5] rounded-3xl border border-white/10 bg-[#0B0F19]/90 backdrop-blur-xl overflow-hidden shadow-2xl transform rotate-y-[-5deg] transition-transform duration-500 hover:rotate-y-0 group">
                            {/* Image Background Layer */ }
                            <div className="absolute inset-0 z-0 opacity-20">
                                <Image src="/v2/all_platform_devices.webp" fill alt="Hardware" className="object-cover" />
                            </div>

                            {/* Header */ }
                            <div className="h-10 border-b border-white/10 flex items-center px-4 justify-between bg-[#05080F] relative z-10">
                                <div className="flex gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20 border border-amber-500/50"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
                                </div>
                                <div className="text-[10px] font-mono text-cyan-500 tracking-widest" dir="ltr">BARMAN_CORE_V2</div>
                            </div>

                            {/* Terminal & Widgets */ }
                            <div className="p-6 space-y-6 relative z-10 h-full overflow-hidden" dir="ltr">
                                <div className="font-mono text-xs text-slate-400 space-y-2 p-4 bg-black/40 rounded-xl border border-white/5">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                        <span className="text-green-400">System Online</span>
                                    </div>
                                    <p><span className="text-purple-400">Loading</span> Module: <span className="text-white">Hardware_Controller_v2.4</span>...</p>
                                    <p className="pl-4">{ ">" } Dispensers: <span className="text-cyan-400">CONNECTED (RS485)</span></p>
                                    <p className="pl-4">{ ">" } Medical Records: <span className="text-cyan-400">SYNCED (FHIR)</span></p>
                                </div>

                                {/* Feature Cards Visualized */ }
                                <div className="grid gap-3 mt-4">
                                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-default">
                                        <div className="p-2 bg-blue-500/10 rounded-lg">
                                            <Cpu className="w-6 h-6 text-blue-400" />
                                        </div>
                                        <div className="text-right flex-1">
                                            <div className="text-xs text-slate-400 font-mono">هسته پردازشی</div>
                                            <div className="text-sm font-bold text-white">Microcoding / Firmware</div>
                                        </div>
                                    </div>
                                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-default">
                                        <div className="p-2 bg-purple-500/10 rounded-lg">
                                            <Server className="w-6 h-6 text-purple-400" />
                                        </div>
                                        <div className="text-right flex-1">
                                            <div className="text-xs text-slate-400 font-mono">پلتفرم کسب‌وکار</div>
                                            <div className="text-sm font-bold text-white">Laravel Core Services</div>
                                        </div>
                                    </div>
                                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-default">
                                        <div className="p-2 bg-amber-500/10 rounded-lg">
                                            <Terminal className="w-6 h-6 text-amber-400" />
                                        </div>
                                        <div className="text-right flex-1">
                                            <div className="text-xs text-slate-400 font-mono">توسعه صنعتی</div>
                                            <div className="text-sm font-bold text-white">C# Integration</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Scanline Effect */ }
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent h-4 w-full animate-scanline pointer-events-none"></div>
                        </div>
                    </div>
                </Section>
            </div>

            {/* === INTRODUCTION TEXT === */ }
            <Section className="py-24 border-y border-white/5 bg-white/[0.01]">
                <div className="max-w-4xl mx-auto text-center space-y-8 holo-reveal">
                    <h2 className="text-3xl lg:text-4xl font-bold text-white">هسته‌ی مشترک فناوری <span className="text-cyan-400">ICTS</span> و <span className="text-purple-400">Clinicans</span></h2>
                    <div className="space-y-4 text-lg text-slate-400 leading-relaxed">
                        <p className="font-bold text-white text-xl">از داده‌ی میدان تا داشبورد مدیریت</p>
                        <p>
                            از داده‌های لحظه‌ای میدان تا داشبوردهای مدیریتی؛ یک زیست‌بوم یکپارچه برای پایش، کنترل و تصمیم‌سازی در زیرساخت‌های حیاتی، جایگاه‌های CNG و کلینیک‌های سلامت و زیبایی.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-right mt-8 text-sm text-slate-300">
                        <div className="flex gap-3 items-center bg-white/5 p-4 rounded-lg border border-white/5">
                            <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0" />
                            تنها تولیدکننده‌ی سامانه بومی CNG با پایلوت ملی
                        </div>
                        <div className="flex gap-3 items-center bg-white/5 p-4 rounded-lg border border-white/5">
                            <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0" />
                            ترکیب سخت‌افزار، نرم‌افزار و تجربه میدانی
                        </div>
                        <div className="flex gap-3 items-center bg-white/5 p-4 rounded-lg border border-white/5">
                            <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0" />
                            طراحی‌شده برای تصمیم‌های حساس و داده‌های دقیق
                        </div>
                        <div className="flex gap-3 items-center bg-white/5 p-4 rounded-lg border border-white/5">
                            <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0" />
                            از صنعت ۴.۰ تا سلامت دیجیتال
                        </div>
                    </div>
                </div>
            </Section>

            {/* === TECH STACK TICKER === */ }
            <div className="bg-[#05080F] py-10 overflow-hidden relative">
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.05] pointer-events-none"></div>
                <div className="container mx-auto px-6 text-center mb-8">
                    <Badge color="blue" className="mb-2">پشته‌ی فناوری بارمان</Badge>
                </div>
                <div className="flex animate-scroll whitespace-nowrap">
                    { [ ...Array( 6 ) ].map( ( _, i ) => (
                        <div key={ i } className="flex gap-24 px-12">
                            { [
                                { name: "Laravel", desc: "Web Services Core" },
                                { name: "C# .NET", desc: "Industrial Dev" },
                                { name: "Microcoding", desc: "Firmware Design" },
                                { name: "React / Next.js", desc: "Modern Frontend" },
                                { name: "PostgreSQL", desc: "Secure Database" },
                                { name: "Docker", desc: "Containerization" }
                            ].map( ( tech, idx ) => (
                                <div key={ idx } className="flex flex-col items-center justify-center text-center opacity-60 hover:opacity-100 transition-opacity cursor-default">
                                    <span className="text-white font-bold font-mono text-2xl tracking-tighter">{ tech.name }</span>
                                    <span className="text-xs text-cyan-500 font-mono mt-2 tracking-widest uppercase">{ tech.desc }</span>
                                </div>
                            ) ) }
                        </div>
                    ) ) }
                </div>
            </div>

            {/* === BENTO GRID (TECH WORLDS) === */ }
            <Section className="py-32">
                <div className="text-center mb-16 holo-reveal">
                    <Badge color="purple" icon={ Globe }>حوزه‌های نوآوری</Badge>
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mt-6 mb-4">جهان‌هایی که فناوری بارمان در آن‌ها نفس می‌کشد</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">از پلتفرم‌های دیجیتال تا اتوماسیون صنعت و زندگی روزمره، بارمان یک هسته‌ی مشترک دارد: هوشمندسازی دارایی‌ها.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-6 h-auto md:h-[800px] holo-reveal">
                    {/* Large Item - Industry 4 */ }
                    <div className="md:row-span-2 relative group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0F19] p-8 flex flex-col justify-end">
                        <div className="absolute inset-0 z-0">
                            <Image src="/v2/meditate_sit.webp" fill alt="Industry" className="object-cover opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/80 to-transparent"></div>
                        </div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-blue-600/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
                                <Monitor className="w-7 h-7 text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">صنعت ۴ و زیرساخت‌های هوشمند</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">راهکارهای ماژولار بر بستر سخت‌افزار و نرم‌افزار بومی برای کارخانجات و صنایع بزرگ.</p>
                        </div>
                    </div>

                    {/* Standard Item - Health */ }
                    <div className="relative group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0F19] p-6 hover:border-purple-500/40 transition-colors">
                        <div className="absolute right-0 top-0 w-32 h-32 bg-purple-500/10 blur-[50px] -z-10"></div>
                        <Activity className="w-10 h-10 text-purple-400 mb-4" />
                        <h3 className="text-xl font-bold text-white">سلامت دیجیتال</h3>
                        <p className="text-slate-500 text-sm mt-2">کلینیک‌های هوشمند و پرونده الکترونیک.</p>
                    </div>

                    {/* Standard Item - Energy */ }
                    <div className="relative group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0F19] p-6 hover:border-amber-500/40 transition-colors">
                        <div className="absolute right-0 top-0 w-32 h-32 bg-amber-500/10 blur-[50px] -z-10"></div>
                        <Zap className="w-10 h-10 text-amber-400 mb-4" />
                        <h3 className="text-xl font-bold text-white">پایش انرژی</h3>
                        <p className="text-slate-500 text-sm mt-2">مدیریت مصرف و جلوگیری از هدررفت.</p>
                    </div>

                    {/* Wide Item - Data */ }
                    <div className="md:col-span-2 relative group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0F19] p-8 flex items-center justify-between">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 to-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative z-10 max-w-md">
                            <BarChart3 className="w-12 h-12 text-cyan-400 mb-4" />
                            <h3 className="text-2xl font-bold text-white">داشبوردها و تصمیم‌سازی</h3>
                            <p className="text-slate-400 mt-2">تبدیل داده‌های خام میدان به بینش‌های استراتژیک مدیریتی.</p>
                        </div>
                        <div className="hidden md:block w-48 h-32 relative">
                            <Image src="/v2/increase_focus_chart.webp" fill alt="Chart" className="object-contain opacity-60" />
                        </div>
                    </div>

                    {/* Standard Item - Automation */ }
                    <div className="relative group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0F19] p-6 hover:border-green-500/40 transition-colors">
                        <Settings className="w-10 h-10 text-green-400 mb-4" />
                        <h3 className="text-xl font-bold text-white">اتوماسیون کسب‌وکار</h3>
                    </div>

                    {/* Standard Item - Platforms */ }
                    <div className="relative group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0F19] p-6 hover:border-cyan-500/40 transition-colors">
                        <Code2 className="w-10 h-10 text-cyan-400 mb-4" />
                        <h3 className="text-xl font-bold text-white">پلتفرم‌های دیجیتال</h3>
                    </div>

                    {/* Standard Item - Smart Home */ }
                    <div className="relative group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0F19] p-6 hover:border-orange-500/40 transition-colors">
                        <Home className="w-10 h-10 text-orange-400 mb-4" />
                        <h3 className="text-xl font-bold text-white">خانه و زندگی هوشمند</h3>
                    </div>
                </div>
            </Section>

            {/* === PRODUCT 1: ICTS (CNG) === */ }
            <Section id="icts" className="py-32 border-t border-white/5">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Visual Column */ }
                    <div className="order-2 lg:order-1 relative holo-reveal sticky top-32">
                        <div className="absolute inset-0 bg-blue-600/20 blur-[100px] -z-10 rounded-full"></div>
                        {/* Video/Image Container */ }
                        <div className="bg-[#05080F] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative aspect-video flex items-center justify-center group cursor-pointer hover:border-cyan-500/30 transition-colors">
                            <Image src="/v2/all_platform_devices.webp" fill alt="CNG Pilot" className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                            <div className="relative z-10 w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                                <Play className="w-8 h-8 text-white fill-white ml-1" />
                            </div>
                            <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur rounded-xl p-4 border border-white/10">
                                <p className="text-white text-sm font-bold mb-1">مشاهده ویدیوی پایلوت ملی</p>
                                <p className="text-xs text-slate-400">گزارش رسمی مهندس یوسفی، مدیر پروژه هوشمندسازی جایگاه‌های CNG</p>
                            </div>
                        </div>
                    </div>

                    {/* Content Column */ }
                    <div className="order-1 lg:order-2 space-y-8 holo-reveal">
                        <div className="space-y-3">
                            <Badge color="blue" icon={ Fuel }>انرژی، ایمنی و زیرساخت‌های حیاتی</Badge>
                            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                                سامانه هوشمند کنترل و مانیتورینگ <br />
                                <span className="text-cyan-400">جایگاه‌های CNG</span>
                            </h2>
                            <p className="text-slate-400 font-medium">جایی که فناوری، ایمنی و بهره‌وری به هم می‌رسند.</p>
                        </div>

                        <div className="prose prose-invert prose-lg text-slate-400 text-justify">
                            <p>
                                داستان این سامانه از دل یک نیاز واقعی آغاز شد؛ نیازی به نظارت دقیق، سریع و ایمن بر فرآیندهایی که هر روز با جان و سرمایه‌ی مردم گره خورده‌اند. پاسخی که بارمان به این نیاز داد، صرفاً یک محصول نبود؛ تحولی بومی و جسورانه در صنعت سوخت کشور بود.
                            </p>
                        </div>

                        {/* Feature Highlight */ }
                        <div className="bg-gradient-to-r from-cyan-950/30 to-transparent border-r-4 border-cyan-500 p-6 rounded-l-xl">
                            <h4 className="text-white font-bold mb-2">نقطه‌ی عطف سامانه:</h4>
                            <p className="text-sm text-slate-300 leading-relaxed">
                                قابلیت شناسایی خودکار خودروهای غیر استاندارد؛ راهکاری که با پیشگیری از حوادث و کاهش ریسک‌های پنهان، ایمنی را از یک شعار به واقعیتی ملموس تبدیل می‌کند.
                            </p>
                        </div>

                        <ul className="space-y-4 pt-4">
                            { [
                                "پایش و کنترل لحظه‌ای تجهیزات، نازل‌ها و زیرساخت‌های حیاتی",
                                "کاهش ریسک حوادث با شناسایی خودکار خودروهای پرخطر",
                                "تولید گزارش‌ها و بینش مدیریتی برای انطباق با الزامات",
                                "یکپارچگی سخت‌افزار و نرم‌افزار بومی در مقیاس ملی"
                            ].map( ( item, i ) => (
                                <li key={ i } className="flex gap-4 items-start group">
                                    <div className="w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                                        <CheckCircle2 className="w-4 h-4 text-cyan-500" />
                                    </div>
                                    <span className="text-slate-300 text-sm leading-relaxed pt-0.5">{ item }</span>
                                </li>
                            ) ) }
                        </ul>

                        <button className="flex items-center gap-2 text-cyan-400 font-bold hover:text-white transition-colors mt-4 group">
                            مشاهده جزئیات سامانه جایگاه‌های CNG
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform" />
                        </button>
                    </div>
                </div>
            </Section>

            {/* === PRODUCT 2: CLINICANS === */ }
            <Section id="clinicans" className="py-32 border-t border-white/5">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <div className="space-y-8 holo-reveal">
                        <div className="space-y-3">
                            <Badge color="purple" icon={ Activity }>سلامت دیجیتال و کلینیک‌های هوشمند</Badge>
                            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                                Clinicans <br />
                                <span className="text-slate-500 text-3xl">پلتفرم فول‌استک مدیریت کلینیک</span>
                            </h2>
                            <p className="text-purple-400 font-bold">از نوبت‌دهی تا رشد درآمد؛ همه‌چیز در یک بستر.</p>
                        </div>

                        <p className="text-base text-slate-400 leading-relaxed text-justify">
                            Clinicans پاسخی است به کلینیک‌هایی که می‌خواهند از مدیریت روزمره‌ی شلوغ و ابزارهای پراکنده عبور کنند. این پلتفرم فول‌استک، لایه‌های مختلف مدیریت کلینیک را – از نوبت‌دهی و پرونده‌ی سلامت تا مالی، ارتباط با بیمار و مارکتینگ – در یک پنل یکپارچه گردآورده است.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                            { [
                                "یکپارچه‌سازی نوبت‌دهی و مالی",
                                "ابزارهای مارکتینگ و پیامک",
                                "پشتیبانی از سناریوهای پیچیده",
                                "پرونده الکترونیک (EHR)"
                            ].map( ( item, i ) => (
                                <div key={ i } className="bg-white/[0.02] border border-white/5 p-4 rounded-xl flex gap-3 items-center hover:bg-purple-500/5 hover:border-purple-500/20 transition-all cursor-default">
                                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                                    <span className="text-sm text-slate-300 font-medium">{ item }</span>
                                </div>
                            ) ) }
                        </div>

                        <button className="flex items-center gap-2 text-purple-400 font-bold hover:text-white transition-colors mt-4 group">
                            آشنایی با پلتفرم Clinicans
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform" />
                        </button>
                    </div>

                    <div className="relative holo-reveal sticky top-32">
                        <div className="absolute inset-0 bg-purple-500/10 blur-[100px] -z-10 rounded-full"></div>
                        {/* Glass Dashboard Mockup */ }
                        <div className="bg-[#0B0F19]/90 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>

                            <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="text-white font-bold text-sm">Clinicans Dashboard v2.0</div>
                            </div>

                            <div className="grid gap-4">
                                {/* Widget 1 */ }
                                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex justify-between items-center relative overflow-hidden">
                                    <div className="relative z-10">
                                        <div className="text-slate-400 text-xs mb-1">نوبت‌های امروز</div>
                                        <div className="text-white font-bold text-2xl">۴۸ بیمار</div>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                        <Activity className="text-green-400 w-6 h-6" />
                                    </div>
                                </div>

                                {/* Widget 2 */ }
                                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex justify-between items-center">
                                    <div>
                                        <div className="text-slate-400 text-xs mb-1">درآمد ماهانه</div>
                                        <div className="text-white font-bold text-2xl">۸۵۰ میلیون</div>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                                        <BarChart3 className="text-blue-400 w-6 h-6" />
                                    </div>
                                </div>

                                {/* Chart Area */ }
                                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 h-32 relative flex items-end justify-between px-2 gap-2">
                                    { [ 30, 50, 45, 70, 90, 65, 80 ].map( ( h, i ) => (
                                        <div key={ i } style={ { height: `${ h }%` } } className="flex-1 bg-gradient-to-t from-purple-500/20 to-purple-500 rounded-t-sm hover:to-pink-500 transition-colors"></div>
                                    ) ) }
                                </div>
                            </div>

                            <div className="mt-6 flex items-center gap-3 justify-center text-xs text-slate-500">
                                <Smartphone className="w-4 h-4" />
                                <span>نسخه موبایل و دسکتاپ</span>
                            </div>
                        </div>

                        {/* Floating Elements */ }
                        <div className="absolute -bottom-5 -right-5 bg-[#1a1f2e] border border-white/10 p-4 rounded-2xl shadow-xl animate-float">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400">
                                    <Scan className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-white">پذیرش سریع</div>
                                    <div className="text-[10px] text-pink-400">QR Code Scan</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* === COOPERATION / R&D === */ }
            <Section id="cooperation" className="py-32 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-[#030712] to-amber-950/10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="max-w-4xl mx-auto text-center space-y-8 holo-reveal relative z-10">
                    <Badge color="amber" icon={ Share2 }>همکاری‌های استراتژیک</Badge>
                    <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
                        سرمایه‌گذاری بر یک <span className="text-amber-500">هسته‌ی بومی</span> <br />
                        برای هوشمندسازی نسل بعد
                    </h2>
                    <p className="text-lg text-slate-400 leading-relaxed max-w-3xl mx-auto">
                        از صنعت و انرژی تا خدمات و زندگی روزمره؛ معماری ماژولار بارمان آماده‌ی خلق نسل بعدی محصولات هوشمند است.
                        ما به‌دنبال شراکت‌های صرفاً مالی نیستیم؛ به‌دنبال هم‌افزایی با بازیگران آینده‌نگر هستیم.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 text-right mt-12">
                        { [
                            "دسترسی به زیرساخت آزموده‌شده‌ی هوشمندسازی",
                            "طراحی محصول مشترک متناسب با مدل کسب‌وکار شریک",
                            "کاهش ریسک فنی با استفاده از ماژول‌های آماده",
                            "ورود به حوزه‌های جدید: فضاهای زندگی و کار هوشمند"
                        ].map( ( item, i ) => (
                            <div key={ i } className="flex items-start gap-4 p-5 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-amber-500/30 transition-colors group">
                                <div className="mt-1 w-2 h-2 rounded-full bg-amber-500 group-hover:scale-125 transition-transform"></div>
                                <span className="text-base text-slate-300 group-hover:text-white transition-colors">{ item }</span>
                            </div>
                        ) ) }
                    </div>

                    <div className="pt-12">
                        <button className="bg-white text-black px-12 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform shadow-2xl shadow-amber-500/20 flex items-center gap-3 mx-auto">
                            فرصت‌های همکاری و سرمایه‌گذاری
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </Section>

            {/* === FOOTER === */ }
            <footer id="contact" className="border-t border-white/10 bg-[#02040a] pt-24 pb-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-50"></div>
                <Section>
                    <div className="grid md:grid-cols-4 gap-12 mb-16">
                        <div className="col-span-2 space-y-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold border border-white/10">B</div>
                                <span className="text-2xl font-bold text-white tracking-wide">بارمان محور اسپادانا</span>
                            </div>
                            <p className="text-slate-500 max-w-sm leading-relaxed text-sm">
                                توسعه سامانه‌های بومی پایش، کنترل و هوشمندسازی برای زیرساخت‌های حیاتی، جایگاه‌های CNG و کلینیک‌های سلامت و زیبایی.
                            </p>
                            <div className="flex gap-4 pt-2">
                                <Globe className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
                                <Terminal className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
                            </div>
                        </div>

                        <div>
                            <h4 className="text-white font-bold mb-6 text-lg">لینک‌های اصلی</h4>
                            <ul className="space-y-4 text-slate-500 text-sm">
                                <li><Link href="#" className="hover:text-cyan-400 transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-cyan-500 rounded-full opacity-0 hover:opacity-100"></div>صفحه اصلی</Link></li>
                                <li><Link href="#icts" className="hover:text-cyan-400 transition-colors">سامانه ICTS جایگاه‌های CNG</Link></li>
                                <li><Link href="#clinicans" className="hover:text-cyan-400 transition-colors">پلتفرم Clinicans</Link></li>
                                <li><Link href="#industry4" className="hover:text-cyan-400 transition-colors">هوشمندسازی صنعت ۴</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-bold mb-6 text-lg">تماس و همکاری</h4>
                            <p className="text-slate-500 text-sm leading-relaxed mb-4">
                                برای گفت‌وگو درباره استقرار سامانه یا طراحی راهکار اختصاصی:
                            </p>
                            <Link href="#contact" className="text-cyan-400 font-bold text-sm hover:underline flex items-center gap-2">
                                تماس با ما <ArrowRight className="w-4 h-4" />
                            </Link>
                            <p className="text-xs text-slate-600 mt-6 pt-6 border-t border-white/5">اطلاعات تماس و جزئیات حقوقی در نسخه‌های بعدی وب‌سایت تکمیل خواهند شد.</p>
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
                        <p>© ۲۰۲۶ بارمان محور اسپادانا. تمامی حقوق محفوظ است.</p>
                        <div className="mt-4 md:mt-0 font-mono text-cyan-900/50">
                            ENGINEERED IN ISFAHAN
                        </div>
                    </div>
                </Section>
            </footer>
        </main>
    );
}