# 🎤 Microphone Troubleshooting Guide

## Quick Fixes

### 1. **Restart the Application**
```bash
# Stop the current app (Ctrl+C) and restart
npm start
```

### 2. **Check System Permissions (macOS)**
1. Go to **System Preferences** → **Security & Privacy** → **Privacy** → **Microphone**
2. Make sure your terminal/Electron app is allowed to access the microphone
3. If not listed, add it manually

### 3. **Browser Permissions**
- When prompted, click **"Allow"** for microphone access
- If you accidentally denied, refresh the page and try again

## Debug Steps

### Step 1: Use the Debug Tool
1. Open `debug-mic.html` in your browser
2. Click "Test Microphone Access"
3. Check the debug log for specific error messages

### Step 2: Check Console Logs
1. Open Developer Tools (F12)
2. Look for microphone-related error messages
3. Common errors:
   - `NotAllowedError`: Permission denied
   - `NotFoundError`: No microphone found
   - `NotSupportedError`: Browser doesn't support getUserMedia

### Step 3: Test in Different Browsers
- Chrome: Usually works best
- Firefox: May need additional permissions
- Safari: Limited support for speech recognition

## Common Issues & Solutions

### Issue: "Microphone access denied"
**Solution:**
1. Check system microphone permissions
2. Refresh the page and try again
3. Make sure no other app is using the microphone

### Issue: "No microphone found"
**Solution:**
1. Check if microphone is connected
2. Test microphone in other applications
3. Check system audio settings

### Issue: "Speech recognition not supported"
**Solution:**
1. Use Chrome or Edge browser
2. Make sure you're using HTTPS (for web version)
3. Check if speech recognition is enabled in browser settings

## Advanced Troubleshooting

### For Electron Apps:
1. **Check Electron version**: Make sure you're using a recent version
2. **macOS permissions**: Grant microphone access to Terminal/Electron
3. **Code signing**: On macOS, you may need to sign the app for permissions

### For Web Browsers:
1. **HTTPS required**: Speech recognition only works on HTTPS (except localhost)
2. **Browser flags**: Enable experimental features if needed
3. **Extensions**: Disable ad blockers or privacy extensions temporarily

## Testing Commands

```bash
# Test if microphone is working at system level
# On macOS:
system_profiler SPAudioDataType

# Check if Electron has proper permissions
# Look for microphone-related errors in console
```

## File Structure
```
electron-canned-app/
├── main.js                    # Electron main process
├── src/index.html            # Main app with voice features
├── debug-mic.html            # Debug tool for testing
└── MICROPHONE_TROUBLESHOOTING.md  # This guide
```

## Still Having Issues?

1. **Check the debug tool**: `debug-mic.html`
2. **Look at console logs**: Press F12 and check for errors
3. **Try different browsers**: Chrome usually works best
4. **Check system permissions**: Make sure microphone access is allowed
5. **Restart everything**: Close all browser tabs and restart the app

## Contact Support

If none of these solutions work, please provide:
1. Operating system version
2. Browser version
3. Error messages from console
4. Results from the debug tool
