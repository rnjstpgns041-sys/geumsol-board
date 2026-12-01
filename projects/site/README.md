# 웹사이트 빌드 · Supabase 설정

Claude 순위판을 GitHub Pages 사이트(이 저장소 루트의 index.html)로 바꾸고, Supabase에 데이터를 옮기는 코드예요.

## 들어 있는 파일

| 파일 | 하는 일 |
|---|---|
| `mksite.py` | 순위판 HTML → 사이트 `index.html` (+ pptxgen, .nojekyll) |
| `sitestub.js` | `window.claude` DB 대신 Supabase를 쓰는 연결부 |
| `nd5.js`, `nd6.js`, `ndcol.js` | 사이트에만 있는 새 디자인 틀·업체 색 맞춤 |
| `migrate.py` | DB 덤프 → Supabase docs 표 + 이미지 업로드 |
| `setup.sql` | 표·권한·Storage 설정 (비밀번호 해시는 지웠어요) |
| `no_password.sql` | 팀 비밀번호 없애기 |

## 올리지 않은 것

config.json(키), 데이터 덤프(dump/, update-*/), 사이트 데이터 ZIP(한 개 30~90MB, 모두 1.8GB), 미리보기 이미지

코드 안의 `/mnt/project-files/...` 경로는 Claude 프로젝트 공유 폴더 기준이에요.

자세한 설명: [04 웹사이트](../../docs/04-웹사이트.md)
