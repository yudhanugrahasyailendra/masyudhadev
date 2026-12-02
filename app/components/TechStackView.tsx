'use client';

import { useState } from 'react';
import { CORE_SKILLS, type SkillZone } from '@/app/data/portfolio';
import { playCursorTick } from '@/app/lib/sfx';

const RADAR_CX = 140;
const RADAR_CY = 108;
const RADAR_R = 64;
const AXIS_COUNT = CORE_SKILLS.length;

const RADAR_RINGS = [
  { scale: 1.0, fill: '#333539' },
  { scale: 0.74, fill: '#57595f' },
  { scale: 0.48, fill: '#333539' },
  { scale: 0.24, fill: '#57595f' },
] as const;

const LABEL_OFFSETS: ReadonlyArray<{
  x: number;
  y: number;
  anchor: 'middle' | 'start' | 'end';
}> = [
    { x: 140, y: 25, anchor: 'middle' },
    { x: 210, y: 91, anchor: 'start' },
    { x: 186, y: 177, anchor: 'start' },
    { x: 94, y: 177, anchor: 'end' },
    { x: 70, y: 91, anchor: 'end' },
  ];

const POSITION_ZONES: ReadonlyArray<{
  zone: SkillZone;
  codes: readonly string[];
  arrow?: boolean;
}> = [
    { zone: 'gk', codes: ['GK'] },
    { zone: 'def', codes: ['DF'] },
    { zone: 'mid', codes: ['DM', 'MF'], arrow: true },
    { zone: 'atk', codes: ['FW'] },
  ];

function polarPoint(index: number, radius: number): { x: number; y: number } {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / AXIS_COUNT;
  return {
    x: Number((RADAR_CX + Math.cos(angle) * radius).toFixed(1)),
    y: Number((RADAR_CY + Math.sin(angle) * radius).toFixed(1)),
  };
}

function polygonPoints(radii: number[]): string {
  return radii
    .map((radius, index) => {
      const { x, y } = polarPoint(index, radius);
      return `${x},${y}`;
    })
    .join(' ');
}

/** Winning Eleven 10 style radar graph and position card for core skills. */
export default function TechStackView() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeSkill = activeIndex !== null ? CORE_SKILLS[activeIndex] : null;
  const skillRadii = CORE_SKILLS.map((skill) => (skill.score / 100) * RADAR_R);
  const activePoint =
    activeIndex !== null
      ? polarPoint(activeIndex, skillRadii[activeIndex])
      : null;

  const toggleSkill = (index: number) => {
    playCursorTick();
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const stepSkill = (direction: -1 | 1) => {
    playCursorTick();
    setActiveIndex((prev) => {
      if (prev === null) {
        return direction === 1 ? 0 : CORE_SKILLS.length - 1;
      }
      const next = prev + direction;
      if (next < 0 || next >= CORE_SKILLS.length) return null;
      return next;
    });
  };

  return (
    <section className="pes-tech-section" aria-label="Techstack">
      <div className="pes-clubs-head">
        <span className="pes-stat-label">TECHSTACK</span>
        {activeSkill ? (
          <button
            type="button"
            className="pes-skill-reset"
            onClick={() => {
              playCursorTick();
              setActiveIndex(null);
            }}
          >
            {activeSkill.name} · {activeSkill.score} ✕
          </button>
        ) : (
          <span className="pes-clubs-count">
            {CORE_SKILLS.length} SKILL INTI
          </span>
        )}
      </div>

      <div className="pes-skills-layout">
        <div
          className="pes-we-column"
          aria-label="Grafik kemampuan Winning Eleven 10"
        >
          <div className="pes-we-box">
            <div className="pes-we-bar">
              <button
                type="button"
                className="pes-we-trigger"
                onClick={() => stepSkill(-1)}
                aria-label="Skill sebelumnya"
              >
                <span className="pes-we-arrow" aria-hidden="true">
                  ◀
                </span>
                <span className="pes-we-key">L2</span>
              </button>
              <span className="pes-we-bar-title">
                {activeSkill
                  ? `${activeSkill.name} · ${activeSkill.score}`
                  : 'ABILITY'}
              </span>
              <button
                type="button"
                className="pes-we-trigger"
                onClick={() => stepSkill(1)}
                aria-label="Skill berikutnya"
              >
                <span className="pes-we-key">R2</span>
                <span className="pes-we-arrow" aria-hidden="true">
                  ▶
                </span>
              </button>
            </div>

            <div className="pes-we-screen">
              <svg
                className="pes-we-radar"
                viewBox="0 0 280 206"
                role="img"
                aria-label="Grafik radar tech stack: React.Js 95, Next.Js 94, Vue.Js 88, Laravel 92, Supabase 86"
              >
                {RADAR_RINGS.map((ring) => (
                  <polygon
                    key={ring.scale}
                    points={polygonPoints(
                      Array(AXIS_COUNT).fill(RADAR_R * ring.scale)
                    )}
                    fill={ring.fill}
                  />
                ))}

                {CORE_SKILLS.map((skill, index) => {
                  const outer = polarPoint(index, RADAR_R);
                  const isSelected = activeIndex === index;
                  return (
                    <line
                      key={skill.name}
                      x1={RADAR_CX}
                      y1={RADAR_CY}
                      x2={outer.x}
                      y2={outer.y}
                      stroke={
                        isSelected
                          ? 'rgba(255, 214, 218, 0.7)'
                          : 'rgba(255, 255, 255, 0.14)'
                      }
                      strokeWidth={isSelected ? 1.5 : 1}
                    />
                  );
                })}

                <polygon
                  points={polygonPoints(skillRadii)}
                  fill="rgba(255, 138, 148, 0.24)"
                  stroke="#ef8590"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                  opacity="0.82"
                />
                <polygon
                  points={polygonPoints(skillRadii)}
                  fill="none"
                  stroke="#ffd8dc"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />

                {activePoint && (
                  <circle
                    cx={activePoint.x}
                    cy={activePoint.y}
                    r="4"
                    fill="#ffffff"
                    stroke="#e0303a"
                    strokeWidth="2"
                  />
                )}

                {CORE_SKILLS.map((skill, index) => {
                  const labelPos = LABEL_OFFSETS[index];
                  const isSelected = activeIndex === index;
                  return (
                    <g
                      key={skill.name}
                      className={`pes-we-vertex${isSelected ? ' is-active' : ''}`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${skill.name} (${skill.score})`}
                      onClick={() => toggleSkill(index)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleSkill(index);
                        }
                      }}
                    >
                      <text
                        x={labelPos.x}
                        y={labelPos.y}
                        textAnchor={labelPos.anchor}
                        className="pes-we-vertex-label"
                      >
                        {skill.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="pes-we-specs">
                <div className="pes-we-spec-row">
                  <span className="pes-we-spec-val">{CORE_SKILLS.length}</span>
                  <span className="pes-we-spec-lbl">Core Tech</span>
                </div>
                <div className="pes-we-spec-row">
                  <span className="pes-we-spec-val">2022</span>
                  <span className="pes-we-spec-lbl">Debut</span>
                </div>
                <div className="pes-we-spec-row">
                  <span className="pes-we-spec-val">Both</span>
                  <span className="pes-we-spec-lbl">FE &amp; BE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pes-skills-detail">
          <div className="pes-skills-list">
            {CORE_SKILLS.map((skill, index) => {
              const isSelected = activeIndex === index;
              const isDimmed = activeIndex !== null && !isSelected;
              return (
                <button
                  key={skill.name}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleSkill(index)}
                  className={`pes-skill-row${isSelected ? ' is-selected' : ''}${isDimmed ? ' is-dimmed' : ''}`}
                >
                  <span data-zone={skill.zone} className="pes-skill-pos">
                    {skill.pos}
                  </span>
                  <span className="pes-skill-name">{skill.name}</span>
                  <span className="pes-skill-meter" aria-hidden="true">
                    <span
                      className="pes-skill-meter-fill"
                      data-zone={skill.zone}
                      style={{ width: `${skill.score}%` }}
                    />
                  </span>
                  <span className="pes-skill-score">{skill.score}</span>
                </button>
              );
            })}
          </div>

          <div className="pes-we-box">
            <div className="pes-we-bar pes-we-bar--split" aria-hidden="true">
              <span />
              <span />
            </div>
            <div className="pes-we-positions pes-we-positions--inline">
              <div className="pes-we-pos-groups">
                {POSITION_ZONES.map(({ zone, codes, arrow }) => (
                  <div key={zone} className="pes-we-pos-cluster">
                    {codes.map((code) => {
                      const skillIndex = CORE_SKILLS.findIndex(
                        (s) => s.pos === code
                      );
                      const skill = CORE_SKILLS[skillIndex];
                      const isHighlighted =
                        activeIndex === null || activeIndex === skillIndex;
                      return (
                        <button
                          key={code}
                          type="button"
                          data-zone={zone}
                          aria-pressed={activeIndex === skillIndex}
                          title={`${skill.name} (${skill.score})`}
                          onClick={() => toggleSkill(skillIndex)}
                          className={`pes-we-pos-btn${isHighlighted ? ' is-active' : ''}`}
                        >
                          {code}
                        </button>
                      );
                    })}
                    {arrow && (
                      <span className="pes-we-pos-arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <span className="pes-we-sides">Both Sides · Fullstack</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
