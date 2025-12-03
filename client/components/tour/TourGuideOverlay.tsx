import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, X } from "lucide-react";

type TourGuideOverlayProps = {
  isActive: boolean;
  currentStep: {
    id: string;
    title: string;
    description: string;
  } | null;
  elementRect: DOMRect | null;
  currentStepIndex: number;
  totalSteps: number;
  isLastStep: boolean;
  onNext: () => void;
  onSkip: () => void;
};

export const TourGuideOverlay = ({
  isActive,
  currentStep,
  elementRect,
  currentStepIndex,
  totalSteps,
  isLastStep,
  onNext,
  onSkip,
}: TourGuideOverlayProps) => {
  if (!isActive || !currentStep || !elementRect) return null;

  const getArrowPosition = (): { top: string; left: string } => {
    const { top, left, width, height } = elementRect;
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;

    // Check if there's space below
    if (top + height + 200 < viewportHeight) {
      return {
        top: `${top + height + 20}px`,
        left: `${left + width / 2 - 100}px`,
      };
    }

    // Check if there's space above
    if (top - 200 > 0) {
      return {
        top: `${top - 180}px`,
        left: `${left + width / 2 - 100}px`,
      };
    }

    // Check if there's space to the right
    if (left + width + 300 < viewportWidth) {
      return {
        top: `${top + height / 2 - 100}px`,
        left: `${left + width + 20}px`,
      };
    }

    // Default to below
    return {
      top: `${top + height + 20}px`,
      left: `${left + width / 2 - 100}px`,
    };
  };

  const arrowPosition = getArrowPosition();

  return (
    <AnimatePresence>
      <motion.div
        key="tour-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 pointer-events-none z-50"
      >
        {/* Dark overlay */}
        <motion.div
          className="absolute inset-0 bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onSkip}
        />

        {/* Highlight box with animation */}
        <motion.div
          className="absolute border-2 border-[#FF4DA6] rounded-lg pointer-events-none"
          style={{
            left: `${elementRect.left - 8}px`,
            top: `${elementRect.top - 8}px`,
            width: `${elementRect.width + 16}px`,
            height: `${elementRect.height + 16}px`,
          }}
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(255, 77, 166, 0.7)",
              "0 0 0 20px rgba(255, 77, 166, 0)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />

        {/* Tooltip */}
        <motion.div
          className="absolute pointer-events-auto"
          style={{
            top: arrowPosition.top,
            left: arrowPosition.left,
            width: "320px",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className="bg-gradient-to-br from-slate-900 to-slate-800 border border-[#FF4DA6]/30 rounded-lg p-4 shadow-xl"
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Step counter */}
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-semibold text-[#FF4DA6] uppercase tracking-wide">
                {currentStepIndex + 1} of {totalSteps}
              </div>
              <button
                onClick={onSkip}
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Skip tour"
              >
                <X size={16} />
              </button>
            </div>

            {/* Title */}
            <h3 className="text-white font-semibold text-sm mb-1">
              {currentStep.title}
            </h3>

            {/* Description */}
            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
              {currentStep.description}
            </p>

            {/* Buttons */}
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={onSkip}
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Skip
              </button>
              <button
                onClick={onNext}
                className="flex items-center gap-2 px-4 py-2 bg-[#FF4DA6] hover:bg-[#FF4DA6]/90 text-white rounded-lg font-semibold transition-all duration-200 text-sm"
              >
                {isLastStep ? "Done" : "Next"}
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
