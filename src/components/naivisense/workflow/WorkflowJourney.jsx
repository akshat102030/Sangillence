import WorkflowStage from './WorkflowStage';

/**
 * Connected six-stage visualization rendering a 2-row 3-column connected grid on md+
 * and an intentional connected vertical journey on mobile screens.
 */
function WorkflowJourney({ stages, activeIndex, onSelectStage }) {
  return (
    <div className="w-full">
      {/* Desktop & Tablet Two-Row Connected Journey */}
      <ol
        aria-label="NaiviSense six-stage workflow journey"
        className="hidden md:grid md:grid-cols-3 gap-x-8 gap-y-6"
      >
        {stages.map((stage, index) => (
          <WorkflowStage
            key={stage.id}
            stage={stage}
            index={index}
            totalStages={stages.length}
            isActive={index === activeIndex}
            isPastOrActive={index <= activeIndex}
            onSelect={onSelectStage}
            variant="desktop"
          />
        ))}
      </ol>

      {/* Mobile Connected Vertical Journey */}
      <ol
        aria-label="NaiviSense six-stage workflow journey"
        className="md:hidden flex flex-col"
      >
        {stages.map((stage, index) => (
          <WorkflowStage
            key={stage.id}
            stage={stage}
            index={index}
            totalStages={stages.length}
            isActive={index === activeIndex}
            isPastOrActive={index <= activeIndex}
            onSelect={onSelectStage}
            variant="mobile"
          />
        ))}
      </ol>
    </div>
  );
}

export default WorkflowJourney;
