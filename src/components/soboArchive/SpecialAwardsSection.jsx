import { Trophy } from 'lucide-react';
import { specialSchoolAwardRecords } from '../../data/sobo/resultPresentation';
import { GlassCard, GlassPanel } from '../ui';

/**
 * Displays school-level special recognition preserved from specialAwards
 * in src/data/winners.js.
 */
function SpecialAwardsSection() {
  if (!specialSchoolAwardRecords || specialSchoolAwardRecords.length === 0) {
    return (
      <GlassPanel variant="standard" padding="lg">
        <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
          No special school award records are currently available in this archive view.
        </p>
      </GlassPanel>
    );
  }

  return (
    <GlassPanel variant="standard" padding="lg">
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Trophy size={20} className="text-[var(--sg-accent-blue)] shrink-0" aria-hidden="true" />
          <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
            Special School Recognition
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {specialSchoolAwardRecords.map((item) => (
            <GlassCard key={item.id} variant="elevated" padding="lg">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
                {item.awardTitle}
              </p>
              <p className="mt-2 text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                {item.recipient}
              </p>
              <p className="mt-1 text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
                Source key: {item.sourceKey}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </GlassPanel>
  );
}

export default SpecialAwardsSection;
