import {
  BadgeCheck,
  Gift,
  LineChart,
  Medal,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import { soboAwardsContent } from '../../data/sobo/archiveContent';
import useCountry from '../../hooks/useCountry';
import {
  GlassCard,
  GlassDivider,
  GlassPanel,
  SectionContainer,
  SectionHeader,
} from '../ui';

const AWARD_ICONS = {
  trophy: Trophy,
  medal: Medal,
  star: Star,
  gift: Gift,
  badgeCheck: BadgeCheck,
  lineChart: LineChart,
  users: Users,
};

/**
 * Historical Awards & Recognition section (#sobo-awards).
 * Preserves regional prize pools, four award categories, #For Everyone deliverables,
 * and special school honors without representing them as upcoming offers.
 */
function SoboAwardsOverview({ id = 'sobo-awards', surface = 'default' }) {
  const headingId = `${id}-heading`;
  const { isOman } = useCountry();
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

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
        eyebrow={soboAwardsContent.eyebrow}
        title={soboAwardsContent.title}
        description={soboAwardsContent.description}
        className="mb-8"
      />

      {/* Historical Prize Pool Callout */}
      <GlassPanel variant="elevated" padding="lg" elevated className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
              Historical Event Prize Pool
            </p>
            <p className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h1-size)] leading-tight text-[var(--sg-text-primary)]">
              {isOman
                ? soboAwardsContent.prizePool.oman
                : soboAwardsContent.prizePool.india}
            </p>
          </div>
          <p className="max-w-md text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
            {soboAwardsContent.prizePool.caption}
          </p>
        </div>
      </GlassPanel>

      {/* Four Primary Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {soboAwardsContent.categories.map((category) => {
          const Icon = AWARD_ICONS[category.iconKey] || Trophy;
          return (
            <GlassCard key={category.id} variant="standard" padding="lg">
              <div className="space-y-3">
                <div
                  className="inline-flex p-2.5 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </div>
                <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                  {category.title}
                </h3>
                <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                  {category.description}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* #For Everyone Deliverables & School Honors */}
      <GlassPanel variant="subtle" padding="lg" className="mt-6">
        <div className="space-y-6">
          <div>
            <h3 className="text-[length:var(--sg-text-body-size)] font-semibold text-[var(--sg-text-primary)]">
              Participant Recognition (#For Everyone)
            </h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-5">
              {soboAwardsContent.everyoneDeliverables.map((item) => {
                const Icon = AWARD_ICONS[item.iconKey] || BadgeCheck;
                return (
                  <div key={item.id} className="flex items-start gap-3">
                    <div
                      className="shrink-0 p-2 rounded-[var(--sg-radius-sm)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
                      aria-hidden="true"
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <GlassDivider spacing="none" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {soboAwardsContent.schoolHonors.map((honor) => (
              <GlassCard key={honor.label} variant="subtle" padding="sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
                  {honor.label}
                </p>
                <p className="mt-1 text-[length:var(--sg-text-body-size)] font-semibold text-[var(--sg-text-primary)]">
                  {honor.school}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </GlassPanel>
    </SectionContainer>
  );
}

export default SoboAwardsOverview;
