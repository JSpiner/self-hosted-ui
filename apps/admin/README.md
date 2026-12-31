# 샘플 어드민

`@jspiner/self-hosted-ui`로 만든 관리자 화면 예제예요. 새 프로젝트를 시작할 때 구조와 사용법을 참고하거나 그대로 복사해서 써도 돼요.

- 보기: https://jspiner.github.io/self-hosted-ui/admin/
- 데이터는 모두 지어낸 것이고 서버 없이 브라우저 안에서만 동작해요.

| 화면     | 보여 주는 것                                                                                                           |
| -------- | ---------------------------------------------------------------------------------------------------------------------- |
| 대시보드 | 숫자 카드(`AnimatedNumber`), 막대(`ProgressBar`), 표(`Table`)                                                          |
| 주문     | 필터(`SegmentedControl`), 검색, 여러 개 선택, 행 메뉴(`Menu`), 삭제 확인(`ConfirmDialog`), 결과 알림(`Toast`), 빈 상태 |
| 구성원   | 표 안의 `Select`와 `Switch`, 초대 폼(`Modal` + `Field`)과 검증                                                         |
| 설정     | 폼 묶음, 저장 중 상태(`Button loading`)                                                                                |

레이아웃은 `src/admin.css` 한 파일이고, 값은 전부 디자인 시스템 토큰이에요.

## 실행

```sh
npm install
npm run dev -w admin
```

## 내 프로젝트로 가져가기

1. 이 폴더를 복사해요.
2. `vite.config.ts`의 `resolve.alias`와 `tsconfig.json`의 `paths`를 지워요. 이 저장소 안에서 라이브러리 소스를 바로 쓰기 위한 설정이에요.
3. 패키지를 설치해요: `npm install github:JSpiner/self-hosted-ui-dist#v0.1.0`
