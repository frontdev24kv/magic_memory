import { useState, useRef, useEffect } from 'react';
import GridBoard from './components/GridBoard';
import FlipSound from './assets/audio/flip_sound.mp3'
import MatchSound from './assets/audio/match_effect.mp3'
import WinnerSound from './assets/audio/congratulations.mp3'

const baseData = Array(10)
  .fill(null)
  .map((_, ind) => ind + 1);

const shuffleCards = () =>
  [...baseData, ...baseData].sort(() => Math.random() - 0.5);

const App = () => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchCards, setMatchCards] = useState([]);
  const [turn, setTurn] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [isWinner, setIsWinner] = useState(false);

  const flipRef = useRef(null);
  const matchRef = useRef(null);
  const winnerRef = useRef(null);

  // Play sound helper
  const playSound = (ref) => {
    if (ref.current) {
      ref.current.currentTime = 0;
      ref.current.play();
    }
  };

  const checkWinGame = () => {
    if(matchCards.length === baseData.length){
      setIsWinner(true)
      playSound(winnerRef)
    }
  }

  // Shuffle cards on first load
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    setCards(shuffleCards());
    setFlippedCards([]);
    setMatchCards([]);
    setTurn(0);
    setDisabled(false);
    setIsWinner(false)
  };

  const handleClick = (index) => {
    // disable clicks while checking 2 cards
    if (disabled) return;

    // Prevent clicking the same card twice
    if (flippedCards.includes(index)) return;

    playSound(flipRef);

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setDisabled(true);
      const [a, b] = newFlipped;
      const isMatch = cards[a] === cards[b];

      setTurn((t) => t + 1);

      if (isMatch) {
        playSound(matchRef);
        setMatchCards((prev) => [...prev, cards[a]]);
      }

      setTimeout(() => {
        setFlippedCards([]);
        setDisabled(false);
      }, 450);
    }
  };

  useEffect(() => {
    checkWinGame()
  }, [matchCards])

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-900 to-slate-800 py-10">
      <div className="mx-auto px-4 w-full max-w-4xl">
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-purple-400">
            Magic Memory
          </h1>

          <div className="flex items-center gap-3">
            <button
              onClick={startNewGame}
              className="inline-flex items-center gap-2 bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white px-4 py-2 rounded-2xl shadow-lg transition-transform active:scale-95"
            >
              New game
            </button>

            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-300">Turns</span>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-slate-900 font-semibold shadow">
                {turn}
              </span>
            </div>
          </div>
        </header>

        <main>
          <div className="bg-slate-800/50 p-6 rounded-2xl shadow-inner">
            <GridBoard
              cards={cards}
              handleClick={handleClick}
              flippedCards={flippedCards}
              matchCards={matchCards}
              disabled={disabled}
            />
          </div>
        </main>

        <footer className="mt-6 text-center text-sm text-slate-400">
          {isWinner ? (
            <div className="inline-flex items-center gap-3 bg-white/10 px-4 py-2 rounded-2xl">
              <span className="font-semibold text-white">You won!</span>
              <button
                onClick={startNewGame}
                className="text-sm text-emerald-300 underline"
              >
                Play again
              </button>
            </div>
          ) : (
            <span>Match all pairs to win 🎉</span>
          )}
        </footer>
      </div>

      {/* AUDIO elements */}
      <audio ref={flipRef} src={FlipSound} />
      <audio ref={matchRef} src={MatchSound} />
      <audio ref={winnerRef} src={WinnerSound} />
    </div>
  );
};

export default App;
