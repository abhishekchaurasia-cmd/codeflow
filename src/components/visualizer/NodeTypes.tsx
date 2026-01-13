import { memo } from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CustomNodeData {
  label: string;
  sublabel?: string;
  isActive?: boolean;
}

const BaseNode = memo(({ data, bgClass, textClass }: { data: CustomNodeData; bgClass: string; textClass: string }) => (
  <motion.div
    animate={data.isActive ? { scale: 1.05 } : { scale: 1 }}
    className={cn(
      "px-4 py-3 rounded-lg border-2 shadow-md min-w-[120px] text-center transition-all",
      bgClass,
      data.isActive && "ring-4 ring-primary/30 shadow-lg"
    )}
  >
    <div className={cn("font-semibold text-sm", textClass)}>{data.label}</div>
    {data.sublabel && <div className={cn("text-xs opacity-80", textClass)}>{data.sublabel}</div>}
    <Handle type="target" position={Position.Left} className="!bg-muted-foreground !w-2 !h-2" />
    <Handle type="source" position={Position.Right} className="!bg-muted-foreground !w-2 !h-2" />
  </motion.div>
));

export const BrowserNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <motion.div
    animate={data.isActive ? { scale: 1.05 } : { scale: 1 }}
    className={cn(
      "w-20 h-20 rounded-full border-2 bg-node-browser flex flex-col items-center justify-center shadow-md",
      data.isActive && "ring-4 ring-node-browser/30"
    )}
  >
    <div className="font-semibold text-xs text-node-browser-foreground">{data.label}</div>
    {data.sublabel && <div className="text-[10px] text-node-browser-foreground/80">{data.sublabel}</div>}
    <Handle type="target" position={Position.Left} className="!bg-node-browser-foreground !w-2 !h-2" />
    <Handle type="source" position={Position.Right} className="!bg-node-browser-foreground !w-2 !h-2" />
  </motion.div>
));

export const ServerNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode data={data} bgClass="bg-node-server border-node-server" textClass="text-node-server-foreground" />
));

export const ClientNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode data={data} bgClass="bg-node-client border-node-client" textClass="text-node-client-foreground" />
));

export const ApiNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode data={data} bgClass="bg-node-api border-node-api" textClass="text-node-api-foreground" />
));

export const ActionNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode data={data} bgClass="bg-secondary border-border" textClass="text-foreground" />
));

export const DataNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode data={data} bgClass="bg-card border-primary" textClass="text-foreground" />
));

export const DatabaseNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <motion.div
    animate={data.isActive ? { scale: 1.05 } : { scale: 1 }}
    className={cn("flex flex-col items-center", data.isActive && "drop-shadow-lg")}
  >
    <svg width="80" height="60" viewBox="0 0 80 60">
      <ellipse cx="40" cy="12" rx="35" ry="10" fill="hsl(var(--node-database))" />
      <rect x="5" y="12" width="70" height="36" fill="hsl(var(--node-database))" />
      <ellipse cx="40" cy="48" rx="35" ry="10" fill="hsl(var(--node-database))" />
      <ellipse cx="40" cy="12" rx="35" ry="10" fill="hsl(var(--node-database))" stroke="white" strokeWidth="1" opacity="0.3" />
    </svg>
    <div className="absolute top-1/2 -translate-y-1/2 text-center">
      <div className="font-semibold text-xs text-node-database-foreground">{data.label}</div>
      {data.sublabel && <div className="text-[10px] text-node-database-foreground/80">{data.sublabel}</div>}
    </div>
    <Handle type="target" position={Position.Left} className="!bg-node-database-foreground !w-2 !h-2 !top-1/2" />
    <Handle type="source" position={Position.Right} className="!bg-node-database-foreground !w-2 !h-2 !top-1/2" />
  </motion.div>
));
