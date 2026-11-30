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
  type MenuId,
} from '@/app/data/portfolio';

interface SectionContentProps {
  id: MenuId;
}

/** Content of one menu section, shown inside the menu popup. */
export default function SectionContent({ id }: SectionContentProps) {
  switch (id) {
    case 'profile':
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
            <div className="pes-stat-card">
              <div className="pes-stat-label">KLUB SAAT INI</div>
              <div className="pes-stat-value">ENIGMA Technology</div>
            </div>
            <div className="pes-stat-card">
              <div className="pes-stat-label">DEBUT</div>
              <div className="pes-stat-value">2022</div>
            </div>
            <div className="pes-stat-card">
              <div className="pes-stat-label">PROYEK</div>
              <div className="pes-stat-value">{PROJECTS.length} rilis</div>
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

    case 'career':
      return (
        <>
          {CAREER_ITEMS.map((item) => (
            <div key={`${item.period}-${item.club}`} className="row pes-career-row">
              <div className="pes-career-period">{item.period}</div>
              <div className="pes-career-info">
                <div className="pes-career-club">{item.club}</div>
                <div className="pes-career-role">{item.role}</div>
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

    case 'contact':
      return (
        <>
          {CONTACTS.map((contact) => {
            const isMail = contact.url.startsWith('mailto:');
            return (
              <a
                key={contact.label}
                className="row pes-contact-row"
                href={contact.url}
                target={isMail ? undefined : '_blank'}
                rel={isMail ? undefined : 'noopener noreferrer'}
              >
                <span className="pes-contact-label">{contact.label}</span>
                <span className="pes-contact-value">{contact.value}</span>
              </a>
            );
          })}
        </>
      );
  }
}
