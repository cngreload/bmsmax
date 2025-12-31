"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronDown, ArrowLeft } from "lucide-react";

type NavItem = {
    label: string;
    href: string;
};

const companyItems: NavItem[] = [
    { label: "داستان بارمان محور اسپادانا", href: "/about/story" },
    { label: "مأموریت ما", href: "/about/mission" },
    { label: "ارزش‌های محوری", href: "/about/values" },
    { label: "تیم راهبر", href: "/about/team" },
    { label: "حاکمیت شرکتی", href: "/about/governance" },
    { label: "منشور حرفه‌ای و کد اخلاقی", href: "/about/code-of-ethics" },
    { label: "اکوسیستم همکاری", href: "/about/ecosystem" },
];

const mainNavItems: NavItem[] = [
    { label: "سامانه هوشمند CNG", href: "/cng-automation" },
    { label: "پلتفرم Clinicans", href: "/clinicans" },
    { label: "هوشمندسازی صنعت ۴", href: "/intelligentautomation" },
    { label: "اخبار", href: "/news" },
    { label: "تماس با ما", href: "/contact-us" },
];

export default function Header ()
{
    const pathname = usePathname();
    const [ mobileOpen, setMobileOpen ] = useState( false );
    const [ companyOpen, setCompanyOpen ] = useState( false );
    const [ scrolled, setScrolled ] = useState( false );

    useEffect( () =>
    {
        const handleScroll = () => setScrolled( window.scrollY > 20 );
        window.addEventListener( "scroll", handleScroll );
        return () => window.removeEventListener( "scroll", handleScroll );
    }, [] );

    const isActive = ( href: string ) =>
    {
        if ( href === "/" ) return pathname === "/";
        return pathname.startsWith( href );
    };

    return (
        <header
            className={ cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-white/90 backdrop-blur-md border-border/60 py-3 shadow-sm"
                    : "bg-transparent border-transparent py-5"
            ) }
        >
            <div className="container flex items-center justify-between">
                {/* Brand */ }
                <Link href="/" className="flex items-center gap-3 z-50 group">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white text-lg font-bold shadow-soft-lg transition-transform group-hover:scale-105">
                        B
                    </div>
                    <div className="hidden sm:block leading-tight">
                        <div className="text-sm font-bold text-foreground">
                            بارمان محور اسپادانا
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                            سامانه‌های بومی هوشمندسازی
                        </div>
                    </div>
                </Link>

                {/* Desktop Nav */ }
                <nav className="hidden lg:flex items-center gap-1">
                    {/* Dropdown */ }
                    <div className="relative group/dropdown">
                        <button
                            onClick={ () => setCompanyOpen( !companyOpen ) }
                            className={ cn(
                                "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                                companyOpen || pathname.startsWith( "/about" )
                                    ? "text-primary bg-primary-soft"
                                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                            ) }
                        >
                            معرفی بارمان
                            <ChevronDown className="w-4 h-4" />
                        </button>

                        {/* Dropdown Menu */ }
                        <div className="absolute top-full right-0 pt-2 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-200">
                            <div className="w-64 p-2 bg-white border border-border/60 rounded-2xl shadow-soft-lg flex flex-col gap-1">
                                { companyItems.map( ( item ) => (
                                    <Link
                                        key={ item.href }
                                        href={ item.href }
                                        className={ cn(
                                            "text-xs px-3 py-2.5 rounded-lg transition-colors",
                                            isActive( item.href )
                                                ? "bg-primary-soft text-primary font-medium"
                                                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                        ) }
                                    >
                                        { item.label }
                                    </Link>
                                ) ) }
                            </div>
                        </div>
                    </div>

                    {/* Main Items */ }
                    { mainNavItems.map( ( item ) => (
                        <Link
                            key={ item.href }
                            href={ item.href }
                            className={ cn(
                                "px-3 py-2 text-sm font-medium rounded-lg transition-colors relative",
                                isActive( item.href )
                                    ? "text-primary"
                                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                            ) }
                        >
                            { item.label }
                            { isActive( item.href ) && (
                                <span className="absolute bottom-0 right-3 left-3 h-0.5 bg-primary rounded-full" />
                            ) }
                        </Link>
                    ) ) }
                </nav>

                {/* CTA & Mobile Toggle */ }
                <div className="flex items-center gap-3">
                    <Link
                        href="/intelligentautomation"
                        className="hidden md:inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-medium text-white shadow-soft-lg hover:bg-primary/90 transition-all hover:shadow-xl hover:-translate-y-0.5"
                    >
                        شروع همکاری
                        <ArrowLeft className="w-3 h-3" />
                    </Link>

                    <button
                        onClick={ () => setMobileOpen( !mobileOpen ) }
                        className="lg:hidden p-2 text-muted-foreground hover:text-foreground rounded-full hover:bg-secondary transition-colors"
                    >
                        { mobileOpen ? <X /> : <Menu /> }
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */ }
            <div
                className={ cn(
                    "fixed inset-0 z-40 bg-background/95 backdrop-blur-sm lg:hidden transition-transform duration-300 ease-in-out pt-24 px-6 flex flex-col gap-6 overflow-y-auto",
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                ) }
            >
                <div className="flex flex-col gap-2">
                    <div className="text-xs font-semibold text-muted-foreground mb-2">
                        معرفی بارمان
                    </div>
                    { companyItems.map( ( item ) => (
                        <Link
                            key={ item.href }
                            href={ item.href }
                            onClick={ () => setMobileOpen( false ) }
                            className="text-sm p-3 rounded-xl bg-secondary/30 hover:bg-secondary text-foreground transition-colors"
                        >
                            { item.label }
                        </Link>
                    ) ) }
                </div>

                <div className="h-px bg-border/50" />

                <div className="flex flex-col gap-2">
                    <div className="text-xs font-semibold text-muted-foreground mb-2">
                        دسترسی سریع
                    </div>
                    { mainNavItems.map( ( item ) => (
                        <Link
                            key={ item.href }
                            href={ item.href }
                            onClick={ () => setMobileOpen( false ) }
                            className={ cn(
                                "text-lg font-medium transition-colors",
                                isActive( item.href ) ? "text-primary" : "text-foreground"
                            ) }
                        >
                            { item.label }
                        </Link>
                    ) ) }
                </div>

                <Link
                    href="/intelligentautomation"
                    onClick={ () => setMobileOpen( false ) }
                    className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary p-4 text-sm font-bold text-white shadow-lg"
                >
                    شروع همکاری
                    <ArrowLeft className="w-4 h-4" />
                </Link>
            </div>
        </header>
    );
}