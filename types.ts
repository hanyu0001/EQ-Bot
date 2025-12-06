export enum Scenario {
  WORKPLACE = '职场',
  DATING = '恋爱',
  RELATIVES = '亲戚',
  STRANGER = '陌生人',
  FRIEND = '朋友',
  OTHER = '其他'
}

export interface GenerationRequest {
  inputText: string;
  scenario: Scenario;
}

export interface GenerationState {
  isLoading: boolean;
  result: string | null;
  error: string | null;
}
