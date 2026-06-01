// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { config } from 'node:process';
 
export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect:{
    timeout:30000,
  },

  reporter: 'html',

  use : {
    browserName: 'chromium',
    screenshot: 'on',
    headless: false,
    trace: 'on'  //to get details on every step . [Detailed log]

  },
  
  });

  