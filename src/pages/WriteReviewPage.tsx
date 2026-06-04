import { useNavigate, useSearchParams } from 'react-router-dom';
import ReviewForm from '../components/review/ReviewForm';
import { useReviewStore } from '../context/ReviewContext';
import type { NewReviewInput } from '../types';

export default function WriteReviewPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { restaurants, addReview } = useReviewStore();
  const initialRestaurantId = searchParams.get('restaurantId') ?? undefined;

  const handleSubmit = (input: NewReviewInput) => {
    addReview(input);
    navigate(`/restaurants/${input.restaurantId}`);
  };

  return (
    <div className="page-stack narrow-page">
      <section className="page-heading">
        <p className="eyebrow">리뷰 작성</p>
        <h1>음식점 리뷰 등록</h1>
        <p>전체 평점과 맛, 배달, 포장 점수를 나누어 기록합니다.</p>
      </section>
      <ReviewForm restaurants={restaurants} initialRestaurantId={initialRestaurantId} onSubmit={handleSubmit} />
    </div>
  );
}
