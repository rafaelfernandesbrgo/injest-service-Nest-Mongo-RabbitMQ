export interface EventMessage {
  patientId: string;
  type: string;
  data: Record<string, any>;
  ts: Date;
  idempotencyKey: string;
}

export interface EventProcessedResponse {
  processed: boolean;
  eventId?: string;
  ts: string;
}
