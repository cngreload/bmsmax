import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "حاکمیت شرکتی | بارمان محور اسپادانا",
};

export default function GovernancePage ()
{
    return (
        <article className="space-y-8">
            <h1 className="text-3xl font-extrabold text-foreground">حاکمیت شرکتی</h1>
            <div className="prose-farsi text-sm leading-7 text-muted-foreground space-y-4">
                <p>
                    بارمان محور اسپادانا خود را متعهد به اصول حکمرانی خوب (Good Governance) می‌داند.
                    ما معتقدیم که رشد پایدار تنها در سایه ساختارهای شفاف و پاسخگو امکان‌پذیر است.
                </p>
                <h3 className="text-foreground font-bold text-base mt-6">فرآیند تصمیم‌گیری</h3>
                <p>
                    تصمیمات کلان در &quot;هیئت مدیره&quot; و با حضور مشاوران خبره اتخاذ می‌شود. برای تصمیمات فنی،
                    &quot;شورای معماری&quot; متشکل از ارشدترین مهندسان شرکت، مسئولیت بررسی و تایید را بر عهده دارد تا
                    اطمینان حاصل شود که بدهی فنی در حداقل ممکن باقی می‌ماند.
                </p>
                <h3 className="text-foreground font-bold text-base mt-6">مدیریت ریسک</h3>
                <p>
                    با توجه به فعالیت در حوزه‌های حساس (انرژی و سلامت)، کمیته مدیریت ریسک به صورت فصلی
                    تهدیدات سایبری، عملیاتی و قانونی را پایش کرده و پروتکل‌های پیشگیرانه را به‌روزرسانی می‌کند.
                </p>
            </div>
        </article>
    );
}