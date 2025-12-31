import type { Metadata } from "next";
import ContactForm from "@/components/contact/contact-form";
import ContactInfo from "@/components/contact/contact-info";

export const metadata: Metadata = {
    title: "تماس با ما | بارمان محور اسپادانا",
    description: "ارتباط با تیم فنی و فروش بارمان محور اسپادانا جهت مشاوره، دمو و همکاری.",
};

export default function ContactPage ()
{
    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="bg-white border-b border-border">
                <div className="container px-4 py-12 md:py-20 text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">تماس با ما</h1>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                        ما همیشه آماده شنیدن نظرات، پیشنهادات و درخواست‌های شما هستیم.
                    </p>
                </div>
            </div>

            <div className="container px-4 py-12 -mt-8">
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Form Section */ }
                    <div className="lg:col-span-7 order-2 lg:order-1">
                        <div className="bg-white rounded-3xl border border-border p-6 md:p-8 shadow-sm">
                            <ContactForm />
                        </div>
                    </div>

                    {/* Info Section */ }
                    <div className="lg:col-span-5 order-1 lg:order-2">
                        <ContactInfo />
                    </div>
                </div>
            </div>
        </div>
    );
}