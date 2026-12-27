export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
  /** Paragraphs shown after the list, for example a worked example. */
  closing?: string[];
  /**
   * Statements that could not be verified from the application or its documentation, or that need a legal decision.
   * Shown as "owner review" notes while the documents are drafts (see shared/constants/legal.ts).
   */
  review?: string[];
  /** Show the support contact options under this section. */
  showContact?: boolean;
}

export interface LegalDocument {
  title: string;
  lead: string;
  sections: LegalSection[];
}

export interface LegalContent {
  draftBanner: string;
  draftVersion: string;
  reviewBadge: string;
  reviewIntro: string;
  contents: string;
  privacy: LegalDocument;
  terms: LegalDocument;
}
