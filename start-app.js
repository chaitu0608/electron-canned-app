#!/usr/bin/env node

/**
 * This script launches the Electron app with the appropriate flags
 * to bypass sandbox permission issues in development environments.
 */

const { spawn } = require('child_process');
const path = require('path');
const electron = require('electron');

console.log('Starting JioPC application...');

// Launch electron with the --no-sandbox flag
const child = spawn(electron, ['.', '--no-sandbox'], {
  stdio: 'inherit',
  cwd: __dirname
});

child.on('close', (code) => {
  console.log(`JioPC application exited with code ${code}`);
});

process.on('SIGINT', () => {
  child.kill('SIGINT');
});