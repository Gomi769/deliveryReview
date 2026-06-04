import type { Restaurant, Review } from '../../types';
import RatingStars from '../common/RatingStars';

type ReviewCardProps = {
  review: Review;
  restaurant?: Restaurant;
  onDelete?: (reviewId: string) => void;
};

export default function ReviewCard({ review, restaurant, onDelete }: ReviewCardProps) {
  return (
    <article className="review-card">
      <div className="review-header">
        <div>
          <strong>{restaurant ? restaurant.name : review.userName}</strong>
          <p>{new Date(review.createdAt).toLocaleDateString('ko-KR')}</p>
        </div>
        <RatingStars value={review.rating} />
      </div>
      <p className="review-content">{review.content}</p>
      <div className="review-scores">
        <span>맛 {review.tasteScore}</span>
        <span>배달 {review.deliveryScore}</span>
        <span>포장 {review.packagingScore}</span>
      </div>
      {onDelete && (
        <button className="button danger" type="button" onClick={() => onDelete(review.id)}>
          리뷰 삭제
        </button>
      )}
    </article>
  );
}
