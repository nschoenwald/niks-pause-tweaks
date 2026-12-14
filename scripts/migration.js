/**
 * Copies the look saved with the original Alternative Pause Icon once. The original data is left untouched, and a look
 * already saved here wins.
 *
 * @introduced v14.0.0
 */
import { BANNER_SETTING, getBanner, normalizeBanner } from "./banner-data.js";
import { LEGACY_ID, MODULE_ID, MODULE_NAME } from "./context.js";

/** The defaults of the original, for looks saved by versions that didn't have all settings yet. */
const LEGACY_DEFAULTS = {
    path: "icons/svg/clockwork.svg",
    opacity: 50,
    dimensionX: 100,
    dimensionY: 100,
    textColor: "#EEEEEE",
    shadow: false,
    gradient: true,
    fontSize: 1.75,
    fontCaps: "uppercase",
    speed: 5,
    pulse: true,
    positionX: 0,
    positionY: 50
};

export async function migrateFromLegacy() {
    if (!game.user.isActiveGM || game.settings.get(MODULE_ID, "legacyMigrated")) return;
    try {
        // The original module isn't active, so its setting isn't registered
        const stored = game.settings.storage.get("world").find(s => s.key === `${LEGACY_ID}.allSettings`);
        const legacy = typeof stored?.value === "string" ? JSON.parse(stored.value) : stored?.value;
        if (!getBanner() && !foundry.utils.isEmpty(legacy)) {
            await game.settings.set(MODULE_ID, BANNER_SETTING, convertLegacyBanner(legacy));
            ui.notifications.info("NPT.notifications.migrated", { localize: true });
        }
        await game.settings.set(MODULE_ID, "legacyMigrated", true);
    } catch (err) {
        console.warn(`${MODULE_NAME} | Copying the look of Alternative Pause Icon failed. It's tried again on the next start.`, err);
    }
}

/**
 * @param {object} legacy     The value of the original's setting `allSettings`.
 * @returns {object}          The same look as a value of our setting.
 */
export function convertLegacyBanner(legacy) {
    const old = { ...LEGACY_DEFAULTS, ...legacy };
    // "None" or a size of 0 meant no image
    const hasImage = old.path && (old.path !== "None") && (Number(old.dimensionX) !== 0) && (Number(old.dimensionY) !== 0);
    // The original saved Foundry's text in the GM's language. Left empty, everyone gets it in their own.
    const isDefaultText = (old.text === undefined) || [_loc("GAME.Paused"), "Game Paused"].includes(old.text);
    return normalizeBanner({
        image: hasImage ? old.path : "",
        opacity: old.opacity,
        width: old.dimensionX || LEGACY_DEFAULTS.dimensionX,
        height: old.dimensionY || LEGACY_DEFAULTS.dimensionY,
        speed: old.speed || 0,
        positionX: old.positionX,
        positionY: old.positionY,
        gradient: old.gradient,
        pulse: old.pulse,
        showText: old.text !== "",
        text: isDefaultText ? "" : old.text,
        color: old.textColor,
        fontFamily: old.fontName,
        fontWeight: { normal: "400", bold: "700" }[old.fontWeight] ?? old.fontWeight,
        fontStyle: old.fontStyle,
        fontSize: old.fontSize,
        textTransform: old.fontCaps,
        shadow: old.shadow
    });
}
