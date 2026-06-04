import type { Restaurant, Review } from '../types';

export const restaurants: Restaurant[] = [
  {
    id: 'r-001',
    name: '바다반점',
    category: '중식',
    address: '서울시 마포구 합정동',
    minOrderPrice: 13000,
    deliveryTime: '28~38분',
    deliveryFee: 2500,
    description: '깔끔한 포장과 안정적인 배달 속도가 장점인 동네 중식당입니다.',
    signatureMenu: '해물짬뽕'
  },
  {
    id: 'r-002',
    name: '든든한식당',
    category: '한식',
    address: '서울시 서대문구 창천동',
    minOrderPrice: 11000,
    deliveryTime: '20~30분',
    deliveryFee: 2000,
    description: '찌개와 덮밥 위주의 한식 메뉴를 제공하는 가성비 식당입니다.',
    signatureMenu: '제육덮밥'
  },
  {
    id: 'r-003',
    name: '도쿄벤토',
    category: '일식',
    address: '서울시 종로구 관철동',
    minOrderPrice: 15000,
    deliveryTime: '32~45분',
    deliveryFee: 3000,
    description: '벤토와 돈카츠 메뉴가 중심인 일식 배달 전문점입니다.',
    signatureMenu: '등심돈카츠 도시락'
  },
  {
    id: 'r-004',
    name: '동네분식',
    category: '분식',
    address: '서울시 중구 을지로',
    minOrderPrice: 9000,
    deliveryTime: '18~27분',
    deliveryFee: 1500,
    description: '떡볶이, 김밥, 튀김을 빠르게 받을 수 있는 분식점입니다.',
    signatureMenu: '국물떡볶이 세트'
  },
  {
    id: 'r-005',
    name: '크리스피치킨',
    category: '치킨',
    address: '서울시 동대문구 회기동',
    minOrderPrice: 17000,
    deliveryTime: '35~50분',
    deliveryFee: 3500,
    description: '바삭한 후라이드와 양념 치킨 리뷰가 많은 치킨 전문점입니다.',
    signatureMenu: '반반치킨'
  },
  {
    id: 'r-006',
    name: '브릭오븐피자',
    category: '피자',
    address: '서울시 용산구 이태원동',
    minOrderPrice: 16000,
    deliveryTime: '30~42분',
    deliveryFee: 3000,
    description: '얇은 도우와 진한 치즈 맛을 강조한 피자 전문점입니다.',
    signatureMenu: '마르게리타 피자'
  }
];

export const defaultReviews: Review[] = [
  {
    id: 'rv-001',
    restaurantId: 'r-001',
    userName: 'sample01',
    rating: 4,
    tasteScore: 4,
    deliveryScore: 5,
    packagingScore: 4,
    content: '짬뽕 국물이 새지 않고 도착했고 배달도 빠른 편이었습니다.',
    createdAt: '2026-05-20T10:00:00.000Z'
  },
  {
    id: 'rv-002',
    restaurantId: 'r-002',
    userName: 'sample02',
    rating: 5,
    tasteScore: 5,
    deliveryScore: 4,
    packagingScore: 5,
    content: '가격 대비 양이 충분하고 반찬 포장도 깔끔했습니다.',
    createdAt: '2026-05-22T11:30:00.000Z'
  },
  {
    id: 'rv-003',
    restaurantId: 'r-004',
    userName: 'sample03',
    rating: 4,
    tasteScore: 4,
    deliveryScore: 4,
    packagingScore: 3,
    content: '떡볶이는 맛있었지만 튀김 포장이 조금 눅눅했습니다.',
    createdAt: '2026-05-25T13:15:00.000Z'
  }
];
