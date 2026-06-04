import type { RestaurantCategory } from '../../types';

const categories: Array<'전체' | RestaurantCategory> = ['전체', '한식', '중식', '일식', '분식', '치킨', '피자'];

type SearchFilterProps = {
  searchText: string;
  selectedCategory: '전체' | RestaurantCategory;
  onSearchTextChange: (value: string) => void;
  onCategoryChange: (value: '전체' | RestaurantCategory) => void;
};

export default function SearchFilter({
  searchText,
  selectedCategory,
  onSearchTextChange,
  onCategoryChange
}: SearchFilterProps) {
  return (
    <section className="filter-panel">
      <label>
        음식점 검색
        <input
          type="search"
          value={searchText}
          placeholder="음식점명, 대표 메뉴, 주소 검색"
          onChange={(event) => onSearchTextChange(event.target.value)}
        />
      </label>
      <div className="category-tabs" role="tablist" aria-label="음식 카테고리">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={selectedCategory === category ? 'tab-button active' : 'tab-button'}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}
