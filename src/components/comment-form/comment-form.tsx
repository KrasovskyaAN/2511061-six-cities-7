import { useState, ChangeEvent, FormEvent, Fragment } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { postComment } from '../../store/offer-thunk';
import { selectIsCommentSending } from '../../store/selectors';

type ReviewFormData = {
  review: string;
  rating: number;
};

const MAX_COMMENT_LENGTH = 300;
const MIN_COMMENT_LENGTH = 50;

type CommentFormProps = { offerId: string };

function CommentForm({ offerId }: CommentFormProps): JSX.Element {
  const dispatch = useAppDispatch();
  const isSending = useAppSelector(selectIsCommentSending);
  const [error, setError] = useState<string | null>(null);
  const [review, setReview] = useState<ReviewFormData>({
    review: '',
    rating: 0,
  });

  const handleRatingChange = (evt: ChangeEvent<HTMLInputElement>) => {
    setReview({ ...review, rating: Number(evt.target.value) });
  };

  const handleReviewChange = (evt: ChangeEvent<HTMLTextAreaElement>) => {
    setReview({ ...review, review: evt.target.value });
  };

  const isSubmitDisabled =
    review.review.length < MIN_COMMENT_LENGTH ||
    review.review.length > MAX_COMMENT_LENGTH ||
    review.rating === 0 ||
    isSending;

  const handleSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    setError(null);

    void (async () => {
      const result = await dispatch(
        postComment({ offerId, comment: review.review, rating: review.rating })
      );

      if (postComment.fulfilled.match(result)) {
        setReview({ review: '', rating: 0 });
      } else {
        setError(String(result.payload ?? 'Failed to send comment'));
      }
    })();
  };

  return (
    <form className="reviews__form form" action="#" method="post" onSubmit={handleSubmit}>
      <label className="reviews__label form__label" htmlFor="review">Your review</label>
      <div className="reviews__rating-form form__rating">
        {[
          { value: 5, title: 'perfect' },
          { value: 4, title: 'good' },
          { value: 3, title: 'not bad' },
          { value: 2, title: 'badly' },
          { value: 1, title: 'terribly' },
        ].map(({ value, title }) => (
          <Fragment key={value}>
            <input
              className="form__rating-input visually-hidden"
              name="rating"
              value={value}
              id={`${value}-stars`}
              type="radio"
              checked={review.rating === value}
              onChange={handleRatingChange}
              disabled={isSending}
            />
            <label
              htmlFor={`${value}-stars`}
              className="reviews__rating-label form__rating-label"
              title={title}
            >
              <svg className="form__star-image" width="37" height="33">
                <use xlinkHref="#icon-star"></use>
              </svg>
            </label>
          </Fragment>
        ))}
      </div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review"
        name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={review.review}
        onChange={handleReviewChange}
        disabled={isSending}
      />
      {error && <p className="reviews__error">{error}</p>}
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
                    To submit review please make sure to set <span className="reviews__star">rating</span> and describe your stay with at least <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button
          className="reviews__submit form__submit button"
          type="submit"
          disabled={isSubmitDisabled}
        >Submit
        </button>
      </div>
    </form>
  );
}

export default CommentForm;
