import { useState, useEffect, useCallback } from "react";

export type TourStep = {
  id: string;
  selector: string;
  title: string;
  description: string;
};

type TourState = {
  currentStepIndex: number;
  isActive: boolean;
  completedTours: Set<string>;
};

export const useTourGuide = (tourId: string, steps: TourStep[]) => {
  const [state, setState] = useState<TourState>(() => {
    try {
      const stored = localStorage.getItem(`tour_${tourId}`);
      const completedTours = stored ? JSON.parse(stored) : [];
      const isCompleted = completedTours.includes(tourId);

      return {
        currentStepIndex: 0,
        isActive: !isCompleted && steps.length > 0,
        completedTours: new Set(completedTours),
      };
    } catch {
      return {
        currentStepIndex: 0,
        isActive: steps.length > 0,
        completedTours: new Set(),
      };
    }
  });

  const [elementRect, setElementRect] = useState<DOMRect | null>(null);

  const currentStep = steps[state.currentStepIndex];

  useEffect(() => {
    if (!state.isActive || !currentStep) return;

    const updateRect = () => {
      const element = document.querySelector(currentStep.selector);
      if (element) {
        setElementRect(element.getBoundingClientRect());
      }
    };

    updateRect();
    const resizeObserver = new ResizeObserver(updateRect);
    const element = document.querySelector(currentStep.selector);
    if (element) {
      resizeObserver.observe(element);
    }

    window.addEventListener("resize", updateRect);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateRect);
    };
  }, [state.isActive, currentStep]);

  const nextStep = useCallback(() => {
    setState((prev) => {
      if (prev.currentStepIndex < steps.length - 1) {
        return {
          ...prev,
          currentStepIndex: prev.currentStepIndex + 1,
        };
      }
      return prev;
    });
  }, [steps.length]);

  const skipTour = useCallback(() => {
    const updatedTours = new Set(state.completedTours);
    updatedTours.add(tourId);
    try {
      localStorage.setItem(
        `tour_${tourId}`,
        JSON.stringify(Array.from(updatedTours)),
      );
    } catch {
      // Fallback if localStorage is not available
    }
    setState((prev) => ({
      ...prev,
      isActive: false,
    }));
  }, [tourId, state.completedTours]);

  const completeTour = useCallback(() => {
    const updatedTours = new Set(state.completedTours);
    updatedTours.add(tourId);
    try {
      localStorage.setItem(
        `tour_${tourId}`,
        JSON.stringify(Array.from(updatedTours)),
      );
    } catch {
      // Fallback if localStorage is not available
    }
    setState((prev) => ({
      ...prev,
      isActive: false,
    }));
  }, [tourId, state.completedTours]);

  const resetTour = useCallback(() => {
    const updatedTours = new Set(state.completedTours);
    updatedTours.delete(tourId);
    try {
      localStorage.setItem(
        `tour_${tourId}`,
        JSON.stringify(Array.from(updatedTours)),
      );
    } catch {
      // Fallback if localStorage is not available
    }
    setState({
      currentStepIndex: 0,
      isActive: steps.length > 0,
      completedTours: updatedTours,
    });
  }, [tourId, state.completedTours, steps.length]);

  return {
    isActive: state.isActive,
    currentStep,
    currentStepIndex: state.currentStepIndex,
    totalSteps: steps.length,
    elementRect,
    nextStep,
    skipTour,
    completeTour,
    resetTour,
    isLastStep: state.currentStepIndex === steps.length - 1,
  };
};
