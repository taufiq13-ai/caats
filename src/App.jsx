import { useState, useEffect } from "react";
import Header from "./components/Header";
import CatCard from "./components/CatCard";
import Summary from "./components/Summary";
import SwipeButtons from "./components/SwipeButtons";
import "./App.css";

const TOTAL_CATS = 7;

function App() {
  const cats = Array.from({ length: TOTAL_CATS }, (_, i) =>
    `https://cataas.com/cat?random=${i}&width=400&height=500`
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedCats, setLikedCats] = useState([]);
  const [isSwiping, setIsSwiping] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);

  const handleSwipe = (direction) => {
    if (isSwiping) return; // Prevent multiple swipes
    
    setIsSwiping(true);
    setSwipeDirection(direction);
    
    if (direction === "right") {
      setLikedCats([...likedCats, cats[currentIndex]]);
    }

    // Wait for animation to complete before moving to next card
    setTimeout(() => {
      if (currentIndex + 1 === cats.length) {
        setCurrentIndex(cats.length);
      } else {
        setCurrentIndex(currentIndex + 1);
      }
      setIsSwiping(false);
      setSwipeDirection(null);
    }, 300);
  };

  // Reset swiping state when index changes
  useEffect(() => {
    setIsSwiping(false);
    setSwipeDirection(null);
  }, [currentIndex]);

  if (currentIndex >= cats.length) {
    return <Summary likedCats={likedCats} totalCats={TOTAL_CATS} />;
  }

  return (
    <>
      <Header />
      <div className="app-background">
        <div className="app-container">
          <div className="cards-stack">
            {/* Show cards in stack - only render interactive card when not swiping */}
            {cats.slice(currentIndex, currentIndex + 3).map((cat, index) => (
              <div 
                key={`${currentIndex}-${index}`}
                className={`stack-card ${index === 0 ? 'top-card' : ''}`}
                style={{
                  zIndex: 10 - index,
                  transform: `translateY(${index * 10}px) scale(${1 - index * 0.05})`,
                  opacity: 1 - index * 0.3
                }}
              >
                {index === 0 && !isSwiping ? (
                  <CatCard
                    image={cat}
                    onSwipe={handleSwipe}
                    direction={swipeDirection}
                  />
                ) : (
                  <div className="next-card-placeholder">
                    <img src={cat} alt="next cat" />
                    <div className="card-info">
                      <div className="card-status">
                        <span>{index === 0 ? "Please wait" : "Next in line"}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Instructions */}
          <div className="instructions">
            <p>Swipe right ❤️ or left ✖️ • Tap buttons below</p>
          </div>

          {/* Action buttons */}
          <SwipeButtons onSwipe={handleSwipe} disabled={isSwiping} />
        </div>
      </div>
    </>
  );
}

export default App;