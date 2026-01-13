import type { Scenario } from "./index";
import type { Node, Edge } from "reactflow";

const nodes: Node[] = [
  {
    id: "request",
    type: "browserNode",
    position: { x: 50, y: 220 },
    data: { label: "Browser", sublabel: "Initial Request" },
  },
  {
    id: "server",
    type: "serverNode",
    position: { x: 280, y: 120 },
    data: { label: "Server Component", sublabel: "Runs on Server" },
  },
  {
    id: "db",
    type: "databaseNode",
    position: { x: 520, y: 120 },
    data: { label: "Database", sublabel: "Secure Access" },
  },
  {
    id: "html",
    type: "dataNode",
    position: { x: 280, y: 270 },
    data: { label: "HTML", sublabel: "Static Content" },
  },
  {
    id: "client",
    type: "clientNode",
    position: { x: 520, y: 270 },
    data: { label: "Client Component", sublabel: "'use client'" },
  },
  {
    id: "hydrate",
    type: "actionNode",
    position: { x: 520, y: 400 },
    data: { label: "Hydration", sublabel: "Add Interactivity" },
  },
  {
    id: "state",
    type: "clientNode",
    position: { x: 280, y: 400 },
    data: { label: "useState", sublabel: "Client State" },
  },
  {
    id: "interactive",
    type: "browserNode",
    position: { x: 400, y: 530 },
    data: { label: "Interactive UI", sublabel: "Fully Functional" },
  },
];

const edges: Edge[] = [
  { id: "e1", source: "request", target: "server", label: "request" },
  { id: "e2", source: "server", target: "db", label: "query" },
  { id: "e3", source: "db", target: "server", label: "data" },
  { id: "e4", source: "server", target: "html", label: "render" },
  { id: "e5", source: "html", target: "client", label: "includes" },
  { id: "e6", source: "client", target: "hydrate", label: "loads JS" },
  { id: "e7", source: "hydrate", target: "state", label: "initializes" },
  { id: "e8", source: "state", target: "interactive", label: "enables" },
  { id: "e9", source: "hydrate", target: "interactive", label: "attaches" },
];

export const serverClientScenario: Scenario = {
  id: "serverClient",
  title: "Server vs Client",
  description: "When code runs on server versus client, and why it matters",
  icon: "⚡",
  nodes,
  edges,
  steps: [
    {
      title: "Browser Makes Request",
      description: "User navigates to a page. The browser sends an HTTP request to the server to load the page.",
      codeLines: [1, 2],
    },
    {
      title: "Server Component Executes",
      description: "Server Components run ONLY on the server. They can access databases, secrets, and server-only code safely.",
      codeLines: [4, 5, 6, 7],
    },
    {
      title: "Database Accessed Securely",
      description: "Server Components can directly query databases. Credentials never reach the browser - maximum security.",
      codeLines: [8, 9],
    },
    {
      title: "Data Retrieved",
      description: "The database returns the requested data to the server component. All of this happens on the server.",
      codeLines: [10, 11],
    },
    {
      title: "HTML Generated",
      description: "The Server Component renders to HTML. This is sent to the browser as static, fast-loading content.",
      codeLines: [12, 13, 14, 15],
    },
    {
      title: "Client Component Placeholder",
      description: "Client Components are initially rendered as HTML placeholders. The JavaScript for them is bundled separately.",
      codeLines: [17, 18, 19],
    },
    {
      title: "Hydration Begins",
      description: "React 'hydrates' the page - it loads the JavaScript and attaches event handlers to the static HTML.",
      codeLines: [21, 22, 23],
    },
    {
      title: "State Initialized",
      description: "useState and other hooks are initialized. The component is now fully interactive with local state.",
      codeLines: [24, 25, 26],
    },
    {
      title: "UI Fully Interactive",
      description: "Event handlers are attached. The user can now click buttons, type in inputs, and trigger client-side updates.",
      codeLines: [27, 28, 29, 30],
    },
  ],
  stepNodeMap: {
    0: ["request"],
    1: ["server"],
    2: ["db"],
    3: ["db", "server"],
    4: ["html"],
    5: ["client"],
    6: ["hydrate"],
    7: ["state"],
    8: ["interactive"],
  },
  stepEdgeMap: {
    0: ["e1"],
    1: ["e2"],
    2: [],
    3: ["e3"],
    4: ["e4"],
    5: ["e5"],
    6: ["e6"],
    7: ["e7"],
    8: ["e8", "e9"],
  },
  code: `// Server Component (default in app/)
// Runs ONLY on the server - secure!

export default async function Page() {
  // ✅ Can access database directly
  const data = await db.query(
    'SELECT * FROM users'
  );
  
  // ✅ Secrets stay on server
  const apiKey = process.env.SECRET_KEY;
  
  return (
    <main>
      <h1>Users</h1>
      {/* Client Component embedded */}
      <Counter initialCount={data.length} />
    </main>
  );
}

// Client Component
// Runs in the browser - interactive!
'use client';

import { useState } from 'react';

export function Counter({ initialCount }) {
  // ✅ useState works here
  const [count, setCount] = useState(initialCount);
  
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}`,
};
