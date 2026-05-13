# Prisma & Better Auth 설정 가이드

## 1. Prisma 설치

> 참고: [Using Prisma ORM v7 in a Next.js App](https://ckriswinarto.medium.com/using-prisma-orm-v7-in-a-next-js-app-simple-beginner-guide-fe3a65ed727a)

```bash
npm install -D prisma
npm install @prisma/client
npx prisma init
```

## 2. 환경 변수 설정

`.env` 파일에 `DATABASE_URL` 추가:

```env
DATABASE_URL="postgresql://postgres:randompassword@localhost:5432/portfolio_db"
```

## 3. Better Auth 설정

> 참고: [Better Auth 공식 문서](https://better-auth.com/docs/installation)

### 3-1. 패키지 설치

```bash
npm install better-auth
```

### 3-2. 초기 설정

1. 공식 문서의 **secret key** 섹션에서 **Generate Secret** 버튼 클릭 후 `.env`에 붙여넣기
2. **Set Base URL** 복사 후 `.env`에 붙여넣기
3. `lib/auth.ts` 파일 생성 후 코드 붙여넣기:

```ts
import { betterAuth } from "better-auth";

export const auth = betterAuth({
  //...
});
```

4. **Alternatively** 섹션에서 Prisma 어댑터 탭 선택 → 섹션 코드 복사하여 `auth.ts` 대체

### 3-2. Prisma 클라이언트 생성

```bash
npx prisma generate
```

`auth.ts`의 PrismaClient import 경로를 아래로 수정:

```ts
import { PrismaClient } from "@/lib/generated/prisma/client";
```

### 3-3. db.ts 파일 생성

`lib/db.ts` 파일 생성 후 [참고 문서 10번 섹션](https://ckriswinarto.medium.com/using-prisma-orm-v7-in-a-next-js-app-simple-beginner-guide-fe3a65ed727a) 코드 붙여넣기

### 3-4. PostgreSQL 어댑터 설정

```bash
npm install @prisma/adapter-pg
```

`auth.ts`에서 PrismaClient 모듈 제거 후 어댑터 코드로 교체:

```ts
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),
});
```

### 3-5. Better Auth 테이블 생성

```bash
npx @better-auth/cli generate
```

### 3-6. schema.prisma에 테이블 추가

`prisma/schema.prisma`에 아래 모델 추가:

```prisma
model BlogPost {
  id        String   @id @default(cuid())
  slug      String   @unique
  title     String
  content   String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Comment {
  id        String   @id @default(cuid())
  content   String
  createdAt DateTime @default(now())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

### 3-7. Docker로 PostgreSQL 실행

```bash
docker ps
docker run --name portfolio-postgres \
  -e POSTGRES_PASSWORD=randompassword \
  -e POSTGRES_DB=portfolio_db \
  -e POSTGRES_USER=postgres \
  -p 5432:5432 \
  -d postgres
```

### 3-8. DB 마이그레이션 및 확인

```bash
npx prisma generate
npx prisma db push
npx prisma studio
```

### 3-9. 시드 데이터 설정

1. `prisma/seed.ts` 파일 생성 후 시드 코드 작성
2. `prisma.config.ts`에 다음 항목 추가:

```ts
seed: "tsx prisma/seed.ts",
```

3. 패키지 설치 및 시드 실행:

```bash
npm install -D tsx
npx prisma db seed
```

## 4. Better Auth 활성화

> 참고: [Better Auth 공식 문서](https://better-auth.com/docs/installation)

### 4-1. 인증 핸들러 설정

1. 문서의 **Authentication Methods** 코드를 `auth.ts`에 붙여넣기
2. `app/api/auth/[...all]/route.ts` 파일 생성 후 **Mount Handler** 코드 붙여넣기
3. `lib/auth-client.ts` 파일 생성 후 문서 코드 붙여넣기
4. `.env`에 `NEXT_PUBLIC_APP_URL` 추가 후 `auth-client.ts`의 경로 수정
5. `auth-button.ts` 파일 코드 작성

### 4-2. GitHub OAuth 설정

> 참고: [Better Auth GitHub 문서](https://better-auth.com/docs/authentication/github)

1. [GitHub Developer Settings](https://github.com/settings/developers) 페이지로 이동
2. **New OAuth App** 버튼 클릭
3. 아래 값 입력:
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. **Register Application** 클릭
5. Client ID와 Client Secret을 `.env`에 추가:

```env
GITHUB_CLIENT_ID="your-client-id"
GITHUB_CLIENT_SECRET="your-client-secret"
```

6. DB에서 사용자 등록 확인 (`npx prisma studio`)
