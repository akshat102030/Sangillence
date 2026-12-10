import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { GlassButton } from '../../ui';

/**
 * Footer controls for stepping Previous, Next / Finish Tour, and Restarting
 * inside the NaiviSense Product Tour modal.
 */
function TourNavigation({
  activeIndex,
  totalSteps,
  onPrevious,
  onNext,
  onFinish,
  onRestart,
}) {
  const isFirstStep = activeIndex <= 0;
  const isFinalStep = activeIndex >= totalSteps - 1;

  return (
    <div className="sg-tour-footer">
      <div className="flex flex-wrap items-center gap-2">
        <GlassButton
          variant="outline"
          size="small"
          disabled={isFirstStep}
          leftIcon={<ChevronLeft size={15} />}
          onClick={onPrevious}
        >
          Previous
        </GlassButton>

        {!isFirstStep && (
          <GlassButton
            variant="ghost"
            size="small"
            leftIcon={<RotateCcw size={14} />}
            onClick={onRestart}
          >
            Restart
          </GlassButton>
        )}
      </div>

      <div className="flex items-center gap-2">
        {isFinalStep ? (
          <GlassButton variant="primary" size="medium" onClick={onFinish}>
            Finish Tour
          </GlassButton>
        ) : (
          <GlassButton
            variant="primary"
            size="medium"
            rightIcon={<ChevronRight size={16} />}
            onClick={onNext}
          >
            Next
          </GlassButton>
        )}
      </div>
    </div>
  );
}

export default TourNavigation;
