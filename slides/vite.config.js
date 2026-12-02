import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  root: resolve("slides"),
  base: "./",
  build: {
    outDir: resolve("dist/slides"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve("slides/index.html"),
        nodeExpress: resolve("slides/node-express/index.html"),
        expressEjs: resolve("slides/express-ejs/index.html"),
        dataLogik: resolve("slides/data-logik/index.html"),
        persistensJson: resolve("slides/persistens-json/index.html"),
        restApi: resolve("slides/rest-api/index.html"),
        arkitektur: resolve("slides/arkitektur/index.html"),
        fejlhaandteringSikkerhed: resolve("slides/fejlhaandtering-sikkerhed/index.html"),
        reactIntro: resolve("slides/react-intro/index.html"),
        supabaseAuth: resolve("slides/supabase-auth/index.html"),
        bearerToken: resolve("slides/bearer-token/index.html"),
        sessionExpiration: resolve("slides/session-expiration/index.html"),
        vejledningProjekt: resolve("slides/vejledning-projekt/index.html")
      }
    }
  }
});
