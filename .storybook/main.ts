// This file has been automatically migrated to valid ESM format by Storybook.
import { createRequire } from "node:module";
import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import svgr from "vite-plugin-svgr";
import path from "path";
import i18nAutoNamespacePlugin from "../scripts/i18n-namespace-plugin.js";
import docgenPlugin from "../scripts/docgen-plugin.js";

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  stories: [
    "../docs/**/*.mdx",
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-mcp",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
    "storybook-react-i18next",
    "@storybook/addon-themes",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },

  staticDirs: [
    "../public", //言語ファイル
    // `/favicon.svg` を既定のアイコン（Storybook のロゴ）から差し替える。リンクは
    // manager-head.html に書いてある。実体を `public/` 直下に置かないのは npm パッケージに
    // 同梱させないため
    { from: "../public/images/icons/favicon.svg", to: "/favicon.svg" },
  ],

  viteFinal: async (config) => {
    // Viteの設定をマージ
    return mergeConfig(config, {
      base: "./",
      publicDir: false,
      resolve: {
        alias: [
          {
            find: "wimui",
            replacement: path.resolve(process.cwd(), "src"),
          },
        ],
      },
      plugins: [
        i18nAutoNamespacePlugin(),
        docgenPlugin(),
        {
          name: "force-resolve-storybook-blocks",
          enforce: "pre",
          resolveId(id: string) {
            if (id === "@storybook/blocks") {
              return path.resolve(
                process.cwd(),
                "node_modules/@storybook/blocks/dist/index.mjs",
              );
            }
          },
        },
        {
          name: "fix-vitest-path",
          transformIndexHtml(html: string) {
            return html.replace(
              /\/vite-inject-mocker-entry\.js/g,
              "./vite-inject-mocker-entry.js",
            );
          },
        },
        svgr(),
        config.mode !== "development" &&
          ViteImageOptimizer({
            png: { quality: 80 },
            jpeg: { quality: 80 },
            jpg: { quality: 80 },
            webp: { quality: 80 },
            svg: {
              multipass: true,
              plugins: [
                {
                  name: "preset-default",
                  params: {
                    overrides: {
                      removeViewBox: false,
                      removeEmptyAttrs: false,
                    },
                  },
                },
              ],
            },
          }),
      ].filter(Boolean) as any,
      optimizeDeps: {
        include: [
          // React core — avoids per-request CJS→ESM transform
          "react",
          "react/jsx-runtime",
          "react-dom",
          "react-dom/client",
          // i18n
          "i18next",
          "react-i18next",
          // UI utilities bundled with components
          "classnames",
          "@floating-ui/react",
          // Heavy visualisation libraries
          "recharts",
          "@xyflow/react",
          "@fullcalendar/react",
          "@fullcalendar/react/daygrid",
          "@fullcalendar/react/timegrid",
          "@fullcalendar/react/interaction",
          "temporal-polyfill",
          // Media tag reader
          "music-metadata",
        ],
        exclude: ["@storybook/blocks"],
      },
      build: {
        chunkSizeWarningLimit: 2000,
      },
    });
  },
  storySorts: [
    {
      order: [
        "Getting Started",
        ["Installation", "Registry", "Using with AI", "Playground"],
        "Foundation",
        ["Philosophy", "Accessibility", "Voice & Tone", "*"],
        "Token",
        [
          "Overview",
          "Colors",
          "Typography Tokens",
          "Spacings & Radius",
          "Density",
          "Presets",
          "Effects",
          "Breakpoints",
          "PCCS",
          "*",
        ],
        "Standardization",
        [
          "Overview",
          "Styling Standardization",
          "Labeling Standardization",
          "Action Standardization",
          "Input Area Standardization",
          "Numeric Input Standardization",
          "Text Area Standardization",
          "Selection Group Standardization",
          "Range Selection Standardization",
          "Data Display Standardization",
          "Data Indicator Standardization",
          "List Item Standardization",
          "Table Standardization",
          "State Area Standardization",
          "Sequence Standardization",
          "Feedback Standardization",
          "Progress Indicator Standardization",
          "Overlay Standardization",
          "Navigation Standardization",
          "App Layout",
          "QA & Standardization Summary",
          "*",
        ],
        "Architecture",
        [
          "Internal Core Components",
          "CSS Strategy",
          "Z-Index System",
          "Unit Selection",
          "*",
        ],
        "Components",
        [
          "Typography & Icons",
          ["Overview", "*"],
          "Layout",
          ["Overview", "*"],
          "App Shell",
          ["Overview", "*"],
          "Buttons",
          ["Overview", "*"],
          "Basic Inputs",
          ["Overview", "*"],
          "Advanced Inputs",
          ["Overview", "*"],
          "Selection Controls",
          ["Overview", "*"],
          "Pickers & Sliders",
          ["Overview", "*"],
          "Form Layout",
          ["Overview", "*"],
          "Data Containers",
          ["Overview", "*"],
          "Data Indicators",
          ["Overview", "*"],
          "Data Structures",
          ["Overview", "*"],
          "Alerts & Notifications",
          ["Overview", "*"],
          "Overlays",
          ["Overview", "*"],
          "Loading States",
          ["Overview", "*"],
          "Navigation Elements",
          ["Overview", "*"],
          "Navigation Utilities",
          ["Overview", "*"],
          "Media",
          ["Overview", "*"],
          "Visualization",
          ["Overview", "*"],
          "Utilities",
          ["Overview", "*"],
          "Internal",
          ["Overview", "*"],
          "*",
        ],
        "Patterns",
        ["Recipes", "*"],
        "ToDo",
        "*",
      ],
    },
  ],
};

export default config;
