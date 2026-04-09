/* ============================================================
   APP ENTRY POINT - TOOLBAR ASSET ENHANCER
   Adds the drag-items library to the existing page UI without
   replacing the large inline app already running in index.html.
   ============================================================ */

import { Toolbar } from "./ui/toolbar.js";

window.addEventListener("DOMContentLoaded", () => {
  try {
    Toolbar.init();
    console.log("Toolbar asset enhancer loaded.");
  } catch (error) {
    console.error("Toolbar asset enhancer failed:", error);
  }
});
