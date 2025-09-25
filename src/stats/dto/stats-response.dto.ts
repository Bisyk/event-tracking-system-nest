export interface EventI {
  name: string;
  count: number;
}

export interface StatsResponse {
  projectId: string;
  totalEvents: number;
  events?: EventI[];
}
