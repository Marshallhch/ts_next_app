import { auth } from '@/lib/auth';
import prisma from '@/lib/db';
import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({
    // better-auth 세션 조회
    headers: await headers(), // 요청 헤더에서 쿠키/토큰 전달
  });

  if (!session?.user) {
    // 비로그인 시 401 반환
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { content } = await request.json(); // 요청 바디에서 content 추출

  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    // 빈 문자열 포함 유효성 검사
    return NextResponse.json({ error: 'Content is required' }, { status: 400 });
  }

  const comment = await prisma.comment.create({
    // DB에 댓글 저장
    data: {
      content: content.trim(), // 앞뒤 공백 제거 후 저장
      userId: session.user.id, // 현재 로그인 사용자 ID 연결
    },
  });

  return NextResponse.json(comment); // 생성된 댓글 객체 반환
}
