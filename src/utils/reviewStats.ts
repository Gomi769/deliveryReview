import type { Review, ReviewStats } from '../types';

const roundOne = (value: number) => Math.round(value * 10) / 10;

export function buildReviewStats(reviews: Review[]): ReviewStats {
  if (reviews.length === 0) {
    return {
      reviewCount: 0,
      averageRating: 0,
      averageTaste: 0,
      averageDelivery: 0,
      averagePackaging: 0
    };
  }

  const total = reviews.reduce(
    (acc, review) => {
      acc.rating += review.rating;
      acc.taste += review.tasteScore;
      acc.delivery += review.deliveryScore;
      acc.packaging += review.packagingScore;
      return acc;
    },
    { rating: 0, taste: 0, delivery: 0, packaging: 0 }
  );

  return {
    reviewCount: reviews.length,
    averageRating: roundOne(total.rating / reviews.length),
    averageTaste: roundOne(total.taste / reviews.length),
    averageDelivery: roundOne(total.delivery / reviews.length),
    averagePackaging: roundOne(total.packaging / reviews.length)
  };
}

export function formatPrice(value: number): string {
  return `${value.toLocaleString('ko-KR')}원`;
}
