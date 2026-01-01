"use client";

import Link from "next/link";
import { ArrowLeft, Cpu, Zap, Brain, Target, Shield, BarChart3, CloudLightning, HeartPulse, Cctv, Database, CheckCircle } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * HeroSection – Final Version with Center-to-Outward Line Animation
 */
export default function HeroSection ()
{
    const containerRef = useRef<HTMLDivElement>( null );
    const [ activeStatement, setActiveStatement ] = useState( 0 );
    const [ mousePosition, setMousePosition ] = useState( { x: 0, y: 0 } );
    const [ hasAnimated, setHasAnimated ] = useState( false );

    // Track mouse for parallax effect
    useEffect( () =>
    {
        const handleMouseMove = ( e: MouseEvent ) =>
        {
            const x = ( e.clientX / window.innerWidth - 0.5 ) * 15;
            const y = ( e.clientY / window.innerHeight - 0.5 ) * 15;
            setMousePosition( { x, y } );
        };

        window.addEventListener( 'mousemove', handleMouseMove );
        return () => window.removeEventListener( 'mousemove', handleMouseMove );
    }, [] );

    // Single-run entrance animations with center-to-outward lines
    useGSAP(
        () =>
        {
            if ( hasAnimated ) return;

            const tl = gsap.timeline( {
                defaults: { ease: "power3.out", duration: 0.8 },
                onComplete: () => setHasAnimated( true )
            } );

            // Staggered entrance sequence
            tl.fromTo(
                ".hero-badge",
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.9 }
            )
                .fromTo(
                    ".hero-title-main",
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1 },
                    "-=0.5"
                )
                .fromTo(
                    ".hero-mission",
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8 },
                    "-=0.6"
                )
                .fromTo(
                    ".tech-flow-center",
                    { scale: 0.5, opacity: 0, rotation: -180 },
                    { scale: 1, opacity: 1, rotation: 0, duration: 1 },
                    "-=0.5"
                )
                .fromTo(
                    ".tech-flow-left",
                    { x: -50, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.7 },
                    "-=0.8"
                )
                .fromTo(
                    ".tech-flow-right",
                    { x: 50, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.7 },
                    "-=0.8"
                )
                // Center-to-left line animation
                .fromTo(
                    ".line-left",
                    { scaleX: 0, transformOrigin: "right center" },
                    { scaleX: 1, duration: 0.6, ease: "power2.inOut" },
                    "-=0.5"
                )
                // Center-to-right line animation
                .fromTo(
                    ".line-right",
                    { scaleX: 0, transformOrigin: "left center" },
                    { scaleX: 1, duration: 0.6, ease: "power2.inOut" },
                    "-=0.6"
                )
                .fromTo(
                    ".power-statement",
                    { x: -20, opacity: 0 },
                    { x: 0, opacity: 1, stagger: 0.15, duration: 0.6 },
                    "-=0.4"
                )
                .fromTo(
                    ".hero-cta-container",
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.7 },
                    "-=0.3"
                );
        },
        { scope: containerRef }
    );

    // Smooth statement switching
    useEffect( () =>
    {
        if ( !hasAnimated ) return;

        gsap.to( `.statement-${ activeStatement }`, {
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out",
            overwrite: true
        } );

        [ 0, 1, 2 ].forEach( i =>
        {
            if ( i !== activeStatement )
            {
                gsap.to( `.statement-${ i }`, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out",
                    overwrite: true
                } );
            }
        } );
    }, [ activeStatement, hasAnimated ] );

    // Power Statements
    const powerStatements = [
        {
            id: 0,
            icon: Shield,
            title: "انحصار ملی در فناوری",
            statement: "تنها تولیدکننده‌ی سامانه بومی کنترل و مانیتورینگ جایگاه‌های CNG با پایلوت موفق در سطح ملی",
            emphasis: "تنها تولیدکننده‌ی سامانه بومی",
            color: "text-blue-600",
            bgColor: "bg-gradient-to-br from-blue-50/80 to-white",
            borderColor: "border-blue-300",
            iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500"
        },
        {
            id: 1,
            icon: Zap,
            title: "ترکیب دانش جامع",
            statement: "ترکیب سخت‌افزار، نرم‌افزار و تجربه‌ی میدانی در حوزه‌های انرژی و سلامت",
            emphasis: "ترکیب سخت‌افزار، نرم‌افزار و تجربه‌ی میدانی",
            color: "text-amber-600",
            bgColor: "bg-gradient-to-br from-amber-50/80 to-white",
            borderColor: "border-amber-300",
            iconBg: "bg-gradient-to-br from-amber-500 to-orange-500"
        },
        {
            id: 2,
            icon: Brain,
            title: "هسته‌ی تصمیم‌ساز",
            statement: "طراحی‌شده برای تصمیم‌های حساس؛ مبتنی بر داده‌های دقیق، به‌روز و قابل اتکا",
            emphasis: "طراحی‌شده برای تصمیم‌های حساس",
            color: "text-emerald-600",
            bgColor: "bg-gradient-to-br from-emerald-50/80 to-white",
            borderColor: "border-emerald-300",
            iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500"
        }
    ];

    return (
        <section
            ref={ containerRef }
            className="relative pt-20 pb-16 md:pt-32 md:pb-28 overflow-hidden"
            aria-labelledby="hero-heading"
            style={ {
                transform: `translate(${ mousePosition.x * 0.3 }px, ${ mousePosition.y * 0.3 }px)`,
                transition: 'transform 0.1s ease-out'
            } }
        >
            {/* Advanced Gradient Background */ }
            <div className="absolute inset-0 -z-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-emerald-50/20" />

                <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-gradient-to-r from-primary/10 via-transparent to-accent/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-l from-emerald-100/20 via-transparent to-amber-100/20 rounded-full blur-3xl" />

                { [ ...Array( 12 ) ].map( ( _, i ) => (
                    <div
                        key={ i }
                        className="absolute w-1 h-1 bg-primary/20 rounded-full"
                        style={ {
                            left: `${ Math.random() * 100 }%`,
                            top: `${ Math.random() * 100 }%`,
                        } }
                    />
                ) ) }
            </div>

            <div className="container px-4 mx-auto relative z-10">
                {/* Premium Badge */ }
                <div className="flex justify-center mb-10">
                    <div className="hero-badge relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur group-hover:blur-lg transition-all duration-500" />
                        <div className="relative flex items-center gap-3 rounded-full border-2 border-primary/20 bg-white/90 backdrop-blur-md px-6 py-3.5">
                            <div className="flex items-center gap-2">
                                <div className="p-2 rounded-full bg-gradient-to-r from-primary to-primary/80">
                                    <Target className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-base font-bold text-gray-900">
                                    حامی سرسخت فناوری‌های بومی
                                </span>
                            </div>
                            <div className="h-5 w-px bg-gray-300" />
                            <span className="text-sm text-gray-600">
                                بارمان محور اسپادانا
                            </span>
                        </div>
                    </div>
                </div>

                {/* Commanding Heading */ }
                <div className="max-w-5xl mx-auto mb-10 text-center">
                    <h1 id="hero-heading" className="hero-title-main">
                        <span className="block text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-4">
                            <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
                                هوشمندسازی دارایی‌های حیاتی؛
                            </span>
                        </span>
                        <span className="block text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800">
                            از انرژی تا سلامت
                        </span>
                    </h1>

                    {/* Subtitle */ }
                    <p className="mt-6 text-xl md:text-2xl text-gray-600">
                        قدرت تصمیم‌گیری
                        <br />
                        بر اساس داده‌های حیاتی
                    </p>

                    {/* Mission Paragraph */ }
                    <div className="hero-mission mt-8 max-w-4xl mx-auto">
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200 shadow-lg">
                            بارمان زیرساختی بومی برای پایش، کنترل و مدیریت دیجیتال ساخته است؛ زیرساختی که امروز در جایگاه‌های سوخت CNG و کلینیک‌های سلامت و زیبایی در حال کار است و فردا آماده‌ی همراهی کسب‌وکارهای دیگر در مسیر هوشمندسازی است.
                        </p>
                    </div>
                </div>

                {/* Technology Core Visualization with Center-to-Outward Line Animation */ }
                <div className="relative max-w-4xl mx-auto mb-16">
                    <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                        {/* Left - Industry 4.0 */ }
                        <div className="tech-flow-left flex flex-col items-center text-center">
                            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-white border-2 border-blue-300 mb-4 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <CloudLightning className="w-10 h-10 text-blue-600" />
                            </div>
                            <div className="text-lg font-bold text-gray-900">صنعت ۴.۰</div>
                            <div className="text-sm text-gray-600 mt-1">انرژی هوشمند</div>
                        </div>

                        {/* Left Connection Line - Animates from center to left */ }
                        <div className="hidden md:block line-left absolute top-1/2 left-1/2 -translate-x-12 w-24 h-1 bg-gradient-to-r from-primary/50 to-blue-300 transform origin-right -z-10" />

                        {/* Center - Core Technology */ }
                        <div className="tech-flow-center relative">
                            <div className="relative">
                                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-full blur-xl" />
                                <div className="relative p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 border-2 border-primary/30 shadow-2xl">
                                    <div className="p-5 rounded-xl bg-gradient-to-r from-primary to-primary/80">
                                        <Cpu className="w-14 h-14 text-white" />
                                    </div>
                                </div>
                            </div>
                            <div className="text-center mt-4">
                                <div className="text-2xl font-black text-gray-900">یک هسته فناوری</div>
                                <div className="text-sm text-gray-600 mt-1">پلتفرم متمرکز بارمان</div>
                            </div>
                        </div>

                        {/* Right Connection Line - Animates from center to right */ }
                        <div className="hidden md:block line-right absolute top-1/2 right-1/2 translate-x-12 w-24 h-1 bg-gradient-to-l from-primary/50 to-emerald-300 transform origin-left -z-10" />

                        {/* Right - Digital Health */ }
                        <div className="tech-flow-right flex flex-col items-center text-center">
                            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-300 mb-4 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <HeartPulse className="w-10 h-10 text-emerald-600" />
                            </div>
                            <div className="text-lg font-bold text-gray-900">سلامت دیجیتال</div>
                            <div className="text-sm text-gray-600 mt-1">مدیریت کلینیک</div>
                        </div>
                    </div>

                    {/* Connecting statement */ }
                    <div className="text-center mt-10">
                        <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full shadow-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                <div className="w-2 h-2 bg-primary rounded-full" />
                                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                            </div>
                            <span className="text-base font-semibold text-gray-800">
                                دو جهان کاربرد، یک پلتفرم قدرتمند
                            </span>
                        </div>
                    </div>
                </div>

                {/* Power Statements */ }
                <div className="max-w-5xl mx-auto mb-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        { powerStatements.map( ( statement, index ) => (
                            <div
                                key={ statement.id }
                                className={ `power-statement statement-${ index } relative h-full transition-all duration-500 ${ statement.bgColor } border ${ statement.borderColor } rounded-2xl p-6 shadow-lg hover:shadow-2xl cursor-pointer group will-change-transform ${ activeStatement === index
                                    ? 'ring-2 ring-primary/30 scale-[1.02] border-primary/50 shadow-xl'
                                    : 'hover:scale-[1.01]'
                                    }` }
                                onMouseEnter={ () => setActiveStatement( index ) }
                                onClick={ () => setActiveStatement( index ) }
                                onMouseLeave={ () =>
                                {
                                    if ( activeStatement === index ) return;
                                    setActiveStatement( 0 );
                                } }
                                role="button"
                                tabIndex={ 0 }
                                aria-label={ `بیانیه قدرت ${ index + 1 }: ${ statement.title }` }
                                onKeyDown={ ( e ) =>
                                {
                                    if ( e.key === 'Enter' || e.key === ' ' )
                                    {
                                        setActiveStatement( index );
                                    }
                                } }
                            >
                                {/* Active indicator */ }
                                { activeStatement === index && (
                                    <div className="absolute -top-2 -right-2">
                                        <div className="w-4 h-4 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-md">
                                            <CheckCircle className="w-3 h-3 text-white" />
                                        </div>
                                    </div>
                                ) }

                                <div className="flex flex-col h-full">
                                    {/* Icon */ }
                                    <div className={ `mb-5 inline-flex p-4 rounded-xl ${ statement.iconBg } shadow-lg self-start group-hover:scale-110 transition-transform duration-300` }>
                                        <statement.icon className="w-7 h-7 text-white" />
                                    </div>

                                    {/* Content */ }
                                    <div className="flex-1">
                                        <h3 className={ `text-lg font-bold ${ statement.color } mb-3` }>
                                            { statement.title }
                                        </h3>

                                        <p className="text-gray-800 leading-relaxed text-right">
                                            <span className="font-bold block mb-2 text-gray-900">
                                                { statement.emphasis }
                                            </span>
                                            { statement.statement.replace( statement.emphasis, '' ) }
                                        </p>
                                    </div>

                                    {/* Interactive hint */ }
                                    <div className="mt-6 pt-4 border-t border-gray-200/50">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-gray-500">
                                                برای جزئیات بیشتر کلیک کنید
                                            </span>
                                            <div className={ `transition-transform duration-300 ${ activeStatement === index ? 'translate-x-0 opacity-100' : 'translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0' }` }>
                                                <ArrowLeft className="w-4 h-4 text-gray-400 transform -scale-x-100" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) ) }
                    </div>

                    {/* Statement navigation */ }
                    <div className="mt-8 flex justify-center gap-3">
                        { [ 0, 1, 2 ].map( ( index ) => (
                            <button
                                key={ index }
                                onClick={ () => setActiveStatement( index ) }
                                className={ `w-3 h-3 rounded-full transition-all duration-300 ${ activeStatement === index
                                    ? 'bg-primary w-8'
                                    : 'bg-gray-300 hover:bg-gray-400'
                                    }` }
                                aria-label={ `نمایش بیانیه ${ index + 1 }` }
                                title={ `بیانیه ${ index + 1 }` }
                            />
                        ) ) }
                    </div>
                </div>

                {/* Premium CTAs */ }
                <div className="hero-cta-container max-w-3xl mx-auto">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            آماده‌ی تصمیم‌گیری بهتر هستید؟
                        </h3>
                        <p className="text-gray-600">
                            راهکار اختصاصی خود را دریافت کنید
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-5">
                        {/* CNG CTA */ }
                        <Link
                            href="/cng-automation"
                            className="group flex-1 relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-900 to-blue-800 border-2 border-blue-700 p-6 text-center shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                            data-testid="cta-cng"
                            aria-label="درخواست دمو برای هوشمندسازی CNG"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative z-10">
                                <div className="inline-flex p-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <Cctv className="w-7 h-7 text-white" />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-2">
                                    هوشمندسازی CNG
                                </h4>
                                <p className="text-blue-200 mb-4 text-sm">
                                    راهکار بومی کنترل و مانیتورینگ
                                </p>
                                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-sm text-white font-medium rounded-lg hover:bg-white/30 transition-colors">
                                    درخواست دمو
                                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>

                        {/* Clinicans CTA */ }
                        <Link
                            href="/clinicans"
                            className="group flex-1 relative overflow-hidden rounded-xl bg-gradient-to-br from-emerald-900 to-emerald-800 border-2 border-emerald-700 p-6 text-center shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                            data-testid="cta-clinicans"
                            aria-label="درخواست دمو برای پلتفرم Clinicans"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative z-10">
                                <div className="inline-flex p-3 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <Database className="w-7 h-7 text-white" />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-2">
                                    Clinicans
                                </h4>
                                <p className="text-emerald-200 mb-4 text-sm">
                                    پلتفرم جامع مدیریت کلینیک
                                </p>
                                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-sm text-white font-medium rounded-lg hover:bg-white/30 transition-colors">
                                    مشاهده پلتفرم
                                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Trust Indicators */ }
                <div className="mt-16 flex flex-wrap justify-center items-center gap-6">
                    { [
                        { label: "پروژه‌های موفق", value: "۱۵۰+", icon: CheckCircle, color: "text-green-600", bg: "bg-green-100" },
                        { label: "سال تجربه", value: "۸+", icon: BarChart3, color: "text-blue-600", bg: "bg-blue-100" },
                        { label: "تاییدیه ملی", value: "۱۰۰٪", icon: Shield, color: "text-amber-600", bg: "bg-amber-100" },
                    ].map( ( stat, index ) =>
                    {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={ index }
                                className="flex items-center gap-3 px-5 py-3 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                            >
                                <div className={ `p-2 rounded-lg ${ stat.bg }` }>
                                    <Icon className={ `w-5 h-5 ${ stat.color }` } />
                                </div>
                                <div>
                                    <div className="text-xl font-bold text-gray-900">{ stat.value }</div>
                                    <div className="text-sm text-gray-600">{ stat.label }</div>
                                </div>
                            </div>
                        );
                    } ) }
                </div>
            </div>
        </section>
    );
}