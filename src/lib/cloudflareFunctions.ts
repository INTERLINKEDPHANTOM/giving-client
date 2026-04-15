import { supabase } from "@/integrations/supabase/client";

const JSON_HEADERS = { "Content-Type": "application/json" };

const getSupabaseFunctionUrl = (functionName: string): string => {
  const baseUrl = import.meta.env.VITE_SUPABASE_URL;
  if (!baseUrl) throw new Error("VITE_SUPABASE_URL is not configured");
  return `${String(baseUrl).replace(/\/$/, "")}/functions/v1/${functionName}`;
};

export const invokeBackendFunction = async <T>(functionName: string, body: Record<string, unknown>): Promise<T> => {
  try {
    const localResponse = await fetch(`/api/${functionName}`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(body),
    });

    if (localResponse.ok) {
      return (await localResponse.json()) as T;
    }
  } catch {
    // Silent fallback to Supabase function invoke.
  }

  const { data, error } = await supabase.functions.invoke(functionName, { body });
  if (error) throw error;
  return data as T;
};

export const fetchStreamedBackendFunction = async (
  functionName: string,
  body: Record<string, unknown>,
): Promise<Response> => {
  let localFailure = "";

  try {
    const localResponse = await fetch(`/api/${functionName}`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(body),
    });

    if (localResponse.ok && localResponse.body) {
      return localResponse;
    }

    localFailure = await localResponse.text();
  } catch (error) {
    localFailure = error instanceof Error ? error.message : "Cloudflare function unavailable";
  }

  const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!supabasePublishableKey) {
    throw new Error(`Cloudflare function failed and VITE_SUPABASE_PUBLISHABLE_KEY is missing: ${localFailure}`);
  }

  const response = await fetch(getSupabaseFunctionUrl(functionName), {
    method: "POST",
    headers: {
      ...JSON_HEADERS,
      Authorization: `Bearer ${supabasePublishableKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok || !response.body) {
    const upstreamError = await response.text();
    throw new Error(`Function failed. Cloudflare: ${localFailure || "n/a"}. Supabase: ${upstreamError || response.status}`);
  }

  return response;
};
