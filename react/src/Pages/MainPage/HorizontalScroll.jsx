import React, { useRef, useState, useEffect } from "react";
import "./HorizontalScroll.css"; // Create this CSS file

const HorizontalScroll = ({ images }) => {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [lastX, setLastX] = useState(0);
  const [lastTime, setLastTime] = useState(0);
  const animationRef = useRef(null);

  // Mouse down event
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
    setLastX(e.pageX);
    setLastTime(performance.now());
    cancelAnimationFrame(animationRef.current);
  };

  // Mouse move event
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Adjust multiplier for sensitivity
    containerRef.current.scrollLeft = scrollLeft - walk;

    // Calculate velocity for momentum scrolling
    const now = performance.now();
    const timeDiff = now - lastTime;
    if (timeDiff > 0) {
      const currentVelocity = (e.pageX - lastX) / timeDiff;
      setVelocity(currentVelocity);
    }
    setLastX(e.pageX);
    setLastTime(now);
  };

  // Mouse up/leave events
  const handleMouseUp = () => {
    setIsDragging(false);
    applyMomentum();
  };

  // Apply momentum scrolling after release
  const applyMomentum = () => {
    if (Math.abs(velocity) < 0.1) return;

    const container = containerRef.current;
    const deceleration = 0.95; // Adjust for friction
    let newVelocity = velocity * deceleration;

    const animate = () => {
      container.scrollLeft -= newVelocity * 10;
      newVelocity *= deceleration;

      if (Math.abs(newVelocity) > 0.1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(animationRef.current);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div
      className="scroll-container"
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="scroll-content">
        {images.map((image, index) => (
          <div key={index} className="scroll-item">
            <img src={image} alt={`Slide ${index}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HorizontalScroll;
