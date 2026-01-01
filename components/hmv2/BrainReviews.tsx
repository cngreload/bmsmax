"use client";
import { Reveal } from "@/components/hmv2/Reveal";
import { Star } from "lucide-react";

export function BrainReviews ()
{
    return (
        <section className="bg-[#0D0C11] py-32 relative">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="mb-20 text-center">
                    <h2 className="text-4xl font-bold text-white lg:text-5xl">
                        مورد اعتماد <span className="text-[#00C2FF]">پیشروان صنعت</span>
                    </h2>
                    <p className="mt-4 text-[#D4D2EA]/60 text-xl">
                        بیش از ۵۰۰ جایگاه و ۱۰۰ کلینیک به زیرساخت بارمان تکیه کرده‌اند.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <ReviewCard
                        name="مهندس یوسفی"
                        role="مدیر پروژه هوشمندسازی"
                        text="بارمان تنها شرکتی بود که توانست استانداردهای سخت‌گیرانه شرکت نفت را در بخش سخت‌افزار و امنیت شبکه برآورده کند."
                        glow="blue"
                    />
                    <ReviewCard
                        name="دکتر رادمنش"
                        role="موسس کلینیک رازی"
                        text="پلتفرم کلینیکانز دقیقاً همان چیزی است که برای مدیریت حجم بالای مراجعین نیاز داشتیم. ساده، سریع و بدون قطعی."
                        glow="purple"
                    />
                    <ReviewCard
                        name="مهندس کاظمی"
                        role="رئیس انجمن جایگاه‌داران"
                        text="کاهش مغایرت‌های مالی و حذف پول نقد، بزرگترین دستاورد نصب سامانه ICTS در جایگاه‌های استان بود."
                        glow="red"
                    />
                </div>
            </div>
        </section>
    );
}

function ReviewCard ( {
    name,
    role,
    text,
    glow,
}: {
    name: string;
    role: string;
    text: string;
    glow: "blue" | "purple" | "red";
} )
{
    const glows = {
        blue: "shadow-[0_0_50px_-10px_rgba(0,194,255,0.2)] hover:shadow-[0_0_80px_-10px_rgba(0,194,255,0.4)]",
        purple: "shadow-[0_0_50px_-10px_rgba(147,35,102,0.2)] hover:shadow-[0_0_80px_-10px_rgba(147,35,102,0.4)]",
        red: "shadow-[0_0_50px_-10px_rgba(255,51,102,0.2)] hover:shadow-[0_0_80px_-10px_rgba(255,51,102,0.4)]",
    };

    return (
        <Reveal className="h-full">
            <div
                className={ `h-full rounded-3xl border border-white/5 bg-white/[0.03] p-8 backdrop-blur-md transition-all duration-500 ${ glows[ glow ] } group` }
            >
                <div className="flex items-center gap-1 mb-6">
                    { [ 1, 2, 3, 4, 5 ].map( ( i ) => (
                        <Star key={ i } className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                    ) ) }
                </div>
                <p className="text-lg text-[#D4D2EA] leading-relaxed mb-8 min-h-[100px]">
                    &ldquo;{ text }&rdquo;
                </p>
                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                    <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-xl">
                        { name.charAt( 0 ) }
                    </div>
                    <div>
                        <div className="text-white font-bold">{ name }</div>
                        <div className="text-sm text-gray-500">{ role }</div>
                    </div>
                </div>
            </div>
        </Reveal>
    );
}