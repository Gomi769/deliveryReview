import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { defaultReviews, restaurants } from '../data/initialData';
import type { NewReviewInput, Restaurant, Review } from '../types';

const STORAGE_KEY = 'delivery-review-app-reviews';

type ReviewState = {
  restaurants: Restaurant[];
  reviews: Review[];
};

type ReviewAction =
  | { type: 'ADD_REVIEW'; payload: NewReviewInput }
  | { type: 'DELETE_REVIEW'; payload: { reviewId: string } }
  | { type: 'RESET_REVIEWS' };

type ReviewContextValue = ReviewState & {
  addReview: (input: NewReviewInput) => void;
  deleteReview: (reviewId: string) => void;
  resetReviews: () => void;
  getRestaurantById: (restaurantId: string) => Restaurant | undefined;
  getReviewsByRestaurantId: (restaurantId: string) => Review[];
};

const ReviewContext = createContext<ReviewContextValue | null>(null);

function createReviewId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `rv-${Date.now()}`;
}

function loadReviews(): Review[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return defaultReviews;
    }

    const parsed = JSON.parse(saved) as Review[];
    return Array.isArray(parsed) ? parsed : defaultReviews;
  } catch (error) {
    console.warn('[DeliveryReviewApp] 리뷰 저장 데이터 로드 실패:', error);
    return defaultReviews;
  }
}

function reviewReducer(state: ReviewState, action: ReviewAction): ReviewState {
  switch (action.type) {
    case 'ADD_REVIEW': {
      const newReview: Review = {
        ...action.payload,
        id: createReviewId(),
        createdAt: new Date().toISOString()
      };

      return {
        ...state,
        reviews: [newReview, ...state.reviews]
      };
    }
    case 'DELETE_REVIEW':
      return {
        ...state,
        reviews: state.reviews.filter((review) => review.id !== action.payload.reviewId)
      };
    case 'RESET_REVIEWS':
      return {
        ...state,
        reviews: defaultReviews
      };
    default:
      return state;
  }
}

export function ReviewProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reviewReducer, {
    restaurants,
    reviews: loadReviews()
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.reviews));
  }, [state.reviews]);

  const value = useMemo<ReviewContextValue>(() => {
    return {
      ...state,
      addReview: (input) => dispatch({ type: 'ADD_REVIEW', payload: input }),
      deleteReview: (reviewId) => dispatch({ type: 'DELETE_REVIEW', payload: { reviewId } }),
      resetReviews: () => dispatch({ type: 'RESET_REVIEWS' }),
      getRestaurantById: (restaurantId) => state.restaurants.find((restaurant) => restaurant.id === restaurantId),
      getReviewsByRestaurantId: (restaurantId) =>
        state.reviews.filter((review) => review.restaurantId === restaurantId)
    };
  }, [state]);

  return <ReviewContext.Provider value={value}>{children}</ReviewContext.Provider>;
}

export function useReviewStore() {
  const context = useContext(ReviewContext);

  if (!context) {
    throw new Error('useReviewStore는 ReviewProvider 내부에서만 사용할 수 있습니다.');
  }

  return context;
}
