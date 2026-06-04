import type { ReviewStats } from '../../types';
import RatingStars from '../common/RatingStars';

type ReviewSummaryProps = {
  stats: ReviewStats;
};

export default function ReviewSummary({ stats }: ReviewSummaryProps) {
  return (
    <section className="summary-card">
      <div>
        <p className="eyebrow">리뷰 요약</p>
        <h2>{stats.reviewCount}개의 리뷰</h2>
        <RatingStars value={stats.averageRating} />
      </div>
      <div className="score-grid">
        <div>
          <span>맛</span>
          <strong>{stats.averageTaste.toFixed(1)}</strong>
        </div>
        <div>
          <span>배달</span>
          <strong>{stats.averageDelivery.toFixed(1)}</strong>
        </div>
        <div>
          <span>포장</span>
          <strong>{stats.averagePackaging.toFixed(1)}</strong>
        </div>
      </div>
    </section>
  );
}
