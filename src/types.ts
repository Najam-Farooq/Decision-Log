export type DecisionStatus = 'active' | 'superseded' | 'deprecated';

export interface Decision {
  id: string;
  title: string;
  context: string;      // why the decision was needed
  decision: string;     // what was decided
  rationale: string;    // why this option was chosen
  consequences: string; // trade-offs / implications
  status: DecisionStatus;
  date: string;         // ISO date string
  tags: string[];
  author: string;
}
