const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// Keep global references of the window objects
let mainWindow;
let splashWindow;

function createSplashWindow() {
  // Create the splash screen window
  splashWindow = new BrowserWindow({
    width: 1920,
    height: 1080,
    fullscreen: true, // Use fullscreen mode
    frame: false, // Remove window borders
    alwaysOnTop: true,
    transparent: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    show: false,
    resizable: false,
    skipTaskbar: true,
    center: true
  });

  // Load the splash screen HTML
  splashWindow.loadFile('src/splash.html');

  // Show splash screen when ready
  splashWindow.once('ready-to-show', () => {
    splashWindow.setFullScreen(true);
    splashWindow.show();
  });

  // Handle splash window closed
  splashWindow.on('closed', () => {
    splashWindow = null;
  });
}

function createMainWindow() {
  // Create the main browser window
  mainWindow = new BrowserWindow({
    width: 1920,
    height: 1080,
    fullscreen: true, // Start in full screen mode
    frame: false, // Remove window borders
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true, // Enable remote module for window controls
      webSecurity: false, // Disable web security for microphone access
      allowRunningInsecureContent: true, // Allow insecure content
      experimentalFeatures: true // Enable experimental features for better media support
    },
    icon: path.join(__dirname, 'assets/icon.png'), // Optional icon
    show: false // Don't show until ready
  });

  // Load the JioPC interface HTML file
  mainWindow.loadFile('src/jiopc-interface.html');
  
  // Expose a global function to close the app
  mainWindow.webContents.executeJavaScript(`
    window.closeElectronApp = function() {
      require('electron').ipcRenderer.send('close-app');
    };
  `);

  // Handle permission requests
  mainWindow.webContents.session.setPermissionRequestHandler((webContents, permission, callback) => {
    console.log('Permission requested:', permission);
    if (permission === 'media' || permission === 'microphone') {
      // Allow microphone access
      console.log('Granting microphone permission');
      callback(true);
    } else {
      console.log('Denying permission for:', permission);
      callback(false);
    }
  });

  // Handle permission check results
  mainWindow.webContents.session.setPermissionCheckHandler((webContents, permission, requestingOrigin, details) => {
    console.log('Permission check:', permission, 'for origin:', requestingOrigin);
    if (permission === 'media' || permission === 'microphone') {
      return true;
    }
    return false;
  });

  // Show main window when ready and close splash screen
  mainWindow.once('ready-to-show', () => {
    // Wait for any key press on splash screen before transitioning
    if (splashWindow) {
      // Add key press listener to splash screen
      splashWindow.webContents.executeJavaScript(`
        let keyPressed = false;
        
        // Add visual indicator that user should press any key
        const loadingText = document.querySelector('.loading-text');
        const originalText = loadingText.textContent;
        
        // Update loading text to indicate key press needed
        loadingText.textContent = 'Press any key to continue...';
        loadingText.style.animation = 'fadeInOut 1s ease-in-out infinite';
        
        // Add key press listener
        document.addEventListener('keydown', function(event) {
          if (!keyPressed) {
            keyPressed = true;
            loadingText.textContent = 'Loading...';
            
            // Notify main process that key was pressed
            require('electron').ipcRenderer.send('splash-key-pressed');
          }
        });
        
        // Also listen for mouse clicks
        document.addEventListener('click', function(event) {
          if (!keyPressed) {
            keyPressed = true;
            loadingText.textContent = 'Loading...';
            
            // Notify main process that key was pressed
            require('electron').ipcRenderer.send('splash-key-pressed');
          }
        });
      `);
    } else {
      mainWindow.show();
      mainWindow.setFullScreen(true);
    }
  });

  // Add keyboard shortcuts for full screen toggle
  mainWindow.webContents.on('before-input-event', (event, input) => {
    // F11 or Cmd+Ctrl+F to toggle full screen
    if (input.key === 'F11' || (input.meta && input.control && input.key === 'f')) {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
    }
    // Escape to exit full screen
    if (input.key === 'Escape' && mainWindow.isFullScreen()) {
      mainWindow.setFullScreen(false);
    }
  });

  // Enable dev tools based on environment variable
  if (process.env.DEV_TOOLS === 'true') {
    mainWindow.webContents.openDevTools();
  }

  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createWindow() {
  // Create splash screen first
  createSplashWindow();
  
  // Then create main window
  createMainWindow();
}

// This method will be called when Electron has finished initialization
app.whenReady().then(() => {
  // Request microphone permission on app startup
  if (process.platform === 'darwin') {
    // On macOS, request microphone permission
    app.requestSingleInstanceLock();
  }
  createWindow();
});

// Quit when all windows are closed
app.on('window-all-closed', () => {
  // On macOS, keep the app running even when all windows are closed
  // unless the user explicitly quits with Cmd + Q
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On macOS, re-create a window when the dock icon is clicked
  // and there are no other windows open
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Handle IPC message to close the app
ipcMain.on('close-app', () => {
  console.log('Received close-app message from renderer');
  app.quit();
});

// Handle splash screen key press
ipcMain.on('splash-key-pressed', () => {
  console.log('Key pressed on splash screen, transitioning to main window');
  
  if (splashWindow && mainWindow) {
    // Fade out the splash window
    splashWindow.webContents.executeJavaScript(`
      document.body.style.opacity = '0';
      document.body.style.transition = 'opacity 0.8s ease';
    `);
    
    // After fade out, close splash and show main window
    setTimeout(() => {
      splashWindow.close();
      mainWindow.show();
      // Ensure full screen mode is active
      mainWindow.setFullScreen(true);
      
      // Fade in the main window
      mainWindow.webContents.executeJavaScript(`
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.8s ease';
      `);
    }, 800);
  }
});

// Security: Prevent new window creation
app.on('web-contents-created', (event, contents) => {
  contents.on('new-window', (event, navigationUrl) => {
    event.preventDefault();
  });
});
