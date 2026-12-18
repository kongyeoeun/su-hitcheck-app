# 히트체크 · 유튜브 홍보 성과 분석 앱

아이돌 유튜브 홍보 영상의 참여율을 계산해 순위로 비교하는 수업용 앱이에요.
처음 열면 GMG(GO MONSTER GOT) 예시 영상 15개가 들어 있어요. SU엔터테인먼트, GMG, 멤버 이름은 수업용 설정이고, 숫자는 실제 K-pop 그룹 공식 유튜브 영상의 공개 수치(2026.12.18 10:30 기준)를 연습용으로 써요.

참여율 = (좋아요 + 댓글) ÷ 조회수 × 100

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `index.html` | 앱 화면 전체 (홈 · 입력 · 순위표). 이 파일 하나로도 앱이 동작해요. |
| `api/youtube.js` | Vercel 서버리스 함수. 유튜브 링크로 조회수·좋아요·댓글·공개일을 자동으로 가져와요. |
| `package.json` | Vercel이 `api/youtube.js`를 실행할 때 쓰는 설정 |
| `.env.example` | 필요한 환경 변수 이름 (실제 키는 넣지 않아요) |
| `.gitignore` | GitHub에 올리지 않을 파일 목록 |

## GitHub에 올리기

1. https://github.com/new 에서 저장소 이름을 `su-hitcheck-app`으로 정하고 **Private**을 골라 만들어요.
2. 저장소 화면에서 **uploading an existing file**을 눌러요.
3. 이 zip을 푼 폴더 **안의 내용 전체**(`index.html`, `api` 폴더, `package.json`, `README.md`, `.gitignore`, `.env.example`)를 끌어다 놓아요. zip 파일 자체를 올리면 안 돼요.
4. **Commit changes**를 눌러요.

`.gitignore`, `.env.example`처럼 점(.)으로 시작하는 파일은 Windows 탐색기에서 안 보일 수 있어요. 빠져도 앱은 동작해요.

## Vercel에 배포하기

1. https://vercel.com 에서 **Add New → Project → Import**로 `su-hitcheck-app` 저장소를 고르고 **Deploy**를 눌러요. 설정은 바꾸지 않아도 돼요.
2. 나온 주소(예: `https://su-hitcheck-app.vercel.app`)를 휴대폰에서 열어요.

이 상태에서도 앱은 전부 동작해요. 다만 링크 자동 분석 대신 숫자를 직접 넣는 칸이 나와요. 예시 링크 `https://youtu.be/emCMAIUkHGg`는 미리 받아 둔 숫자로 분석돼요.

### 링크 자동 분석 켜기 (YouTube API 키)

1. [Google Cloud 콘솔](https://console.cloud.google.com/)에서 프로젝트를 만들고 **YouTube Data API v3**를 사용 설정해요.
2. **API 및 서비스 → 사용자 인증 정보 → API 키 만들기**로 키를 만들어요.
3. Vercel 프로젝트 **Settings → Environment Variables**에 `YOUTUBE_API_KEY` = 만든 키 를 넣어요.
4. **Deployments**에서 최근 배포의 **Redeploy**를 눌러요.

API 키는 비밀이에요. `index.html`이나 GitHub, 채팅, 발표 화면에 넣지 말고 Vercel 환경 변수에만 두세요. 기본 할당량은 하루 10,000단위이고 영상 하나 조회는 1단위라 수업에서 쓰기엔 충분해요.

## 다른 그룹으로 쓰기

1. 홈 맨 아래 **전체 삭제**로 기본 GMG 영상을 지워요.
2. 홈 위쪽 **그룹 설정**에서 그룹 이름, 화면 제목에 쓸 짧은 이름, 소속사, 멤버를 바꿔요.
3. 입력 탭에서 그 그룹의 유튜브 링크를 넣어 영상을 추가해요.

설정과 영상은 그 브라우저에만 저장돼요. 순위표의 **처음 데이터로 되돌리기**를 누르면 GMG 기본 데이터와 설정으로 돌아가요.

## 데이터 사용 시 지킬 점

- 원본 영상 그룹의 이름, 곡 제목, 로고, 멤버 사진은 앱에 넣지 않아요.
- 공개된 숫자만 쓰고, 매출·내부 통계는 넣지 않아요.
