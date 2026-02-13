const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

// Enable logging
const fs = require('fs');
const logPath = path.join(app.getPath('userData'), 'app.log');

function log(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}\n`;
  fs.appendFileSync(logPath, logMessage);
  console.log(message);
}

let mainWindow;
let djangoProcess;

const isDev = !app.isPackaged;

function startDjangoServer() {
  log('Starting Django server...');
  
  const backendPath = isDev 
    ? path.join(__dirname, '../backend')
    : path.join(process.resourcesPath, 'app/backend');
  
  log(`Backend path: ${backendPath}`);
  
  // Start Django server
  djangoProcess = spawn('python', ['manage.py', 'runserver', '8000'], {
    cwd: backendPath,
    shell: true,
    stdio: 'pipe'
  });

  djangoProcess.stdout.on('data', (data) => {
    log(`Django: ${data}`);
  });

  djangoProcess.stderr.on('data', (data) => {
    log(`Django Error: ${data}`);
  });

  djangoProcess.on('close', (code) => {
    log(`Django process exited with code ${code}`);
  });

  // Wait for Django to start
  return new Promise((resolve) => {
    setTimeout(resolve, 5000);
  });
}

function createWindow() {
  log('Creating main window...');
  
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../public/icon.png')
  });

  // Load the app
  if (isDev) {
    // In development, load from vite dev server
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    // In production, load from built files
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Open external links in default browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  log('Main window created successfully');
}

app.whenReady().then(async () => {
  log('App is ready, starting...');
  
  // Start Django server
  await startDjangoServer();
  
  // Create the window
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  log('All windows closed');
  
  // Kill Django process
  if (djangoProcess) {
    djangoProcess.kill();
  }
  
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  log('App is quitting...');
  if (djangoProcess) {
    djangoProcess.kill();
  }
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  log(`Uncaught Exception: ${error.message}\n${error.stack}`);
});

process.on('unhandledRejection', (reason, promise) => {
  log(`Unhandled Rejection: ${reason}`);
});
