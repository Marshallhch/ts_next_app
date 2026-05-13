import AuthButton from '@/components/auth-button';
import CommentForm from '@/components/comment-form';
import CommentList from '@/components/comment-list';
import { Button } from '@/components/ui/button';
import prisma from '@/lib/db';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const CommentsPage = async () => {
  const comments = await prisma.comment.findMany({
    include: { user: true }, // comment 테이블과 외래키로 연결되 사용자 정보 가져온다.
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main>
      <div className="max-w-3xl mx-auto">
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-3xl font-bold mb-2">Comments</h1>
        <p className="text-muted-foreground mb-8">
          Sign in with GitHub to leave a comment or message.
        </p>

        <div className="mb-8">
          <AuthButton />
        </div>

        <CommentForm />

        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-4">
            All Comments ({comments.length})
          </h2>
          <CommentList comments={comments} />
        </div>
      </div>
    </main>
  );
};

export default CommentsPage;
