import React from 'react';
import './Music.css';
import tennesseeWhiskey from '../images/tennessee-whiskey.jpg'; // Traveller (2015) by Chris Stapleton

const favoriteSongs = [
  {
    title: 'Tennessee Whiskey',
    artist: 'Chris Stapleton',
    imgSrc: tennesseeWhiskey,
  },
];

const Music: React.FC = () => {
  return (
    <div className="music-page">
      <div className="albums-section">
        <h3>On Repeat</h3>
        <div className="albums">
          {favoriteSongs.map((song, index) => (
            <div
              key={song.title}
              className="album-card"
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <img
                src={song.imgSrc}
                alt={`${song.title} by ${song.artist}`}
                className="album-image"
              />
              <div className="album-details">
                <h4>{song.title}</h4>
                <p>by {song.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Music;
