import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TIMELINE_STATUS_LABELS } from '../../data/company/companyTimeline';
import { GlassCard } from '../ui';

/**
 * Single vertical chronological milestone item inside CompanyTimeline.
 * Uses visible text status labels and date tags alongside theme-aware indicators.
 */
function CompanyTimelineItem({ milestone, isLast = false }) {
  const statusText = TIMELINE_STATUS_LABELS[milestone.status] || milestone.status;
  const isCompleted = milestone.status === 'completed';

  return (
    <li className="sg-company-tl-item">
      {/* Vertical Rail & Marker */}
      <div className="sg-company-tl-rail" aria-hidden="true">
        <span
          className={`sg-company-tl-dot ${
            isCompleted ? 'sg-company-tl-dot--completed' : ''
          }`.trim()}
        >
          {isCompleted ? <CheckCircle2 size={14} /> : <Calendar size={13} />}
        </span>
        {!isLast && <span className="sg-company-tl-line" />}
      </div>

      {/* Milestone Card */}
      <div className="flex-1 min-w-0 pb-6">
        <GlassCard
          variant={milestone.highlight ? 'elevated' : 'standard'}
          padding="lg"
          hoverable={Boolean(milestone.href)}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <time
                dateTime={milestone.sortDate}
                className="font-mono text-[length:var(--sg-text-caption-size)] font-semibold text-[var(--sg-accent-blue)]"
              >
                {milestone.dateLabel}
              </time>
              {milestone.category && (
                <span className="px-2.5 py-0.5 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-medium text-[var(--sg-text-secondary)]">
                  {milestone.category}
                </span>
              )}
            </div>

            <span
              className={`px-2.5 py-0.5 rounded-[var(--sg-radius-pill)] border text-[11px] font-semibold ${
                isCompleted
                  ? 'bg-[var(--sg-brand-tint)] border-[var(--sg-accent-blue)] text-[var(--sg-accent-blue)]'
                  : 'bg-[var(--sg-bg-elevated)] border-[var(--sg-border-subtle)] text-[var(--sg-text-muted)]'
              }`.trim()}
            >
              {statusText}
            </span>
          </div>

          <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
            {milestone.title}
          </h3>

          <p className="mt-2 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
            {milestone.description}
          </p>

          {milestone.href && milestone.linkLabel && (
            <div className="mt-4">
              <Link
                to={milestone.href}
                className={`sg-btn sg-btn--small ${
                  milestone.highlight ? 'sg-btn--primary' : 'sg-btn--outline'
                }`.trim()}
              >
                <span>{milestone.linkLabel}</span>
                <span className="sg-btn__icon" aria-hidden="true">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          )}
        </GlassCard>
      </div>
    </li>
  );
}

export default CompanyTimelineItem;
