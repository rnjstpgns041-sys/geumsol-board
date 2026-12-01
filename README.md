# 금솔 블로그 순위판

병·의원 블로그 마케팅 업무(키워드 순위 확인, 발행 기록, 보고서, 썸네일·이미지·원고·영상 만들기)를 한곳에서 하는 도구 모음이에요.
이 저장소는 두 가지 역할을 해요.

1. **웹사이트**: GitHub Pages로 바로 열리는 사이트 파일 (`index.html`, `write.html`, `blog.html`, `video.html`, `rank.html` …)
2. **기록 보관소**: 도구 설명서(`docs/`)와 프로젝트 폴더별 정리(`projects/`, 폴더마다 README.md)

사이트 주소: https://rnjstpgns041-sys.github.io/geumsol-board/

## 설명서 (docs/)

| 문서 | 내용 |
|---|---|
| [01 전체 구조](docs/01-전체-구조.md) | 도구들이 어떻게 이어져 있는지, 데이터가 어디에 있는지 |
| [02 키워드 순위판](docs/02-키워드-순위판.md) | Claude 순위판(메인 도구)의 메뉴와 데이터 구조 |
| [03 순위 자동 확인](docs/03-순위-자동-확인.md) | 네이버 순위를 확인하고 캡처하는 `projects/rank-tools` |
| [04 웹사이트](docs/04-웹사이트.md) | GitHub Pages + Supabase 사이트, 데이터 옮기기·동기화 |
| [05 콘텐츠 만들기 도구](docs/05-콘텐츠-만들기.md) | 썸네일·새 디자인, 이미지 기획안, 원고 초안·원고공방, 블로그 이미지, 영상, 순위 캡처 |
| [06 공유·백업·운영](docs/06-공유-백업-운영.md) | 보기 전용 링크, 백업, 운영 방법 |
| [07 기획서·포트폴리오](docs/07-기획서-포트폴리오.md) | 발표·제출용 자료 목록 |
| [08 작업 기록](docs/08-작업-기록.md) | 날짜별로 무엇을 만들고 바꿨는지 |
| [프로젝트 폴더별 정리](projects/README.md) | 공유 폴더 23개를 폴더 이름 그대로 나눈 것 |
| [운영 매뉴얼](projects/운영/금솔_순위판_운영매뉴얼.md) | 담당자용 매일·매주 할 일 |

## 저장소 구성

```
index.html        순위판 웹사이트 (Claude 순위판을 사이트용으로 바꾼 것)
write.html        원고공방 (키워드별 원고 여러 개 쓰기)
blog.html         블로그 긴 이미지 만들기  (+ blog-kit.js)
video.html        쇼츠 영상 만들기        (+ shorts-maker.js, script-gen.js, vbrand/)
rank.html         블로그 순위 캡처
import.html       백업 ZIP을 사이트로 옮기는 화면
supabase/         Supabase Edge Function (영상·원고·네이버 검색 중계)
data/sync/        사이트로 올릴 데이터 (main에 올리면 자동 반영)
.github/          데이터 자동 반영 작업
docs/             설명서
projects/         프로젝트 공유 폴더별 정리 (rank-tools, site, 영상사이트, 세로컷_사이트, 운영 … 폴더마다 README.md)
```

## 주의

- 이 저장소는 **공개 저장소**예요. 계약 금액, 업체 메모, 비밀번호, API 키는 절대 올리지 않아요.
- API 키는 Supabase의 Edge Functions > Secrets에만 넣어요.
