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

export const SETTINGS_TOUR: TourStep[] = [
  {
    id: "settings-intro",
    selector: "[data-settings-title]",
    title: "Settings Page",
    description:
      "Manage your application preferences and integrations in one place.",
  },
  {
    id: "settings-sections",
    selector: "[data-settings-nav]",
    title: "Settings Sections",
    description:
      "Navigate through different setting categories: General, Notifications, Privacy, and Integrations.",
  },
  {
    id: "settings-general",
    selector: "[data-settings-general]",
    title: "General Settings",
    description: "Configure interface behavior, language, and timezone settings.",
  },
  {
    id: "settings-integrations",
    selector: "[data-settings-integrations]",
    title: "Integrations",
    description:
      "Connect your account with external services for enhanced functionality.",
  },
];

export const HISTORY_TOUR: TourStep[] = [
  {
    id: "history-intro",
    selector: ".chat-wrap header h1",
    title: "Chat History",
    description:
      "View all your previous conversations and quickly access past sessions.",
  },
  {
    id: "history-search",
    selector: "[data-history-search]",
    title: "Search History",
    description:
      "Use the search bar to find specific conversations by title or content.",
  },
  {
    id: "history-sessions",
    selector: "[data-history-sessions]",
    title: "Your Sessions",
    description:
      "Click on any session to view the messages and details of that conversation.",
  },
  {
    id: "history-actions",
    selector: "[data-history-actions]",
    title: "Session Actions",
    description:
      "Delete individual sessions or clear all history using the action buttons.",
  },
];

export const PORTFOLIO_TOUR: TourStep[] = [
  {
    id: "portfolio-intro",
    selector: "[data-portfolio-title]",
    title: "My Portfolio",
    description:
      "View all your registered intellectual properties and manage your IP assets.",
  },
  {
    id: "portfolio-wallet",
    selector: "[data-portfolio-wallet]",
    title: "Wallet Connection",
    description:
      "Connect your wallet to view your IP assets and manage your portfolio.",
  },
  {
    id: "portfolio-balance",
    selector: "[data-portfolio-balance]",
    title: "Account Balance",
    description: "Your current balance and token information is displayed here.",
  },
  {
    id: "portfolio-assets",
    selector: "[data-portfolio-assets]",
    title: "Your IP Assets",
    description:
      "View all your registered works and IP assets. Click on any asset to see more details or remix it.",
  },
];

export const IP_IMAGINE_TOUR: TourStep[] = [
  {
    id: "imagine-intro",
    selector: "[data-imagine-title]",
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

export const IP_IMAGINE_RESULT_TOUR: TourStep[] = [
  {
    id: "result-intro",
    selector: "[data-result-title]",
    title: "Generation Results",
    description:
      "View and manage your generated images, apply tools, and register your creations.",
  },
  {
    id: "result-preview",
    selector: "[data-result-preview]",
    title: "Generated Image",
    description:
      "Your AI-generated image is displayed here. You can view and interact with the result.",
  },
  {
    id: "result-tools",
    selector: "[data-result-tools]",
    title: "Result Tools",
    description:
      "Use available tools to enhance, upscale, or process your generated image.",
  },
  {
    id: "result-regenerate",
    selector: "[data-result-regenerate]",
    title: "Regenerate",
    description:
      "Modify your prompt and regenerate the image to get different variations.",
  },
  {
    id: "result-register",
    selector: "[data-result-register]",
    title: "Register Your Creation",
    description:
      "Register your generated image as an intellectual property to protect it.",
  },
];
