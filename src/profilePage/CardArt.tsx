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

// Local artwork for the profile-page cards (replaces random stock photos).
// Each section keeps the same colours and icon wherever it appears.
const ART: Record<string, { icon: JSX.Element; from: string; to: string }> = {
  Skills: { icon: <FaCode />, from: '#e50914', to: '#4a0509' },
  Experience: { icon: <FaBriefcase />, from: '#1f5f99', to: '#0a1a2e' },
  Certifications: { icon: <FaCertificate />, from: '#c99212', to: '#3a2705' },
  Recommendations: { icon: <FaHandsHelping />, from: '#2e7d32', to: '#0b260d' },
  Projects: { icon: <FaProjectDiagram />, from: '#7b2cbf', to: '#1d0833' },
  'Contact Me': { icon: <FaEnvelope />, from: '#00838f', to: '#032a2e' },
  Music: { icon: <FaMusic />, from: '#c2185b', to: '#38061c' },
  Blogs: { icon: <FaPenNib />, from: '#ef6c00', to: '#3b1a00' },
};
const FALLBACK = { icon: <FaStar />, from: '#555555', to: '#141414' };

const CardArt: React.FC<{ title: string }> = ({ title }) => {
  const { icon, from, to } = ART[title] ?? FALLBACK;
  return (
    <div
      className="pick-image card-art"
      style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
    >
      <span className="card-art-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="card-art-title">{title}</span>
    </div>
  );
};

export default CardArt;
