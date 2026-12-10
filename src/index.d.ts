export interface Input {
  offerId: string;
  requestId: string;
  requestedOfferId: string;
  provider: string;
  consumer: string;
  offeredKind: "storage" | "compute" | "bandwidth" | "research" | "service";
  requestedKind: "storage" | "compute" | "bandwidth" | "research" | "service";
  offeredUnits: number;
  requestedUnits: number;
  offerValidUntil: number;
  now: number;
}
export type Preview = { ok: true; mode: 'preview'; result: Readonly<Record<string, unknown>> } | { ok: false; mode: 'preview'; reason: string };
export function preview(input: Input): Preview;
