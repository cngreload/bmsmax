import type { Metadata } from "next";
import { Users } from "lucide-react";

export const metadata: Metadata = {
    title: "تیم راهبر | بارمان محور اسپادانا",
};

export default function TeamPage ()
{
    return (
        <article className="space-y-8">
            <h1 className="text-3xl font-extrabold text-foreground">تیم راهبر</h1>
            <div className="bg-primary/5 p-6 rounded-2xl flex items-start gap-4">
                <Users className="w-8 h-8 text-primary shrink-0" />
                <p className="text-sm text-foreground leading-7">
                    تیم بارمان ترکیبی از تجربه موی سپیدان صنعت و انرژی جوانی نخبگان دانشگاهی است.
                    ما متخصصانی در حوزه‌های الکترونیک، نرم‌افزار، هوش مصنوعی و مدیریت استراتژیک را گرد هم آورده‌ایم.
                </p>
            </div>
            <div className="space-y-6">
                <h2 className="text-xl font-bold text-foreground">ساختار سازمانی</h2>
                <p className="text-sm text-muted-foreground leading-7">
                    ساختار ما بر اساس چابکی (Agility) و تخصص‌گرایی بنا شده است. تیم‌های محصول (مانند ICTS و Clinicans)
                    استقلال عمل بالایی دارند، در حالی که تیم &quot;هسته فناوری&quot; (Core Tech) وظیفه توسعه زیرساخت‌های مشترک
                    پلتفرم WIT را بر عهده دارد.
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground marker:text-primary">
                    <li>واحد تحقیق و توسعه (R&amp;D) سخت‌افزار</li>
                    <li>واحد توسعه نرم‌افزار و پلتفرم ابری</li>
                    <li>واحد عملیات و استقرار میدانی</li>
                    <li>واحد بازرگانی و توسعه بازار</li>
                </ul>
            </div>
        </article>
    );
}