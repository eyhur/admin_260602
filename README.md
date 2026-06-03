# MYB Admin Web Prototype

MYB Web tool admin 정적 웹 프로토타입입니다. Figma `MYB Web tool admin` FlowChart와 최신 `02.MYB 어드민 기획서`의 `01.IA`, `02.화면 정의서`를 기준으로 구성했습니다.

## GitHub Pages 공유 방법

1. 이 폴더의 파일을 GitHub 저장소 루트에 업로드합니다.
2. GitHub 저장소에서 `Settings > Pages`로 이동합니다.
3. `Build and deployment`에서 `Deploy from a branch`를 선택합니다.
4. Branch는 `main`, Folder는 `/root`로 설정합니다.
5. 배포 완료 후 표시되는 Pages URL을 공유합니다.

예상 URL 형식:

```text
https://{github-id}.github.io/{repository-name}/
```

## 로컬 확인

`index.html`을 브라우저에서 직접 열면 됩니다.

```text
file:///.../myb/index.html#/admin/login
```

## 포함 파일

- `index.html`
- `styles.css`
- `app.js`
- `.nojekyll`
- `README.md`

## 포함 화면

- `ADM-00` `/admin/login`
- `ADM-01` `/admin/dashboard`
- `ADM-SM-01` `/admin/students`
- `ADM-SM-02` `/admin/students/import`
- `ADM-SM-03` `/admin/students/new`
- `ADM-SM-04` `/admin/students/:id`
- `ADM-SM-05` `/admin/students/invitations`
- `ADM-CO-01` `/admin/cohorts`
- `ADM-CO-02` `/admin/cohorts/new`
- `ADM-CO-03` `/admin/cohorts/:id`
- `ADM-MM-01` `/admin/mentors`
- `ADM-MM-02` `/admin/mentors/new`
- `ADM-MM-03` `/admin/mentors/:id`
- `ADM-MM-04` `/admin/mentors/:id/content`
- `ADM-MA-01` `/admin/mentor-assignments`
- `ADM-MA-02` `/admin/mentor-assignments/:studentId`
- `ADM-SEC-01` `/admin/security/access-logs`

## 반영 기준

- Figma 기준 1600 x 960 관리자 콘솔 레이아웃
- 좌측 GNB, 개인정보 보호 모드, 카드형 검색/필터, 테이블, 상태 배지, 모달 흐름
- 학생 관리의 개인정보 마스킹/원문보기 및 조회 로그 정책 흐름
- CSV 등록, 개별 등록, 가입 링크 재발송/무효화, 기수 생성, 멘토 저장/삭제, 멘토 배정 저장 모달
- 화면 하단의 화면 ID 경로 칩 네비게이션

## GitHub Pages 주의사항

- 이 프로토타입은 hash route 방식이라 새로고침해도 경로 문제가 적습니다.
- 공유 시 특정 화면으로 바로 진입하려면 URL 뒤에 화면 hash를 붙이면 됩니다.

예시:

```text
https://{github-id}.github.io/{repository-name}/#/admin/students
https://{github-id}.github.io/{repository-name}/#/admin/mentor-assignments
```
