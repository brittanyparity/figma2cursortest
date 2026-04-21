export type PipelineStage = "lead" | "negotiation" | "closed" | "paid";

export type DealSplit = {
  collaboratorId: string;
  percent: number;
};

export type Deal = {
  id: string;
  name: string;
  brand: string;
  value: number;
  stage: PipelineStage;
  paymentPaid: boolean;
  notes: string;
  splits: DealSplit[];
};

export type Collaborator = {
  id: string;
  name: string;
  role: string;
  email: string;
  initials: string;
};
