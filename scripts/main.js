/**
 * Entry point: registers the settings and starts the banner.
 *
 * @introduced v14.0.0
 */
import { initBanner } from "./banner.js";
import { LEGACY_ID, MODULE_NAME } from "./context.js";
import { migrateFromLegacy } from "./migration.js";
import { registerSettings } from "./settings.js";

/** The module stays off while the original Alternative Pause Icon is active, since both change the same banner. */
const isLegacyActive = () => !!game.modules.get(LEGACY_ID)?.active;

Hooks.once("init", () => {
    if (!isLegacyActive()) registerSettings();
});

Hooks.once("setup", () => {
    if (!isLegacyActive()) initBanner();
});

Hooks.once("ready", () => {
    if (!isLegacyActive()) {
        migrateFromLegacy();
        return;
    }
    console.warn(`${MODULE_NAME} | Turned off because the original Alternative Pause Icon is active.`);
    if (game.user.isGM) ui.notifications.warn("NPT.notifications.legacyActive", { localize: true, permanent: true });
});
