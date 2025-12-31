"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const tabs = [
    { name: "داستان ما", href: "/about/story" },
    { name: "مأموریت", href: "/about/mission" },
    { name: "ارزش‌ها", href: "/about/values" },
    { name: "تیم راهبر", href: "/about/team" },
    { name: "حاکمیت شرکتی", href: "/about/governance" },
    { name: "کد اخلاقی", href: "/about/code-of-ethics" },
    { name: "اکوسیستم", href: "/about/ecosystem" },
];

export default function AboutLayout ( {
    children,
}: {
    children: React.ReactNode;
} )
{
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-slate-50">
            {/* About Section Header */ }
            <div className="bg-white border-b border-border sticky top-20 z-30">
                <div className="container px-4">
                    <div className="flex items-center gap-1 overflow-x-auto py-4 no-scrollbar">
                        { tabs.map( ( tab ) => (
                            <Link
                                key={ tab.href }
                                href={ tab.href }
                                className={ cn(
                                    "px-4 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap",
                                    pathname === tab.href
                                        ? "bg-primary text-white shadow-md"
                                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                                ) }
                            >
                                { tab.name }
                            </Link>
                        ) ) }
                    </div>
                </div>
            </div>

            <div className="container px-4 py-12 md:py-16">
                <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-border p-8 md:p-12 shadow-sm">
                    { children }
                </div>
            </div>
        </div>
    );
}