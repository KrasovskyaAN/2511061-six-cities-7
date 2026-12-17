import { Link } from 'react-router-dom';
import type { Offer } from '../../store/types';
import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { toggleFavorite } from '../../store/favorite-thunk';
import { selectAuthorizationStatus, selectIsFavoriteById } from '../../store/selectors';
import { AppRoute, MAX_RATING } from '../../const';

type CardProps = {
  offer: Offer;
  onMouseEnter?: (id: string) => void;
  onMouseLeave?: () => void;
  variant?: 'cities' | 'favorites' | 'near-places';
};

function Card({ offer, onMouseEnter, onMouseLeave, variant = 'cities' }: CardProps): JSX.Element {
  const wrapperClass = `${variant}__card place-card`;
  const imageWrapperClass = `${variant}__image-wrapper place-card__image-wrapper`;
  const infoClass = variant === 'favorites'
    ? 'favorites__card-info place-card__info'
    : 'place-card__info';
  const imageSize = variant === 'favorites'
    ? { width: 150, height: 110 }
    : { width: 260, height: 200 };

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const isFavorite = useAppSelector((state) => selectIsFavoriteById(state, offer.id));

  const handleFavoriteClick = () => {
    if (authorizationStatus !== 'AUTH') {
      navigate(AppRoute.Login);
      return;
    }
    dispatch(toggleFavorite({ id: offer.id, status: isFavorite ? 0 : 1 }));
  };

  return (
    <article
      className={wrapperClass}
      onMouseEnter={() => onMouseEnter?.(offer.id)}
      onMouseLeave={() => onMouseLeave?.()}
    >
      {offer.isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className={imageWrapperClass}>
        <Link to={`/offer/${offer.id}`}>
          <img
            className="place-card__image"
            src={offer.previewImage}
            width={imageSize.width}
            height={imageSize.height}
            alt="Place image"
          />
        </Link>
      </div>
      <div className={infoClass}>
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{offer.price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <button
            className={`place-card__bookmark-button button${
              isFavorite ? ' place-card__bookmark-button--active' : ''
            }`}
            type="button"
            onClick={handleFavoriteClick}
          >
            <svg className="place-card__bookmark-icon" width="18" height="19">
              <use xlinkHref="#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">
              {isFavorite ? 'In bookmarks' : 'To bookmarks'}
            </span>
          </button>
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{ width: `${(Math.round(offer.rating) / MAX_RATING) * 100}%` }}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <Link to={`/offer/${offer.id}`}>{offer.title}</Link>
        </h2>
        <p className="place-card__type">{offer.type}</p>
      </div>
    </article>
  );
}

const MemoizedCard = memo(Card);
export default MemoizedCard;
