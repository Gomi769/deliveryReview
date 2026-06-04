import { Link, useParams } from 'react-router-dom';
import CategoryBadge from '../components/common/CategoryBadge';
import EmptyState from '../components/common/EmptyState';
import ReviewCard from '../components/review/ReviewCard';
import ReviewSummary from '../components/review/ReviewSummary';
import { useReviewStore } from '../context/ReviewContext';
import { buildReviewStats, formatPrice } from '../utils/reviewStats';

export default function RestaurantDetailPage() {
  const { restaurantId } = useParams();
  const { getRestaurantById, getReviewsByRestaurantId } = useReviewStore();

  const restaurant = restaurantId ? getRestaurantById(restaurantId) : undefined;

  if (!restaurant) {
    return <EmptyState title="음식점을 찾을 수 없습니다" description="목록 화면에서 다시 선택해 주세요." />;
  }

  const restaurantReviews = getReviewsByRestaurantId(restaurant.id);
  const stats = buildReviewStats(restaurantReviews);

  return (
    <div className="page-stack">
      <section className="detail-hero">
        <div>
          <CategoryBadge category={restaurant.category} />
          <h1>{restaurant.name}</h1>
          <p>{restaurant.description}</p>
          <dl className="detail-meta">
            <div>
              <dt>대표 메뉴</dt>
              <dd>{restaurant.signatureMenu}</dd>
            </div>
            <div>
              <dt>주소</dt>
              <dd>{restaurant.address}</dd>
            </div>
            <div>
              <dt>최소 주문</dt>
              <dd>{formatPrice(restaurant.minOrderPrice)}</dd>
            </div>
            <div>
              <dt>배달팁</dt>
              <dd>{formatPrice(restaurant.deliveryFee)}</dd>
            </div>
            <div>
              <dt>예상 시간</dt>
              <dd>{restaurant.deliveryTime}</dd>
            </div>
          </dl>
        </div>
        <Link className="button primary" to={`/write-review?restaurantId=${restaurant.id}`}>
          이 음식점 리뷰 작성
        </Link>
      </section>

      <ReviewSummary stats={stats} />

      <section>
        <div className="section-title-row">
          <div>
            <p className="eyebrow">리뷰 목록</p>
            <h2>{restaurant.name} 리뷰</h2>
          </div>
        </div>
        {restaurantReviews.length > 0 ? (
          <div className="review-list">
            {restaurantReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <EmptyState title="아직 리뷰가 없습니다" description="첫 리뷰를 작성해 보세요." />
        )}
      </section>
    </div>
  );
}
