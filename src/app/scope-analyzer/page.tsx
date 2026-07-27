"use client";

import { useState, type FormEvent } from "react";
import { AppShell } from "@/components/layout/AppShell";

type AnalysisResult = {
  classification: "In Scope" | "Out of Scope" | "Needs Review";
  confidence: number;
  impactLevel: "Low" | "Medium" | "High";
  reason: string;
  clientMessage: string;
  suggestedPrice: number;
  timelineImpact: string;
  source: "openai" | "rule_based_fallback";
};

const initialForm = {
  projectName: "Brand Website Redesign",
  originalScope:
    "Five-page marketing website with homepage, services, about, portfolio, and contact form.",
  requestDescription:
    "Client asked to add a secure client portal, invoice downloads, and a booking calendar before launch.",
  estimatedHours: 18,
  hourlyRate: 100,
  fixedPrice: 1850,
};

export default function ScopeAnalyzerPage() {
  const [formData, setFormData] = useState(initialForm);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsLoading(true);
    setErrorMessage("");
    setResult(null);

    try {
      const response = await fetch("/api/ai/analyze-scope", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Analysis request failed.");
      }

      const data = (await response.json()) as AnalysisResult;
      setResult(data);
    } catch {
      setErrorMessage("Unable to analyze the request. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AppShell>
      <section>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
            AI Scope Analysis
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Analyze a client scope change
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Compare a client request against the original project scope and
            generate a clear approval message before extra work begins.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold">Request Details</h2>
            <p className="mt-2 text-sm text-slate-500">
              Enter the original agreement and the new client request.
            </p>

            <div className="mt-6 space-y-5">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Project Name
                </span>
                <input
                  value={formData.projectName}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      projectName: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Original Scope
                </span>
                <textarea
                  value={formData.originalScope}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      originalScope: event.target.value,
                    })
                  }
                  className="mt-2 min-h-32 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Client Request
                </span>
                <textarea
                  value={formData.requestDescription}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      requestDescription: event.target.value,
                    })
                  }
                  className="mt-2 min-h-32 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Hours
                  </span>
                  <input
                    type="number"
                    value={formData.estimatedHours}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        estimatedHours: Number(event.target.value),
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Rate
                  </span>
                  <input
                    type="number"
                    value={formData.hourlyRate}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        hourlyRate: Number(event.target.value),
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Fixed Price
                  </span>
                  <input
                    type="number"
                    value={formData.fixedPrice}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        fixedPrice: Number(event.target.value),
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isLoading ? "Analyzing..." : "Analyze Scope Change"}
            </button>

            {errorMessage ? (
              <p className="mt-4 text-sm font-medium text-red-700">
                {errorMessage}
              </p>
            ) : null}
          </form>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Analysis Result</h2>
            <p className="mt-2 text-sm text-slate-500">
              ScopeLock returns a classification, reasoning, and approval-ready
              client language.
            </p>

            {!result ? (
              <div className="mt-6 rounded-2xl bg-slate-100 p-6 text-sm leading-6 text-slate-600">
                Run an analysis to see the scope classification, confidence,
                suggested price, timeline impact, and client message.
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Classification
                    </p>
                    <p className="mt-2 text-lg font-bold">
                      {result.classification}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Confidence
                    </p>
                    <p className="mt-2 text-lg font-bold">
                      {result.confidence}%
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Impact
                    </p>
                    <p className="mt-2 text-lg font-bold">
                      {result.impactLevel}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-5">
                  <p className="text-sm font-semibold text-slate-900">
                    Reason
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {result.reason}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-5">
                  <p className="text-sm font-semibold text-slate-900">
                    Suggested Price
                  </p>
                  <p className="mt-2 text-2xl font-bold">
                    ${result.suggestedPrice.toLocaleString()}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {result.timelineImpact}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950 p-5 text-white">
                  <p className="text-sm font-semibold">
                    Client-Ready Message
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {result.clientMessage}
                  </p>
                </div>

                <p className="text-xs text-slate-400">
                  Analysis source: {result.source}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </AppShell>
  );
}