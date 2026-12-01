# 금솔 키워드 순위판: 현재 기능 정리 (2026-10-01, 보드 v39)

Board: (Claude 순위판 링크: 공개 저장소라 생략). Written by the 순위판 thread for the 기획서 update.

## 1. 대시보드 (오늘의 순위 현황)
- Per-clinic cards: every keyword with 블로그탭 and 통합검색 rank pills, colour by band (1~3, 4~10, 11~30, 미노출, 기록 없음), change badges (NEW, OUT, ▲n, ▼n).
- Several posts from one clinic: all positions are shown ("2, 3, 4위"); with 4 or more, the first 3 plus "외 N".
- 📷 opens the red-box capture for that tab; the viewer has a date picker (capture history) and a download button.
- 글↗ opens the found post.
- Filters: 전체, 노출된 키워드, 미노출, 순위 기록 없음, 판매 썸네일. Search box for clinics or keywords.
- KPIs, a 14-day trend chart, "지금 확인할 곳" (big drops, stale checks), and a 업체별 진행 현황 table (status, keyword count, rank distribution, best rank, checked today, last check).

## 2. 자동 순위 확인 (버튼 하나)
- "지금 순위 자동 확인" checks every keyword; the "순위 확인" button on a clinic card checks only that clinic.
- How it runs: the button posts a comment to Claude; a dedicated worker opens Naver desktop search and checks the blog tab (top 30) and 통합검색 (top 20 counted cards) for each keyword.
- Full check is split across 3 workers at once: about 6~7 min for 150 keywords (≈7s per keyword).
- 통합 counting rule (user-confirmed): count blog, cafe, 지식iN, news, video/clip, influencer, brand content, and YouTube cards; exclude ads, 플레이스, and other non-Naver sites; a repeated post counts once.
- Results are written straight to the board, with a status line (requested, running, done, error).

## 3. 썸네일 = 내 업체 (업체 판별)
- A post counts as the clinic's ONLY if it uses one of the thumbnails the user uploaded for that clinic. This avoids counting another agency's posts about the same clinic.
- Matching compares each post image with the stored templates; the clinic-name box is ignored, so the same design with any keyword text matches.
- Clinics with no uploaded thumbnail show 미노출 until thumbnails are uploaded (user choice 2026-10-01).
- Every design a clinic uses must be uploaded; designs found in search results are not added automatically.

## 4. 빨간 네모 캡처
- Each found rank gets a capture: search bar on top, the result section below, a red box around every clinic post.
- Posts far apart on the page are cut into pieces and joined with a "⋯ 중간 생략 ⋯" divider, so every ranked post is in one image.
- Capture history per keyword (shotLog).

## 5. 썸네일 만들기
- Upload a clinic's thumbnail template once; the board auto-assigns it to the clinic by file name.
- It finds the clinic-name box, erases the original text (flat backgrounds and photos), and redraws each keyword in that box: one thumbnail per keyword.
- It copies the original lettering: gradient colours, outline, shadow, font size. Fonts: Noto Sans KR, Gothic A1, Black Han Sans, Do Hyeon. Line breaks are natural ("신도림 / 정형외과"); Enter forces one.
- Adjust per template: font, colours, size, spacing, outline colour and width, shadow colour and distance, drag a new box, "원래 글자 모양 가져오기".
- Download one JPG or all keywords as a ZIP.

## 6. 판매 썸네일 알림 (new)
- Flags keywords whose 통합 results show seller thumbnails like "여기노출 30만" / "5만".
- Matches the price-masked design, so different prices of one design are found. More designs can be added from the board ("다른 모양 추가").
- Shows "판매 N위" next to the 통합 rank, a "판매 썸네일 뜬 키워드" panel with links, and a filter.

## 7. 글 분야 검사 (contentCheck)
- For each found post, checks whether the body covers the clinic's treatment fields (업체 관리 > 진료 분야): 적합 / 부분 적합 / 부적합, score, covered and missing fields, one-line fix tip.

## 8. 그 밖의 메뉴
- 업체 관리: clinics, status, aliases, treatment fields.
- 계약 관리: contract period, total and done posts, amount; renewals as new rows.
- 발행 기록: posts per blog/cafe with their ranks; found posts from the user's blogs/cafes are logged automatically.
- 보고서 작성: generates the client report text ("MM/DD_업체_담당_(발행/계약)" format with ✅ 키워드_N위 + URL).
- 오늘 순위 입력: manual bulk entry, still available.

## 9. 추가하면 좋을 기능 (suggestions)
- 썸네일 미등록 업체 알림: list clinics with no thumbnail (they all show 미노출) and a one-click upload.
- 경쟁 글 모니터링: for each keyword, who holds the spots above us (other agencies, the clinic's own blog), and how that changes.
- 순위 변동 알림: a daily or on-demand summary of big drops or new top-3 entries.
- 보고서에 캡처 첨부: put the red-box capture into the client report automatically.
- 판매 썸네일 가격 기록: read and record the advertised price (30만, 5만) over time per keyword.
- 키워드 발굴: suggest related keywords where the clinic is not yet ranked.
- 계약 대비 성과: posts published vs contracted, and how many keywords are in the top 10, per clinic.
