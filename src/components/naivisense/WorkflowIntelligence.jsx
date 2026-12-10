import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Info } from 'lucide-react';
import { naiviSenseWorkflowContent } from '../../data/naivisense/sections';
import { GlassPanel } from '../ui';
import { scrollToNaiviSenseSection } from './navigation/scrollUtils';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseSectionHeader from './shared/NaiviSenseSectionHeader';
import WorkflowJourney from './workflow/WorkflowJourney';
import WorkflowStageDetail from './workflow/WorkflowStageDetail';

const MotionDiv = motion.div;

/**
 * Six-stage Workflow Intelligence section (#workflow-intelligence).
 * Communicates the connected child care journey from Profile to Progress Tracking
 * in accessible, non-clinical language with interactive stage selection.
 */
function WorkflowIntelligence({ id = 'workflow-intelligence', surface = 'default' }) {
  const headingId = `${id}-heading`;
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const stages = naiviSenseWorkflowContent.stages;
  const activeStage = stages[activeIndex] || stages[0];

  const handleClosingCta = (event) => {
    const href = naiviSenseWorkflowContent.closingCta.href;
    if (!href?.startsWith('#')) return;
    event.preventDefault();
    scrollToNaiviSenseSection(href.slice(1), { updateHistory: true });
  };

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface}>
      <NaiviSenseSectionHeader
        headingId={headingId}
        eyebrow={naiviSenseWorkflowContent.eyebrow}
        title={naiviSenseWorkflowContent.title}
        description={naiviSenseWorkflowContent.intro}
        supporting={
          <div className="mt-2 inline-flex items-start sm:items-center gap-2 px-3 py-2 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
            <Info
              size={15}
              className="shrink-0 mt-0.5 sm:mt-0 text-[var(--sg-accent-blue)]"
              aria-hidden="true"
            />
            <span>{naiviSenseWorkflowContent.statusDisclaimer}</span>
          </div>
        }
      />

      <MotionDiv
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-6"
      >
        {/* Connected 6-Stage Interactive Journey */}
        <WorkflowJourney
          stages={stages}
          activeIndex={activeIndex}
          onSelectStage={setActiveIndex}
        />

        {/* Desktop & Tablet Detailed Spotlight Panel (Mobile expands inline) */}
        <div className="hidden md:block">
          <WorkflowStageDetail
            stage={activeStage}
            stageIndex={activeIndex}
            totalStages={stages.length}
            onSelectStage={setActiveIndex}
          />
        </div>

        {/* Stage Connection Synthesis & Transition CTA */}
        <GlassPanel variant="subtle" padding="lg">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-[length:var(--sg-text-body-size)] font-semibold text-[var(--sg-text-primary)]">
                {naiviSenseWorkflowContent.connectionHeading}
              </h3>
              <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                {naiviSenseWorkflowContent.connectionSummary}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={naiviSenseWorkflowContent.closingCta.href}
                onClick={handleClosingCta}
                className="sg-btn sg-btn--secondary sg-btn--medium"
              >
                <span>{naiviSenseWorkflowContent.closingCta.label}</span>
                <span className="sg-btn__icon" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </a>
            </div>
          </div>
        </GlassPanel>
      </MotionDiv>
    </NaiviSenseSection>
  );
}

export default WorkflowIntelligence;
