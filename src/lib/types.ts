// Memorial data types
export interface ActionButtons {
  sendCondolences?: boolean;
  addTribute?: boolean;
  share?: boolean;
}

export interface ContentItem {
  type: "photo" | "video";
  url?: string;
  caption?: string;
}

export interface ContentSliderSection {
  type: "contentSliderSection";
  order: number;
  title?: string;
  subheading?: string;
  content?: ContentItem[];
}

export interface Tributes {
  date?: string;
  name?: string;
  relationship?: string;
  category?: string;
  preview?: boolean;
  text?: string;
  photo?: string;
}

export interface TributesSection {
  type: "tributesSection";
  order: number;
  title?: string;
  subheading?: string;
  category?: string;
  tributes?: Tributes[];
}

export interface TributesPreviewSection {
  type: "tributesPreviewSection";
  order: number;
  title?: string;
  subheading?: string;
  category?: string;
  tributes?: Tributes[];
}

export interface TextSection {
  type: "textSection";
  order: number;
  title?: string;
  subheading?: string;
  bodyText?: string;
}

export interface TimelineEvent {
  date: string;
  caption?: string;
  photo?: string;
  comments?: { author: string; text: string }[];
}

export interface TimelineSection {
  type: "timelineSection";
  order: number;
  title?: string;
  subheading?: string;
  events?: TimelineEvent[];
}

export interface AlbumPhoto {
  photo?: string;
  caption?: string;
}

export interface AlbumSection {
  type: "albumSection";
  order: number;
  title?: string;
  subheading?: string;
  photos?: AlbumPhoto[];
}

export interface FamilyTreeMember {
  name?: string;
  relationship?: string;
  dob?: string;
  photo?: string;
}

export interface FamilyTreeSection {
  type: "familyTreeSection";
  order: number;
  title?: string;
  subheading?: string;
  members?: FamilyTreeMember[];
}

export type Section =
  | ContentSliderSection
  | TributesSection
  | TributesPreviewSection
  | TextSection
  | TimelineSection
  | AlbumSection
  | FamilyTreeSection;

export interface Memorial {
  actionButtons?: ActionButtons;
  themeId?: string;
  backgroundPhoto?: string;
  profilePhoto?: string;
  memorialHeader?: string;
  fullName?: string;
  fullName2?: string;
  dob?: string;
  dob2?: string;
  dod?: string;
  dod2?: string;
  quote?: string;
  birthLocation?: string;
  deathLocation?: string;
  burialLocation?: string;
  birthLocation2?: string;
  burialLocation2?: string;
  deathLocation2?: string;
  sections?: Section[];
}

export interface MemorialsData {
  [key: string]: Memorial;
}

export interface LoaderData {
  memorial: Memorial;
}
