import { useCallback, useMemo, useState } from 'react';
import OffersList from '../../components/offers-list/offers-list';
import Map from '../../components/map/map';
import CitiesList from '../../components/cities-list/cities-list';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { CITIES, SortType, SortTypeValue } from '../../const';
import { changeCity } from '../../store/slices';
import Sorting from '../../components/sorting/sorting';
import Spinner from '../../components/spinner/spinner';
import Header from '../../components/header/header';
import { selectCity, selectIsOffersLoading, makeSelectSortedCityOffers } from '../../store/selectors';
import MainEmpty from '../../components/main-empty/main-empty';

function MainPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const city = useAppSelector(selectCity);
  const isOffersLoading = useAppSelector(selectIsOffersLoading);

  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const [activeSort, setActiveSort] = useState<SortTypeValue>(SortType.Popular);

  const selectSortedOffers = useMemo(() => makeSelectSortedCityOffers(), []);
  const sortedOffers = useAppSelector((state) => selectSortedOffers(state, activeSort));

  const handleCityChange = useCallback((newCity: string) => {
    dispatch(changeCity(newCity));
    setActiveSort(SortType.Popular);
  }, [dispatch]);

  const handleCardHover = useCallback((id: string | null) => {
    setActiveOfferId(id);
  }, []);

  if (isOffersLoading) {
    return <Spinner />;
  }

  return (
    <div className="page page--gray page--main">
      <Header />

      <main
        className={`page__main page__main--index${
          sortedOffers.length === 0 ? ' page__main--index-empty' : ''
        }`}
      >
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CitiesList
              cities={CITIES}
              activeCity={city}
              onCityChange={handleCityChange}
            />
          </section>
        </div>
        <div className="cities">
          {sortedOffers.length === 0 ? (
            <MainEmpty city={city} />
          ) : (
            <div className="cities__places-container container">
              <section className="cities__places places">
                <h2 className="visually-hidden">Places</h2>
                <b className="places__found">{sortedOffers.length} place{sortedOffers.length === 1 ? '' : 's'} to stay in {city}</b>
                <Sorting activeSort={activeSort} onSortChange={setActiveSort} />
                <OffersList
                  offers={sortedOffers}
                  onCardHover={handleCardHover}
                />
              </section>
              <div className="cities__right-section">
                <section className="cities__map map">
                  <Map
                    offers={sortedOffers}
                    city={city}
                    activeOfferId={activeOfferId}
                  />
                </section>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default MainPage;
