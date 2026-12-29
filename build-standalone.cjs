/* Builds a no-dev-server copy into ./standalone (open standalone/index.html directly, even from file://).
   Needs only esbuild + react/react-dom:  npm run standalone                                            */
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const nodePaths = (process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean);
fs.mkdirSync('standalone', { recursive: true });

esbuild.buildSync({
  entryPoints: ['src/main.jsx'],
  bundle: true, minify: true, format: 'iife',
  jsx: 'automatic', nodePaths,
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.js': 'jsx' },
  outfile: 'standalone/bundle.js',
});


fs.writeFileSync('standalone/index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NOOLAM — Kanchipuram Silk</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="bundle.css">
</head>
<body class="is-loading">
<div id="root"></div>
<script>window.__ASSET_BASE__ = '../public/assets/';</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="bundle.js"></script>
</body>
</html>
`);
console.log('standalone/ ready');
