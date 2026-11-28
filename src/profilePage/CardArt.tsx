import React from 'react';
import {
  FaCode,
  FaBriefcase,
  FaCertificate,
  FaHandsHelping,
  FaProjectDiagram,
  FaEnvelope,
  FaMusic,
  FaPenNib,
  FaStar,
} from 'react-icons/fa';
import './CardArt.css';

// Local artwork for the profile-page cards (replaces random stock photos):
// dark tile, soft accent glow behind a centred icon, title at the bottom.
// Each section keeps the same accent colour and icon wherever it appears.
const ART: Record<string, { icon: JSX.Element; accent: string }> = {
  Skills: { icon: <FaCode />, accent: '#e50914' },
  Experience: { icon: <FaBriefcase />, accent: '#3b8fe0' },
  Certifications: { icon: <FaCertificate />, accent: '#e0a526' },
  Recommendations: { icon: <FaHandsHelping />, accent: '#43a047' },
  Projects: { icon: <FaProjectDiagram />, accent: '#9c4dde' },
  'Contact Me': { icon: <FaEnvelope />, accent: '#14a5b3' },
  Music: { icon: <FaMusic />, accent: '#e0407b' },
  Blogs: { icon: <FaPenNib />, accent: '#f57c00' },
};
const FALLBACK = { icon: <FaStar />, accent: '#9e9e9e' };

const CardArt: React.FC<{ title: string }> = ({ title }) => {
  const { icon, accent } = ART[title] ?? FALLBACK;
  return (
    <div
      className="pick-image card-art"
      style={
        {
          '--card-accent': accent,
          '--card-accent-glow': `${accent}59`, // ~35% opacity
        } as React.CSSProperties
      }
    >
      <span className="card-art-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="card-art-title">{title}</span>
    </div>
  );
};

export default CardArt;
