import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "ارزش‌های محوری | بارمان محور اسپادانا",
};

const values = [
    { title: "واقعیت‌محوری", desc: "ما عاشق فناوری هستیم، اما نه به قیمت نادیده گرفتن واقعیت‌های میدان. راهکارهای ما باید در عمل کار کنند، نه فقط در پاورپوینت." },
    { title: "بومی‌سازی عمیق", desc: "ما کپی نمی‌کنیم. ما از پایه مهندسی می‌کنیم تا بر تکنولوژی مسلط باشیم و بتوانیم آن را پشتیبانی و توسعه دهیم." },
    { title: "شفافیت رادیکال", desc: "چه در کدنویسی و چه در قراردادها، ما چیزی برای پنهان کردن نداریم. اعتماد مشتری، بزرگترین سرمایه ماست." },
    { title: "ایمنی مقدم بر سرعت", desc: "در صنایعی که ما کار می‌کنیم (مانند گاز و سلامت)، خطا می‌تواند فاجعه‌بار باشد. ما هیچگاه کیفیت و ایمنی را فدای سرعت توسعه نمی‌کنیم." },
];

export default function ValuesPage ()
{
    return (
        <article className="space-y-8">
            <h1 className="text-3xl font-extrabold text-foreground">ارزش‌های محوری</h1>
            <p className="text-muted-foreground">قطب‌نمای اخلاقی و حرفه‌ای ما در تمامی تصمیم‌گیری‌ها.</p>

            <div className="grid gap-6">
                { values.map( ( v, i ) => (
                    <div key={ i } className="border-r-2 border-primary/20 pr-6 py-2">
                        <h3 className="text-lg font-bold text-foreground mb-2">{ v.title }</h3>
                        <p className="text-sm text-muted-foreground leading-7">{ v.desc }</p>
                    </div>
                ) ) }
            </div>
        </article>
    );
}