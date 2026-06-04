import { useState, type FormEvent } from 'react';
import type { NewReviewInput, Restaurant } from '../../types';

type ReviewFormProps = {
  restaurants: Restaurant[];
  initialRestaurantId?: string;
  onSubmit: (input: NewReviewInput) => void;
};

const scoreOptions = [1, 2, 3, 4, 5];

export default function ReviewForm({ restaurants, initialRestaurantId, onSubmit }: ReviewFormProps) {
  const [restaurantId, setRestaurantId] = useState(initialRestaurantId ?? restaurants[0]?.id ?? '');
  const [userName, setUserName] = useState('guest');
  const [rating, setRating] = useState(5);
  const [tasteScore, setTasteScore] = useState(5);
  const [deliveryScore, setDeliveryScore] = useState(5);
  const [packagingScore, setPackagingScore] = useState(5);
  const [content, setContent] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!restaurantId || content.trim().length < 5) {
      return;
    }

    onSubmit({
      restaurantId,
      userName: userName.trim() || 'guest',
      rating,
      tasteScore,
      deliveryScore,
      packagingScore,
      content: content.trim()
    });

    setContent('');
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <label>
        음식점
        <select value={restaurantId} onChange={(event) => setRestaurantId(event.target.value)}>
          {restaurants.map((restaurant) => (
            <option key={restaurant.id} value={restaurant.id}>
              {restaurant.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        작성자
        <input value={userName} onChange={(event) => setUserName(event.target.value)} />
      </label>

      <div className="score-input-grid">
        <label>
          전체 평점
          <select value={rating} onChange={(event) => setRating(Number(event.target.value))}>
            {scoreOptions.map((score) => (
              <option key={score} value={score}>
                {score}점
              </option>
            ))}
          </select>
        </label>
        <label>
          맛
          <select value={tasteScore} onChange={(event) => setTasteScore(Number(event.target.value))}>
            {scoreOptions.map((score) => (
              <option key={score} value={score}>
                {score}점
              </option>
            ))}
          </select>
        </label>
        <label>
          배달
          <select value={deliveryScore} onChange={(event) => setDeliveryScore(Number(event.target.value))}>
            {scoreOptions.map((score) => (
              <option key={score} value={score}>
                {score}점
              </option>
            ))}
          </select>
        </label>
        <label>
          포장
          <select value={packagingScore} onChange={(event) => setPackagingScore(Number(event.target.value))}>
            {scoreOptions.map((score) => (
              <option key={score} value={score}>
                {score}점
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        리뷰 내용
        <textarea
          value={content}
          minLength={5}
          rows={6}
          placeholder="음식 맛, 배달 속도, 포장 상태를 적어 주세요."
          onChange={(event) => setContent(event.target.value)}
        />
      </label>

      <button className="button primary" type="submit">
        리뷰 등록
      </button>
    </form>
  );
}
