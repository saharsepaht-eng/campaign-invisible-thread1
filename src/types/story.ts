export type PersonId = 'maryam' | 'zahra' | 'nahid';
export type ChoiceStage = 'first' | 'second' | 'third';
export type ChoiceState = Partial<Record<`${PersonId}_${ChoiceStage}`, string>>;
export type ReflectionState = Record<string, string>;
export type ChallengeState = Record<string, boolean>;

export interface CampaignState {
  version: 2;
  choices: ChoiceState;
  reflections: ReflectionState;
  challenge: ChallengeState;
}

export interface StationLink {
  id: string;
  label: string;
  href: `#${string}`;
}
