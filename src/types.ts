export interface RippleEffect {
  domain: string;
  impact: string;
  order: 'first' | 'second' | 'third';
}

export interface Scenario {
  title: string;
  description: string;
  likelihood: 'Low' | 'Medium' | 'High';
  tags: string[];
}

export interface RippleReport {
  prompt: string;
  summary: string;
  immediateImpacts: RippleEffect[];
  rippleEffects: RippleEffect[];
  scenarios: Scenario[];
}

export interface Session {
  id: string;
  timestamp: number;
  report: RippleReport;
}
