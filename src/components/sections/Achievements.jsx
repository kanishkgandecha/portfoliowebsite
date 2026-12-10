import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/portfolio';
import SectionHeader from '../ui/SectionHeader';

export default function Achievements() {
  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="Achievements"
          title="Hackathon Finalist"
          subtitle="RoutePulse — LYB Mumbai Hackathon final round project (Stage 2)."
        />

        {ACHIEVEMENTS.map((achievement) => (
          <article key={achievement.id} style={{
            background: 'var(--bg-surface-solid)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
            padding: 'clamp(1.5rem, 4vw, 2.25rem)',
            marginTop: '2rem',
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem' }}>
              <Award size={28} style={{ color: 'var(--accent)', flexShrink: 0 }} aria-hidden="true" />
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: 'var(--text-primary)' }}>
                  {achievement.title}
                </h3>
                <p style={{ color: 'var(--accent)', fontWeight: 600, marginTop: '0.25rem' }}>
                  {achievement.project}
                </p>
              </div>
            </div>

            <ul style={{ display: 'grid', gap: '0.75rem', margin: '1.5rem 0', padding: 0, listStyle: 'none' }}>
              {achievement.highlights.map((highlight) => (
                <li key={highlight} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <CheckCircle2 size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.2rem' }} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {achievement.tech.map((tech) => (
                <span key={tech} style={{
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-surface-2)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  padding: '0.25rem 0.6rem',
                  fontSize: '0.72rem',
                  fontFamily: 'var(--font-mono)',
                }}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
