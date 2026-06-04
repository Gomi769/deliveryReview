import { Link } from 'react-router-dom';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import ReviewCard from '../components/review/ReviewCard';
import { useReviewStore } from '../context/ReviewContext';
import { buildReviewStats } from '../utils/reviewStats';

export default function HomePage() {
  const { restaurants, reviews, getReviewsByRestaurantId, getRestaurantById } = useReviewStore();

  const topRestaurants = restaurants
    .map((restaurant) => ({
      restaurant,
      stats: buildReviewStats(getReviewsByRestaurantId(restaurant.id))
    }))
    .sort((a, b) => b.stats.averageRating - a.stats.averageRating)
    .slice(0, 3);

  const recentReviews = reviews.slice(0, 3);

  return (
    <div className="page-stack">
      <section className="hero-section">
        <div>
          <p className="eyebrow">React 배달 리뷰 프로젝트</p>
          <h1>음식점 리뷰를 검색하고 작성하는 배달 리뷰 앱</h1>
          <p>
            음식점 목록, 상세 리뷰, 리뷰 작성, 내 리뷰 관리 기능을 포함한 React Router 기반 웹 앱입니다.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/restaurants">
              음식점 보기
            </Link>
            <Link className="button secondary" to="/write-review">
              리뷰 작성하기
            </Link>
          </div>
        </div>
        <div className="hero-stat-card">
          <span>등록 음식점</span>
          <strong>{restaurants.length}</strong>
          <span>전체 리뷰</span>
          <strong>{reviews.length}</strong>
        </div>
      </section>

      <section>
        <div className="section-title-row">
          <div>
            <p className="eyebrow">인기 음식점</p>
            <h2>평점 기준 추천</h2>
          </div>
          <Link to="/restaurants">전체 보기</Link>
        </div>
        <div className="card-grid">
          {topRestaurants.map(({ restaurant, stats }) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} stats={stats} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-title-row">
          <div>
            <p className="eyebrow">최근 리뷰</p>
            <h2>새로 등록된 의견</h2>
          </div>
          <Link to="/my-reviews">내 리뷰 보기</Link>
        </div>
        <div className="review-list">
          {recentReviews.map((review) => (
            <ReviewCard key={review.id} review={review} restaurant={getRestaurantById(review.restaurantId)} />
          ))}
        </div>
      </section>
    </div>
  );
}
