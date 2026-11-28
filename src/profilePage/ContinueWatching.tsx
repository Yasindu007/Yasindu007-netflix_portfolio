import React from 'react';
import { Link } from 'react-router-dom';
import './ContinueWatching.css';
import CardArt from './CardArt';

// How far through each "show" the visitor is, Netflix-style.
const PROGRESS: Record<string, number> = {
  Music: 72,
  Blogs: 35,
  Certifications: 58,
  'Contact Me': 18,
};

type ProfileType = 'recruiter' | 'developer' | 'stalker' | 'adventure';

interface ContinueWatchingProps {
  profile: ProfileType;
}

const continueWatchingConfig = {
  recruiter: [
    {
      title: 'Music',
      link: '/music',
    },
    {
      title: 'Blogs',
      link: '/blogs',
    },
    {
      title: 'Contact Me',
      link: '/contact-me',
    },
  ],
  developer: [
    {
      title: 'Music',
      link: '/music',
    },
    {
      title: 'Blogs',
      link: '/blogs',
    },
    {
      title: 'Certifications',
      link: '/certifications',
    },
    {
      title: 'Contact Me',
      link: '/contact-me',
    },
  ],
  stalker: [
    {
      title: 'Blogs',
      link: '/blogs',
    },
    {
      title: 'Contact Me',
      link: '/contact-me',
    },
  ],
  adventure: [
    {
      title: 'Music',
      link: '/music',
    },
    {
      title: 'Certifications',
      link: '/certifications',
    },
    {
      title: 'Contact Me',
      link: '/contact-me',
    },
  ],
};

const ContinueWatching: React.FC<ContinueWatchingProps> = ({ profile }) => {
  const continueWatching = continueWatchingConfig[profile];

  return (
    <div className="continue-watching-row">
      <h2 className="row-title">Continue Watching for {profile}</h2>
      <div className="card-row">
        {continueWatching.map((pick) => (
          <Link to={pick.link} key={pick.title} className="pick-card">
            <CardArt
              title={pick.title}
              variant="thumb"
              progress={PROGRESS[pick.title] ?? 50}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ContinueWatching;
