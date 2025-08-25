# 🏫 스마트 학교 전력 관리 대시보드

Samsung SmartThings API를 활용하여 학교 교실별 스마트플러그를 관리하는 웹 서비스입니다.

## ✨ 주요 기능

- **층별 교실 관리**: 교실을 층별로 그룹핑하여 체계적으로 관리
- **실시간 전력 모니터링**: 각 교실의 전력 사용량을 실시간으로 확인
- **원격 전원 제어**: 웹에서 각 교실의 전원을 원격으로 켜고 끄기
- **반응형 디자인**: 데스크톱, 태블릿, 모바일 모든 기기에서 최적화된 UI
- **실시간 업데이트**: 30초마다 자동으로 데이터 갱신

## 🏗️ 프로젝트 구조

```
smart/
├── components/              # React 컴포넌트
│   ├── SmartSchoolDashboard.js  # 메인 대시보드
│   └── ClassroomCard.js     # 교실 카드 컴포넌트
├── config/
│   └── classrooms.js        # 교실 및 층별 데이터 구성
├── services/
│   └── smartthingsApi.js    # SmartThings API 서비스
├── ui/
│   └── card.js             # 기본 카드 컴포넌트
├── page.js                 # 메인 페이지
├── layout.js              # 레이아웃 설정
├── globals.css            # 전역 스타일
└── package.json           # 프로젝트 설정
```

## 🚀 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

### 3. 브라우저에서 확인
http://localhost:3000 에서 대시보드를 확인할 수 있습니다.

## 🔧 환경 설정

### SmartThings API 토큰 설정
현재는 테스트용 토큰이 하드코딩되어 있습니다. 실제 운영 환경에서는 환경변수로 관리하세요.

```bash
# .env.local 파일 생성
SMARTTHINGS_ACCESS_TOKEN=your_actual_token_here
```

### 교실 구성 변경
`config/classrooms.js` 파일에서 교실 정보와 층별 구성을 수정할 수 있습니다.

## 📱 사용법

### 메인 대시보드
- 상단에 전체 통계 표시 (총 교실, 사용 중인 교실, 총 전력량)
- 층별 필터로 원하는 층만 선택하여 볼 수 있음
- 최종 업데이트 시간 표시

### 교실 카드
- 각 교실의 전력 사용량을 실시간으로 표시
- 전력 사용 레벨을 색상 바로 시각화
- 전원 켜기/끄기 버튼으로 원격 제어
- 온라인/오프라인 상태 표시

### 층별 관리
- **1층**: 공용실 및 특별실
- **2층**: 1학년 1-5반
- **3층**: 1학년 6-9반

## 🎨 디자인 특징

- **모던 UI**: 깔끔하고 직관적인 카드 기반 디자인
- **색상 구분**: 층별로 다른 테마 색상 적용
- **반응형**: 모든 기기에서 최적화된 사용 경험
- **실시간 피드백**: 로딩 상태, 에러 상태 명확한 표시

## 🔌 API 연동

### SmartThings API 엔드포인트
- **상태 조회**: `GET /devices/{deviceId}/status`
- **전원 제어**: `POST /devices/{deviceId}/commands`

### 데이터 구조
```javascript
// 디바이스 상태
{
  id: "device-id",
  name: "교실명",
  power: 45.2,        // 현재 전력 사용량 (W)
  isOnline: true,     // 온라인 상태
  switchState: "on"   // 스위치 상태
}
```

## 🛠️ 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 코드 검사
npm run lint
```

## 🔒 보안 고려사항

- API 토큰을 환경변수로 관리
- HTTPS 사용 권장
- 적절한 CORS 설정
- 에러 메시지에서 민감한 정보 노출 방지

## 📈 향후 개선 계획

- [ ] 전력 사용량 히스토리 그래프
- [ ] 사용 패턴 분석 및 리포트
- [ ] 알림 및 경고 시스템
- [ ] 다국어 지원
- [ ] 사용자 권한 관리
- [ ] 모바일 앱 버전

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

---

💡 **참고**: 이 대시보드는 교육 목적으로 개발되었으며, 실제 학교 환경에서 사용하기 전에 보안 및 안정성 검토가 필요합니다.