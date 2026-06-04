import { useMemo } from 'react';
import EmptyState from '../components/common/EmptyState';
import ReviewCard from '../components/review/ReviewCard';
import { useReviewStore } from '../context/ReviewContext';

export default function MyReviewsPage() {
  const { reviews, getRestaurantById, deleteReview, resetReviews } = useReviewStore();

  const sortedReviews = useMemo(() => {
    return [...reviews].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [reviews]);

  return (
    <div className="page-stack">
      <section className="page-heading with-action">
        <div>
          <p className="eyebrow">내 리뷰</p>
          <h1>작성된 리뷰 관리</h1>
          <p>localStorage에 저장된 리뷰를 확인하고 삭제할 수 있습니다.</p>
        </div>
        <button className="button secondary" type="button" onClick={resetReviews}>
          샘플 리뷰 초기화
        </button>
      </section>

      {sortedReviews.length > 0 ? (
        <div className="review-list">
          {sortedReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              restaurant={getRestaurantById(review.restaurantId)}
              onDelete={deleteReview}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="작성된 리뷰가 없습니다" description="리뷰 작성 화면에서 새 리뷰를 등록해 보세요." />
      )}
    </div>
  );
}
