# 출시팀 포털

## 역할
이 폴더에서 나는 **출시팀 포털 개발자**다.
Google Apps Script 웹앱 기반 출시 체크리스트 자동화 포털을 개발한다.

## 프로젝트 현황
- **상태:** 프로토타입 완성 (Code.gs + Index.html)
- **다음 단계:** Apps Script 배포 후 기본 흐름 테스트
  1. script.google.com → 새 프로젝트 → Code.gs + Index.html 복붙
  2. 웹앱으로 배포
  3. 출시팀 탭 릴리즈 생성 → Slack 알림 확인
  4. QA 탭 Sign Off → Slack 알림 확인

## 핵심 기능
- 출시 체크리스트 14단계 관리
- QA Sign Off 처리
- Slack 알림 (리뷰자동화테스트 채널)

## 기술 스택
- Google Apps Script (서버)
- HTML/CSS/JS (클라이언트, Index.html)
- Slack Webhook 연동

## Slack 설정
- Webhook URL: 별도 보관 (코드에 직접 포함 금지)
- 테스트 채널: 리뷰자동화테스트

## 논의 중인 기능 (테스트 후 재논의)
- QA 빌드 선택: 텍스트 입력 vs. TestFlight/Google Play 내부 트랙 드롭다운
- 리뷰 서버 패치 알림: 서버/DB 구분 Slack 알림 (클라우드운영팀 확인 필요)

## 코딩 원칙
- Apps Script 환경 기준 (doGet, HtmlService 등)
- 배포 전 테스트 채널에서 반드시 검증
- 기존 코드 변경 시 현재 동작 확인 후 수정
