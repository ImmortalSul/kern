export interface FontPairing {
  headerFont: string;
  bodyFont: string;
  rationale: string;
  vibe: string;
}

export interface TypoConsultation {
  analysis: string;
  recommendations: FontPairing[];
}
