export enum Segment {
  PEOPLE = 'PEOPLE',
  COMPANIES = 'COMPANIES'
}

export interface MethodologyStep {
  level: number;
  title: string;
  description: string;
}

export interface DiagnosticResult {
  level: string;
  insight: string;
  recommendation: string;
}