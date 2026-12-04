import {writeFileSync,readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const root='wordpress-export/landing-page';
writeFileSync(root+'/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bangladesh Chef Academy</title></head><body><div id="root"></div><script type="module" src="/src/wordpress-main.tsx"></script></body></html>');
writeFileSync(root+'/src/wordpress-main.tsx','import React from "react";import {createRoot} from "react-dom/client";import "./styles.css";import Index from "./routes/index";createRoot(document.getElementById("root")!).render(<Index/>);');
writeFileSync(root+'/vite.wordpress.config.mjs',`import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import tailwind from '@tailwindcss/vite';import {fileURLToPath} from 'node:url';export default defineConfig({base:'./',plugins:[react(),tailwind()],resolve:{alias:{'@':fileURLToPath(new URL('./src',import.meta.url))}},build:{outDir:'dist'}});`);
execFileSync('npm',['install','--no-audit','--no-fund','--legacy-peer-deps'],{cwd:root,stdio:'inherit'});
execFileSync('npx',['vite','build','--config','vite.wordpress.config.mjs'],{cwd:root,stdio:'inherit'});
console.log('Standalone landing compiled.');
