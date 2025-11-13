import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig, loadEnv, PluginOption } from "vite";

import sparkPlugin from "@github/spark/spark-vite-plugin";
import createIconImportProxy from "@github/spark/vitePhosphorIconProxyPlugin";
import { resolve } from 'path'

const projectRoot = process.env.PROJECT_ROOT || import.meta.dirname

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '')
  
  console.log('🔍 Environment check:')
  console.log('  VITE_PORT from env:', env.VITE_PORT)
  console.log('  VITE_HOST from env:', env.VITE_HOST)
  console.log('  Mode:', mode)
  
  const port = Number(env.VITE_PORT) || 5173
  console.log('  Configured port:', port)
  
  return {
    plugins: [
      react(),
      tailwindcss(),
      // DO NOT REMOVE
      createIconImportProxy() as PluginOption,
      sparkPlugin() as PluginOption,
      // Override Spark plugin's port configuration
      {
        name: 'configure-server-port',
        config() {
          return {
            server: {
              port: port,
              strictPort: true, // Fail if port is already in use
            }
          }
        }
      }
    ],
    resolve: {
      alias: {
        '@': resolve(projectRoot, 'src')
      }
    },
    server: {
      port: port,
      host: env.VITE_HOST || 'localhost',
      open: false,
    },
    preview: {
      port: port,
      host: env.VITE_HOST || 'localhost',
    },
  }
});
