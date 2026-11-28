import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TopPicksRow.css';
import CardArt from './CardArt';
type ProfileType = 'recruiter' | 'developer' | 'stalker' | 'adventure';

interface TopPicksRowProps {
  profile: ProfileType;
}

const topPicksConfig = {
  recruiter: [
    {
      title: 'Skills',
      route: '/skills',
    },
    {
      title: 'Experience',
      route: '/work-experience',
    },
    {
      title: 'Certifications',
      route: '/certifications',
    },
    // {
    //   title: 'Recommendations',
    //   route: '/recommendations',
    // },
    {
      title: 'Projects',
      route: '/projects',
    },
    {
      title: 'Contact Me',
      route: '/contact-me',
    },
  ],
  developer: [
    {
      title: 'Skills',
      route: '/skills',
    },
    {
      title: 'Projects',
      route: '/projects',
    },
    {
      title: 'Certifications',
      route: '/certifications',
    },
    {
      title: 'Experience',
      route: '/work-experience',
    },
    {
      title: 'Recommendations',
      route: '/recommendations',
    },
    {
      title: 'Contact Me',
      route: '/contact-me',
    },
  ],
  stalker: [
    {
      title: 'Recommendations',
      route: '/recommendations',
    },
    {
      title: 'Contact Me',
      route: '/contact-me',
    },
    {
      title: 'Projects',
      route: '/projects',
    },
    {
      title: 'Experience',
      route: '/work-experience',
    },
    {
      title: 'Certifications',
      route: '/certifications',
    },
  ],
  adventure: [
    {
      title: 'Music',
      route: '/music',
    },
    {
      title: 'Projects',
      route: '/projects',
    },
    {
      title: 'Contact Me',
      route: '/contact-me',
    },
    {
      title: 'Certifications',
      route: '/certifications',
    },
  ],
};

const TopPicksRow: React.FC<TopPicksRowProps> = ({ profile }) => {
  const navigate = useNavigate();
  const topPicks = topPicksConfig[profile];

  return (
    <div className="top-picks-row">
      <h2 className="row-title">Today's Top Picks for {profile}</h2>
      <div className="card-row">
        {topPicks.map((pick, index) => (
          <div
            key={pick.title}
            className="pick-card"
            onClick={() => navigate(pick.route)}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <CardArt title={pick.title} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPicksRow;
