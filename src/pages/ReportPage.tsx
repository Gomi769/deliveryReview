export default function ReportPage() {
  return (
    <div className="page-stack report-page">
      <section className="page-heading">
        <p className="eyebrow">프로젝트 조건 확인</p>
        <h1>배달 음식점 리뷰 앱 구현 설명</h1>
        <p>과제 제출 시 사용할 수 있도록 컴포넌트, 라우터, Hook, 전역상태, TypeScript 적용 내용을 정리했습니다.</p>
      </section>

      <section className="report-card">
        <h2>프로젝트 주제</h2>
        <p>
          배달 음식점 리뷰 앱은 음식점 목록을 검색하고, 상세 화면에서 리뷰를 확인하며, 사용자가 직접 리뷰를 작성하고
          관리할 수 있는 React 기반 웹 애플리케이션입니다.
        </p>
      </section>

      <section className="report-card">
        <h2>URL 화면 구성</h2>
        <table>
          <tbody>
            <tr>
              <th>/</th>
              <td>메인 대시보드</td>
            </tr>
            <tr>
              <th>/restaurants</th>
              <td>음식점 목록 및 검색</td>
            </tr>
            <tr>
              <th>/restaurants/:restaurantId</th>
              <td>음식점 상세 및 리뷰 목록</td>
            </tr>
            <tr>
              <th>/write-review</th>
              <td>리뷰 작성</td>
            </tr>
            <tr>
              <th>/my-reviews</th>
              <td>작성 리뷰 관리</td>
            </tr>
            <tr>
              <th>/report</th>
              <td>구현 조건 설명</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="report-card">
        <h2>컴포넌트 구성</h2>
        <p>
          Header, Layout, RestaurantCard, SearchFilter, CategoryBadge, RatingStars, ReviewCard, ReviewForm, ReviewSummary,
          EmptyState 등 5개 이상의 컴포넌트로 화면을 분리했습니다.
        </p>
      </section>

      <section className="report-card">
        <h2>Hook 적용과 필요성</h2>
        <ul>
          <li>useState: 검색어, 카테고리, 리뷰 작성 폼 입력값처럼 화면 내부 상태를 관리합니다.</li>
          <li>useEffect: 리뷰 데이터를 localStorage에 저장하여 새로고침 후에도 유지합니다.</li>
          <li>useMemo: 음식점 필터링 결과, 리뷰 정렬 결과, Context value 계산에 사용합니다.</li>
          <li>useReducer: 리뷰 추가, 삭제, 초기화처럼 전역 데이터 변경 로직을 한 곳에서 처리합니다.</li>
          <li>useContext: 음식점과 리뷰 데이터를 여러 화면에서 공유하기 위해 사용합니다.</li>
          <li>useParams: 음식점 상세 URL의 restaurantId 값을 읽어 상세 데이터를 표시합니다.</li>
        </ul>
      </section>

      <section className="report-card">
        <h2>전역상태 적용과 필요성</h2>
        <p>
          ReviewContext에서 restaurants, reviews, addReview, deleteReview를 전역으로 제공합니다. 음식점 목록, 상세,
          리뷰 작성, 내 리뷰 화면이 모두 같은 리뷰 데이터를 사용하므로 전역상태가 필요합니다.
        </p>
      </section>

      <section className="report-card">
        <h2>TypeScript 적용</h2>
        <p>
          Restaurant, Review, NewReviewInput, ReviewStats 타입을 src/types.ts에 정의했고 전체 컴포넌트를 tsx로 작성했습니다.
          리뷰와 음식점 데이터 구조가 명확하기 때문에 TypeScript로 props와 상태 타입을 검증할 수 있습니다.
        </p>
      </section>

      <section className="report-card">
        <h2>배포 방법</h2>
        <p>
          Vite 기반 프로젝트이므로 npm run build로 dist 폴더를 생성한 뒤 Vercel, Netlify, GitHub Pages 등에 배포할 수
          있습니다. 자세한 명령어는 README.md에 정리했습니다.
        </p>
      </section>
    </div>
  );
}
