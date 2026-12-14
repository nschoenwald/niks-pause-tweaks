/**
 * Registers the settings and the menu that edits the look of the banner.
 *
 * @introduced v14.0.0
 */
import { refreshBanner } from "./banner.js";
import { PauseBannerConfig } from "./banner-config.js";
import { BANNER_SETTING } from "./banner-data.js";
import { MODULE_ID } from "./context.js";

export function registerSettings() {
    game.settings.register(MODULE_ID, BANNER_SETTING, {
        scope: "world",
        config: false,
        type: Object,
        default: {},
        onChange: () => refreshBanner()
    });

    // Set once the data of the original module was copied
    game.settings.register(MODULE_ID, "legacyMigrated", {
        scope: "world",
        config: false,
        type: Boolean,
        default: false
    });

    game.settings.registerMenu(MODULE_ID, "bannerMenu", {
        name: "NPT.settings.menu.name",
        label: "NPT.settings.menu.label",
        hint: "NPT.settings.menu.hint",
        icon: "fa-solid fa-circle-pause",
        type: PauseBannerConfig,
        restricted: true
    });
}
