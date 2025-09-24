# My Electron App

A minimal cross-platform Electron application that runs on Linux, Windows, and macOS.

## Project Structure

```
my-electron-app/
├── package.json          # Dependencies and build configuration
├── main.js              # Main Electron process
├── index.html           # Main HTML file
├── style.css            # CSS styling
├── script.js            # JavaScript functionality
└── README.md            # This file
```

## Features

- ✅ Cross-platform support (Linux, Windows, macOS)
- ✅ Modern, responsive UI with CSS animations
- ✅ Interactive JavaScript functionality
- ✅ Platform information display
- ✅ Click counter demo
- ✅ Live time display with timer toggle
- ✅ Development tools support via environment variable

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

## Development

2. **Run the app in development mode:**
   ```bash
   npm start
   ```

3. **Run with developer tools enabled:**
   ```bash
   DEV_TOOLS=true npm start
   ```

## Building for Production

4. **Build for all platforms:**
   ```bash
   npm run build:all
   ```

5. **Build for specific platforms:**
   ```bash
   # Linux only
   npm run build:linux
   
   # Windows only
   npm run build:windows
   
   # macOS only
   npm run build:macos
   ```

6. **Build using the dist script:**
   ```bash
   npm run dist
   ```

## Build Output

The built applications will be available in the `dist/` directory:
- **Linux**: AppImage file
- **Windows**: NSIS installer
- **macOS**: DMG file

## Platform-Specific Behavior

- **Linux/Windows**: App quits when all windows are closed
- **macOS**: App stays running when all windows are closed (standard macOS behavior)
- **All platforms**: Proper window management and security features

## Development Tools

Enable developer tools by setting the `DEV_TOOLS` environment variable to `true`:
```bash
DEV_TOOLS=true npm start
```

## Requirements

- Node.js 16+ 
- npm 7+
- Platform-specific build tools (for building)

## License

MIT
