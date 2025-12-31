export const dynamic = "force-dynamic";

export default async function NewsArticlePage ( {
    params,
}: {
    params: Promise<{ slug: string; }>;
} )
{
    const { slug } = await params;

    // Placeholder – replace with real data fetching later
    // const article = await getArticle(slug);
    // if (!article) notFound();  ← Removed to eliminate unused import warning

    return (
        <article className="container mx-auto max-w-4xl px-6 py-16 text-right">
            <h1 className="mb-8 text-4xl font-bold text-foreground">
                خبر: { slug }
            </h1>
            <p className="text-lg text-muted-foreground">
                محتوای خبر با slug: <code className="rounded bg-secondary px-2 py-1 text-sm">{ slug }</code> اینجا نمایش داده می‌شود.
            </p>
            <p className="mt-6 text-muted-foreground">
                این صفحه به درستی از قابلیت‌های Next.js 15 استفاده می‌کند و params به صورت async دریافت می‌شود.
            </p>
        </article>
    );
}