"use server";

import {
  type HireRequestState,
  hireRequestMailConfig,
  isLikelySpam,
  parseHireRequest,
  sendHireRequest,
} from "../../lib/hire-request";

export async function submitHireRequest(previous: HireRequestState, form: FormData): Promise<HireRequestState> {
  const attempt = previous.attempt + 1;
  const config = hireRequestMailConfig();
  if (!config) {
    return { status: "error", message: "The form isn't available right now. Please email us instead.", attempt };
  }
  if (isLikelySpam(form, Date.now())) {
    return { status: "sent", attempt };
  }

  const { request, errors } = parseHireRequest(form);
  if (errors && Object.keys(errors).length > 0) {
    return {
      status: "invalid",
      message: "Please check the highlighted fields.",
      fieldErrors: errors,
      values: request,
      attempt,
    };
  }
  const failed: HireRequestState = {
    status: "error",
    message: "We couldn't send your request. Please try again or email us.",
    values: request,
    attempt,
  };

  try {
    const sent = await sendHireRequest(config, request);
    if (!sent) {
      return failed;
    }
  } catch {
    return failed;
  }
  return { status: "sent", attempt };
}
