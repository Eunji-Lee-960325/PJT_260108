import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // Since we are not using a nested 'src' folder, we tell Vite to look at the root
    root: '.',
    build: {
        outDir: 'dist',
    }
});