"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export function Navbar ()
{
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex h-20 items-center justify-between border-b border-gray-100 bg-white/80 px-6 backdrop-blur-md transition-all lg:px-12">
            <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
                    B
                </div>
                <span className="hidden text-lg font-bold text-gray-900 lg:block">
                    بارمان محور اسپادانا
                </span>
            </div>

            <div className="hidden items-center gap-8 lg:flex">
                <Link href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                    سامانه ICTS
                </Link>
                <Link href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                    پلتفرم Clinicans
                </Link>
                <Link href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                    هوشمندسازی صنعت ۴
                </Link>
                <Link href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                    اخبار
                </Link>
                <Link href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                    تماس با ما
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <Button variant="default" size="sm" className="hidden lg:inline-flex">
                    شروع همکاری
                </Button>
                <button className="lg:hidden">
                    <Menu className="h-6 w-6 text-gray-700" />
                </button>
            </div>
        </nav>
    );
}