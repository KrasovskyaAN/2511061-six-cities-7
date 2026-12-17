import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NotFoundPage from '../not-found-page/not-found-page';
import CommentForm from '../../components/comment-form/comment-form';
import ReviewsList from '../../components/reviews-list/reviews-list';
import OffersList from '../../components/offers-list/offers-list';
import Map from '../../components/map/map';
import { useAppSelector, useAppDispatch } from '../../hooks';
import Spinner from '../../components/spinner/spinner';
import { fetchOfferData } from '../../store/offer-thunk';
import { OFFER_TYPE_LABELS, MAX_OFFER_IMAGES, MAX_NEARBY_OFFERS, MAX_REVIEWS, MAX_RATING } from '../../const';
import Header from '../../components/header/header';
import { selectOffer, selectNearbyOffers, selectComments, selectIsOfferLoading, selectAuthorizationStatus, selectIsFavoriteById } from '../../store/selectors';
import { useNavigate } from 'react-router-dom';
import { toggleFavorite } from '../../store/favorite-thunk';
import { AppRoute } from '../../const';

function OfferPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const offer = useAppSelector(selectOffer);
  const nearbyOffers = useAppSelector(selectNearbyOffers);
  const comments = useAppSelector(selectComments);
  const isOfferLoading = useAppSelector(selectIsOfferLoading);
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const isFavorite = useAppSelector((state) =>
    id ? selectIsFavoriteById(state, id) : false
  );

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      dispatch(fetchOfferData(id));
    }
  }, [id, dispatch]);

  if (isOfferLoading) {
    return <Spinner />;
  }

  if (!offer) {
    return <NotFoundPage />;
  }

  const isAuth = authorizationStatus === 'AUTH';

  const handleOfferFavoriteClick = () => {
    if (!isAuth) {
      navigate(AppRoute.Login);
      return;
    }
    dispatch(toggleFavorite({ id: offer.id, status: isFavorite ? 0 : 1 }));
  };

  return (
    <div className="page">
      <Header />

      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {offer.images.slice(0, MAX_OFFER_IMAGES).map((src) => (
                <div className="offer__image-wrapper" key={src}>
                  <img className="offer__image" src={src} alt="Photo studio" />
                </div>
              ))}
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              {offer.isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">{offer.title}</h1>
                <button
                  className={`offer__bookmark-button button${
                    isFavorite ? ' offer__bookmark-button--active' : ''
                  }`}
                  type="button"
                  onClick={handleOfferFavoriteClick}
                >
                  <svg className="offer__bookmark-icon" width="31" height="33">
                    <use xlinkHref="#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">To bookmarks</span>
                </button>
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: `${(Math.round(offer.rating) / MAX_RATING) * 100}%` }}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">{offer.rating}</span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  {OFFER_TYPE_LABELS[offer.type] ?? offer.type}
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  {offer.bedrooms} Bedroom{offer.bedrooms > 1 ? 's' : ''}
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max {offer.maxAdults} adult{offer.maxAdults > 1 ? 's' : ''}
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">{offer.price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__description">
                <p className="offer__text">{offer.description}</p>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {offer.goods.map((item) => (
                    <li className="offer__inside-item" key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div
                    className={`offer__avatar-wrapper user__avatar-wrapper${
                      offer.host.isPro ? ' offer__avatar-wrapper--pro' : ''
                    }`}
                  >
                    <img
                      className="offer__avatar user__avatar"
                      src={offer.host.avatarUrl}
                      width="74"
                      height="74"
                      alt="Host avatar"
                    />
                  </div>
                  <span className="offer__user-name">{offer.host.name}</span>
                  {offer.host.isPro && <span className="offer__user-status">Pro</span>}
                </div>
              </div>
              <section className="offer__reviews reviews">
                <ReviewsList reviews={comments.slice(0, MAX_REVIEWS)} />
                {isAuth && <CommentForm offerId={offer.id} />}
              </section>
            </div>
          </div>
          <section className="offer__map map">
            <Map
              offers={[...nearbyOffers.slice(0, MAX_NEARBY_OFFERS), offer]}
              city={offer.city.name}
              activeOfferId={offer.id}
            />
          </section>
        </section>

        {nearbyOffers.length > 0 && (
          <div className="container">
            <section className="near-places places">
              <h2 className="near-places__title">Other places in the neighbourhood</h2>
              <div className="near-places__list places__list">
                <OffersList
                  offers={nearbyOffers.slice(0, MAX_NEARBY_OFFERS)}
                  variant="near-places"
                  listClassName="near-places__list places__list"
                />
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default OfferPage;
