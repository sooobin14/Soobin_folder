# 오늘 뭐 하지? - 여행 코스 추천

남은 시간, 예산, 취향을 고르면 전국 여행지에서 즉흥 당일 코스를 추천하는 정적 웹사이트입니다.

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 구조 |
| `styles.css` | 디자인 |
| `data.js` | 여행 지역과 샘플 장소 데이터 |
| `app.js` | 추천 로직, 화면 제어, 저장·공유 |

빌드 과정이 없는 정적 사이트라 `index.html`을 브라우저로 열면 바로 동작합니다.

## 로컬에서 실행

```
python -m http.server 8000
```

브라우저에서 `http://localhost:8000` 으로 접속하세요.

## Vercel 배포

1. 이 폴더를 GitHub 저장소에 푸시합니다.
2. Vercel에서 **Add New → Project**로 저장소를 import합니다.
3. Framework Preset은 **Other**로 두고, Build Command와 Output Directory는 비워 둡니다.
4. Deploy를 누르면 됩니다.

## 주의할 점

- `data.js`의 장소 좌표, 운영 시간, 비용은 예시 값입니다. 실서비스 전에 장소 API 데이터로 바꿔야 합니다.
- 저장한 코스는 브라우저의 localStorage에만 보관됩니다. 계정별 저장이나 기기 간 동기화는 백엔드가 필요합니다.
- 지도는 외부 지도 타일 없이 좌표를 이어 그린 약도입니다.
