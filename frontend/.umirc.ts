import { defineConfig } from "umi";

export default defineConfig({
  routes: [
    { path: "/", component: "Input" },
    { path: "/score", component: "Score" },
  ],
  npmClient: "npm",
});
