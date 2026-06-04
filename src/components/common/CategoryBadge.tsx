import type { RestaurantCategory } from '../../types';

export default function CategoryBadge({ category }: { category: RestaurantCategory }) {
  return <span className="category-badge">{category}</span>;
}
