# 🚀 Vercel 배포 완전 초보 가이드

이 가이드는 프로그래밍을 처음 시작하시는 분들을 위한 상세한 배포 가이드입니다.

## 📋 준비물

- GitHub 계정 (없으면 만들어야 합니다)
- Vercel 계정 (무료로 만들 수 있습니다)
- 터미널 (Mac의 경우 Terminal 앱)

---

## 1단계: GitHub 저장소 만들기

### 1-1. GitHub 가입하기 (이미 있으면 건너뛰기)

1. 웹 브라우저에서 https://github.com 접속
2. 오른쪽 위 "Sign up" 클릭
3. 이메일, 비밀번호 입력하고 계정 만들기
4. 이메일 인증 완료

### 1-2. 새 저장소 만들기

1. GitHub에 로그인한 상태에서
2. 오른쪽 위 **+** 버튼 클릭 → **"New repository"** 선택
3. 저장소 설정:
   - **Repository name**: `my-awesome-shoppingmall` (원하는 이름)
   - **Description**: "럭스웨어 프리미엄 의류 쇼핑몰" (선택사항)
   - **Public** 선택 (무료로 사용하려면 Public이 필요)
   - **"Add a README file" 체크 해제** (이미 README가 있으므로)
   - **"Add .gitignore" 체크 해제** (이미 있음)
   - **"Choose a license" 선택 안 함**
4. **"Create repository"** 버튼 클릭

### 1-3. 저장소 URL 복사하기

저장소가 생성되면 나오는 페이지에서:
- **HTTPS** 탭 선택
- URL 복사 (예: `https://github.com/사용자이름/my-awesome-shoppingmall.git`)
- 이 URL을 메모장에 저장해두세요!

---

## 2단계: 프로젝트를 Git에 커밋하기

터미널을 열고 아래 명령어를 순서대로 실행하세요.

### 2-1. 프로젝트 폴더로 이동

```bash
cd /Users/jeong-eunsol/Documents/githubtest/1113-t/my-awesome-shopppingmall
```

### 2-2. 변경사항 확인

```bash
git status
```

이 명령어는 어떤 파일들이 변경되었는지 보여줍니다.

### 2-3. 모든 변경사항 추가하기

```bash
git add .
```

이 명령어는 모든 변경된 파일을 Git에 추가합니다.

### 2-4. 변경사항 저장하기 (커밋)

```bash
git commit -m "프로젝트 초기 설정 및 채용정보 페이지 추가"
```

이 명령어는 변경사항을 저장합니다. 메시지는 원하는 대로 바꿀 수 있습니다.

### 2-5. GitHub에 업로드하기 (푸시)

**중요**: 아래 명령어에서 `YOUR_GITHUB_REPO_URL`을 1-3단계에서 복사한 URL로 바꿔주세요!

```bash
# 원격 저장소 추가 (처음 한 번만)
git remote add origin YOUR_GITHUB_REPO_URL

# GitHub에 업로드
git push -u origin main
```

**예시**:
```bash
git remote add origin https://github.com/사용자이름/my-awesome-shoppingmall.git
git push -u origin main
```

**주의사항**:
- GitHub 사용자 이름과 비밀번호를 물어볼 수 있습니다
- 비밀번호 대신 **Personal Access Token**이 필요할 수 있습니다
  - GitHub → Settings → Developer settings → Personal access tokens → Generate new token
  - `repo` 권한 체크 후 생성
  - 생성된 토큰을 비밀번호 대신 입력

---

## 3단계: Vercel에 배포하기

### 3-1. Vercel 가입하기

1. 웹 브라우저에서 https://vercel.com 접속
2. **"Sign Up"** 클릭
3. **"Continue with GitHub"** 선택 (GitHub 계정으로 로그인)
4. GitHub 권한 승인

### 3-2. 새 프로젝트 만들기

1. Vercel 대시보드에서 **"Add New..."** 또는 **"New Project"** 클릭
2. **"Import Git Repository"** 선택
3. GitHub 저장소 목록에서 방금 만든 저장소 선택
   - 저장소가 안 보이면 **"Configure GitHub App"** 클릭하여 권한 설정

### 3-3. 프로젝트 설정

Vercel이 자동으로 Next.js를 감지합니다:

- **Framework Preset**: Next.js (자동 선택됨)
- **Root Directory**: `./` (그대로 두기)
- **Build Command**: `npm run build` (자동 설정됨)
- **Output Directory**: `.next` (자동 설정됨)
- **Install Command**: `npm install` (자동 설정됨)

**그대로 두고 "Deploy" 버튼 클릭!**

### 3-4. 배포 완료 대기

- 배포가 진행되는 동안 화면을 보면 됩니다
- 보통 2-3분 정도 걸립니다
- "Building..." → "Deploying..." → "Ready" 순서로 진행됩니다

### 3-5. 배포 완료! 🎉

배포가 완료되면:
- **"Visit"** 버튼을 클릭하면 사이트를 볼 수 있습니다!
- URL은 `프로젝트이름.vercel.app` 형식입니다
- 예: `my-awesome-shoppingmall.vercel.app`

---

## 4단계: 자동 배포 설정 확인

이제부터는:
- GitHub에 코드를 푸시하면
- Vercel이 자동으로 감지해서
- 자동으로 재배포합니다!

**테스트해보기**:
1. 로컬에서 파일 하나 수정
2. `git add .`
3. `git commit -m "테스트 변경"`
4. `git push`
5. Vercel 대시보드에서 자동 배포되는 것 확인!

---

## ❓ 문제 해결 (Troubleshooting)

### Git push가 안 될 때

**에러**: `remote: Support for password authentication was removed`
**해결**: Personal Access Token 사용 (2-5단계 참고)

### Vercel에서 저장소가 안 보일 때

**해결**: 
1. Vercel 대시보드 → Settings → Git
2. "Configure GitHub App" 클릭
3. 저장소 접근 권한 확인

### 빌드 에러가 날 때

**확인사항**:
- `package.json`에 `build` 스크립트가 있는지 확인
- 터미널에서 `npm run build`가 로컬에서 성공하는지 확인

### 이미지가 안 보일 때

- `public/` 폴더에 이미지 파일이 있는지 확인
- 이미지 경로가 올바른지 확인 (`/이미지이름.jpg` 형식)

---

## 🎯 다음 단계

- ✅ 커스텀 도메인 연결 (Vercel 대시보드 → Settings → Domains)
- ✅ 환경 변수 설정 (필요한 경우)
- ✅ 분석 도구 연결 (이미 Vercel Analytics 포함됨)

---

## 📞 도움이 필요하신가요?

- Vercel 문서: https://vercel.com/docs
- Next.js 배포 가이드: https://nextjs.org/docs/deployment

축하합니다! 이제 여러분의 웹사이트가 전 세계 어디서나 접속 가능합니다! 🌍

