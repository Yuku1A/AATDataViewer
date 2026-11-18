import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import license from "rollup-plugin-license";

// https://vitejs.dev/config/
export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        comments: {
          legal: true,
        },
      },
    },
  },
  plugins: [
    react(),
    viteSingleFile(),
    license({
      banner: {
        commentStyle: "ignored",
        content: `
          Bundle of <%= pkg.name %>
          Dependencies:
          <% _.forEach(dependencies, function (dependency) { %>
            <% print(dependency.text()) %>
            ---
          <% }) %>
        `,
      },
      thirdParty: {
        includePrivate: true,
        includeSelf: true,
        multipleVersions: true,
        output: () => {},
      },
    }),
  ],
  server: {
    port: 6020,
  },
});
