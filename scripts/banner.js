/**
 * Shows the saved look on Foundry's pause banner.
 *
 * Styles are set inline, because game systems and UI modules style `#pause` too.
 *
 * @introduced v14.0.0
 */
import { getBanner } from "./banner-data.js";

/** Id of our render hook, or null while there is no saved look. */
let hookId = null;

/** Called in `setup`, before Foundry renders the banner for the first time. */
export function initBanner() {
    updateHook();
}

/** Show a changed look right away. Called on every client when the setting changes. */
export async function refreshBanner() {
    updateHook();
    if (!ui.pause?.rendered) return;
    // A new element, so that nothing of the previous look (or of the game system's) stays behind
    await ui.pause.close({ animate: false });
    await ui.pause.render({ force: true });
}

/**
 * Only listen while there is a saved look: some systems (D&D 5e) leave the banner alone as soon as another listener
 * exists, so without a look theirs would disappear for nothing.
 */
function updateHook() {
    const active = !!getBanner();
    if (active && (hookId === null)) hookId = Hooks.on("renderGamePause", onRenderGamePause);
    else if (!active && (hookId !== null)) {
        Hooks.off("renderGamePause", hookId);
        hookId = null;
    }
}

/**
 * Also runs while the game isn't paused: the hidden banner loads the image, so it's there on the first pause.
 * @param {GamePause} _app
 * @param {HTMLElement} element
 */
function onRenderGamePause(_app, element) {
    const banner = getBanner();
    const img = element.querySelector("img");
    const caption = element.querySelector("figcaption");
    if (!banner || !img || !caption) return;

    const content = document.createElement("div");
    content.className = "npt-content";
    content.append(img, caption);
    element.append(content);

    styleBanner(element, content, banner);
    styleImage(img, banner);
    styleCaption(caption, banner);
}

/**
 * Position the banner. Its own size is part of the position, as in `background-position`: 0 and 100 (or -50 and 50)
 * touch the edges of the screen, so the content never leaves it.
 */
function styleBanner(element, content, { positionX, positionY, gradient, pulse }) {
    Object.assign(element.style, {
        height: "auto",
        margin: "0",
        padding: "20px 0",
        left: `${positionX}vw`,
        top: `${positionY}vh`,
        translate: `0 ${-positionY}%`
    });
    content.style.translate = `${-positionX}%`;
    if (!gradient) element.style.background = "none";
    if (!pulse) element.style.animation = "none";
}

function styleImage(img, { image, opacity, width, height, speed }) {
    if (!image) {
        img.remove();
        return;
    }
    img.addEventListener("error", () => img.remove(), { once: true });
    img.src = image;
    Object.assign(img.style, {
        opacity: String(opacity / 100),
        width: `${width}px`,
        height: `${height}px`,
        objectFit: "contain"
    });
    img.classList.toggle("fa-spin", speed > 0);
    img.style.setProperty("--fa-animation-duration", `${speed}s`);
}

function styleCaption(caption, banner) {
    if (!banner.showText) {
        caption.remove();
        return;
    }
    // Without a text of its own, the banner keeps Foundry's, in the language of each user
    if (banner.text) caption.textContent = banner.text;
    Object.assign(caption.style, {
        fontSize: `${banner.fontSize}em`,
        lineHeight: "1.2",
        textTransform: banner.textTransform
    });
    if (banner.color) caption.style.color = banner.color;
    // Quoted, or names with a number such as "My Font 2" would be invalid
    if (banner.fontFamily) caption.style.fontFamily = `${JSON.stringify(banner.fontFamily)}, var(--font-serif)`;
    if (banner.fontWeight) caption.style.fontWeight = banner.fontWeight;
    if (banner.fontStyle) caption.style.fontStyle = banner.fontStyle;
    if (banner.shadow) caption.style.textShadow = "0 0 20px #000000";
}
