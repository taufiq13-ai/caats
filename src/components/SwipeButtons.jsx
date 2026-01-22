function SwipeButtons({ onSwipe, disabled }) {
  return (
    <div className="swipe-buttons">
      <button 
        className={`swipe-btn dislike-btn ${disabled ? 'disabled' : ''}`}
        onClick={() => !disabled && onSwipe("left")}
        aria-label="Dislike"
        disabled={disabled}
      >
        ✖
      </button>
      <button 
        className={`swipe-btn like-btn ${disabled ? 'disabled' : ''}`}
        onClick={() => !disabled && onSwipe("right")}
        aria-label="Like"
        disabled={disabled}
      >
        ❤️
      </button>
    </div>
  );
}

export default SwipeButtons;