import Card from '../card/card';
import type { Offer } from '../../store/types';
import { memo, useCallback } from 'react';

type OffersListProps = {
  offers: Offer[];
  onCardHover?: (id: string | null) => void;
  variant?: 'cities' | 'near-places';
  listClassName?: string;
};

function OffersList({
  offers,
  onCardHover,
  variant = 'cities',
  listClassName = 'cities__places-list places__list tabs__content',
}: OffersListProps): JSX.Element {
  const handleMouseLeave = useCallback(() => {
    onCardHover?.(null);
  }, [onCardHover]);

  return (
    <div className={listClassName}>
      {offers.map((offer) => (
        <Card
          key={offer.id}
          offer={offer}
          variant={variant}
          onMouseEnter={onCardHover}
          onMouseLeave={handleMouseLeave}
        />
      ))}
    </div>
  );
}

const MemoizedOffersList = memo(OffersList);
export default MemoizedOffersList;

