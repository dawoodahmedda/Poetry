import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "7s59irqi",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true
});