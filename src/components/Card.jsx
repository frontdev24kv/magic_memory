const Card = ({value, flipped, onClick, matched }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={flipped}
      aria-pressed={flipped}
      className={`relative w-full aspect-square rounded-xl focus:outline-none transform transition-transform ${
        matched ? 'scale-105 ring-4 ring-emerald-400/25' : 'hover:scale-[1.02]'
      }`}
    >
      <div className={`card-inner ${flipped ? 'is-flipped' : ''} w-full h-full`}>
        {/* front (revealed) */}
        <div className="card-face card-front absolute inset-0 rounded-xl flex items-center justify-center text-2xl font-bold text-white">
          <div className="w-3/4 h-3/4 flex items-center justify-center bg-linear-to-br from-indigo-500 to-pink-500 rounded-lg shadow-lg">
            {value}
          </div>
        </div>

        {/* back (cover) */}
        <div className="card-face card-back absolute inset-0 rounded-xl flex items-center justify-center bg-slate-700/90 text-white">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="opacity-80">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </button>
  );
};

export default Card;
