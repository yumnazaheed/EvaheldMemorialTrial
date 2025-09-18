// Memorial data types
export interface ActionButtons {
  sendCondolences: boolean;
  share: boolean;
}

export interface ContentItem {
  type: "photo" | "video";
  url: string;
}

export interface ContentSliderSection {
  type: "contentSliderSection";
  content: ContentItem[];
}

export interface Tribute {
  name: string;
  relationship: string;
  text: string;
  photo: string;
}

export interface TributesPreviewSection {
  type: "tributesPreviewSection";
  category: string;
  tributes: Tribute[];
}

export interface TextSection {
  type: "textSection";
  title: string;
  subheading: string;
  bodyText: string;
}

export interface TimelineEvent {
  date: string;
  event: string;
  photo: string;
}

export interface TimelineSection {
  type: "timelineSection";
  title: string;
  events: TimelineEvent[];
}

export interface AlbumPhoto {
  photo: string;
  caption: string;
}

export interface AlbumSection {
  type: "albumSection";
  title: string;
  photos: AlbumPhoto[];
}

export interface FamilyTreeMember {
  name: string;
  relationship: string;
  dob: string;
  photo: string;
}

export interface FamilyTreeSection {
  type: "familyTreeSection";
  title: string;
  members: FamilyTreeMember[];
}

export type Section =
  | ContentSliderSection
  | TributesPreviewSection
  | TextSection
  | TimelineSection
  | AlbumSection
  | FamilyTreeSection;

export interface Memorial {
  actionButtons: ActionButtons;
  colorTheme: string;
  backgroundPhoto: string;
  profilePhoto: string;
  memorialHeader: string;
  fullName: string;
  dob: string;
  dod: string;
  quote: string;
  birthLocation: string;
  burialLocation: string;
  deathLocation: string;
  sections: Section[];
}

export interface MemorialsData {
  [key: string]: Memorial;
}

export interface LoaderData {
  memorial: Memorial;
}
