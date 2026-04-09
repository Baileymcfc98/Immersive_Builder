/* ============================================================
   PROPERTIES PANEL
   ------------------------------------------------------------
   Displays editable properties for selected items.
   This version is lightweight and will be expanded later.
   ============================================================ */

import { PanelManager } from "./panelManager.js";

export const PropertiesPanel = (() => {
    function openForItem(item) {
        if (!item) return;

        const type = item.dataset.type || "unknown";
        const id = item.dataset.id || "unknown";

        const html = `
            <h3>Item Properties</h3>
            <p>ID: ${id}</p>
            <p>Type: ${type}</p>
        `;

        PanelManager.setPropertiesContent(html);
        PanelManager.showPropertiesPanel();
    }

    function close() {
        PanelManager.hidePropertiesPanel();
    }

    return {
        openForItem,
        close,
    };
})();
