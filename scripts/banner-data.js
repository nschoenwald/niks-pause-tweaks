/**
 * The look of the banner: its values, their defaults and limits.
 *
 * The setting is an empty object until a GM saves a look. Foundry's banner (or the game system's) stays as it is then.
 *
 * @introduced v14.0.0
 */
import { MODULE_ID } from "./context.js";

export const BANNER_SETTING = "banner";

/** The allowed values of `textTransform`, with their labels. */
export const TEXT_TRANSFORMS = {
    none: "NPT.config.textTransform.none",
    uppercase: "NPT.config.textTransform.uppercase",
    capitalize: "NPT.config.textTransform.capitalize"
};

/** Foundry's own look. Empty texts mean "as in Foundry": its translated text, its color and its font. */
export const DEFAULT_BANNER = Object.freeze({
    image: "ui/pause.svg",
    opacity: 100,
    width: 100,
    height: 100,
    speed: 5,
    positionX: 0,
    positionY: 50,
    gradient: true,
    pulse: true,
    showText: true,
    text: "",
    color: "",
    fontFamily: "",
    fontWeight: "",
    fontStyle: "",
    fontSize: 1.6,
    textTransform: "uppercase",
    shadow: false
});

export const FONT_STYLES = ["normal", "italic"];

/** Limits of the number values. */
const RANGES = {
    opacity: [0, 100],
    width: [1, 4000],
    height: [1, 4000],
    speed: [0, 3600],
    positionX: [-50, 50],
    positionY: [0, 100],
    fontSize: [0.1, 50]
};

/**
 * Complete a stored or entered look: missing and invalid values become the default, numbers stay within their limits.
 * @param {object} source
 * @returns {typeof DEFAULT_BANNER}
 */
export function normalizeBanner(source) {
    const banner = { ...DEFAULT_BANNER };
    for (const [key, fallback] of Object.entries(DEFAULT_BANNER)) {
        const value = source?.[key];
        if ((value === undefined) || (value === null)) continue;
        if (typeof fallback === "number") {
            const number = value === "" ? NaN : Number(value);
            if (Number.isFinite(number)) banner[key] = Math.clamp(number, ...RANGES[key]);
        }
        else if (typeof fallback === "boolean") banner[key] = String(value) === "true";
        else banner[key] = String(value).trim();
    }
    if (banner.color && !CSS.supports("color", banner.color)) banner.color = DEFAULT_BANNER.color;
    if (!(banner.textTransform in TEXT_TRANSFORMS)) banner.textTransform = DEFAULT_BANNER.textTransform;
    if (!(Number(banner.fontWeight) >= 1)) banner.fontWeight = DEFAULT_BANNER.fontWeight;
    if (!FONT_STYLES.includes(banner.fontStyle)) banner.fontStyle = DEFAULT_BANNER.fontStyle;
    return banner;
}

/** The saved look, or null if there is none. */
export function getBanner() {
    const stored = game.settings.get(MODULE_ID, BANNER_SETTING);
    return foundry.utils.isEmpty(stored) ? null : normalizeBanner(stored);
}
