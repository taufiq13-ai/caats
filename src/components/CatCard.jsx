import { motion } from "framer-motion";

function CatCard({ image, onSwipe, direction }) {
  return (
    <>
      {direction && (
        <div className={`swipe-indicator ${direction === "right" ? "like-indicator" : "dislike-indicator"}`}>
          {direction === "right" ? "LIKED!" : "NOPE!"}
        </div>
      )}
      
      <motion.div
        className="stack-card top-card"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.7}
        animate={direction ? {
          x: direction === "right" ? 400 : -400,
          opacity: 0,
          transition: { duration: 0.3 }
        } : {}}
        onDragEnd={(event, info) => {
          // Only trigger if not already swiping
          if (!direction && Math.abs(info.offset.x) > 100) {
            const swipeDirection = info.offset.x > 0 ? "right" : "left";
            onSwipe(swipeDirection);
          }
        }}
        whileTap={{ cursor: "grabbing" }}
      >
        <img src={image} alt="cute cat" />
        <div className="card-info">
          <h3 className="card-title">Adorable Cat</h3>
          <div className="card-status">
            <span>Swipe to decide</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}

export default CatCard;