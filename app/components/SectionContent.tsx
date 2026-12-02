import Image from 'next/image';
// Static import: the URL carries a content hash, so replacing the file
// shows the new photo right away instead of a cached old one.
import profilePhoto from '@/public/images/profile/Yudha.jpg';
import {
  CAREER_ITEMS,
  CONTACTS,
  CV_URL,
  PROJECTS,
  SKILL_GROUPS,
  type CareerItem,
  type MenuId,
} from '@/app/data/portfolio';

interface SectionContentProps {
  id: MenuId;
}

interface ClubLogoBadgeProps {
  club: string;
  logo: CareerItem['logo'];
  tone: CareerItem['logoTone'];
  size?: 'sm' | 'md';
}

/** Framed company logo badge keeping light and dark marks legible. */
function ClubLogoBadge({ club, logo, tone, size = 'md' }: ClubLogoBadgeProps) {
  return (
    <div className={`pes-club-logo pes-club-logo--${tone} pes-club-logo--${size}`}>
      <Image
        src={logo}
        alt={`Logo ${club}`}
        sizes={size === 'sm' ? '144px' : '(max-width: 640px) 120px, 136px'}
        className="pes-club-logo-img"
      />
    </div>
  );
}

/** Content of one menu section, shown inside the menu popup. */
export default function SectionContent({ id }: SectionContentProps) {
  switch (id) {
    case 'profile': {
      const currentClub = CAREER_ITEMS[0];
      return (
        <>
          <div className="pes-player">
            <div className="pes-player-frame">
              <figure className="pes-player-photo">
                <Image
                  src={profilePhoto}
                  placeholder="blur"
                  alt="Foto Yudha Nugraha Syailendra"
                  fill
                  sizes="(max-width: 640px) 110px, 190px"
                  className="pes-player-img"
                />
              </figure>
            </div>
            <div className="pes-player-head">
              <h2 className="pes-hero-name">YUDHA NUGRAHA SYAILENDRA</h2>
              <div className="pes-role-tag">FULLSTACK DEVELOPER</div>
            </div>
            <p className="pes-bio pes-player-bio">
              Fullstack Developer yang mengubah tantangan teknis
              kompleks menjadi aplikasi web yang andal, berperforma tinggi,
              dan memberi nilai bisnis nyata.
            </p>
          </div>
          <div className="pes-stats-grid">
            <div className="pes-stat-card pes-stat-card--club">
              <div className="pes-stat-head">
                <span className="pes-stat-label">KLUB SAAT INI</span>
                <span className="pes-stat-badge pes-stat-badge--active">
                  <span className="pes-stat-dot" aria-hidden="true" />
                  AKTIF
                </span>
              </div>
              <div className="pes-stat-main">
                <ClubLogoBadge
                  club={currentClub.club}
                  logo={currentClub.logo}
                  tone={currentClub.logoTone}
                  size="sm"
                />
              </div>
              <div className="pes-stat-meta">
                {currentClub.role} · {currentClub.type}
              </div>
            </div>
            <div className="pes-stat-card">
              <div className="pes-stat-head">
                <span className="pes-stat-label">DEBUT</span>
                <span className="pes-stat-badge">PRO</span>
              </div>
              <div className="pes-stat-main pes-stat-number-wrap">
                <span className="pes-stat-number">2022</span>
                <span className="pes-stat-unit">JUL</span>
              </div>
              <div className="pes-stat-meta">
                {CAREER_ITEMS.length} klub profesional
              </div>
            </div>
            <div className="pes-stat-card">
              <div className="pes-stat-head">
                <span className="pes-stat-label">PROYEK</span>
                <span className="pes-stat-badge">LIVE</span>
              </div>
              <div className="pes-stat-main pes-stat-number-wrap">
                <span className="pes-stat-number">{PROJECTS.length}</span>
                <span className="pes-stat-unit">RILIS</span>
              </div>
              <div className="pes-stat-meta">Web &amp; sistem produksi</div>
            </div>
          </div>
          <div className="pes-clubs-section">
            <div className="pes-clubs-head">
              <span className="pes-stat-label">RIWAYAT KLUB</span>
              <span className="pes-clubs-count">
                {CAREER_ITEMS.length} KLUB · 2022 — KINI
              </span>
            </div>
            <div className="pes-clubs-grid">
              {CAREER_ITEMS.map((item, index) => {
                const isCurrent = index === 0;
                return (
                  <div
                    key={`${item.period}-${item.club}`}
                    className={`pes-club-tile${isCurrent ? ' pes-club-tile--active' : ''}`}
                  >
                    <div className="pes-club-tile-top">
                      <span className="pes-club-tile-period">
                        {item.period}
                      </span>
                      <span
                        className={`pes-stat-badge${isCurrent ? ' pes-stat-badge--active' : ''}`}
                      >
                        {isCurrent && (
                          <span className="pes-stat-dot" aria-hidden="true" />
                        )}
                        {isCurrent ? 'AKTIF' : item.type}
                      </span>
                    </div>
                    <div className="pes-club-tile-body">
                      <ClubLogoBadge
                        club={item.club}
                        logo={item.logo}
                        tone={item.logoTone}
                        size="md"
                      />
                      <div className="pes-club-tile-info">
                        <div className="pes-club-tile-name">{item.club}</div>
                        <div className="pes-club-tile-role">{item.role}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="pes-contacts-section">
            <div className="pes-clubs-head">
              <span className="pes-stat-label">KONTAK</span>
              <span className="pes-clubs-count">
                {CONTACTS.length} KANAL
              </span>
            </div>
            <div className="pes-contacts-grid">
              {CONTACTS.map((contact) => {
                const isMail = contact.url.startsWith('mailto:');
                return (
                  <a
                    key={contact.label}
                    className="pes-contact-row"
                    href={contact.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                  >
                    <div className="pes-contact-top">
                      <span className="pes-contact-label">
                        {contact.label}
                      </span>
                      <span className="pes-contact-cta" aria-hidden="true">
                        {isMail ? 'EMAIL ↗' : 'BUKA ↗'}
                      </span>
                    </div>
                    <span className="pes-contact-value">{contact.value}</span>
                  </a>
                );
              })}
            </div>
          </div>
          <div className="pes-cv-card">
            <div className="pes-cv-card-text">
              <span className="pes-cv-card-kicker">CURRICULUM VITAE</span>
              <span className="pes-cv-card-title">Data lengkap</span>
              <span className="pes-cv-card-desc">
                Pengalaman, proyek, dan tech stack dalam satu dokumen.
              </span>
            </div>
            <a
              className="pes-cv-btn"
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="pes-cv-btn-icon"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  d="M10 3v9m0 0-4-4m4 4 4-4M4 15.5h12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              UNDUH CV
            </a>
          </div>
        </>
      );

    }

    case 'career':
      return (
        <>
          {CAREER_ITEMS.map((item) => (
            <div key={`${item.period}-${item.club}`} className="row pes-career-row">
              <div className="pes-career-period">{item.period}</div>
              <div className="pes-career-club-wrap">
                <ClubLogoBadge
                  club={item.club}
                  logo={item.logo}
                  tone={item.logoTone}
                  size="md"
                />
                <div className="pes-career-info">
                  <div className="pes-career-club">{item.club}</div>
                  <div className="pes-career-role">{item.role}</div>
                </div>
              </div>
              <div className="pes-career-type">{item.type}</div>
            </div>
          ))}
        </>
      );

    case 'projects':
      return (
        <>
          <div>
            {PROJECTS.map((project) => (
              <a
                key={project.no}
                className="row pes-project-row"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="pes-project-no">{project.no}</div>
                <div className="pes-project-body">
                  <div className="pes-project-name">{project.name}</div>
                  <div className="pes-project-desc">{project.desc}</div>
                  <div className="pes-project-stack">{project.stack}</div>
                </div>
                <div className="pes-project-cta">LIHAT ›</div>
              </a>
            ))}
          </div>
        </>
      );

    case 'skills':
      return (
        <>
          <div>
            {SKILL_GROUPS.map((group) => (
              <div key={group.pos} className="pes-skill-row">
                <div className="pes-skill-pos">{group.pos}</div>
                <div className="pes-skill-name">{group.name}</div>
                <div className="pes-skill-chips">
                  {group.items.map((skill) => (
                    <span key={skill} className="pes-skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      );
  }
}
