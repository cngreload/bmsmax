"use client";
import Link from "next/link";
import { Menu } from "lucide-react";

export function BrainNavbar ()
{
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex h-20 items-center justify-between px-6 transition-all lg:px-12 bg-[#0D0C11]/80 backdrop-blur-md border-b border-white/5">
            {/* Logo Area */ }
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                    B
                </div>
                <span className="hidden text-lg font-bold text-white lg:block tracking-wide">
                    بارمان محور اسپادانا
                </span>
            </div>

            {/* Navigation Links - Brain.fm style text colors */ }
            <div className="hidden items-center gap-8 lg:flex">
                <Link href="#" className="text-[15px] font-medium text-[#D4D2EA]/70 hover:text-white transition-colors">
                    سامانه ICTS
                </Link>
                <Link href="#" className="text-[15px] font-medium text-[#D4D2EA]/70 hover:text-white transition-colors">
                    پلتفرم Clinicans
                </Link>
                <Link href="#" className="text-[15px] font-medium text-[#D4D2EA]/70 hover:text-white transition-colors">
                    درباره ما
                </Link>
                <Link href="#" className="text-[15px] font-medium text-[#D4D2EA]/70 hover:text-white transition-colors">
                    تماس
                </Link>
            </div>

            {/* CTA Buttons */ }
            <div className="flex items-center gap-4">
                <Link href="#" className="hidden text-[15px] font-medium text-white lg:block hover:text-bfm-primary">
                    ورود
                </Link>
                <button className="hidden rounded-full bg-white px-6 py-2.5 text-sm font-bold text-black transition-transform hover:scale-105 lg:inline-block">
                    شروع رایگان
                </button>
                <button className="lg:hidden text-white">
                    <Menu className="h-6 w-6" />
                </button>
            </div>
        </nav>
    );
}