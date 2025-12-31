import Link from "next/link";
import { toPersianDigits } from "@/lib/persian-numbers";

export default function Footer ()
{
    const currentYear = toPersianDigits( new Date().getFullYear() );

    return (
        <footer className="bg-secondary/30 border-t border-border mt-auto">
            <div className="container py-12 md:py-16">
                <div className="grid gap-10 md:grid-cols-3 text-sm">
                    {/* Brand Column */ }
                    <div className="space-y-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                            <div className="leading-tight">
                                <div className="text-base font-bold text-foreground">
                                    بارمان محور اسپادانا
                                </div>
                                <div className="text-xs text-muted-foreground mt-1">
                                    سامانه‌های بومی هوشمندسازی کسب‌وکار و صنعت
                                </div>
                            </div>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white text-lg font-bold shadow-sm">
                                B
                            </div>
                        </div>
                        <p className="text-xs leading-7 text-muted-foreground max-w-sm ml-auto">
                            توسعه سامانه‌های بومی پایش، کنترل و هوشمندسازی برای زیرساخت‌های
                            حیاتی، جایگاه‌های CNG و کلینیک‌های سلامت و زیبایی؛ با تمرکز بر
                            امنیت، پایداری و تصمیم‌سازی مبتنی بر داده.
                        </p>
                    </div>

                    {/* Links Column */ }
                    <div className="space-y-4 text-right">
                        <h3 className="text-sm font-bold text-foreground">لینک‌های اصلی</h3>
                        <ul className="space-y-2 text-xs text-muted-foreground">
                            <li>
                                <Link href="/" className="hover:text-primary transition-colors">صفحه اصلی</Link>
                            </li>
                            <li>
                                <Link href="/cng-automation" className="hover:text-primary transition-colors">سامانه ICTS جایگاه‌های CNG</Link>
                            </li>
                            <li>
                                <Link href="/clinicans" className="hover:text-primary transition-colors">پلتفرم Clinicans</Link>
                            </li>
                            <li>
                                <Link href="/intelligentautomation" className="hover:text-primary transition-colors">راهکارهای هوشمندسازی صنعت ۴</Link>
                            </li>
                            <li>
                                <Link href="/news" className="hover:text-primary transition-colors">اخبار و رویدادها</Link>
                            </li>
                            <li>
                                <Link href="/contact-us" className="hover:text-primary transition-colors">تماس با ما</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Column */ }
                    <div className="space-y-4 text-right">
                        <h3 className="text-sm font-bold text-foreground">تماس و همکاری</h3>
                        <p className="text-xs leading-7 text-muted-foreground">
                            برای گفت‌وگو درباره استقرار سامانه ICTS، پلتفرم Clinicans یا طراحی
                            راهکار اختصاصی هوشمندسازی، می‌توانید از طریق صفحه{ " " }
                            <Link href="/contact-us" className="text-primary font-medium hover:underline">
                                تماس با ما
                            </Link>{ " " }
                            درخواست خود را ثبت کنید.
                        </p>
                        <p className="text-[10px] text-muted-foreground/60 mt-4">
                            اصفهان، شهرک علمی و تحقیقاتی، ساختمان شیخ‌بهایی
                        </p>
                    </div>
                </div>

                <div className="mt-12 border-t border-border/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-muted-foreground">
                    <p>© { currentYear } بارمان محور اسپادانا. تمامی حقوق محفوظ است.</p>
                    <p>زیرساخت بومی برای پایش، کنترل و هوشمندسازی دارایی‌های حیاتی.</p>
                </div>
            </div>
        </footer>
    );
}