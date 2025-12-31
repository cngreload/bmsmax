import type { Metadata } from "next";
import Link from "next/link";
import { toPersianDigits } from "@/lib/persian-numbers";

export const metadata: Metadata = {
    title: "اخبار و مقالات | بارمان محور اسپادانا",
    description: "آخرین رویدادها، مقالات تخصصی و اخبار شرکت بارمان محور اسپادانا.",
};

// Dummy Data for now
const news = [
    {
        slug: "cng-pilot-success",
        title: "موفقیت پایلوت سامانه ICTS در اصفهان",
        date: "۱۴۰۲/۱۰/۱۵",
        cat: "پروژه‌ها",
        excerpt: "سامانه هوشمند جایگاه‌های CNG با موفقیت در سه جایگاه منتخب اصفهان تست و تحویل شد."
    },
    {
        slug: "clinicans-launch",
        title: "رونمایی از نسخه ۲.۰ پلتفرم کلینیکانز",
        date: "۱۴۰۲/۰۹/۰۱",
        cat: "محصولات",
        excerpt: "قابلیت‌های جدید شامل باشگاه مشتریان هوشمند و اتصال به درگاه‌های پرداخت اضافه شد."
    },
    {
        slug: "knowledge-base",
        title: "بارمان محور؛ شرکت دانش‌بنیان برتر",
        date: "۱۴۰۲/۰۸/۲۰",
        cat: "افتخارات",
        excerpt: "انتخاب شرکت به عنوان فناور برتر استان در حوزه اینترنت اشیاء صنعتی."
    }
];

export default function NewsIndex ()
{
    return (
        <div className="container py-16 px-4">
            <div className="text-center mb-16">
                <h1 className="text-3xl font-bold text-foreground mb-4">اخبار و تازه‌ها</h1>
                <p className="text-muted-foreground">روایت مسیر رشد و توسعه فناوری‌های بارمان</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                { news.map( ( item, i ) => (
                    <Link key={ i } href={ `/news/${ item.slug }` } className="group block bg-white rounded-2xl border border-border overflow-hidden hover:shadow-soft-lg transition-all">
                        <div className="h-48 bg-secondary/30 relative">
                            {/* Placeholder for image */ }
                            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30 text-4xl font-bold">
                                News Image
                            </div>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-medium text-primary bg-primary-soft px-2 py-1 rounded-md">
                                    { item.cat }
                                </span>
                                <span className="text-xs text-muted-foreground">{ toPersianDigits( item.date ) }</span>
                            </div>
                            <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                { item.title }
                            </h3>
                            <p className="text-sm text-muted-foreground leading-6 line-clamp-3">
                                { item.excerpt }
                            </p>
                        </div>
                    </Link>
                ) ) }
            </div>
        </div>
    );
}