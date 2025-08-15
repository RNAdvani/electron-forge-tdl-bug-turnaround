// copyNative.js
import fs from 'fs';
import path from 'path';

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  console.log(`Copied: ${src} -> ${dest}`);
}

const buildDir = path.resolve('.vite/build');

// Source locations in node_modules
const tdlNodeSrc = path.resolve('node_modules/tdl/bin/win32-x64-136/tdl.node');
const tdjsonDllSrc = path.resolve('node_modules/@prebuilt-tdlib/win32-x64/tdjson.dll');

// Destination in build output
const tdlNodeDest = path.join(buildDir, 'tdl.node');
const tdjsonDllDest = path.join(buildDir, 'tdjson.dll');

copyFile(tdlNodeSrc, tdlNodeDest);
copyFile(tdjsonDllSrc, tdjsonDllDest);
