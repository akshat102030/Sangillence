import { ArrowRight } from 'lucide-react';

/**
 * Subtle theme-aware connector between sequential workflow stages.
 * Highlights progression up to or through the currently active stage.
 */
function WorkflowConnector({ active = false, direction = 'horizontal', className = '' }) {
  if (direction === 'vertical') {
    return (
      <span
        aria-hidden="true"
        className={`sg-wf-connector-v ${active ? 'sg-wf-connector-v--active' : ''} ${className}`.trim()}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`sg-wf-connector-h ${active ? 'sg-wf-connector-h--active' : ''} ${className}`.trim()}
    >
      <span className="sg-wf-connector-h__line" />
      <ArrowRight size={14} className="shrink-0" />
    </span>
  );
}

export default WorkflowConnector;
