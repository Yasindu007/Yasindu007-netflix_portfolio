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
      <h2 className="row-title">
        Top {topPicks.length} for {profile} Today
      </h2>
      <div className="card-row top10-row">
        {topPicks.map((pick, index) => (
          <div
            key={pick.title}
            className="top10-item"
            style={{ animationDelay: `${index * 0.12}s` }}
          >
            <span className="top10-rank" aria-hidden="true">
              {index + 1}
            </span>
            <div
              className="pick-card top10-poster"
              role="link"
              tabIndex={0}
              aria-label={pick.title}
              onClick={() => navigate(pick.route)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(pick.route)}
            >
              <CardArt title={pick.title} variant="poster" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPicksRow;
