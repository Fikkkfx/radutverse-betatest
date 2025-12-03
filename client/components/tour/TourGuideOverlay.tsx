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

  const getTooltipPosition = (): { top: string; left: string } => {
    const { top, left, width, height } = elementRect;
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const tooltipWidth = 320;
    const tooltipHeight = 220;
    const padding = 16;

    // Check if there's space below
    if (top + height + tooltipHeight + padding < viewportHeight) {
      return {
        top: `${top + height + padding}px`,
        left: `${Math.max(padding, Math.min(left + width / 2 - tooltipWidth / 2, viewportWidth - tooltipWidth - padding))}px`,
      };
    }

    // Check if there's space above
    if (top - tooltipHeight - padding > 0) {
      return {
        top: `${top - tooltipHeight - padding}px`,
        left: `${Math.max(padding, Math.min(left + width / 2 - tooltipWidth / 2, viewportWidth - tooltipWidth - padding))}px`,
      };
    }

    // Check if there's space to the right
    if (left + width + tooltipWidth + padding < viewportWidth) {
      return {
        top: `${Math.max(padding, Math.min(top + height / 2 - tooltipHeight / 2, viewportHeight - tooltipHeight - padding))}px`,
        left: `${left + width + padding}px`,
      };
    }

    // Check if there's space to the left
    if (left - tooltipWidth - padding > 0) {
      return {
        top: `${Math.max(padding, Math.min(top + height / 2 - tooltipHeight / 2, viewportHeight - tooltipHeight - padding))}px`,
        left: `${left - tooltipWidth - padding}px`,
      };
    }

    // Default: position below or use smaller tooltip on mobile
    return {
      top: `${Math.min(top + height + padding, viewportHeight - tooltipHeight - padding)}px`,
      left: `${Math.max(padding, Math.min(left + width / 2 - tooltipWidth / 2, viewportWidth - tooltipWidth - padding))}px`,
    };
  };

  const tooltipPosition = getTooltipPosition();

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
          className="absolute inset-0 bg-black/50 backdrop-blur-sm pointer-events-auto"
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
            top: tooltipPosition.top,
            left: tooltipPosition.left,
            width: "clamp(280px, 90vw, 360px)",
          }}
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <motion.div
            className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-[#FF4DA6]/40 rounded-xl p-4 shadow-2xl backdrop-blur-md"
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Step counter */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#FF4DA6]/20 border border-[#FF4DA6]/50">
                  <span className="text-xs font-bold text-[#FF4DA6]">
                    {currentStepIndex + 1}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#FF4DA6]/70 uppercase tracking-wide">
                  Step {currentStepIndex + 1} of {totalSteps}
                </div>
              </div>
              <button
                onClick={onSkip}
                className="text-slate-400 hover:text-slate-200 hover:bg-white/10 rounded-md p-1 transition-colors"
                aria-label="Skip tour"
              >
                <X size={16} />
              </button>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-[#FF4DA6]/20 via-[#FF4DA6]/50 to-[#FF4DA6]/20 mb-3" />

            {/* Title */}
            <h3 className="text-white font-semibold text-sm mb-2">
              {currentStep.title}
            </h3>

            {/* Description */}
            <p className="text-slate-300 text-xs mb-4 leading-relaxed">
              {currentStep.description}
            </p>

            {/* Buttons */}
            <div className="flex items-center justify-between gap-2 pt-2">
              <button
                onClick={onSkip}
                className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
              >
                Skip Tour
              </button>
              <button
                onClick={onNext}
                className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-[#FF4DA6] to-[#ff77c2] hover:from-[#FF4DA6]/90 hover:to-[#ff77c2]/90 text-white rounded-lg font-semibold transition-all duration-200 text-xs shadow-lg shadow-[#FF4DA6]/25 hover:shadow-[#FF4DA6]/40"
              >
                {isLastStep ? (
                  <>
                    <span>Done</span>
                    <span className="text-sm">✓</span>
                  </>
                ) : (
                  <>
                    <span>Next</span>
                    <ChevronRight size={14} />
                  </>
                )}
              </button>
            </div>

            {/* Progress bar */}
            <div className="mt-3 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#FF4DA6] to-[#ff77c2]"
                initial={{ width: 0 }}
                animate={{
                  width: `${((currentStepIndex + 1) / totalSteps) * 100}%`,
                }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
