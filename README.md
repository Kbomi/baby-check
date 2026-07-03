# Baby Check

출산 준비물 체크리스트 미니앱입니다. 백엔드 없이 브라우저에서 실행되는 정적 웹앱이고, 체크 상태와 맞춤 설정은 `localStorage`에 저장됩니다.

## 로컬 실행

Node.js와 npm이 설치되어 있으면 아래 명령으로 로컬 서버를 실행합니다.

```bash
npm run serve
```

브라우저에서 아래 주소를 엽니다.

```text
http://127.0.0.1:4173
```

포트 `4173`을 이미 다른 앱이 쓰고 있으면 `package.json`의 `serve` 스크립트 포트를 바꾸면 됩니다.

## 검증

JavaScript 문법을 확인합니다.

```bash
npm run check
```

체크리스트 필터, 정렬, 진행률 계산 로직 테스트를 실행합니다.

```bash
npm test
```

## 프로젝트 구조

```text
index.html              앱 화면
styles.css              앱 스타일
app.js                  브라우저 상태 관리와 렌더링
src/checklist.js        체크리스트 필터/정렬/진행률 로직
src/checklist-data.js   앱 실행용 체크리스트 데이터
tests/                  로직 테스트
```

`docs/`와 `data/`는 기획·리서치용 로컬 자료라 Git에 올리지 않습니다.
