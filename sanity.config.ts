import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { article } from "./sanity/schemaTypes/article";

export default defineConfig({
  name: "aurevellea",
  title: "Aurevellea",
  projectId:
    process.env.SANITY_STUDIO_PROJECT_ID ||
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
    "missing-project-id",
  dataset:
    process.env.SANITY_STUDIO_DATASET ||
    process.env.NEXT_PUBLIC_SANITY_DATASET ||
    "production",
  plugins: [structureTool()],
  schema: {
    types: [article],
  },
});
