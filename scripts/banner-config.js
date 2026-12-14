/**
 * The window with the look of the pause banner.
 *
 * @introduced v14.0.0
 */
import { BANNER_SETTING, DEFAULT_BANNER, TEXT_TRANSFORMS, getBanner, normalizeBanner } from "./banner-data.js";
import { MODULE_ID } from "./context.js";
import { getFontChoices, getWeightChoices } from "./fonts.js";

const { ApplicationV2, DialogV2, HandlebarsApplicationMixin } = foundry.applications.api;

export class PauseBannerConfig extends HandlebarsApplicationMixin(ApplicationV2) {
    /** @override */
    static DEFAULT_OPTIONS = {
        id: "npt-banner-config",
        tag: "form",
        classes: ["npt-config"],
        window: { title: "NPT.config.title", icon: "fa-solid fa-circle-pause", contentClasses: ["standard-form"] },
        position: { width: 560, height: "auto" },
        // Stays open, so a GM who paused the game can try out different looks
        form: { handler: PauseBannerConfig.#onSubmit, closeOnSubmit: false },
        actions: { reset: PauseBannerConfig.#onReset }
    };

    /** @override */
    static PARTS = {
        tabs: { template: "templates/generic/tab-navigation.hbs" },
        image: { template: `modules/${MODULE_ID}/templates/config-image.hbs`, scrollable: [""] },
        text: { template: `modules/${MODULE_ID}/templates/config-text.hbs`, scrollable: [""] },
        footer: { template: "templates/generic/form-footer.hbs" }
    };

    /** @override */
    static TABS = {
        main: {
            tabs: [
                { id: "image", icon: "fa-solid fa-image", label: "NPT.config.tabs.image" },
                { id: "text", icon: "fa-solid fa-font", label: "NPT.config.tabs.text" }
            ],
            initial: "image"
        }
    };

    /** @override */
    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        const saved = getBanner();
        const banner = saved ?? DEFAULT_BANNER;
        return Object.assign(context, {
            rootId: this.id,
            banner,
            defaultText: _loc("GAME.Paused"),
            fonts: getFontChoices(banner.fontFamily),
            weights: getWeightChoices(banner.fontFamily, banner.fontWeight),
            styles: {
                "": _loc("NPT.config.default"),
                normal: _loc("FONTS.Styles.Normal"),
                italic: _loc("FONTS.Styles.Italic")
            },
            textTransforms: TEXT_TRANSFORMS,
            buttons: [
                { type: "submit", icon: "fa-solid fa-floppy-disk", label: "NPT.config.save" },
                {
                    type: "button", action: "reset", icon: "fa-solid fa-arrow-rotate-left", label: "NPT.config.reset",
                    disabled: !saved
                }
            ]
        });
    }

    /** @override */
    async _onFirstRender(context, options) {
        await super._onFirstRender(context, options);
        // Invalid numbers are corrected on save. The browser would block saving without a message if they are in the
        // other tab.
        this.element.noValidate = true;
    }

    /** @override */
    _onChangeForm(formConfig, event) {
        super._onChangeForm(formConfig, event);
        if (event.target.name === "fontFamily") this.#updateWeights(event.target.value);
    }

    /** Offer the weights of another font, and keep the chosen weight if the font has it. */
    #updateWeights(family) {
        const select = this.element.elements.fontWeight;
        const current = select.value;
        const choices = getWeightChoices(family);
        select.replaceChildren(...foundry.applications.fields.createSelectInput({ options: choices }).children);
        select.value = choices.some(c => c.value === current) ? current : "";
    }

    /** @this {PauseBannerConfig} */
    static async #onSubmit(_event, _form, formData) {
        await game.settings.set(MODULE_ID, BANNER_SETTING, normalizeBanner(formData.object));
        ui.notifications.info("NPT.notifications.saved", { localize: true });
        await this.render();
    }

    /** @this {PauseBannerConfig} */
    static async #onReset() {
        const confirmed = await DialogV2.confirm({
            window: { title: "NPT.config.reset" },
            content: `<p>${_loc("NPT.config.resetConfirm")}</p>`
        });
        if (!confirmed) return;
        await game.settings.set(MODULE_ID, BANNER_SETTING, {});
        await this.render();
    }
}
