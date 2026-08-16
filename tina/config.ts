import { defineConfig } from "tinacms";

// ============================================================
// TinaCMS config for a Jekyll site.
// Content lives in Jekyll's own _data/*.yml files — Tina just
// gives you a form-based editor on top of them. Jekyll itself
// never needs to know Tina exists; it only ever sees plain YAML.
//
// Docs: https://tina.io/docs/frameworks/jekyll
// ============================================================
export default defineConfig({
  branch: process.env.GITHUB_BRANCH ||
    process.env.VERCEL_GIT_COMMIT_REF ||
    process.env.HEAD ||
    "main",

  // Required for editing the deployed (production) site — create a
  // free project at https://app.tina.io and fill these in via env
  // vars. Leave blank to use Tina locally only (`tinacms dev`).
  clientId: process.env.TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",

  build: {
    outputFolder: "admin",
    // Jekyll treats any folder not prefixed with "_" as public,
    // so the compiled admin app lives at /admin and is served
    // as a normal static asset alongside the rest of the site.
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
      // ---- Site-wide copy: hero, about, contact, stats ------
      {
        name: "site",
        label: "Site Settings",
        path: "_data",
        format: "yaml",
        match: { include: "site" },
        ui: {
          // Single-document collection — always edits _data/site.yml,
          // never shows a "create new" option.
          allowedActions: { create: false, delete: false },
          global: true,
        },
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Home — Hero",
            fields: [
              { type: "string", name: "eyebrow", label: "Eyebrow label" },
              { type: "string", name: "heading_line1", label: "Headline (part 1)" },
              { type: "string", name: "heading_emphasis", label: "Headline (emphasized word)" },
              { type: "string", name: "heading_line2", label: "Headline (part 2)" },
              { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "about",
            label: "About — Intro",
            fields: [
              { type: "string", name: "eyebrow", label: "Eyebrow label" },
              { type: "string", name: "intro", label: "Intro paragraph", ui: { component: "textarea" } },
              { type: "string", name: "quote", label: "Pull quote" },
            ],
          },
          {
            type: "object",
            name: "stats",
            label: "Home — Stat Card",
            fields: [
              { type: "string", name: "cities_count", label: "Number" },
              { type: "string", name: "cities_label", label: "Label" },
            ],
          },
          {
            type: "object",
            name: "contact",
            label: "Contact Info",
            fields: [
              { type: "string", name: "email", label: "Email address" },
              { type: "boolean", name: "phone_available", label: "Phone number available?" },
              { type: "string", name: "phone_number", label: "Phone number (e.g. +639171234567)" },
              { type: "string", name: "service_area", label: "Service area description" },
              { type: "string", name: "address_note", label: "Address note / placeholder text" },
              { type: "string", name: "facebook_url", label: "Facebook page URL" },
            ],
          },
        ],
      },

      // ---- Services grid -------------------------------------
      {
        name: "services",
        label: "Services",
        path: "_data",
        format: "yaml",
        match: { include: "services" },
        ui: { allowedActions: { create: false, delete: false }, global: true },
        fields: [
          {
            type: "object",
            name: "items",
            label: "Service Cards",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.title }),
              defaultItem: { number: "0X", emoji: "✨", title: "New Service", description: "" },
            },
            fields: [
              { type: "string", name: "number", label: "Number (e.g. 01)" },
              { type: "string", name: "emoji", label: "Emoji" },
              { type: "string", name: "title", label: "Title" },
              { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
            ],
          },
        ],
      },

      // ---- Club history timeline ------------------------------
      {
        name: "history",
        label: "Club History",
        path: "_data",
        format: "yaml",
        match: { include: "history" },
        ui: { allowedActions: { create: false, delete: false }, global: true },
        fields: [
          {
            type: "object",
            name: "items",
            label: "Milestones",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.title }),
              defaultItem: { number: "0X", title: "New Milestone", description: "" },
            },
            fields: [
              { type: "string", name: "number", label: "Number (e.g. 01)" },
              { type: "string", name: "title", label: "Title" },
              { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
            ],
          },
        ],
      },

      // ---- Home page bulletin list ----------------------------
      {
        name: "bulletin",
        label: "Home Bulletin",
        path: "_data",
        format: "yaml",
        match: { include: "bulletin" },
        ui: { allowedActions: { create: false, delete: false }, global: true },
        fields: [
          {
            type: "object",
            name: "items",
            label: "Bulletin Posts",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.title }),
              defaultItem: { icon: "📌", title: "New Post", description: "" },
            },
            fields: [
              { type: "string", name: "icon", label: "Emoji icon" },
              { type: "string", name: "title", label: "Title" },
              { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
            ],
          },
        ],
      },
    ],
  },
});
