# 네이버 순위 자동 확인 도구

키워드마다 네이버 PC 검색(블로그 탭 30위, 통합검색 20위)에서 우리 업체 글 순위를 찾고 빨간 네모 캡처를 남기는 코드예요. 매일 08:50(KST) 자동 확인과 순위판 '순위 확인' 버튼이 이 코드로 돌아가요.

## 들어 있는 파일

| 파일 | 하는 일 |
|---|---|
| `rank.js` | 본체: 검색 페이지 열기, 카드 세기, 우리 글 찾기, 캡처 (동시 6개) |
| `capfn.js` | 캡처 모양 (검색창 + 구역 + 빨간 네모, 멀리 떨어진 글은 '중간 생략'으로 이어 붙임) |
| `thumbmatch.js` | 업체 썸네일과 글 이미지 비교 (24×24 흑백, 상관계수 0.9 이상) |
| `mkjobs.py` | DB 덤프 → jobs.json (종료 업체 제외) |
| `prep.py` | 결과 → DB에 쓸 batch, 발행 기록, 요약 |
| `shard.py` | 여러 세션에 나눠 돌리기 (나누기·합치기) |
| `cardsheet.js` | 통합검색 썸네일 시트 (판매 가격 글자 읽기용) |
| `health.py` | 수집 이상 점검 |
| `backup.py` | 매일 자동 백업 (daily/weekly/monthly) |
| `designref.js`, `postref.js` | 네이버 상위 썸네일·본문 이미지 모으기 (디자인·기획안 참고) |
| `clinicinfo.js`, `clinicposts.js`, `blogphotos.js` | 업체 플레이스 정보, 글 목록, 블로그 사진 모으기 |
| `publish/daily_publish.py` | 확인 뒤 공유 링크·사이트 ZIP 다시 만들기 |
| `RUNBOOK-en.md` | 실제 실행 순서 (영어 원본) |

## 올리지 않은 것

업체 정보 JSON, 썸네일 이미지(thumbs/), 22MB 본문 캐시(bodycache), 실행 기록(runs/), 도우미 세션 ID(helpers.json), 예전 버전(.bak), 업체 데이터가 든 공유 링크 템플릿

코드 안의 `/mnt/project-files/...` 경로는 Claude 프로젝트 공유 폴더 기준이에요.

자세한 설명: [03 순위 자동 확인](../../docs/03-순위-자동-확인.md)
