import { useState } from 'react';
import { Award, ExternalLink, Info, Quote, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  FACULTY_COMMENTARY,
  WINNER_EXPLORER_META,
  gScoreAwardEntries,
  overallAwardGroups,
  skillAwardCategories,
} from '../../data/sobo/resultPresentation';
import { ROUTE_PATHS } from '../../routes/routePaths';
import {
  GlassCard,
  GlassDivider,
  GlassPanel,
  SectionContainer,
  SectionHeader,
} from '../ui';
import SpecialAwardsSection from './SpecialAwardsSection';
import WinnerCard from './WinnerCard';
import WinnerCategoryTabs from './WinnerCategoryTabs';

/**
 * Completed Historical Results & Winner Explorer (#sobo-results).
 * Reuses all published groups from winners.js (humanSovereign A/B/C, aiOrchestrator A/B/C,
 * 9 skill categories, standalone gScore, specialAwards), excludes unverified pilot statistics,
 * and isolates private student reports from the public archive.
 */
function ResultsExplorer({ id = 'sobo-results', surface = 'default' }) {
  const headingId = `${id}-heading`;
  const [activeTab, setActiveTab] = useState('overall');
  const [activeSkillId, setActiveSkillId] = useState('all');
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  const filteredSkillGroups =
    activeSkillId === 'all'
      ? skillAwardCategories
      : skillAwardCategories.filter((cat) => cat.id === activeSkillId);

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`sg-naivisense-section ${surfaceClass}`.trim()}
    >
      <SectionHeader
        id={headingId}
        as="h2"
        eyebrow={WINNER_EXPLORER_META.eyebrow}
        title={WINNER_EXPLORER_META.title}
        description={WINNER_EXPLORER_META.description}
        supporting={
          <div className="mt-2 inline-flex items-start sm:items-center gap-2 px-3 py-2 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
            <Info
              size={15}
              className="shrink-0 mt-0.5 sm:mt-0 text-[var(--sg-accent-blue)]"
              aria-hidden="true"
            />
            <span>{WINNER_EXPLORER_META.scorePolicyNote}</span>
          </div>
        }
        className="mb-8"
      />

      {/* Interactive Category Explorer */}
      <GlassPanel variant="elevated" padding="lg" elevated className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <WinnerCategoryTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            activeSkillId={activeSkillId}
            onSkillChange={setActiveSkillId}
          />

          <div className="flex flex-wrap items-center gap-2">
            <Link to={ROUTE_PATHS.OLYMPIAD} className="sg-btn sg-btn--secondary sg-btn--small">
              <span>Full Olympiad Page</span>
              <span className="sg-btn__icon" aria-hidden="true">
                <ExternalLink size={14} />
              </span>
            </Link>
            <Link to={ROUTE_PATHS.STUDENT_LOGIN} className="sg-btn sg-btn--outline sg-btn--small">
              <span>Student Report Portal</span>
            </Link>
          </div>
        </div>

        <GlassDivider spacing="none" />

        {/* Tab Panel: Overall Awards (Pools A/B/C) */}
        {activeTab === 'overall' && (
          <div role="tabpanel" aria-label="Overall Awards" className="space-y-8">
            {overallAwardGroups.map((group) => (
              <div key={group.id} className="space-y-4">
                <div>
                  <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                    {group.title}
                  </h3>
                  <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
                    {group.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {group.pools.map((pool) => (
                    <div key={pool.poolKey} className="space-y-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
                        {pool.label}
                      </p>
                      {pool.entries.length === 0 ? (
                        <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-muted)]">
                          No published entries in {pool.label}.
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {pool.entries.map((entry, idx) => (
                            <WinnerCard
                              key={`${group.id}-${pool.poolKey}-${entry.name}-${idx}`}
                              entry={entry}
                              badge={`${group.title} · ${pool.label}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Panel: Skill Awards */}
        {activeTab === 'skills' && (
          <div role="tabpanel" aria-label="Skill Awards" className="space-y-6">
            {filteredSkillGroups.length === 0 ? (
              <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-muted)]">
                No entries available for the selected skill filter.
              </p>
            ) : (
              filteredSkillGroups.map((group) => (
                <div key={group.id} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Award size={18} className="text-[var(--sg-accent-blue)]" aria-hidden="true" />
                    <h3 className="text-[length:var(--sg-text-body-size)] font-semibold text-[var(--sg-text-primary)]">
                      {group.label} ({group.entries.length})
                    </h3>
                  </div>

                  {group.entries.length === 0 ? (
                    <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-muted)]">
                      No published entries in this skill category.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {group.entries.map((entry, idx) => (
                        <WinnerCard
                          key={`${group.id}-${entry.name}-${idx}`}
                          entry={entry}
                          badge={group.label}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab Panel: Separate G-Score Category */}
        {activeTab === 'gScore' && (
          <div role="tabpanel" aria-label="G-Score" className="space-y-4">
            <div>
              <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                G-Score Recognition
              </h3>
              <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
                Maintained separately from individual skill categories as defined in winners.js.
              </p>
            </div>
            {gScoreAwardEntries.length === 0 ? (
              <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-muted)]">
                No G-Score entries currently available.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {gScoreAwardEntries.map((entry, idx) => (
                  <WinnerCard
                    key={`gScore-${entry.name}-${idx}`}
                    entry={entry}
                    badge="G-Score"
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Panel: Special School Awards */}
        {activeTab === 'special' && (
          <div role="tabpanel" aria-label="Special School Awards">
            <SpecialAwardsSection />
          </div>
        )}

        <GlassDivider spacing="none" />

        {/* Data Verification & Privacy Disclosures */}
        <div className="space-y-2 text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
          <div className="flex items-start gap-2">
            <Info size={14} className="shrink-0 mt-0.5 text-[var(--sg-accent-blue)]" aria-hidden="true" />
            <p>{WINNER_EXPLORER_META.pilotExclusionNote}</p>
          </div>
          <div className="flex items-start gap-2">
            <ShieldCheck size={14} className="shrink-0 mt-0.5 text-[var(--sg-accent-green)]" aria-hidden="true" />
            <p>{WINNER_EXPLORER_META.privacySafeguard}</p>
          </div>
        </div>
      </GlassPanel>

      {/* Preserved Faculty Commentary (kept strictly separate from student scores) */}
      <GlassPanel variant="subtle" padding="lg" className="mt-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Quote size={18} className="text-[var(--sg-accent-blue)] shrink-0" aria-hidden="true" />
            <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              Faculty Commentary Preserved From SOBO Archive
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FACULTY_COMMENTARY.map((item) => (
              <GlassCard key={item.name} variant="standard" padding="md">
                <p className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-[length:var(--sg-text-caption-size)] text-[var(--sg-accent-blue)]">
                  {item.role}
                </p>
                <blockquote className="mt-3 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                  “{item.quote}”
                </blockquote>
              </GlassCard>
            ))}
          </div>
        </div>
      </GlassPanel>
    </SectionContainer>
  );
}

export default ResultsExplorer;
