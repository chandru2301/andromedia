"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CopySnippetProps {
  value: string;
  className?: string;
  /** Extra classes for the <pre> (e.g. a larger font on marketing pages). */
  preClassName?: string;
}

export function CopySnippet({ value, className, preClassName }: CopySnippetProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (insecure context / denied): leave the icon unchanged.
    }
  };

  return (
    <div className={cn("flex min-w-0 gap-2", className)}>
      <pre
        tabIndex={0}
        className={cn(
          "min-w-0 flex-1 overflow-x-auto rounded-md border border-border bg-background p-3 font-mono text-[10px] leading-relaxed text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint",
          preClassName,
        )}
      >
        {value}
      </pre>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleCopy}
        aria-label={copied ? "Copied" : "Copy to clipboard"}
        className="shrink-0 self-start"
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </Button>
    </div>
  );
}
