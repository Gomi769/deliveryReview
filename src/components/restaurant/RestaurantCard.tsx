import { Link } from 'react-router-dom';
import type { Restaurant, ReviewStats } from '../../types';
import { formatPrice } from '../../utils/reviewStats';
import CategoryBadge from '../common/CategoryBadge';
import RatingStars from '../common/RatingStars';

type RestaurantCardProps = {
  restaurant: Restaurant;
  stats: ReviewStats;
};

export default function RestaurantCard({ restaurant, stats }: RestaurantCardProps) {
  return (
    <article className="restaurant-card">
      <div className="restaurant-thumb">
        <span>{restaurant.category}</span>
      </div>
      <div className="restaurant-card-body">
        <div className="card-title-row">
          <h3>{restaurant.name}</h3>
          <CategoryBadge category={restaurant.category} />
        </div>
        <p>{restaurant.description}</p>
        <RatingStars value={stats.averageRating} />
        <dl className="meta-list">
          <div>
            <dt>대표 메뉴</dt>
            <dd>{restaurant.signatureMenu}</dd>
          </div>
          <div>
            <dt>최소 주문</dt>
            <dd>{formatPrice(restaurant.minOrderPrice)}</dd>
          </div>
          <div>
            <dt>배달 시간</dt>
            <dd>{restaurant.deliveryTime}</dd>
          </div>
        </dl>
        <Link className="button secondary" to={`/restaurants/${restaurant.id}`}>
          상세 보기
        </Link>
      </div>
    </article>
  );
}
