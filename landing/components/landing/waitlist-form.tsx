"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { testerCta } from "@/lib/site-content";
import { cn } from "@/lib/utils";

interface WaitlistFormProps {
  className?: string;
  submitLabel?: string;
}

const selectClass =
  "flex h-9 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:border-mint";

export function WaitlistForm({
  className,
  submitLabel = testerCta.submitLabel,
}: WaitlistFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [stack, setStack] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("submitting");
    setError(null);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, teamSize, stack, website }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || "Could not submit. Try again or email us.");
      }
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Could not submit. Try again or email us.");
    }
  };

  if (status === "done") {
    return (
      <p
        role="status"
        className={cn("text-lg leading-relaxed text-foreground", className)}
      >
        {testerCta.success}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("relative space-y-4 text-left", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="waitlist-name">Name</Label>
          <Input
            id="waitlist-name"
            required
            minLength={2}
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="waitlist-email">Work email</Label>
          <Input
            id="waitlist-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-[10rem_1fr]">
        <div className="space-y-2">
          <Label htmlFor="waitlist-team-size">Engineers</Label>
          <select
            id="waitlist-team-size"
            required
            value={teamSize}
            onChange={(event) => setTeamSize(event.target.value)}
            className={selectClass}
          >
            <option value="">Team size</option>
            {testerCta.teamSizes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="waitlist-stack">Your stack</Label>
          <Input
            id="waitlist-stack"
            maxLength={300}
            value={stack}
            onChange={(event) => setStack(event.target.value)}
            placeholder={testerCta.stackPlaceholder}
          />
        </div>
      </div>
      {/* Honeypot */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <Label htmlFor="waitlist-website">Website</Label>
        <Input
          id="waitlist-website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <Button type="submit" size="lg" className="h-12 w-full bg-amber px-6 text-base font-semibold text-ink hover:bg-[#ffd264] sm:w-auto" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : submitLabel}
      </Button>
    </form>
  );
}
