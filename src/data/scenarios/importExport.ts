import type { Scenario } from "./index";
import type { Node, Edge } from "reactflow";

const nodes: Node[] = [
  {
    id: "entry",
    type: "serverNode",
    position: { x: 50, y: 200 },
    data: { label: "page.tsx", sublabel: "Entry Point" },
  },
  {
    id: "import1",
    type: "actionNode",
    position: { x: 250, y: 100 },
    data: { label: "import", sublabel: "Header" },
  },
  {
    id: "import2",
    type: "actionNode",
    position: { x: 250, y: 200 },
    data: { label: "import", sublabel: "ProductList" },
  },
  {
    id: "import3",
    type: "actionNode",
    position: { x: 250, y: 300 },
    data: { label: "import", sublabel: "Footer" },
  },
  {
    id: "header",
    type: "clientNode",
    position: { x: 480, y: 100 },
    data: { label: "Header.tsx", sublabel: "Component" },
  },
  {
    id: "productlist",
    type: "serverNode",
    position: { x: 480, y: 200 },
    data: { label: "ProductList.tsx", sublabel: "Component" },
  },
  {
    id: "footer",
    type: "clientNode",
    position: { x: 480, y: 300 },
    data: { label: "Footer.tsx", sublabel: "Component" },
  },
  {
    id: "productcard",
    type: "clientNode",
    position: { x: 720, y: 200 },
    data: { label: "ProductCard.tsx", sublabel: "Child Component" },
  },
  {
    id: "composed",
    type: "browserNode",
    position: { x: 480, y: 420 },
    data: { label: "Composed Page", sublabel: "Final Render" },
  },
];

const edges: Edge[] = [
  { id: "e1", source: "entry", target: "import1", label: "import" },
  { id: "e2", source: "entry", target: "import2", label: "import" },
  { id: "e3", source: "entry", target: "import3", label: "import" },
  { id: "e4", source: "import1", target: "header", label: "loads" },
  { id: "e5", source: "import2", target: "productlist", label: "loads" },
  { id: "e6", source: "import3", target: "footer", label: "loads" },
  { id: "e7", source: "productlist", target: "productcard", label: "import" },
  { id: "e8", source: "header", target: "composed", label: "renders" },
  { id: "e9", source: "productlist", target: "composed", label: "renders" },
  { id: "e10", source: "footer", target: "composed", label: "renders" },
];

export const importExportScenario: Scenario = {
  id: "importExport",
  title: "Import / Export Flow",
  description: "How modules connect and components compose together",
  icon: "📦",
  nodes,
  edges,
  steps: [
    {
      title: "Entry Point Loads",
      description: "The page.tsx file is the entry point. The bundler starts here and follows all import statements.",
      codeLines: [1, 2],
    },
    {
      title: "Import Statements Execute",
      description: "JavaScript reads the import statements at the top of the file. Each import tells the bundler to load another module.",
      codeLines: [3, 4, 5],
    },
    {
      title: "Header Module Loaded",
      description: "The Header component is imported. It's a client component (has interactivity), marked with 'use client'.",
      codeLines: [3, 10, 11, 12],
    },
    {
      title: "ProductList Module Loaded",
      description: "The ProductList is a server component. It can fetch data directly and passes props to its children.",
      codeLines: [4, 14, 15, 16],
    },
    {
      title: "Nested Import Resolved",
      description: "ProductList imports ProductCard. The bundler follows this dependency and loads the child component.",
      codeLines: [17, 18, 22, 23, 24],
    },
    {
      title: "Footer Module Loaded",
      description: "The Footer component is loaded. All imports are now resolved and the module tree is complete.",
      codeLines: [5, 26, 27, 28],
    },
    {
      title: "Props Flow Down",
      description: "Parent components pass data to children via props. This is one-way data flow: parent → child.",
      codeLines: [19, 20],
    },
    {
      title: "Page Composes Components",
      description: "The page component arranges all imported components in its JSX. Each component renders in its designated spot.",
      codeLines: [6, 7, 8, 9],
    },
    {
      title: "Final Page Rendered",
      description: "All components are composed together into the final page. The user sees the complete UI with Header, Products, and Footer.",
      codeLines: [6, 7, 8, 9],
    },
  ],
  stepNodeMap: {
    0: ["entry"],
    1: ["import1", "import2", "import3"],
    2: ["header"],
    3: ["productlist"],
    4: ["productcard"],
    5: ["footer"],
    6: ["productlist", "productcard"],
    7: ["entry", "header", "productlist", "footer"],
    8: ["composed"],
  },
  stepEdgeMap: {
    0: [],
    1: ["e1", "e2", "e3"],
    2: ["e4"],
    3: ["e5"],
    4: ["e7"],
    5: ["e6"],
    6: [],
    7: [],
    8: ["e8", "e9", "e10"],
  },
  code: `// app/page.tsx
import Header from './Header';
import ProductList from './ProductList';
import Footer from './Footer';

export default function Page() {
  return (
    <>
      <Header />
      <ProductList category="featured" />
      <Footer />
    </>
  );
}

// components/Header.tsx
'use client';
export default function Header() {
  return <header>...</header>;
}

// components/ProductList.tsx
import ProductCard from './ProductCard';

export default function ProductList({ category }) {
  const products = await getProducts(category);
  
  return (
    <section>
      {products.map(p => (
        <ProductCard key={p.id} {...p} />
      ))}
    </section>
  );
}

// components/ProductCard.tsx
'use client';
export default function ProductCard({ title, price }) {
  return <div>{title} - \${price}</div>;
}

// components/Footer.tsx
'use client';
export default function Footer() {
  return <footer>...</footer>;
}`,
};
