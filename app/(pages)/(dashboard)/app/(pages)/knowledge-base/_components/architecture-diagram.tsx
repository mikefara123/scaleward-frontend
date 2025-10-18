/**
 * Interactive Architecture Diagram using React Flow
 * Displays system architecture with draggable, zoomable nodes
 */

"use client";

import { useCallback } from "react";
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  MiniMap,
} from "reactflow";
import "reactflow/dist/style.css";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@components/ui/card";
import type { ArchitectureDiagram } from "../_types";

type ArchitectureDiagramProps = {
  data: ArchitectureDiagram;
  onNodeClick?: (nodeId: string) => void;
};

export function ArchitectureDiagram({ data, onNodeClick }: ArchitectureDiagramProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(data.nodes as Node[]);
  const [edges, setEdges, onEdgesChange] = useEdgesState(data.edges as Edge[]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      if (onNodeClick) {
        onNodeClick(node.id);
      }
    },
    [onNodeClick]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Architecture</CardTitle>
        <CardDescription>
          Interactive diagram showing architectural layers and components
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[600px] border rounded-lg bg-muted/20">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={handleNodeClick}
            fitView
            attributionPosition="bottom-left"
          >
            <Controls />
            <MiniMap 
              nodeColor={(node) => {
                return "#6366f1";
              }}
              className="bg-background"
            />
            <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
          </ReactFlow>
        </div>
        <div className="mt-4 text-xs text-muted-foreground">
          <p>
            💡 <strong>Tip:</strong> Drag nodes to rearrange, scroll to zoom, click nodes for details
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

