import { memo } from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Globe,
  Server,
  Smartphone,
  Send,
  Database,
  Zap,
  Box,
  Cpu
} from "lucide-react";

interface CustomNodeData {
  label: string;
  sublabel?: string;
  isActive?: boolean;
}

const BaseNode = memo(({
  data,
  icon: Icon,
  accentColor,
  iconColor,
  className
}: {
  data: CustomNodeData;
  icon: any;
  accentColor: string;
  iconColor: string;
  className?: string;
}) => (
  <motion.div
    animate={data.isActive ? { y: -5, scale: 1.02 } : { y: 0, scale: 1 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className={cn(
      "relative min-w-[160px] p-4 rounded-xl border-2 glass-node overflow-hidden transition-all duration-500",
      data.isActive ? "ring-2 ring-offset-2 ring-offset-background" : "shadow-sm",
      className
    )}
    style={{
      borderColor: data.isActive ? accentColor : undefined,
      boxShadow: data.isActive ? `0 10px 30px -10px ${accentColor}66` : undefined
    }}
  >
    {/* Background Gradient Orbs */}
    <div className="absolute -right-4 -top-4 w-12 h-12 rounded-full opacity-10 blur-xl" style={{ backgroundColor: accentColor }} />
    <div className="absolute -left-4 -bottom-4 w-12 h-12 rounded-full opacity-10 blur-xl" style={{ backgroundColor: accentColor }} />

    <div className="flex items-center gap-3">
      <div
        className="p-2 rounded-lg bg-background/50 flex items-center justify-center shadow-inner"
        style={{ color: iconColor }}
      >
        <Icon className="w-5 h-5 shrink-0" />
      </div>
      <div className="text-left overflow-hidden">
        <div className="font-bold text-sm leading-tight truncate text-foreground/90">{data.label}</div>
        {data.sublabel && (
          <div className="text-[11px] font-medium opacity-60 truncate mt-0.5">{data.sublabel}</div>
        )}
      </div>
    </div>

    <Handle
      type="target"
      position={Position.Left}
      className="!bg-muted-foreground/30 !w-1.5 !h-4 !rounded-sm !border-none !-left-1"
    />
    <Handle
      type="source"
      position={Position.Right}
      className="!bg-primary/50 !w-1.5 !h-4 !rounded-sm !border-none !-right-1"
    />

    {/* Bottom Accent Bar */}
    <div
      className="absolute bottom-0 left-0 right-0 h-1 opacity-60"
      style={{ backgroundColor: accentColor }}
    />
  </motion.div>
));

export const BrowserNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode
    data={data}
    icon={Globe}
    accentColor="#22c55e"
    iconColor="#22c55e"
    className={data.isActive ? "border-green-500/50" : "border-green-500/20"}
  />
));

export const ServerNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode
    data={data}
    icon={Server}
    accentColor="#3b82f6"
    iconColor="#3b82f6"
    className={data.isActive ? "border-blue-500/50" : "border-blue-500/20"}
  />
));

export const ClientNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode
    data={data}
    icon={Smartphone}
    accentColor="#eab308"
    iconColor="#eab308"
    className={data.isActive ? "border-yellow-500/50" : "border-yellow-500/20"}
  />
));

export const ApiNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode
    data={data}
    icon={Send}
    accentColor="#ef4444"
    iconColor="#ef4444"
    className={data.isActive ? "border-red-500/50" : "border-red-500/20"}
  />
));

export const DatabaseNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode
    data={data}
    icon={Database}
    accentColor="#64748b"
    iconColor="#64748b"
    className={data.isActive ? "border-slate-500/50" : "border-slate-500/20"}
  />
));

export const ActionNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode
    data={data}
    icon={Zap}
    accentColor="#8b5cf6"
    iconColor="#8b5cf6"
    className={data.isActive ? "border-violet-500/50" : "border-violet-500/20"}
  />
));

export const DataNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode
    data={data}
    icon={Box}
    accentColor="#06b6d4"
    iconColor="#06b6d4"
    className={data.isActive ? "border-cyan-500/50" : "border-cyan-500/20"}
  />
));

export const FunctionNode = memo(({ data }: NodeProps<CustomNodeData>) => (
  <BaseNode
    data={data}
    icon={Cpu}
    accentColor="#f97316"
    iconColor="#f97316"
    className={data.isActive ? "border-orange-500/50" : "border-orange-500/20"}
  />
));
