export type Lang = "pt" | "en";
export type Theme = "dark" | "light";
export type CategoryId = "all" | "branding" | "campaigns" | "web" | "artdirection";

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface LocalizedList {
  pt: string[];
  en: string[];
}

export interface MetricItem {
  value: string;
  label: LocalizedText;
  detail?: string;
}

export interface ProfileInfo {
  name: string;
  monogram: string;
  role: LocalizedText;
  location: string;
  remote: LocalizedText;
  phone: string;
  whatsappUrl: string;
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  behanceUrl: string;
  behanceLabel: string;
  avatar: string;
  summary: LocalizedText;
  metrics: MetricItem[];
}

export interface CategoryOption {
  id: CategoryId;
  label: LocalizedText;
}

export interface GalleryItem {
  type: "image";
  url: string;
  caption: LocalizedText;
  isGif?: boolean;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  year: string;
  publishedDate: LocalizedText;
  categories: Exclude<CategoryId, "all">[];
  featured: boolean;
  accent: string;
  palette: string[];
  cover: string;
  behanceUrl: string;
  clientOrAgency: LocalizedText;
  collaborators: string[];
  stats: {
    views: number;
    appreciations: number;
  };
  tools: string[];
  fields: string[];
  vimeoUrl?: string;
  videoEmbed?: string;
  tagline: LocalizedText;
  briefing: LocalizedText;
  solution: LocalizedText;
  deliverables: LocalizedList;
  gallery: GalleryItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  current: boolean;
  focusTag: LocalizedText;
  bullets: LocalizedList;
  relatedProjects: string[];
}

export interface EducationInfo {
  degree: LocalizedText;
  institution: string;
  period: string;
}

export interface LanguageItem {
  name: LocalizedText;
  level: LocalizedText;
}

export interface ToolItem {
  id: string;
  name: string;
  filterMatch: string | null;
  tag: LocalizedText;
}

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
  outputs: LocalizedList;
  sampleProjectIds: string[];
}

export interface BriefOption {
  id: string;
  label: LocalizedText;
}

export type I18nStrings = {
  navProjects: string;
  navProcess: string;
  navTimeline: string;
  navContact: string;
  navCv: string;
  availability: string;
  heroHeadlinePre: string;
  heroHeadlineItalic: string;
  heroHeadlinePost: string;
  heroExplore: string;
  heroCv: string;
  heroBehance: string;
  deckLabel: string;
  deckOpen: string;
  projectsEyebrow: string;
  projectsTitle: string;
  projectsSubtitle: string;
  viewGrid: string;
  viewIndex: string;
  clearToolFilter: string;
  processEyebrow: string;
  processTitle: string;
  processSubtitle: string;
  toolsTitle: string;
  toolsHint: string;
  skillsTitle: string;
  timelineEyebrow: string;
  timelineTitle: string;
  timelineSubtitle: string;
  relatedLabel: string;
  educationLabel: string;
  languagesLabel: string;
  openCvButton: string;
  contactEyebrow: string;
  contactTitle: string;
  contactSubtitle: string;
  copyBtn: string;
  briefTitle: string;
  briefTypeLabel: string;
  briefNameLabel: string;
  briefNamePlaceholder: string;
  briefNotesLabel: string;
  briefNotesPlaceholder: string;
  briefWhatsapp: string;
  briefEmail: string;
  modalOverview: string;
  modalBriefing: string;
  modalSolution: string;
  modalPalette: string;
  modalDeliverables: string;
  modalTools: string;
  modalCollaborators: string;
  modalGallery: string;
  modalVideoLabel: string;
  modalVimeoBtn: string;
  modalBehanceBtn: string;
  modalFullPageBtn: string;
  modalPrev: string;
  modalNext: string;
  cvTitle: string;
  cvPrint: string;
  cvClose: string;
  footerTop: string;
  copiedToast: string;
  indexTitleCol: string;
  indexClientCol: string;
  indexToolsCol: string;
  indexYearCol: string;
  backToPortfolio: string;
};

export interface PortfolioData {
  profile: ProfileInfo;
  categories: CategoryOption[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationInfo;
  languages: LanguageItem[];
  skills: LocalizedList;
  tools: ToolItem[];
  processSteps: ProcessStep[];
  briefOptions: BriefOption[];
  i18n: Record<Lang, I18nStrings>;
}
