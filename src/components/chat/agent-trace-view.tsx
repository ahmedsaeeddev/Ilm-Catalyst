
"use client";

import type { TraceStep } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function AgentTraceView({ trace }: { trace: TraceStep[] }) {
  if (trace.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground p-4 text-center">
        <p>Agent activity and reasoning will appear here once you start a conversation.</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <Accordion type="single" collapsible className="w-full px-6 pb-4">
        {trace.map((step, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="h-6 w-6 flex items-center justify-center rounded-full">{index + 1}</Badge>
                <span className="font-semibold">{step.agent}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 text-xs font-mono">
                <div>
                  <h4 className="font-semibold mb-1 text-muted-foreground">Input:</h4>
                  <pre className="p-3 bg-muted rounded-md text-foreground whitespace-pre-wrap break-all">
                    <code>{JSON.stringify(step.input, null, 2)}</code>
                  </pre>
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-muted-foreground">Output:</h4>
                  <pre className="p-3 bg-muted rounded-md text-foreground whitespace-pre-wrap break-all">
                    <code>{JSON.stringify(step.output, null, 2)}</code>
                  </pre>
                </div>
                <p className="text-muted-foreground text-[10px] text-right">
                  {new Date(step.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </ScrollArea>
  );
}

    