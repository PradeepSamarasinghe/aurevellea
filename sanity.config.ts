import { loadEnvConfig } from "@next/env";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { article } from "./sanity/schemaTypes/article";

loadEnvConfig(process.cwd());

export default defineConfig({
  name: "aurevellea",
  title: "Aurevellea",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "missing-project-id",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  plugins: [structureTool()],
  schema: {
    types: [article],
  },
});
