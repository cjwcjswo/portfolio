# Portfolio - Modern IDE & Dashboard Style

서버 개발자 포트폴리오 페이지 (Modern IDE & Dashboard 컨셉)

## 기술 스택

- **Vite** - 빌드 도구
- **React + TypeScript** - 프레임워크
- **Tailwind CSS** - 스타일링
- **Mermaid.js** - 다이어그램
- **Framer Motion** - 애니메이션
- **React Syntax Highlighter** - 코드 하이라이팅

## 개발 환경 설정

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# GitHub Pages 배포
npm run deploy
```

## 프로젝트 구조

```
src/
├── components/       # 재사용 가능한 컴포넌트
├── sections/         # 페이지 섹션 컴포넌트
├── data/            # 데이터 파일
├── types/           # TypeScript 타입 정의
├── hooks/           # 커스텀 훅
└── styles/          # 전역 스타일
```

## 배포

GitHub Pages에 배포하려면:

1. `gh-pages` 패키지가 설치되어 있는지 확인
2. `npm run deploy` 실행
3. GitHub 리포지토리 설정에서 Pages 활성화

## 라이선스

MIT

