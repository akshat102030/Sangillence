import { Workflow } from 'lucide-react';
import { GlassPanel } from '../ui';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseSectionHeader from './shared/NaiviSenseSectionHeader';

/**
 * Workflow Intelligence section scaffold (#workflow-intelligence).
 * Detailed workflow intelligence refinement and content arrive in Prompt 10.
 */
function WorkflowIntelligence({ id = 'workflow-intelligence', surface = 'default' }) {
  const headingId = `${id}-heading`;

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface}>
      <NaiviSenseSectionHeader
        headingId={headingId}
        eyebrow="Workflow Intelligence"
        title="Workflow Intelligence Architecture"
        description="Dedicated section boundary prepared for structured workflow intelligence modules and verified process views."
      />

      <GlassPanel variant="standard" padding="lg">
        <div className="flex items-start gap-4">
          <div
            className="shrink-0 p-3 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-green)]"
            aria-hidden="true"
          >
            <Workflow size={22} />
          </div>
          <div className="space-y-2">
            <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              Workflow Module Container
            </h3>
            <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
              Maintains consistent anchor alignment (`#workflow-intelligence`) and
              surface hierarchy for upcoming interactive workflow stages.
            </p>
          </div>
        </div>
      </GlassPanel>
    </NaiviSenseSection>
  );
}

export default WorkflowIntelligence;
