import { app, BrowserWindow } from 'electron';
import fs from 'fs';
import * as url from 'url';
import path from 'path';

// Force addon.js inside tdl to use our copied native module
process.env.TDL_BINARY_PATH = path.join(__dirname, 'native', 'tdl.node');

// Now require the normal tdl package JS wrapper
const tdl = require('tdl');
console.log(tdl);
console.log(tdl.createClient);

const createClient = tdl.createClient

// Copy native addon + DLL next to each other so Windows can load them
function prepareNative() {
  const isDev = !app.isPackaged;

  const tdlNodeSrc = path.resolve('node_modules/tdl/bin/win32-x64-136/tdl.node');
  const tdjsonDllSrc = path.resolve('node_modules/@prebuilt-tdlib/win32-x64/tdjson.dll');

  const destDir = isDev
    ? path.resolve('.vite/native')
    : path.dirname(app.getPath('exe'));

  fs.mkdirSync(destDir, { recursive: true });

  fs.copyFileSync(tdlNodeSrc, path.join(destDir, 'tdl.node'));
  fs.copyFileSync(tdjsonDllSrc, path.join(destDir, 'tdjson.dll'));

  return destDir;
}

let mainWindow: BrowserWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  if (!app.isPackaged) {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadURL(
      url.format({
        pathname: path.join(__dirname, '../index.html'),
        protocol: 'file:',
        slashes: true,
      })
    );
  }
}

app.whenReady().then(() => {
  const nativeDir = prepareNative();

  // Change working directory so Windows finds the DLL
  process.chdir(nativeDir);

  // Load the addon directly from copied path

  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
