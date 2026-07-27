"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AppShell } from "@/components/layout/AppShell";

type RequestStatus = "draft" | "pending" | "approved" | "rejected";
type Classification = "needs_review" | "in_scope" | "out_of_scope";
type ImpactLevel = "low" | "medium" | "high";

type ChangeRequest = {
  id: string;
  projectName: string;
  title: string;
  description: string;
  requestedBy: string;
  estimatedHours: number;
  hourlyRate: number;
  fixedPrice: number;
  classification: Classification;
  impactLevel: ImpactLevel;
  status: RequestStatus;
};

const starterRequests: ChangeRequest[] = [
  {
    id: "request-1",
    projectName: "Brand Website Redesign",
    title: "Add client portal and booking calendar",
    description:
      "Client requested a secure portal, invoice downloads, and a booking calendar before launch.",
    requestedBy: "BrightPath Studio",
    estimatedHours: 18,
    hourlyRate: 100,
    fixedPrice: 1850,
    classification: "out_of_scope",
    impactLevel: "high",
    status: "pending",
  },
  {
    id: "request-2",
    projectName: "Landing Page Build",
    title: "Add three extra revision rounds",
    description:
      "Client asked for three additional revision rounds beyond the original project agreement.",
    requestedBy: "Northlake Fitness",
    estimatedHours: 5,
    hourlyRate: 90,
    fixedPrice: 450,
    classification: "needs_review",
    impactLevel: "medium",
    status: "draft",
  },
  {
    id: "request-3",
    projectName: "E-commerce Setup",
    title: "Add abandoned cart email sequence",
    description:
      "Client requested an automated abandoned cart email sequence after the original store setup was approved.",
    requestedBy: "Oak & Ember Goods",
    estimatedHours: 7,
    hourlyRate: 100,
    fixedPrice: 700,
    classification: "out_of_scope",
    impactLevel: "medium",
    status: "approved",
  },
];

const emptyRequest: Omit<ChangeRequest, "id"> = {
  projectName: "",
  title: "",
  description: "",
  requestedBy: "",
  estimatedHours: 0,
  hourlyRate: 0,
  fixedPrice: 0,
  classification: "needs_review",
  impactLevel: "medium",
  status: "draft",
};

function formatClassification(classification: Classification) {
  if (classification === "in_scope") return "In Scope";
  if (classification === "out_of_scope") return "Out of Scope";
  return "Needs Review";
}

function formatStatus(status: RequestStatus) {
  if (status === "pending") return "Pending";
  if (status === "approved") return "Approved";
  if (status === "rejected") return "Rejected";
  return "Draft";
}

export default function ChangeRequestsPage() {
  const [requests, setRequests] = useState<ChangeRequest[]>(starterRequests);
  const [formData, setFormData] =
    useState<Omit<ChangeRequest, "id">>(emptyRequest);
  const [editingRequestId, setEditingRequestId] = useState<string | null>(null);

  const pendingRequests = requests.filter(
    (request) => request.status === "pending",
  ).length;

  const approvedRequests = requests.filter(
    (request) => request.status === "approved",
  ).length;

  const totalPendingValue = useMemo(() => {
    return requests
      .filter((request) => request.status === "pending")
      .reduce((total, request) => total + request.fixedPrice, 0);
  }, [requests]);

  const outOfScopeRequests = requests.filter(
    (request) => request.classification === "out_of_scope",
  ).length;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formData.projectName.trim() || !formData.title.trim()) {
      return;
    }

    const price =
      Number(formData.fixedPrice) ||
      Number(formData.estimatedHours) * Number(formData.hourlyRate);

    if (editingRequestId) {
      setRequests((currentRequests) =>
        currentRequests.map((request) =>
          request.id === editingRequestId
            ? {
                ...request,
                ...formData,
                estimatedHours: Number(formData.estimatedHours),
                hourlyRate: Number(formData.hourlyRate),
                fixedPrice: price,
              }
            : request,
        ),
      );

      setEditingRequestId(null);
      setFormData(emptyRequest);
      return;
    }

    const newRequest: ChangeRequest = {
      id: crypto.randomUUID(),
      ...formData,
      estimatedHours: Number(formData.estimatedHours),
      hourlyRate: Number(formData.hourlyRate),
      fixedPrice: price,
    };

    setRequests((currentRequests) => [newRequest, ...currentRequests]);
    setFormData(emptyRequest);
  }

  function handleEdit(request: ChangeRequest) {
    setEditingRequestId(request.id);
    setFormData({
      projectName: request.projectName,
      title: request.title,
      description: request.description,
      requestedBy: request.requestedBy,
      estimatedHours: request.estimatedHours,
      hourlyRate: request.hourlyRate,
      fixedPrice: request.fixedPrice,
      classification: request.classification,
      impactLevel: request.impactLevel,
      status: request.status,
    });
  }

  function handleDelete(requestId: string) {
    setRequests((currentRequests) =>
      currentRequests.filter((request) => request.id !== requestId),
    );

    if (editingRequestId === requestId) {
      setEditingRequestId(null);
      setFormData(emptyRequest);
    }
  }

  function handleCancelEdit() {
    setEditingRequestId(null);
    setFormData(emptyRequest);
  }

  return (
    <AppShell>
      <section>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Change Requests
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">
              Scope change request tracker
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              Log client requests, classify scope impact, calculate added cost,
              and track approval status before work begins.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Pending Requests
            </p>
            <p className="mt-3 text-3xl font-bold">{pendingRequests}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Approved Requests
            </p>
            <p className="mt-3 text-3xl font-bold">{approvedRequests}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Pending Revenue
            </p>
            <p className="mt-3 text-3xl font-bold">
              ${totalPendingValue.toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Out of Scope
            </p>
            <p className="mt-3 text-3xl font-bold">{outOfScopeRequests}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div>
              <h2 className="text-xl font-semibold">
                {editingRequestId
                  ? "Edit Change Request"
                  : "Create Change Request"}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Document the request before doing additional work.
              </p>
            </div>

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
                  placeholder="Brand Website Redesign"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Request Title
                </span>
                <input
                  value={formData.title}
                  onChange={(event) =>
                    setFormData({ ...formData, title: event.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  placeholder="Add client portal"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Request Description
                </span>
                <textarea
                  value={formData.description}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      description: event.target.value,
                    })
                  }
                  className="mt-2 min-h-32 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  placeholder="Describe what the client asked for..."
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Requested By
                </span>
                <input
                  value={formData.requestedBy}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      requestedBy: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  placeholder="Client or stakeholder name"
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

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Classification
                  </span>
                  <select
                    value={formData.classification}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        classification: event.target.value as Classification,
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  >
                    <option value="needs_review">Needs Review</option>
                    <option value="in_scope">In Scope</option>
                    <option value="out_of_scope">Out of Scope</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Impact
                  </span>
                  <select
                    value={formData.impactLevel}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        impactLevel: event.target.value as ImpactLevel,
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Status
                  </span>
                  <select
                    value={formData.status}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        status: event.target.value as RequestStatus,
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  >
                    <option value="draft">Draft</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {editingRequestId ? "Save Changes" : "Create Request"}
              </button>

              {editingRequestId ? (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </form>

          <div className="space-y-4">
            {requests.map((request) => (
              <article
                key={request.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {request.projectName}
                    </p>
                    <h2 className="mt-1 text-xl font-semibold">
                      {request.title}
                    </h2>
                  </div>

                  <p className="text-lg font-bold">
                    ${request.fixedPrice.toLocaleString()}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  {request.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {formatClassification(request.classification)}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
                    {request.impactLevel} impact
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {formatStatus(request.status)}
                  </span>
                </div>

                <div className="mt-5 flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
                  <p className="text-sm text-slate-500">
                    {request.estimatedHours} hours at $
                    {request.hourlyRate}/hr
                  </p>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(request)}
                      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(request.id)}
                      className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 transition hover:border-red-400"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}