# 📱 Toss App Main Page Clone Coding

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-1572B6?style=for-the-badge&logo=css3&logoColor=white)

토스(Toss) 앱의 메인 화면을 React를 활용하여 클론 코딩한 프로젝트입니다. 
단순한 UI 모방을 넘어, 실제 서비스처럼 **컴포넌트의 재사용성**을 높이고 **유지보수가 용이한 폴더 구조**를 설계하는 데 중점을 두었습니다.

## 💡 프로젝트 목표
- **Atomic & Component-Driven Design**: 복잡한 메인 화면을 독립적인 UI 조각(컴포넌트)으로 분리하여 조립하는 방식 학습
- **CSS Modules**: 클래스명 충돌을 방지하고 컴포넌트별 독립적인 스타일링 적용
- **Mobile First UI**: Flexbox를 적극 활용하여 실제 모바일 앱과 동일한 사용자 경험(스크롤, 여백, 배지 위치 등) 구현

## 📂 주요 컴포넌트 구조

UI를 기능과 목적에 따라 4개의 메인 섹션으로 분리하여 개발했습니다.

1. **`BankBanner` (상단 배너)**
   - 토스 로고 하단에 위치하는 독립적인 뱅크 배너 컴포넌트
2. **`AssetSection` & `AccountItem` (자산 및 계좌 영역)**
   - **`AccountItem`**: 아이콘, 계좌명, 금액, 송금 버튼 등을 Props로 받아 렌더링하는 재사용 가능한 핵심 컴포넌트
   - **`AssetSection`**: 여러 개의 `AccountItem`을 배열 데이터(map)로 렌더링하며, 전체 자산 레이아웃을 관리하는 컨테이너 역할
3. **`Consumption` (소비 내역 영역)**
   - 이번 달 소비 금액, 카드값 결제일(D-Day 배지) 등 서로 다른 스타일의 UI를 유연하게 배치
4. **`CreditSection` (신용 점수 및 하단 메뉴)**
   - 스크롤 시 하단 네비게이션 바에 가려지지 않도록 하단 여백(margin-bottom)을 최적화한 영역

## 🛠 트러블 슈팅 (Trouble Shooting)

- **컴포넌트 배치와 스크롤 문제**
  - **문제**: 하단 Fixed 네비게이션 바에 본문 콘텐츠가 가려지는 현상 발생. 화면을 억지로 한 번에 담으려다 레이아웃이 깨짐.
  - **해결**: `vh`를 이용한 강제 높이 제한 대신, 자연스러운 모바일 스크롤링을 허용. `CreditSection` 하단에 하단바 높이 이상의 충분한 `margin`을 부여하여 UX 개선.
- **모듈화된 스타일 적용**
  - **문제**: `styles is not defined` 에러 발생.
  - **해결**: CSS Modules(`*.module.css`) 사용 시 반드시 상단에서 `import styles from '...'` 형태로 불러와서 적용해야 함을 인지하고 컴포넌트 렌더링 로직 수정.

## 🚀 시작하기 (Getting Started)

프로젝트를 로컬 환경에서 실행하는 방법입니다.

```bash
# 패키지 설치
npm install

# 로컬 서버 실행
npm run dev
