/**
 * The fonts and font weights to choose from.
 *
 * @introduced v14.0.0
 */
const NAMED_WEIGHTS = { normal: 400, bold: 700 };

/** Fonts added by GMs in Foundry's font settings. */
const getCustomFonts = () => game.settings.get("core", "fonts") ?? {};

/**
 * @param {string} selected     The saved font. It stays in the list if it isn't installed anymore.
 * @returns {{value: string, label: string, group?: string}[]}
 */
export function getFontChoices(selected) {
    const custom = Object.keys(getCustomFonts());
    const core = Object.keys(CONFIG.fontDefinitions).filter(name => !custom.includes(name));
    const toChoices = (names, group) => names.sort((a, b) => a.localeCompare(b, game.i18n.lang))
        .map(name => ({ value: name, label: name, group }));
    const choices = [
        { value: "", label: _loc("NPT.config.default") },
        ...toChoices(core, _loc("NPT.config.fontFamily.core")),
        ...toChoices(custom, _loc("NPT.config.fontFamily.custom"))
    ];
    if (!choices.some(c => c.value === selected)) choices.push({ value: selected, label: selected });
    return choices;
}

/**
 * The weights a font has. Regular and Bold are always included, since browsers can draw any font in bold.
 * @param {string} family
 * @param {string} selected     The saved weight. It stays in the list if the font doesn't have it.
 * @returns {{value: string, label: string}[]}
 */
export function getWeightChoices(family, selected) {
    const faces = [CONFIG.fontDefinitions[family], getCustomFonts()[family]].flatMap(d => d?.fonts ?? []);
    const weights = new Set([400, 700]);
    for (const { weight = 400 } of faces) {
        // Custom fonts store numbers, font definitions mostly texts. Variable fonts have a range: "300 800"
        const [from, to = from] = String(weight).split(" ").map(w => NAMED_WEIGHTS[w] ?? Number(w));
        if (Number.isFinite(from)) weights.add(from);
        for (const w of Object.values(CONST.FONT_WEIGHTS)) {
            if ((w >= from) && (w <= to)) weights.add(w);
        }
    }
    if (Number(selected)) weights.add(Number(selected));
    const names = Object.fromEntries(Object.entries(CONST.FONT_WEIGHTS).map(([name, weight]) => [weight, name]));
    return [
        { value: "", label: _loc("NPT.config.default") },
        ...[...weights].sort((a, b) => a - b).map(w => ({ value: String(w), label: `${names[w] ?? ""} ${w}`.trim() }))
    ];
}
