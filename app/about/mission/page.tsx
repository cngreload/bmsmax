import type { Metadata } from "next";
import { Target, Lightbulb, Shield } from "lucide-react";

export const metadata: Metadata = {
    title: "مأموریت ما | بارمان محور اسپادانا",
};

export default function MissionPage ()
{
    return (
        <article className="space-y-8">
            <h1 className="text-3xl font-extrabold text-foreground">مأموریت ما</h1>
            <p className="text-lg text-foreground font-medium leading-relaxed border-r-4 border-primary pr-4">
                &quot;پر کردن شکاف میان عملیات فیزیکی در میدان و تصمیم‌گیری هوشمند در سطح مدیریت.&quot;
            </p>
            <div className="space-y-6 text-sm text-muted-foreground leading-7">
                <p>
                    ما در بارمان معتقدیم که فناوری زمانی ارزشمند است که باری از دوش صنعت و جامعه بردارد.
                    مأموریت ما طراحی زیرساخت‌هایی است که:
                </p>
                <div className="grid gap-4 mt-6">
                    <div className="flex gap-4 items-start p-4 bg-slate-50 rounded-xl">
                        <Shield className="w-6 h-6 text-primary shrink-0 mt-1" />
                        <div>
                            <strong className="block text-foreground mb-1">امنیت و پایداری</strong>
                            زیرساخت‌های حیاتی کشور (انرژی، سلامت) را در برابر خطا و تهدید مقاوم کند.
                        </div>
                    </div>
                    <div className="flex gap-4 items-start p-4 bg-slate-50 rounded-xl">
                        <Lightbulb className="w-6 h-6 text-primary shrink-0 mt-1" />
                        <div>
                            <strong className="block text-foreground mb-1">شفافیت داده</strong>
                            جریان اطلاعات را از سنسور تا سرور، بدون دستکاری و با دقت بالا تضمین کند.
                        </div>
                    </div>
                    <div className="flex gap-4 items-start p-4 bg-slate-50 rounded-xl">
                        <Target className="w-6 h-6 text-primary shrink-0 mt-1" />
                        <div>
                            <strong className="block text-foreground mb-1">بومی‌سازی دانش</strong>
                            وابستگی فناورانه کشور را در لایه‌های حساس کنترل صنعتی و نرم‌افزار کاهش دهد.
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}