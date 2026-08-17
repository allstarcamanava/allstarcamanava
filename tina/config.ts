import { defineConfig } from "tinacms";

const branch =
  process.env.TINA_BRANCH ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  build: {
    outputFolder: "admin",
    publicFolder: "./",
  },
  media: {
    tina: {
      mediaRoot: "assets/uploads",
      publicFolder: "./",
    },
  },
  schema: {
    collections: [
      // your collections here
    ],
  },
});
