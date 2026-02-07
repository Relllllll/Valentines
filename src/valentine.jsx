import React from 'react';
import './App.css';
import usImage from './assets/US.jpg'; // make sure you have this image in src

function Valentine() {
  return (
    <div className="valentine-page">
      <h1 className="valentine-title">💌 Virtual Valentine’s Date 💌</h1>

      <div className="valentine-content">
        {/* Left side: Activities stacked vertically */}
        <div className="activities">
          <div className="activity-box">🎬 Watch a Movie</div>
          <div className="activity-box">🎮 Play Game</div>
          <div className="activity-box">🎵 Listen to Music</div>
        </div>

        {/* Right side: Picture */}
        <div className="us-picture">
          <img src={usImage} alt="Us" />
        </div>
      </div>
    </div>
  );
}

export default Valentine;
