/* ============================================================
   PANEL MANAGER
   Manages:
     - Left dock (resource folders)
     - Properties panel (right side)
   ============================================================ */

export const PanelManager = (() => {
    let leftDock = null;
    let propertiesPanel = null;

    function init() {
        leftDock = document.getElementById("left-dock");
        propertiesPanel = document.getElementById("properties-panel");

        if (!leftDock) {
            console.warn('PanelManager: #left-dock not found.');
            return;
        }

        renderLeftDock();
    }

    function renderLeftDock() {
        leftDock.innerHTML = `
            <div class="dock-section">
                <div class="dock-title">Resources</div>
                <button class="dock-btn" data-folder="planets">📁 Planets</button>
                <button class="dock-btn" data-folder="infocards">📁 InfoCards</button>
                <button class="dock-btn" data-folder="nametags">📁 NameTags</button>
            </div>

            <div class="dock-section">
                <div class="dock-title">Widgets</div>
                <button class="dock-btn" data-folder="widgets">📁 Widget Library</button>
            </div>
        `;

        leftDock.querySelectorAll(".dock-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const target = btn.dataset.folder;
                console.log("Open folder:", target);
            });
        });
    }

    function showPropertiesPanel() {
        if (!propertiesPanel) return;
        propertiesPanel.classList.remove("hidden");
    }

    function hidePropertiesPanel() {
        if (!propertiesPanel) return;
        propertiesPanel.classList.add("hidden");
    }

    function setPropertiesContent(html) {
        if (!propertiesPanel) return;
        propertiesPanel.innerHTML = html;
    }

    return {
        init,
        showPropertiesPanel,
        hidePropertiesPanel,
        setPropertiesContent,
    };
})();
