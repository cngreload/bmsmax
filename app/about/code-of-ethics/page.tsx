import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "منشور اخلاقی | بارمان محور اسپادانا",
};

export default function EthicsPage ()
{
    return (
        <article className="space-y-8">
            <h1 className="text-3xl font-extrabold text-foreground">منشور حرفه‌ای و کد اخلاقی</h1>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8">
                <ul className="space-y-6">
                    <li>
                        <strong className="block text-foreground mb-2 text-base">۱. حفاظت از داده‌ها</strong>
                        <p className="text-sm text-muted-foreground leading-6">
                            داده‌های مشتریان ما، امانت مقدس هستند. ما هرگز داده‌های کاربران (به‌ویژه در حوزه سلامت) را
                            بدون رضایت صریح آن‌ها به طرف ثالث نمی‌فروشیم و از آن‌ها برای مقاصد غیرشفاف استفاده نمی‌کنیم.
                        </p>
                    </li>
                    <li>
                        <strong className="block text-foreground mb-2 text-base">۲. رقابت سالم</strong>
                        <p className="text-sm text-muted-foreground leading-6">
                            ما بر کیفیت محصول خود تکیه می‌کنیم و از تخریب رقبا یا ایجاد انحصار مصنوعی پرهیز داریم.
                            ما معتقدیم بازار بزرگ است و رقابت باعث پیشرفت ما می‌شود.
                        </p>
                    </li>
                    <li>
                        <strong className="block text-foreground mb-2 text-base">۳. مسئولیت اجتماعی</strong>
                        <p className="text-sm text-muted-foreground leading-6">
                            در پروژه‌های ملی (مانند CNG)، اولویت ما &quot;منافع ملی&quot; و &quot;ایمنی مردم&quot; است، حتی اگر با منافع کوتاه‌مدت تجاری در تضاد باشد.
                        </p>
                    </li>
                </ul>
            </div>
        </article>
    );
}