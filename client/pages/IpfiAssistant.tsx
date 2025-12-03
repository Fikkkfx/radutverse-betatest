import DashboardLayout from "@/components/layout/DashboardLayout";
import ComingSoon from "@/components/common/ComingSoon";
import { TourGuideOverlay } from "@/components/tour/TourGuideOverlay";
import { useTourGuide } from "@/hooks/useTourGuide";
import { IPFI_ASSISTANT_TOUR } from "@/lib/tours";

const IpfiAssistant = () => {
  const tourGuide = useTourGuide("ipfi-assistant", IPFI_ASSISTANT_TOUR);

  return (
    <DashboardLayout title="IPFi Assistant">
      <ComingSoon
        title="IPFi Assistant"
        description="The IPFi Assistant experience is in development. Check back soon for powerful financial tooling tailored to your intellectual property needs."
        data-coming-soon-card
      />

      <TourGuideOverlay
        isActive={tourGuide.isActive}
        currentStep={tourGuide.currentStep}
        elementRect={tourGuide.elementRect}
        currentStepIndex={tourGuide.currentStepIndex}
        totalSteps={tourGuide.totalSteps}
        isLastStep={tourGuide.isLastStep}
        onNext={() => {
          if (tourGuide.isLastStep) {
            tourGuide.completeTour();
          } else {
            tourGuide.nextStep();
          }
        }}
        onSkip={tourGuide.skipTour}
      />
    </DashboardLayout>
  );
};

export default IpfiAssistant;
