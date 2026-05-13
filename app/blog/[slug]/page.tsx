import MarkdownRenderer from '@/components/markdonw-renderer';
import { Button } from '@/components/ui/button';
import prisma from '@/lib/db';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const BlogPostPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const post = await prisma.blogPost.findUnique({
    // findUnique: where 조건으로 특정되는 데이터
    where: { slug },
  });

  if (!post) {
    notFound();
  }
  return (
    <main>
      <article className="max-w-3xl mx-auto">
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/blog">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </Button>
        <h1 className="text-3xl font-bold mb-4">blog, {slug}</h1>
        <p className="text-muted-foreground mb-8">
          {new Date(post.createdAt).toLocaleDateString()}
        </p>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <MarkdownRenderer content={post.content} />
        </div>
      </article>
    </main>
  );
};

export default BlogPostPage;
