/** Versioned messages shared by the API, scheduler, workers and probes. */

export const MONITORING_CONTRACT_VERSION = 1 as const;

export type MonitorKind =
  | "http"
  | "dns"
  | "tcp"
  | "server"
  | "database"
  | "network"
  | "heartbeat"
  | "cloud";

export type CheckOutcome =
  "success" | "failure" | "timeout" | "configuration_error" | "probe_error";

export interface CheckJob {
  schemaVersion: typeof MONITORING_CONTRACT_VERSION;
  jobId: string;
  checkId: string;
  monitorId: string;
  organisationId: string;
  monitorKind: MonitorKind;
  target: string;
  scheduledAt: string;
  timeoutMs: number;
  attempt: number;
  regionId?: string;
}

export interface CheckResult {
  schemaVersion: typeof MONITORING_CONTRACT_VERSION;
  jobId: string;
  checkId: string;
  monitorId: string;
  organisationId: string;
  probeId: string;
  regionId: string;
  startedAt: string;
  completedAt: string;
  outcome: CheckOutcome;
  latencyMs?: number;
  statusCode?: number;
  diagnosticCode?: string;
}

export interface ProbeHeartbeat {
  schemaVersion: typeof MONITORING_CONTRACT_VERSION;
  probeId: string;
  regionId: string;
  observedAt: string;
  version: string;
}

export interface IncidentSignal {
  schemaVersion: typeof MONITORING_CONTRACT_VERSION;
  resultId: string;
  monitorId: string;
  organisationId: string;
  probeId: string;
  regionId: string;
  outcome: CheckOutcome;
  observedAt: string;
}

export function isIsoDateTime(value: string): boolean {
  return Number.isFinite(Date.parse(value)) && value.includes("T");
}

export function isValidTimeout(timeoutMs: number): boolean {
  return (
    Number.isInteger(timeoutMs) && timeoutMs >= 100 && timeoutMs <= 120_000
  );
}
