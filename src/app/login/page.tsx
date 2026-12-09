"use client";

import { useState } from "react";

const SUGGESTED_PROFILE_TYPES = ["sales_rep", "legal_counsel", "finance_approver", "ops_manager"];

export default function LoginPage() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/guest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), role: role.trim() }),
      });
      if (!res.ok) throw new Error("failed");
      // Hard reload so the next request definitely carries the new cookie.
      window.location.href = "/";
    } catch {
      setError("Something went wrong — try again.");
      setLoading(false);
    }
  }

  return (
    <div className="grid items-start gap-10 py-6 md:grid-cols-2">
      {/* Preface */}
      <div>
        <span className="font-mono text-2xl font-semibold tracking-tight text-route-700">
          journi<span className="text-route-400">/</span>
        </span>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
          Configure a B2B deal journey yourself — no CRM admin ticket.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          In most B2B companies, setting up a new deal or onboarding journey takes weeks because every change goes
          through IT and several stakeholders. Journi lets the journey owner define the stages, intake fields,
          approval rules and required documents directly, then run real deals through that journey. You can also
          paste a plain-English process description and let AI draft the first version for you to review.
        </p>

        <h2 className="mt-6 text-sm font-semibold text-ink">Try it in 4 steps</h2>
        <ol className="mt-2 space-y-2.5 text-sm text-neutral-600">
          <li>
            <span className="font-medium text-ink">1. Log in</span> with any name and a profile type (e.g.{" "}
            <code className="rounded bg-neutral-100 px-1 text-xs">sales_rep</code>). The profile type decides what
            you're allowed to do.
          </li>
          <li>
            <span className="font-medium text-ink">2. Build a journey.</span> Click "New journey", or "Draft with
            AI" and paste a process description. For each stage, set an owner profile type, and an approver profile
            type if it needs sign-off. Pick reviewer profile types, then submit for review.
          </li>
          <li>
            <span className="font-medium text-ink">3. Review and publish.</span> Click "Switch" in the header and log
            back in as a reviewer's profile type to approve it. Then log in as the creator to publish.
          </li>
          <li>
            <span className="font-medium text-ink">4. Run a deal.</span> Open the Live tab on the dashboard and
            start a deal. Each stage can only be filled in or approved by its matching profile type. Switch profile
            types to move it forward, and watch the "Action needed" tab show who's up next.
          </li>
        </ol>

        <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          This is a portfolio prototype, not a production product. Login is a label, not real authentication, and
          all visitors share one dataset. Please don't enter real or sensitive information.
        </p>
      </div>

      {/* Login */}
      <div className="rounded-lg border border-neutral-200 bg-white p-8 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-ink">Continue as guest</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Your name</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jordan"
              maxLength={60}
              className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-route-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">
              Your profile type <span className="font-normal text-neutral-400">(free text)</span>
            </label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. legal_counsel"
              maxLength={60}
              className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-route-500"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SUGGESTED_PROFILE_TYPES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setRole(p)}
                  className="rounded-full border border-neutral-300 px-2.5 py-0.5 text-xs text-neutral-600 hover:border-route-500 hover:text-route-700"
                >
                  {p}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-neutral-400">
              Must match the owner, approver and reviewer profile types set on a journey (not case-sensitive).
              Skip it if you're only browsing.
            </p>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={!name.trim() || loading}
            className="w-full rounded-md bg-route-600 px-4 py-2 text-sm font-medium text-white hover:bg-route-700 disabled:opacity-40"
          >
            {loading ? "Continuing…" : "Continue as guest"}
          </button>
        </form>
      </div>
    </div>
  );
}
