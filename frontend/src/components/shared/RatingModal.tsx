import { Star, Heart, Sparkles } from 'lucide-react';
import { api, Order } from '../../api';
import { useEffect, useState } from 'react';

export function RatingModal({
  order,
  onCancel,
  onSuccess,
}: {
  order: Order;
  onCancel: () => void;
  onSuccess: (rating: number, review: string) => void;
}) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [starPulse, setStarPulse] = useState(0);
  const [review, setReview] = useState('');
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!success) return;
    const timer = window.setTimeout(() => onSuccess(rating, review), 1200);
    return () => window.clearTimeout(timer);
  }, [success, rating, review, onSuccess]);
  const submit = async () => {
    if (busy || success) return;
    if (!rating) return setError('Please choose a star rating.');
    setBusy(true);
    setError('');
    try {
      await api.submitRating(order.id, rating, review);
      setSuccess(true);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const disabled = busy || success;
  return (
    <div
      className="modal-backdrop rating-backdrop"
      role="presentation"
      onClick={() => {
        if (!disabled) onCancel();
      }}
    >
      <div
        className="confirm-modal rating-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rating-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`confirm-icon rating-modal-icon${success ? ' rating-success-icon' : ''}`}>
          {success ? (
            <>
              <Heart />
              <Sparkles />
            </>
          ) : (
            <Star />
          )}
        </div>
        <h2 id="rating-title">{success ? 'Thanks for sharing!' : `Rate ${order.order_number}`}</h2>
        <p>
          {success
            ? 'Your kind words make our kitchen smile.'
            : 'Delivered order · Share your KnK experience.'}
        </p>
        {success && (
          <div className="rating-success-message" role="status">
            <span className="rating-success-hearts" aria-hidden="true">
              <Heart />
              <Heart />
              <Sparkles />
            </span>
            <strong>Review saved with love!</strong>
          </div>
        )}
        <div
          className={`star-picker${success ? ' rating-stars-success' : ''}`}
          role="radiogroup"
          aria-label="Order rating"
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              type="button"
              key={`${value}-${value === rating ? starPulse : 0}`}
              className={value <= (hover || rating) ? 'selected' : ''}
              aria-label={`${value} star${value === 1 ? '' : 's'}`}
              aria-checked={rating === value}
              role="radio"
              disabled={disabled}
              onMouseEnter={() => setHover(value)}
              onMouseLeave={() => setHover(0)}
              onFocus={() => setHover(value)}
              onBlur={() => setHover(0)}
              onClick={() => {
                setRating(value);
                setStarPulse((pulse) => pulse + 1);
              }}
            >
              <Star fill="currentColor" />
            </button>
          ))}
        </div>
        <label className="review-label">
          Written review{' '}
          <textarea
            disabled={disabled}
            spellCheck={false}
            maxLength={1000}
            rows={4}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Optional review"
          />
        </label>
        {error && (
          <div className="error" role="alert">
            {error}
          </div>
        )}
        <div className="modal-actions">
          <button className="secondary touch-button" disabled={disabled} onClick={onCancel}>
            Cancel
          </button>
          <button className="primary touch-button" disabled={disabled} onClick={submit}>
            {busy ? 'Submitting…' : success ? 'Saved!' : 'Submit Rating'}
          </button>
        </div>
      </div>
    </div>
  );
}
