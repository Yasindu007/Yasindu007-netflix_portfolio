import React from 'react';
import '@fontsource/anton/latin-400.css';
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

// Netflix-style key art for the profile-page cards: a big cropped icon as the
// "artwork", the red Y badge (like Netflix's N on originals), the title in the
// logo's typeface, a "% Match" line, and the occasional Netflix label.
type Badge = 'top10' | 'New Season' | 'Recently Added';

interface Meta {
  icon: JSX.Element;
  accent: string;
  match: number;
  tags: string;
  badge?: Badge;
}

const META: Record<string, Meta> = {
  Skills: {
    icon: <FaCode />,
    accent: '#e50914',
    match: 98,
    tags: 'Cloud · DevOps · Code',
  },
  Experience: {
    icon: <FaBriefcase />,
    accent: '#3b8fe0',
    match: 97,
    tags: 'WSO2 · SRE',
    badge: 'New Season',
  },
  Certifications: {
    icon: <FaCertificate />,
    accent: '#e0a526',
    match: 95,
    tags: 'Award-Winning',
  },
  Recommendations: {
    icon: <FaHandsHelping />,
    accent: '#43a047',
    match: 99,
    tags: 'Critically Acclaimed',
  },
  Projects: {
    icon: <FaProjectDiagram />,
    accent: '#9c4dde',
    match: 96,
    tags: 'Go · Kubernetes · React',
    badge: 'top10',
  },
  'Contact Me': {
    icon: <FaEnvelope />,
    accent: '#14a5b3',
    match: 100,
    tags: "Let's Talk",
  },
  Music: {
    icon: <FaMusic />,
    accent: '#e0407b',
    match: 92,
    tags: 'Country · Soul',
  },
  Blogs: {
    icon: <FaPenNib />,
    accent: '#f57c00',
    match: 94,
    tags: 'Engineering Stories',
    badge: 'Recently Added',
  },
};
const FALLBACK: Meta = {
  icon: <FaStar />,
  accent: '#9e9e9e',
  match: 90,
  tags: 'Portfolio',
};

interface CardArtProps {
  title: string;
  /** 'poster' = tall Top 10 poster, 'thumb' = landscape Continue Watching tile */
  variant?: 'poster' | 'thumb';
  /** Red progress bar (0–100), as on Netflix's Continue Watching row */
  progress?: number;
}

const CardArt: React.FC<CardArtProps> = ({
  title,
  variant = 'thumb',
  progress,
}) => {
  const { icon, accent, match, tags, badge } = META[title] ?? FALLBACK;
  const label = badge && badge !== 'top10' ? badge : undefined;

  return (
    <div
      className={`pick-image card-art card-art--${variant}${label ? ' card-art--labelled' : ''}`}
      style={
        {
          '--card-accent': accent,
          '--card-accent-glow': `${accent}66`, // ~40% opacity
        } as React.CSSProperties
      }
    >
      <span className="card-art-key" aria-hidden="true">
        {icon}
      </span>
      <span className="card-art-grain" aria-hidden="true" />
      <span className="card-art-y" aria-hidden="true">
        Y
      </span>
      {badge === 'top10' && (
        <span className="card-art-top10" aria-label="Top 10">
          <small>TOP</small>10
        </span>
      )}

      <div className="card-art-info">
        <span
          className={`card-art-title${title.length > 13 ? ' card-art-title--xlong' : title.length > 11 ? ' card-art-title--long' : ''}`}
        >
          {title}
        </span>
        <span className="card-art-meta">
          <span className="card-art-match">{match}% Match</span>
          <span className="card-art-tags">{tags}</span>
        </span>
      </div>

      {label && <span className="card-art-label">{label}</span>}

      {progress !== undefined && (
        <span className="card-art-progress" aria-hidden="true">
          <span style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} />
        </span>
      )}
    </div>
  );
};

export default CardArt;
