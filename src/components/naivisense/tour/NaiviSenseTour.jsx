import { useCallback, useEffect, useState } from 'react';
import {
  TOUR_COMPLETION_STORAGE_KEY,
  naiviSenseTourMeta,
  naiviSenseTourSteps,
} from '../../../data/naivisense/productTour';
import { GlassDivider } from '../../ui';
import { scrollToNaiviSenseSection } from '../navigation/scrollUtils';
import TourDialog from './TourDialog';
import TourNavigation from './TourNavigation';
import TourProgress from './TourProgress';
import TourStepContent from './TourStepContent';

function persistTourCompletion() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(TOUR_COMPLETION_STORAGE_KEY, 'true');
    }
  } catch {
    // Ignore unavailable or restricted storage cleanly
  }
}

/**
 * Root controller for the interactive NaiviSense Product Tour modal.
 * Starts cleanly at Step 01 whenever launched, prevents invalid indexes,
 * and coordinates focus restoration or handoff to #book-demo.
 */
function NaiviSenseTour({
  isOpen,
  onClose,
  returnFocusRef,
  onNavigateSection = null,
  onCompleted = null,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSteps = naiviSenseTourSteps.length;

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
    }
  }, [isOpen]);

  const handleSelectStep = useCallback(
    (nextIndex) => {
      if (nextIndex < 0 || nextIndex >= totalSteps) return;
      setActiveIndex(nextIndex);
    },
    [totalSteps]
  );

  const handlePrevious = useCallback(() => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  }, [totalSteps]);

  const handleRestart = useCallback(() => {
    setActiveIndex(0);
  }, []);

  const handleFinish = useCallback(() => {
    persistTourCompletion();
    onCompleted?.();
    onClose();
  }, [onClose, onCompleted]);

  const handleBookDemo = useCallback(() => {
    persistTourCompletion();
    onCompleted?.();
    onClose();

    window.requestAnimationFrame(() => {
      if (onNavigateSection) {
        onNavigateSection('book-demo');
      } else {
        scrollToNaiviSenseSection('book-demo', { updateHistory: true });
      }
    });
  }, [onClose, onCompleted, onNavigateSection]);

  const safeIndex = Math.min(Math.max(activeIndex, 0), totalSteps - 1);
  const currentStep = naiviSenseTourSteps[safeIndex];
  const isFinalStep = safeIndex === totalSteps - 1;

  return (
    <TourDialog
      isOpen={isOpen}
      titleId="naivisense-tour-title"
      descriptionId="naivisense-tour-desc"
      title={naiviSenseTourMeta.modalTitle}
      subtitle={naiviSenseTourMeta.modalSubtitle}
      returnFocusRef={returnFocusRef}
      onClose={onClose}
    >
      <div className="sg-tour-body">
        <TourProgress
          steps={naiviSenseTourSteps}
          activeIndex={safeIndex}
          onSelectStep={handleSelectStep}
        />

        <GlassDivider spacing="md" />

        <TourStepContent
          step={currentStep}
          isFinalStep={isFinalStep}
          onBookDemo={handleBookDemo}
          onFinish={handleFinish}
        />
      </div>

      <TourNavigation
        activeIndex={safeIndex}
        totalSteps={totalSteps}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onFinish={handleFinish}
        onRestart={handleRestart}
      />
    </TourDialog>
  );
}

export default NaiviSenseTour;
