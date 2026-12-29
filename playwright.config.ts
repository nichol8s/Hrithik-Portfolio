import {defineConfig} from "@playwright/test";
export default defineConfig({
 testDir:"./tests",fullyParallel:false,workers:1,timeout:45000,expect:{timeout:12000},
 reporter:[["list"],["html",{outputFolder:"docs/phase8/test-report",open:"never"}]],
 use:{baseURL:"http://localhost:3001",headless:false,viewport:{width:1440,height:900},trace:"retain-on-failure",
 launchOptions:{executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"}},
});
