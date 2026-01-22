function Summary({ likedCats, totalCats }) {
  
  return (
    <div className="summary-container">
      <div className="summary-header">
        <h2>Your Cat Preferences!</h2>
        <div className="summary-stats">
          <div className="stat-card">
            <div className="stat-number">{likedCats.length}</div>
            <div className="stat-label">Cats Liked</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{totalCats - likedCats.length}</div>
            <div className="stat-label">Cats Passed</div>
          </div>
        </div>
      </div>
      
      <div className="liked-cats-grid">
        {likedCats.length > 0 ? (
          likedCats.map((cat, index) => (
            <div key={index} className="liked-cat-card">
              <img src={cat} alt={`Liked cat ${index + 1}`} />
              <div className="cat-number">#{index + 1}</div>
            </div>
          ))
        ) : 
        
        (
          <div className="no-cats">
            <div className="sad-cat">😿</div>
            <p>You didn't like any cats!</p>
            <button 
              className="restart-btn"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        )}
      </div>
      
      <button 
        className="restart-btn"
        onClick={() => window.location.reload()}
      >
        Swipe Again
      </button>
    </div>
  );
}

export default Summary;