import type { Scenario } from "./index";
import type { Node, Edge } from "reactflow";

const nodes: Node[] = [
  {
    id: "browser",
    type: "browserNode",
    position: { x: 50, y: 200 },
    data: { label: "Browser", sublabel: "User Request" },
  },
  {
    id: "page",
    type: "serverNode",
    position: { x: 250, y: 200 },
    data: { label: "Page Component", sublabel: "Server Component" },
  },
  {
    id: "fetch",
    type: "actionNode",
    position: { x: 450, y: 200 },
    data: { label: "fetch()", sublabel: "HTTP Request" },
  },
  {
    id: "api",
    type: "apiNode",
    position: { x: 650, y: 200 },
    data: { label: "API Route", sublabel: "/api/data" },
  },
  {
    id: "database",
    type: "databaseNode",
    position: { x: 850, y: 200 },
    data: { label: "Database", sublabel: "PostgreSQL" },
  },
  {
    id: "json",
    type: "dataNode",
    position: { x: 650, y: 350 },
    data: { label: "JSON Response", sublabel: "{ data: [...] }" },
  },
  {
    id: "render",
    type: "actionNode",
    position: { x: 250, y: 350 },
    data: { label: "Render HTML", sublabel: "Server-side" },
  },
  {
    id: "display",
    type: "browserNode",
    position: { x: 50, y: 350 },
    data: { label: "Browser", sublabel: "Display UI" },
  },
];

const edges: Edge[] = [
  { id: "e1", source: "browser", target: "page", label: "request" },
  { id: "e2", source: "page", target: "fetch", label: "calls" },
  { id: "e3", source: "fetch", target: "api", label: "HTTP GET" },
  { id: "e4", source: "api", target: "database", label: "query" },
  { id: "e5", source: "database", target: "api", label: "results" },
  { id: "e6", source: "api", target: "json", label: "returns" },
  { id: "e7", source: "json", target: "render", label: "data" },
  { id: "e8", source: "render", target: "display", label: "HTML" },
];

export const apiFlowScenario: Scenario = {
  id: "apiFlow",
  title: "API Data Fetching",
  description: "How data flows from database to browser through API routes",
  icon: "🔄",
  nodes,
  edges,
  steps: [
    {
      title: "User Requests Page",
      description: "The browser sends a request to load the page. This triggers the server to start rendering the page component.",
      codeLines: [1, 2, 3],
    },
    {
      title: "Server Component Executes",
      description: "The page component runs on the server. It's a Server Component, so it can directly call async functions and fetch data.",
      codeLines: [5, 6, 7],
    },
    {
      title: "fetch() Called",
      description: "The component calls fetch() to request data from an API endpoint. This happens on the server, not in the browser.",
      codeLines: [8, 9, 10],
    },
    {
      title: "API Route Processes Request",
      description: "The API route handler receives the request. It runs server-side code to process the request.",
      codeLines: [14, 15, 16],
    },
    {
      title: "Database Query Executed",
      description: "The API route queries the database to retrieve the requested data. This is secure server-side code.",
      codeLines: [17, 18, 19],
    },
    {
      title: "Database Returns Data",
      description: "The database returns the query results back to the API route handler.",
      codeLines: [20, 21],
    },
    {
      title: "JSON Response Sent",
      description: "The API route formats the data as JSON and returns it as the HTTP response.",
      codeLines: [22, 23, 24],
    },
    {
      title: "Component Receives Data",
      description: "The fetch() call completes and the component receives the JSON data. The component can now use this data.",
      codeLines: [11, 12],
    },
    {
      title: "HTML Rendered",
      description: "The server component renders the final HTML using the fetched data. This is server-side rendering (SSR).",
      codeLines: [26, 27, 28, 29],
    },
    {
      title: "Browser Displays UI",
      description: "The fully-rendered HTML is sent to the browser, which displays the complete UI to the user. Fast initial load!",
      codeLines: [30, 31, 32],
    },
  ],
  stepNodeMap: {
    0: ["browser"],
    1: ["page"],
    2: ["fetch"],
    3: ["api"],
    4: ["database"],
    5: ["database", "api"],
    6: ["json"],
    7: ["page", "json"],
    8: ["render"],
    9: ["display"],
  },
  stepEdgeMap: {
    0: ["e1"],
    1: ["e2"],
    2: ["e3"],
    3: ["e4"],
    4: [],
    5: ["e5"],
    6: ["e6"],
    7: ["e7"],
    8: [],
    9: ["e8"],
  },
  code: `// app/page.tsx
export default async function Page() {
  // This runs on the server!
  
  // Fetch data from API route
  const response = await fetch(
    '/api/data',
    { cache: 'no-store' }
  );
  
  const data = await response.json();
  
  // Render with the data
  return (
    <main>
      {data.items.map(item => (
        <Card key={item.id}>
          {item.title}
        </Card>
      ))}
    </main>
  );
}

// app/api/data/route.ts
export async function GET() {
  // Query database
  const items = await db.query(
    'SELECT * FROM items'
  );
  
  // Return JSON response
  return Response.json({ items });
}`,
};
