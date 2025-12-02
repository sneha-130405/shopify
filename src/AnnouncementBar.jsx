import React, { useEffect, useRef } from 'react';
import './AnnouncementBar.css';

function AnnouncementBar() {
  const textRef = useRef(null);

  useEffect(() => {
    // Simple left-to-right animation
    const text = textRef.current;
    let pos = -100;
    function animate() {
      pos += 1;
      if (pos > window.innerWidth) pos = -text.offsetWidth;
      text.style.transform = `translateX(${pos}px)`;
      requestAnimationFrame(animate);
    }
    animate();
  }, []);

  return (
    <div className="announcement-bar">
      <span ref={textRef} className="announcement-text">
        Welcome to MoltonRox Inc. | Campus Placement Product Showcase
      </span>
    </div>
  );
}

export default AnnouncementBar;
