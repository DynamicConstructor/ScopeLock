"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";

type ProjectStatus = "active" | "paused" | "completed";

type Project = {
  id: string;
  name: string;
  clientName: string;
  originalScope: string;
  projectValue: number;
  status: ProjectStatus;
  deadline: string;
};

const starterProjects: Project[] = [
  {
    id: "project-1",
    name: "Brand Website Redesign",
    clientName: "BrightPath Studio",
    originalScope:
      "Five-page marketing website with homepage, services, about, portfolio, and contact form.",
    projectValue: 4200,
    status: "active",
    deadline: "2026-08-15",
  },
  {
    id: "project-2",
    name: "Landing Page Build",
    clientName: "Northlake Fitness",
    originalScope:
      "Single landing page with lead capture form, testimonials, pricing section, and mobile optimization.",
    projectValue: 1500,
    status: "active",
    deadline: "2026-08-01",
  },
  {
    id: "project-3",
    name: "E-commerce Setup",
    clientName: "Oak & Ember Goods",
    originalScope:
      "Product catalog, checkout setup, shipping configuration, and basic email notifications.",
    projectValue: 6800,
    status: "paused",
    deadline: "2026-09-05",
  },
];

const emptyProject: Omit<Project, "id"> = {
  name: "",
  clientName: "",
  originalScope: "",
  projectValue: 0,
  status: "active",
  deadline: "",
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(starterProjects);
  const [formData, setFormData] = useState<Omit<Project, "id">>(emptyProject);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  const totalProjectValue = useMemo(() => {
    return projects.reduce((total, project) => total + project.projectValue, 0);
  }, [projects]);

  const activeProjects = projects.filter(
    (project) => project.status === "active",
  ).length;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formData.name.trim() || !formData.clientName.trim()) {
      return;
    }

    if (editingProjectId) {
      setProjects((currentProjects) =>
        currentProjects.map((project) =>
          project.id === editingProjectId
            ? {
                ...project,
                ...formData,
                projectValue: Number(formData.projectValue),
              }
            : project,
        ),
      );

      setEditingProjectId(null);
      setFormData(emptyProject);
      return;
    }

    const newProject: Project = {
      id: crypto.randomUUID(),
      ...formData,
      projectValue: Number(formData.projectValue),
    };

    setProjects((currentProjects) => [newProject, ...currentProjects]);
    setFormData(emptyProject);
  }

  function handleEdit(project: Project) {
    setEditingProjectId(project.id);
    setFormData({
      name: project.name,
      clientName: project.clientName,
      originalScope: project.originalScope,
      projectValue: project.projectValue,
      status: project.status,
      deadline: project.deadline,
    });
  }

  function handleDelete(projectId: string) {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId),
    );

    if (editingProjectId === projectId) {
      setEditingProjectId(null);
      setFormData(emptyProject);
    }
  }

  function handleCancelEdit() {
    setEditingProjectId(null);
    setFormData(emptyProject);
  }

  return (
    <AppShell>
      <section>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Projects
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">
              Client project workspace
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              Create client projects, document original scope, and prepare each
              project for scope-change tracking.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Total Projects
            </p>
            <p className="mt-3 text-3xl font-bold">{projects.length}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Active Projects
            </p>
            <p className="mt-3 text-3xl font-bold">{activeProjects}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Project Value
            </p>
            <p className="mt-3 text-3xl font-bold">
              ${totalProjectValue.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div>
              <h2 className="text-xl font-semibold">
                {editingProjectId ? "Edit Project" : "Create Project"}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Define the original scope before tracking change requests.
              </p>
            </div>

            <div className="mt-6 space-y-5">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Project Name
                </span>
                <input
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  placeholder="Brand Website Redesign"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Client Name
                </span>
                <input
                  value={formData.clientName}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      clientName: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  placeholder="BrightPath Studio"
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
                  placeholder="Describe what was included in the original agreement..."
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Project Value
                  </span>
                  <input
                    type="number"
                    value={formData.projectValue}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        projectValue: Number(event.target.value),
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                    placeholder="4200"
                  />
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
                        status: event.target.value as ProjectStatus,
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                  >
                    <option value="active">Active</option>
                    <option value="paused">Paused</option>
                    <option value="completed">Completed</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Deadline
                </span>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      deadline: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-slate-900"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {editingProjectId ? "Save Changes" : "Create Project"}
              </button>

              {editingProjectId ? (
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
            {projects.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-semibold">
                        {project.name}
                      </h2>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
                        {project.status}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-medium text-slate-500">
                      {project.clientName}
                    </p>
                  </div>

                  <p className="text-lg font-bold text-slate-950">
                    ${project.projectValue.toLocaleString()}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  {project.originalScope || "No original scope added yet."}
                </p>

                <div className="mt-5 flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
                  <p className="text-sm text-slate-500">
                    Deadline:{" "}
                    <span className="font-medium text-slate-700">
                      {project.deadline || "Not set"}
                    </span>
                  </p>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(project)}
                      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(project.id)}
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