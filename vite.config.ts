import tailwindcss from '@tailwindcss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

const config = defineConfig({
	plugins: [
		devtools(),
		nitro({ rollupConfig: { external: [/^@sentry\//] } }),
		tailwindcss(),
    tanstackStart({
      server: {
        build: {
          inlineCss: true
        }
      }
		}),
		viteReact(),
	],
	resolve: { tsconfigPaths: true },
	ssr: { external: ['better-auth', '@better-auth/core', 'better-call', '@aws-sdk/*'] },
})

export default config
