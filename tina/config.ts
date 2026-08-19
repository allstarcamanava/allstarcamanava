    // Tina config for Allstar Camanava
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
    // Tina will generate the admin app into _site/admin
    outputFolder: "admin",
    // Jekyll’s build output folder
    publicFolder: "_site",
      
    // ADD THIS LINE HERE TO SKIP CLOUD SCHEMA MISMATCH CRASHES:
    skipCloudChecks: true,
  },
  media: {
    tina: {
      mediaRoot: "assets/uploads",
      // Media URLs are relative to the built site
      publicFolder: "_site",
    },
  },

  search: {
    tina: {
      indexerToken: process.env.TINA_SEARCH_TOKEN,
      stopwordLanguages: ["eng"],
    },
    indexBatchSize: 100,
    maxSearchIndexFieldLength: 100,
  },
    
  schema: {
    collections: [
      // ---- Site-wide copy: hero, about, contact, stats ------
        {
        name: "site",
        label: "Site Settings",
        path: "_data",
        format: "yml", // 💡 Changed from "yaml" to "yml"
        match: { 
          include: "site" 
        },
        ui: {
            allowedActions: {
                create: false,
                delete: false,
            },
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
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
            ],
          },
          {
            type: "object",
            name: "about",
            label: "About — Intro",
            fields: [
              { type: "string", name: "eyebrow", label: "Eyebrow label" },
              {
                type: "string",
                name: "intro",
                label: "Intro paragraph",
                ui: { component: "textarea" },
              },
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
              {
                type: "boolean",
                name: "phone_available",
                label: "Phone number available?",
              },
              {
                type: "string",
                name: "phone_number",
                label: "Phone number (e.g. +639171234567)",
              },
              {
                type: "string",
                name: "service_area",
                label: "Service area description",
              },
              {
                type: "string",
                name: "address_note",
                label: "Address note / placeholder text",
              },
              {
                type: "string",
                name: "facebook_url",
                label: "Facebook page URL",
              },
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
        ui: {
          allowedActions: { create: false, delete: false },
          global: true,
        },
        fields: [
          {
            type: "object",
            name: "items",
            label: "Service Cards",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.title }),
              defaultItem: {
                number: "0X",
                emoji: "✨",
                title: "New Service",
                description: "",
              },
            },
            fields: [
              { type: "string", name: "number", label: "Number (e.g. 01)" },
              { type: "string", name: "emoji", label: "Emoji" },
              { type: "string", name: "title", label: "Title" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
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
        ui: {
          allowedActions: { create: false, delete: false },
          global: true,
        },
        fields: [
          {
            type: "object",
            name: "items",
            label: "Milestones",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.title }),
              defaultItem: {
                number: "0X",
                title: "New Milestone",
                description: "",
              },
            },
            fields: [
              { type: "string", name: "number", label: "Number (e.g. 01)" },
              { type: "string", name: "title", label: "Title" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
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
        ui: {
          allowedActions: { create: false, delete: false },
          global: true,
        },
        fields: [
          {
            type: "object",
            name: "items",
            label: "Bulletin Posts",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.title }),
              defaultItem: {
                icon: "📌",
                title: "New Post",
                description: "",
              },
            },
            fields: [
              { type: "string", name: "icon", label: "Emoji icon" },
              { type: "string", name: "title", label: "Title" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
            ],
          },
        ],
      },
    ],
  },
});
