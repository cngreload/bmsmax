import { Mail, MapPin, Phone } from "lucide-react";
import { toPersianDigits } from "@/lib/persian-numbers";

export default function ContactInfo ()
{
    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-bold text-foreground mb-2">راه‌های ارتباطی</h3>
                <p className="text-sm text-muted-foreground leading-7">
                    برای پیگیری سریع‌تر، پیشنهاد می‌کنیم از فرم روبرو استفاده کنید.
                    همکاران ما در واحد مربوطه پیام شما را بررسی و پاسخ خواهند داد.
                </p>
            </div>

            <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl border border-border bg-white shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                        <MapPin size={ 20 } />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-foreground mb-1">نشانی دفتر مرکزی</h4>
                        <p className="text-xs text-muted-foreground leading-6">
                            اصفهان، شهرک علمی و تحقیقاتی، ساختمان شیخ‌بهایی، واحد ۲۴۰
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl border border-border bg-white shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                        <Phone size={ 20 } />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-foreground mb-1">تلفن تماس</h4>
                        <p className="text-xs text-muted-foreground" dir="ltr">
                            { toPersianDigits( "031-33932450" ) }
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl border border-border bg-white shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                        <Mail size={ 20 } />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-foreground mb-1">پست الکترونیک</h4>
                        <p className="text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                            info@barman-mehvar.ir
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-6 rounded-2xl bg-secondary/30 border border-secondary text-center">
                <p className="text-xs text-muted-foreground mb-3">
                    علاقمند به همکاری تجاری یا سرمایه‌گذاری هستید؟
                </p>
                <a href="/intelligentautomation" className="text-sm font-bold text-primary hover:underline">
                    صفحه فرصت‌های همکاری را ببینید
                </a>
            </div>
        </div>
    );
}