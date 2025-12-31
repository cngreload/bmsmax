import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "داستان ما | بارمان محور اسپادانا",
};

export default function StoryPage ()
{
    return (
        <article className="space-y-6">
            <span className="text-primary text-xs font-bold tracking-wider">داستان شکل‌گیری</span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight">
                از میدان عملیات تا <br className="md:hidden" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                    معماری سیستم‌های هوشمند
                </span>
            </h1>
            <div className="prose-farsi space-y-6 text-sm md:text-base text-muted-foreground leading-8">
                <p>
                    داستان بارمان محور اسپادانا از پشت میز یک شرکت نرم‌افزاری شروع نشد؛ بلکه از دل میدان واقعی و
                    چالش‌های روزمره مدیریت جایگاه‌های سوخت آغاز شد. بنیان‌گذاران شرکت، سال‌ها تجربه مستقیم در
                    اداره و سرپرستی جایگاه‌های CNG داشتند و از نزدیک با مشکلات ایمنی، هدررفت منابع و فقدان داده‌های
                    قابل‌اتکا دست‌وپنج نرم می‌کردند.
                </p>
                <p>
                    با ابلاغ طرح ملی هوشمندسازی جایگاه‌های سوخت در سال ۱۳۹۷، ما تصمیم گرفتیم به جای استفاده از
                    راهکارهای وارداتی که با شرایط بومی سازگار نبودند، آستین بالا بزنیم. نتیجه این تصمیم، تولد
                    <strong>سامانه ICTS</strong> بود؛ نخستین پلتفرم کاملاً بومی که سخت‌افزار صنعتی و نرم‌افزار
                    مدیریتی را در یک کل واحد ترکیب می‌کرد.
                </p>
                <p>
                    موفقیت در این آزمون سخت صنعتی، اعتمادبه‌نفس ما را برای ورود به حوزه‌های پیچیده‌تر بالا برد.
                    ما متوجه شدیم که &quot;مدیریت دارایی‌های حیاتی&quot; و &quot;تصمیم‌سازی مبتنی بر داده&quot; حلقه‌های گمشده در
                    بسیاری از صنایع ایران هستند. همین بینش، ما را به سمت حوزه سلامت و خلق پلتفرم <strong>Clinicans</strong> هدایت کرد.
                </p>
                <p>
                    امروز، بارمان دیگر فقط یک شرکت فنی نیست؛ یک شریک استراتژیک برای سازمان‌هایی است که می‌خواهند
                    از &quot;مدیریت سنتی&quot; به &quot;حکمرانی داده‌محور&quot; کوچ کنند.
                </p>
            </div>
        </article>
    );
}