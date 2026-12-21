"use client";

import { useActionState, useEffect, useState } from "react";
import { submitHireRequest } from "../app/start/actions";
import { engagementModels, hireRequest, roles } from "../content/site";
import type { HireRequestField, HireRequestState } from "../lib/hire-request";

type HireRequestFormProps = {
  mailto: string | null;
};

const initialState: HireRequestState = { status: "idle", attempt: 0 };

function FieldError({ state, field }: { state: HireRequestState; field: HireRequestField }) {
  const message = state.fieldErrors?.[field];
  return message ? (
    <p className="form-error" id={`${field}-error`}>
      {message}
    </p>
  ) : null;
}

export function HireRequestForm({ mailto }: HireRequestFormProps) {
  const [state, formAction, pending] = useActionState(submitHireRequest, initialState);
  const [startedAt, setStartedAt] = useState("");

  useEffect(() => {
    setStartedAt(String(Date.now()));
  }, []);

  if (state.status === "sent") {
    return (
      <div className="form-success" role="status">
        <h2>{hireRequest.successTitle}</h2>
        <p>{hireRequest.successBody}</p>
        <a className="button button-ghost" href="/">
          Back to home
        </a>
      </div>
    );
  }

  const values = state.values;
  const invalid = (field: HireRequestField) => Boolean(state.fieldErrors?.[field]);
  const describedBy = (field: HireRequestField) => (invalid(field) ? `${field}-error` : undefined);
  const modelOptions = [...engagementModels.map((model) => model.name), hireRequest.notSureModel];

  return (
    <form className="hire-form" action={formAction} key={state.attempt} noValidate>
      {state.message ? (
        <p className={state.status === "error" ? "form-alert form-alert-error" : "form-alert"} role="alert">
          {state.message}
          {state.status === "error" && mailto ? (
            <>
              {" "}
              <a href={mailto}>Email us</a>
            </>
          ) : null}
        </p>
      ) : null}

      <fieldset className="form-step" aria-describedby={describedBy("roles")}>
        <legend>
          <span className="mono">01</span> Which builders do you need?
        </legend>
        <div className="option-grid">
          {roles.map((role) => (
            <label className="option" key={role.slug}>
              <input
                type="checkbox"
                name="roles"
                value={role.title}
                defaultChecked={values?.roles.includes(role.title)}
              />
              <span>{role.title}</span>
            </label>
          ))}
        </div>
        <FieldError state={state} field="roles" />
      </fieldset>

      <fieldset className="form-step" aria-describedby={describedBy("model")}>
        <legend>
          <span className="mono">02</span> How would you like to work with us?
        </legend>
        <div className="option-grid">
          {modelOptions.map((name) => (
            <label className="option" key={name}>
              <input type="radio" name="model" value={name} defaultChecked={values?.model === name} />
              <span>{name}</span>
            </label>
          ))}
        </div>
        <FieldError state={state} field="model" />
      </fieldset>

      <fieldset className="form-step">
        <legend>
          <span className="mono">03</span> Team size and timing
        </legend>
        <div className="form-row">
          <label className="field">
            <span>Team size</span>
            <select
              name="teamSize"
              defaultValue={values?.teamSize ?? ""}
              aria-invalid={invalid("teamSize")}
              aria-describedby={describedBy("teamSize")}
            >
              <option value="" disabled>
                Choose one
              </option>
              {hireRequest.teamSizes.map((size) => (
                <option key={size}>{size}</option>
              ))}
            </select>
            <FieldError state={state} field="teamSize" />
          </label>
          <label className="field">
            <span>When do you want to start?</span>
            <select
              name="timeline"
              defaultValue={values?.timeline ?? ""}
              aria-invalid={invalid("timeline")}
              aria-describedby={describedBy("timeline")}
            >
              <option value="" disabled>
                Choose one
              </option>
              {hireRequest.timelines.map((timeline) => (
                <option key={timeline}>{timeline}</option>
              ))}
            </select>
            <FieldError state={state} field="timeline" />
          </label>
        </div>
      </fieldset>

      <fieldset className="form-step">
        <legend>
          <span className="mono">04</span> About the work
        </legend>
        <label className="field">
          <span>What are you building, and where do you need help?</span>
          <textarea
            name="project"
            rows={6}
            maxLength={4000}
            defaultValue={values?.project}
            placeholder="The product or workflow, your stack, and what a good first milestone would look like."
            aria-invalid={invalid("project")}
            aria-describedby={describedBy("project")}
          />
          <FieldError state={state} field="project" />
        </label>
      </fieldset>

      <fieldset className="form-step">
        <legend>
          <span className="mono">05</span> Your details
        </legend>
        <div className="form-row form-row-3">
          <label className="field">
            <span>Name</span>
            <input
              name="name"
              autoComplete="name"
              maxLength={120}
              defaultValue={values?.name}
              aria-invalid={invalid("name")}
              aria-describedby={describedBy("name")}
            />
            <FieldError state={state} field="name" />
          </label>
          <label className="field">
            <span>Work email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={200}
              defaultValue={values?.email}
              aria-invalid={invalid("email")}
              aria-describedby={describedBy("email")}
            />
            <FieldError state={state} field="email" />
          </label>
          <label className="field">
            <span>Company</span>
            <input
              name="company"
              autoComplete="organization"
              maxLength={160}
              defaultValue={values?.company}
              aria-invalid={invalid("company")}
              aria-describedby={describedBy("company")}
            />
            <FieldError state={state} field="company" />
          </label>
        </div>
      </fieldset>

      <div className="form-honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <div className="form-submit">
        <button className="button" type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send request"}
          {pending ? null : <span aria-hidden="true">→</span>}
        </button>
        <p>
          We only use these details to reply to your request. <a href="/privacy">Privacy policy</a>
        </p>
      </div>
    </form>
  );
}
