import type { Metadata } from "next";
import { Network } from "lucide-react";

export const metadata: Metadata = {
    title: "اکوسیستم همکاری | بارمان محور اسپادانا",
};

export default function EcosystemPage ()
{
    return (
        <article className="space-y-8">
            <h1 className="text-3xl font-extrabold text-foreground">اکوسیستم همکاری</h1>

            <p className="text-muted-foreground leading-7">
                بارمان یک جزیره نیست؛ ما بخشی از یک شبکه ارزش بزرگتر هستیم. موفقیت ما در گرو تعامل سازنده با
                بازیگران مختلف این اکوسیستم است.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
                { [
                    "دانشگاه‌ها و مراکز پژوهشی (R&D)",
                    "شرکت‌های پرداخت الکترونیک (PSP)",
                    "تأمین‌کنندگان قطعات الکترونیک صنعتی",
                    "نهادهای رگولاتوری و استاندارد",
                    "شرکت‌های همکار نرم‌افزاری (Integration Partners)",
                    "شتاب‌دهنده‌ها و صندوق‌های سرمایه‌گذاری"
                ].map( ( item, i ) => (
                    <div key={ i } className="flex items-center gap-3 p-4 border border-border rounded-xl hover:bg-slate-50 transition-colors">
                        <Network className="w-5 h-5 text-emerald-500" />
                        <span className="text-sm font-medium text-foreground">{ item }</span>
                    </div>
                ) ) }
            </div>
        </article>
    );
}