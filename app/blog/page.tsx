import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const BlogPage = () => {
  const posts: any[] = [
    {
      id: 1,
      slug: 'Learn-nextjs-basics',
      title: 'Learn Next.js Basics',
      content: `# Learn Next.js Basics
        Next.js is a popular React framework that helps you build fast and SEO-frendly websites.
        ## Why Use Next.js?
        - Build-in routing system
        - server-size rendering and static generation
        - Great developer experience
        ** Tip: Start with the App Router if you are building new projects.
      `,
    },
  ];

  return (
    <main>
      <div className="max-w-3xl mx-auto">
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-3xl font-bold mb-8">Blog</h1>

        {posts.length > 0 ? (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <Card
                key={post.id}
                className="hover:bg-accent transition-colors rounded-sm"
              >
                <Link href={`/blog/${post.slug}`}>
                  <CardContent className="p-4">
                    <h3 className="font-semibold">{post.title}</h3>
                    {/* <p className="text-sm text-muted-foreground">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p> */}
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No posts yet.</p>
        )}
      </div>
    </main>
  );
};

export default BlogPage;
