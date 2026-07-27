import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ScopeAnalysisPayload = {
  projectName?: string;
  originalScope: string;
  requestDescription: string;
  estimatedHours?: number;
  hourlyRate?: number;
  fixedPrice?: number;
};

type ScopeAnalysisResult = {
  classification: "In Scope" | "Out of Scope" | "Needs Review";
  confidence: number;
  impactLevel: "Low" | "Medium" | "High";
  reason: string;
  clientMessage: string;
  suggestedPrice: number;
  timelineImpact: string;
  source: "openai" | "rule_based_fallback";
};

function createFallbackAnalysis(payload: ScopeAnalysisPayload): ScopeAnalysisResult {
  const requestText = payload.requestDescription.toLowerCase();
  const scopeText = payload.originalScope.toLowerCase();

  const outOfScopeSignals = [
    "add",
    "new",
    "also",
    "extra",
    "additional",
    "portal",
    "dashboard",
    "booking",
    "payment",
    "integration",
    "automation",
    "email sequence",
    "before launch",
  ];

  const matchingSignals = outOfScopeSignals.filter((signal) =>
    requestText.includes(signal),
  );

  const estimatedHours = Number(payload.estimatedHours || 0);
  const hourlyRate = Number(payload.hourlyRate || 0);
  const fixedPrice = Number(payload.fixedPrice || 0);

  const suggestedPrice =
    fixedPrice > 0 ? fixedPrice : Math.max(0, estimatedHours * hourlyRate);

  const appearsInOriginalScope =
    requestText.length > 0 &&
    scopeText.length > 0 &&
    requestText
      .split(" ")
      .filter((word) => word.length > 5)
      .some((word) => scopeText.includes(word));

  let classification: ScopeAnalysisResult["classification"] = "Needs Review";

  if (matchingSignals.length >= 2 || estimatedHours >= 5) {
    classification = "Out of Scope";
  } else if (appearsInOriginalScope && matchingSignals.length === 0) {
    classification = "In Scope";
  }

  const impactLevel =
    estimatedHours >= 10 || suggestedPrice >= 1000
      ? "High"
      : estimatedHours >= 4 || suggestedPrice >= 400
        ? "Medium"
        : "Low";

  return {
    classification,
    confidence: classification === "Needs Review" ? 72 : 84,
    impactLevel,
    reason:
      classification === "Out of Scope"
        ? "The request appears to add deliverables, functionality, or effort beyond the original scope."
        : classification === "In Scope"
          ? "The request appears related to the original scope and may not require a separate change approval."
          : "The request needs review because it may overlap with the original scope but could still affect time or cost.",
    clientMessage:
      classification === "Out of Scope"
        ? `Thanks for the update. This request appears to add work beyond the original agreement. I can complete it as an approved scope change for an additional $${suggestedPrice.toLocaleString()} with an updated timeline.`
        : classification === "In Scope"
          ? "Thanks for the update. This appears to fit within the current project scope, so I can include it as part of the existing agreement."
          : `Thanks for the update. I need to review this against the original project scope. If it adds work beyond the agreement, I will send a change approval before moving forward.`,
    suggestedPrice,
    timelineImpact:
      estimatedHours >= 10
        ? "Likely adds several business days."
        : estimatedHours >= 4
          ? "Likely adds 1-2 business days."
          : "Likely minimal timeline impact.",
    source: "rule_based_fallback",
  };
}

function cleanJsonText(text: string) {
  return text.replace(/```json/g, "").replace(/```/g, "").trim();
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ScopeAnalysisPayload;

    if (!payload.originalScope || !payload.requestDescription) {
      return NextResponse.json(
        { error: "Original scope and request description are required." },
        { status: 400 },
      );
    }

    const fallback = createFallbackAnalysis(payload);

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(fallback);
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await client.responses.create({
      model: "gpt-5-mini",
      input: [
        {
          role: "system",
          content:
            "You are a project scope analyst for freelancers and small agencies. Return only valid JSON with these exact keys: classification, confidence, impactLevel, reason, clientMessage, suggestedPrice, timelineImpact. classification must be In Scope, Out of Scope, or Needs Review. confidence must be a number from 0 to 100. impactLevel must be Low, Medium, or High. suggestedPrice must be a number.",
        },
        {
          role: "user",
          content: JSON.stringify(payload),
        },
      ],
    });

    const text = cleanJsonText(response.output_text || "");
    const parsed = JSON.parse(text) as Partial<ScopeAnalysisResult>;

    const result: ScopeAnalysisResult = {
      classification: parsed.classification || fallback.classification,
      confidence: Number(parsed.confidence || fallback.confidence),
      impactLevel: parsed.impactLevel || fallback.impactLevel,
      reason: parsed.reason || fallback.reason,
      clientMessage: parsed.clientMessage || fallback.clientMessage,
      suggestedPrice: Number(parsed.suggestedPrice || fallback.suggestedPrice),
      timelineImpact: parsed.timelineImpact || fallback.timelineImpact,
      source: "openai",
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Scope analysis failed:", error);

    return NextResponse.json(
      { error: "Unable to analyze scope request." },
      { status: 500 },
    );
  }
}