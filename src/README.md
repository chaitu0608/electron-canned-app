# Source Files

This folder contains all the frontend files for your Electron app. You can easily replace these files to customize your application.

## File Structure

```
src/
├── index.html      # Main HTML file
├── style.css       # CSS styles
├── script.js       # JavaScript functionality
├── splash.html     # Splash screen HTML
└── README.md       # This file
```

## How to Replace Files

### Replace the entire frontend:
1. Delete the current files in this folder
2. Add your new `index.html`, `style.css`, and `script.js` files
3. Make sure your HTML file references the CSS and JS files correctly:
   ```html
   <link rel="stylesheet" href="style.css">
   <script src="script.js"></script>
   ```

### Keep the splash screen:
- If you want to keep the splash screen functionality, don't delete `splash.html`
- If you want to remove the splash screen, delete `splash.html` and update `main.js` to remove splash screen code

### Customize the splash screen:
- Edit `splash.html` to match your app's design
- The splash screen should be 400x300 pixels for best results

## Important Notes

- **File names**: Keep the exact file names (`index.html`, `style.css`, `script.js`) or update `main.js` accordingly
- **Relative paths**: CSS and JS files should be referenced with relative paths in your HTML
- **Electron features**: If you need Electron-specific features, make sure to enable them in `main.js`
- **Window controls**: The current setup includes custom window controls for borderless design

## Testing Your Changes

After replacing files, test your app with:
```bash
npm start
```

## Building for Distribution

After making changes, rebuild your app:
```bash
npm run build:all
```

