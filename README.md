This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## 배포하기 (Deploy)

### Vercel로 배포하기 (추천)

가장 간단하고 빠른 방법입니다. Next.js를 만든 Vercel에서 제공하는 무료 플랜을 사용할 수 있습니다.

#### 방법 1: GitHub 연동 (가장 쉬운 방법)

1. **GitHub에 프로젝트 푸시**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin [YOUR_GITHUB_REPO_URL]
   git push -u origin main
   ```

2. **Vercel에서 배포**
   - [Vercel](https://vercel.com)에 접속
   - GitHub 계정으로 로그인
   - "Add New Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정 확인 (자동으로 Next.js 감지)
   - "Deploy" 클릭
   - 몇 분 내 배포 완료! 🎉

3. **자동 배포**
   - GitHub에 코드를 푸시하면 자동으로 재배포됩니다
   - 각 배포마다 고유한 URL이 생성됩니다

#### 방법 2: Vercel CLI 사용

```bash
# Vercel CLI 설치
npm i -g vercel

# 프로젝트 디렉토리에서 실행
vercel

# 로그인 후 배포 진행
```

### 다른 배포 옵션

- **Netlify**: [Netlify](https://www.netlify.com) - 무료 플랜 제공
- **Render**: [Render](https://render.com) - 무료 플랜 제공
- **Railway**: [Railway](https://railway.app) - 무료 크레딧 제공

### 배포 전 확인사항

- ✅ 환경 변수가 필요한 경우 Vercel 대시보드에서 설정
- ✅ `package.json`의 빌드 스크립트 확인
- ✅ 이미지 파일들이 `public/` 폴더에 있는지 확인

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
