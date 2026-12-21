import { engagementModels, hireRequest, roles } from "../content/site";

export type HireRequestField =
  | "roles"
  | "model"
  | "teamSize"
  | "timeline"
  | "project"
  | "name"
  | "email"
  | "company";

export type HireRequest = {
  roles: string[];
  model: string;
  teamSize: string;
  timeline: string;
  project: string;
  name: string;
  email: string;
  company: string;
};

export type HireRequestState = {
  status: "idle" | "invalid" | "error" | "sent";
  message?: string;
  fieldErrors?: Partial<Record<HireRequestField, string>>;
  values?: HireRequest;
  attempt: number;
};

type MailConfig = {
  apiKey: string;
  from: string;
  to: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const minimumFillMilliseconds = 3000;
const limits = { project: 4000, name: 120, email: 200, company: 160 };

export function hireRequestMailConfig(): MailConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.HIRE_REQUEST_FROM?.trim();
  const to = process.env.HIRE_REQUEST_TO?.trim();
  if (!apiKey || !from || !to) {
    return null;
  }
  return { apiKey, from, to };
}

function text(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function isLikelySpam(form: FormData, now: number): boolean {
  if (text(form, "website")) {
    return true;
  }
  const startedAt = Number(text(form, "startedAt"));
  return !Number.isFinite(startedAt) || now - startedAt < minimumFillMilliseconds;
}

export function parseHireRequest(form: FormData): { request: HireRequest; errors: HireRequestState["fieldErrors"] } {
  const roleTitles = new Set(roles.map((role) => role.title));
  const modelNames = new Set([...engagementModels.map((model) => model.name), hireRequest.notSureModel]);
  const teamSizes = new Set(hireRequest.teamSizes);
  const timelines = new Set(hireRequest.timelines);

  const request: HireRequest = {
    roles: form
      .getAll("roles")
      .filter((value): value is string => typeof value === "string" && roleTitles.has(value)),
    model: text(form, "model"),
    teamSize: text(form, "teamSize"),
    timeline: text(form, "timeline"),
    project: text(form, "project"),
    name: text(form, "name"),
    email: text(form, "email"),
    company: text(form, "company"),
  };

  const errors: Partial<Record<HireRequestField, string>> = {};
  if (request.roles.length === 0) {
    errors.roles = "Choose at least one role.";
  }
  if (!modelNames.has(request.model)) {
    errors.model = "Choose how you'd like to work with us.";
  }
  if (!teamSizes.has(request.teamSize)) {
    errors.teamSize = "Choose a team size.";
  }
  if (!timelines.has(request.timeline)) {
    errors.timeline = "Choose when you'd like to start.";
  }
  if (request.project.length < 20) {
    errors.project = "Tell us a little more about the work (at least 20 characters).";
  } else if (request.project.length > limits.project) {
    errors.project = `Please keep this under ${limits.project} characters.`;
  }
  if (!request.name || request.name.length > limits.name) {
    errors.name = "Enter your name.";
  }
  if (!emailPattern.test(request.email) || request.email.length > limits.email) {
    errors.email = "Enter a valid work email.";
  }
  if (!request.company || request.company.length > limits.company) {
    errors.company = "Enter your company name.";
  }

  return { request, errors };
}

function emailBody(request: HireRequest): string {
  return [
    `Name: ${request.name}`,
    `Email: ${request.email}`,
    `Company: ${request.company}`,
    "",
    `Roles: ${request.roles.join(", ")}`,
    `Engagement: ${request.model}`,
    `Team size: ${request.teamSize}`,
    `Start: ${request.timeline}`,
    "",
    "About the work:",
    request.project,
  ].join("\n");
}

export async function sendHireRequest(config: MailConfig, request: HireRequest): Promise<boolean> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: request.email,
      subject: `${hireRequest.emailSubject}: ${request.company}`,
      text: emailBody(request),
    }),
    cache: "no-store",
  });
  return response.ok;
}
