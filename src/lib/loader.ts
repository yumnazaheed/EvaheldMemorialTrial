import type { LoaderFunctionArgs } from "react-router";
import { fetchMemorialBySlug } from "./api";
import type { LoaderData } from "./types";

// Loader function for the memorial page
export const loadMemorial = async ({
  params,
}: LoaderFunctionArgs): Promise<LoaderData> => {
  const slug = params.slug;

  if (!slug) {
    throw new Error("Memorial slug is required");
  }

  const memorial = await fetchMemorialBySlug(slug);
  // Add mock delay for testing loading states
  return { memorial };
};
