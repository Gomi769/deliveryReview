import { useMemo, useState } from 'react';
import EmptyState from '../components/common/EmptyState';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import SearchFilter from '../components/restaurant/SearchFilter';
import { useReviewStore } from '../context/ReviewContext';
import type { RestaurantCategory } from '../types';
import { buildReviewStats } from '../utils/reviewStats';

export default function RestaurantsPage() {
  const { restaurants, getReviewsByRestaurantId } = useReviewStore();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'전체' | RestaurantCategory>('전체');

  const filteredRestaurants = useMemo(() => {
    const keyword = searchText.trim().toLowerCase();

    return restaurants.filter((restaurant) => {
      const matchesCategory = selectedCategory === '전체' || restaurant.category === selectedCategory;
      const matchesKeyword =
        keyword.length === 0 ||
        restaurant.name.toLowerCase().includes(keyword) ||
        restaurant.signatureMenu.toLowerCase().includes(keyword) ||
        restaurant.address.toLowerCase().includes(keyword);

      return matchesCategory && matchesKeyword;
    });
  }, [restaurants, searchText, selectedCategory]);

  return (
    <div className="page-stack">
      <section className="page-heading">
        <p className="eyebrow">음식점 목록</p>
        <h1>카테고리와 검색어로 음식점 찾기</h1>
        <p>리뷰 작성 대상이 되는 음식점을 검색하고 상세 페이지에서 기존 리뷰를 확인할 수 있습니다.</p>
      </section>

      <SearchFilter
        searchText={searchText}
        selectedCategory={selectedCategory}
        onSearchTextChange={setSearchText}
        onCategoryChange={setSelectedCategory}
      />

      {filteredRestaurants.length > 0 ? (
        <div className="card-grid">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              stats={buildReviewStats(getReviewsByRestaurantId(restaurant.id))}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="검색 결과가 없습니다" description="검색어 또는 카테고리 조건을 변경해 보세요." />
      )}
    </div>
  );
}
