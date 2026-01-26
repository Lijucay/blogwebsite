import {getPostIndex, getPostById} from "@/lib/posts";
import PDFDownloadButton from "@/app/ui/PDFDownloadButton";

export async function generateStaticParams() {
    const posts = await getPostIndex();
    return posts.map((p) => ({ id: p.id }))
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = await getPostById(id);

    if (!post) return <div>Post not found</div>

    return (
        <article className="md:w-4/5 mx-auto p-6 scrollbar-hide">
            <header className="text-center mb-8">
                <h1 className="google-sans-flex-title text-5xl text-white font-bold uppercase tracking-wide">{post.title}</h1>
                <span className="google-sans-flex-text font-semibold uppercase tracking-wide text-gray-400">{
                    post.category.replaceAll('_', ' ')
                } &bull; {new Date(post.date).toLocaleString(
                    undefined,
                    {dateStyle: "medium"}
                )}</span>
                {post.pdfUrl && (
                    <PDFDownloadButton url={`/api/download?url=${encodeURIComponent(post.pdfUrl)}&filename=${post.id}.pdf`} />
                )}
            </header>
            <section className="google-sans-flex-text text-white" dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
    )
}