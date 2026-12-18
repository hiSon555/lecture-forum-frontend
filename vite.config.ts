import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
        oxc: {
    plugins: {
        styledComponents: {
            displayName: true,
                ssr: true,
                fileName: true,
        },
    },
},
});
