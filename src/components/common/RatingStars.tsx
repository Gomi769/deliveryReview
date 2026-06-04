type RatingStarsProps = {
  value: number;
  max?: number;
  showNumber?: boolean;
};

export default function RatingStars({ value, max = 5, showNumber = true }: RatingStarsProps) {
  const rounded = Math.round(value);

  return (
    <span className="rating-stars" aria-label={`평점 ${value}점`}>
      {Array.from({ length: max }, (_, index) => (
        <span key={index} className={index < rounded ? 'star filled' : 'star'}>
          ★
        </span>
      ))}
      {showNumber && <strong>{value.toFixed(1)}</strong>}
    </span>
  );
}
