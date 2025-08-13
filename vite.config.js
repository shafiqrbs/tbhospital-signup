import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			"@": "/src",
			"@components": "/src/common/components",
			"@utils": "/src/common/utils",
			"@assets": "/src/assets",
			"@hooks": "/src/common/hooks",
			"@modules": "/src/modules",
			"@constant": "/src/common/constant",

			"@tabler/icons-react": "@tabler/icons-react/dist/esm/icons/index.mjs",
		},
	},
});
