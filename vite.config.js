import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative paths let the site run from any address, including username.github.io/curveball
export default defineConfig({ base: './', plugins: [react()] });
