import { TourStep } from "@/hooks/useTourGuide";

export const IP_ASSISTANT_TOUR: TourStep[] = [
  {
    id: "welcome",
    selector: "[data-tour-welcome]",
    title: "Welcome to IP Assistant",
    description:
      "Choose to register and explore your works, or remix and create new works.",
  },
  {
    id: "register-button",
    selector: "[data-file-input-btn]",
    title: "Register Your Work",
    description:
      "Click here to choose a file from your device to register and protect your intellectual property.",
  },
  {
    id: "remix-button",
    selector: "[data-remix-btn]",
    title: "Create & Remix",
    description: "Create new works or remix existing intellectual properties.",
  },
  {
    id: "chat-input",
    selector: "[data-chat-input]",
    title: "Chat with AI",
    description:
      "Use the chat input to describe your work, ask questions, or provide instructions to the IP Assistant.",
  },
];

export const IP_IMAGINE_TOUR: TourStep[] = [
  {
    id: "imagine-intro",
    selector: ".chat-wrap header h1",
    title: "IP Imagine - Create & Remix",
    description:
      "Generate new images or remix existing works using AI technology.",
  },
  {
    id: "imagine-mode",
    selector: "[data-imagine-mode]",
    title: "Creation Mode",
    description:
      "Switch between Image and Video creation modes based on your needs.",
  },
  {
    id: "imagine-upload",
    selector: "[data-imagine-upload]",
    title: "Upload Assets",
    description:
      "Upload images or remix existing works to use as base for creation.",
  },
  {
    id: "imagine-prompt",
    selector: "[data-imagine-prompt]",
    title: "Describe Your Vision",
    description:
      "Type a detailed description of the image you want to create, including style, mood, and specific elements.",
  },
  {
    id: "imagine-generate",
    selector: "[data-imagine-generate]",
    title: "Generate Image",
    description:
      "Click the button to start generating your image based on your description.",
  },
];

export const IPFI_ASSISTANT_TOUR: TourStep[] = [
  {
    id: "ipfi-intro",
    selector: ".chat-wrap header h1",
    title: "IPFi Assistant",
    description:
      "Coming soon! Financial tools tailored to your intellectual property needs will be available here.",
  },
  {
    id: "ipfi-feature",
    selector: "[data-coming-soon-card]",
    title: "Advanced Financial Features",
    description:
      "IPFi Assistant will help you manage, analyze, and monetize your intellectual property portfolio.",
  },
];
