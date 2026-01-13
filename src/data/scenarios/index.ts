import { apiFlowScenario } from "./apiFlow";
import { importExportScenario } from "./importExport";
import { serverClientScenario } from "./serverClient";
import type { Node, Edge } from "reactflow";

export interface FlowStep {
  title: string;
  description: string;
  codeLines: number[];
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  icon: string;
  nodes: Node[];
  edges: Edge[];
  steps: FlowStep[];
  stepNodeMap: Record<number, string[]>;
  stepEdgeMap: Record<number, string[]>;
  code: string;
}

export type ScenarioKey = "apiFlow" | "importExport" | "serverClient";

export const scenarios: Record<ScenarioKey, Scenario> = {
  apiFlow: apiFlowScenario,
  importExport: importExportScenario,
  serverClient: serverClientScenario,
};

export const scenarioList: { key: ScenarioKey; title: string; description: string; icon: string }[] = [
  {
    key: "apiFlow",
    title: apiFlowScenario.title,
    description: apiFlowScenario.description,
    icon: apiFlowScenario.icon,
  },
  {
    key: "importExport",
    title: importExportScenario.title,
    description: importExportScenario.description,
    icon: importExportScenario.icon,
  },
  {
    key: "serverClient",
    title: serverClientScenario.title,
    description: serverClientScenario.description,
    icon: serverClientScenario.icon,
  },
];
