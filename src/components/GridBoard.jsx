import Card from './Card';

const GridBoard = ({
  cards,
  handleClick,
  flippedCards,
  matchCards,
  disabled
}) => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
        {cards.map((value, index) => {
          const isFlipped = flippedCards.includes(index);
          const isMatched = matchCards.includes(value);
          const isDisabled = disabled || isFlipped || isMatched;

          return (
            <Card
              key={`${value}-${index}`} // ensure stable key
              index={index}
              value={value}
              flipped={isFlipped || isMatched}
              matched={isMatched}
              disabled={isDisabled}
              onClick={() => {
                if (!isDisabled) handleClick(index);
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default GridBoard;
