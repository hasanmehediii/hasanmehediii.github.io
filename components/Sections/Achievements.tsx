import React from 'react';
import { ArrowUpRight, Flag, Trophy } from 'lucide-react';
import PreviewImage from '../UI/PreviewImage';
import './Achievements.css';

const achievements = [
  {
    id: 'infinity-ai-buildfest',
    title: 'The Infinity AI Buildfest 2026',
    category: 'AI Hackathon',
    organizer: 'CloudCamp Bangladesh',
    result: 'Finalist',
    field: 'Among 600 teams',
    image: '/assets/certifications/ai-buildfest.png',
    preview: '/assets/certifications/ai-buildfest.webp',
    imageWidth: 2000,
    imageHeight: 1414,
    alt: 'The Infinity AI Buildfest 2026 participation certificate awarded to Mehedi Hasan',
    icon: Trophy,
  },
  {
    id: 'hi-cyber-con',
    title: 'HI Cyber Con 2026',
    category: 'International CTF',
    organizer: 'Hidden Investigations',
    result: '123rd',
    field: 'Out of 1,119 teams worldwide',
    image: '/assets/certifications/international-ctf.png',
    preview: '/assets/certifications/international-ctf.webp',
    imageWidth: 1201,
    imageHeight: 847,
    alt: 'HI Cyber Con 2026 certificate for Mehedi Hasan showing a global rank of 123rd out of 1,119 teams',
    icon: Flag,
  },
  {
    id: 'du-cse-ctf',
    title: 'DUCTF 2026 (Team DU_CK)',
    category: 'University CTF',
    organizer: 'Department of CSE, University of Dhaka',
    result: '14th',
    field: 'Out of 54 DU teams • 23 solves',
    image: '/assets/certifications/du-cse-ctf.png',
    preview: '/assets/certifications/du-cse-ctf.png',
    imageWidth: 730,
    imageHeight: 534,
    alt: 'Team DU_CK scoreboard at the Department of CSE, University of Dhaka CTF showing 14th place out of 54 teams and 23 problems solved by Mehedi Hasan',
    icon: Flag,
    linkLabel: 'Scoreboard',
  },
  {
    id: 'ruet-cse-fest-2027',
    title: 'RUET CSE Fest 2027 (Team DU_CK)',
    category: 'National CTF',
    organizer: 'Department of CSE, RUET',
    result: 'Finalist',
    field: 'Top 30 teams • 12 solves',
    image: '/assets/certifications/ruet-cse-fest.png',
    preview: '/assets/certifications/ruet-cse-fest.png',
    imageWidth: 660,
    imageHeight: 354,
    alt: 'Team DU_CK overview for RUET CSE Fest 2027 showing qualification for the final round among top 30 teams with 12 problems solved by Mehedi Hasan',
    icon: Flag,
    linkLabel: 'Scoreboard',
  },
];

const Achievements: React.FC = () => (
  <section
    id="achievements"
    aria-labelledby="achievements-heading"
    className="achievements-section"
  >
    <div className="container mx-auto px-6">
      <div className="achievements-header">
        <span className="achievements-eyebrow">
          05. Achievements
        </span>
        <h2 id="achievements-heading" className="achievements-title">
          Achievements &amp; <span>Certificates</span>
        </h2>
        <p className="achievements-intro">
          Milestones in AI innovation and cybersecurity.
        </p>
      </div>

      <div className="achievements-grid">
        {achievements.map((achievement) => {
          const Icon = achievement.icon;

          return (
            <article
              key={achievement.id}
              className="achievement-card"
            >
              <a
                href={achievement.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${achievement.title} certificate at full size (opens in a new tab)`}
                className="achievement-preview"
              >
                <PreviewImage
                  src={achievement.image}
                  previewSrc={achievement.preview}
                  alt={achievement.alt}
                  width={achievement.imageWidth}
                  height={achievement.imageHeight}
                  className="achievement-image"
                />
              </a>

              <div className="achievement-body">
                <div className="achievement-category">
                  <Icon size={14} aria-hidden="true" />
                  {achievement.category}
                </div>
                <h3 className="achievement-title">
                  {achievement.title}
                </h3>
                <p className="achievement-organizer">
                  {achievement.organizer}
                </p>

                <div className="achievement-footer">
                  <div className="achievement-result">
                    <p className="achievement-rank">{achievement.result}</p>
                    <p className="achievement-field">{achievement.field}</p>
                  </div>
                  <a
                    href={achievement.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${achievement.title} certificate (opens in a new tab)`}
                    className="achievement-link"
                  >
                    {achievement.linkLabel ?? 'Certificate'}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Achievements;
