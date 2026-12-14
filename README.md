# Nik's Pause Tweaks

![Foundry v14](https://img.shields.io/badge/Foundry-v14-orange)
[![Latest Downloads](https://img.shields.io/github/downloads/nschoenwald/niks-pause-tweaks/latest/module.zip?label=latest%20downloads)](https://github.com/nschoenwald/niks-pause-tweaks/releases/latest)
[![Total Downloads](https://img.shields.io/github/downloads/nschoenwald/niks-pause-tweaks/module.zip?label=total%20downloads)](https://github.com/nschoenwald/niks-pause-tweaks/releases)

**Nik's Pause Tweaks** lets you design the banner that is shown while the game is paused: the image, the text, the font,
the position and the animation.

Based on [Alternative Pause Icon](https://gitlab.com/Freeze020/pause-icon) by Freeze (MIT license), with bug fixes and
without reloads. See [What's different from Alternative Pause Icon](#whats-different-from-alternative-pause-icon).

---

## Compatibility

- **Foundry VTT**: V14 (14.371 or newer)
- **Systems**: all. Banners of game systems, such as the one of D&D 5e, stay until you save a look of your own.
- **Languages**: English, German and Spanish (by Jose Lozano). Texts which aren't translated are shown in English.
- **Alternative Pause Icon**: don't run both. Nik's Pause Tweaks turns itself off while the original is active.

---

## Switching from Alternative Pause Icon

Deactivate Alternative Pause Icon and activate Nik's Pause Tweaks. When a GM logs in, your saved look is copied over
once. The data of Alternative Pause Icon stays untouched, so you can switch back.

Two things can look different afterwards:

- Banners close to the top or bottom of the screen move a little, because they no longer leave it.
- If you never saved a look, you see the banner of Foundry or your game system instead of the clockwork.

---

## How to use it

Open **Configure Settings → Nik's Pause Tweaks → Change Pause Banner** as a GM. Pause the game first: then you see every
change as soon as you save it. Everyone in the world sees the same banner.

**Restore Original Banner** deletes your look and brings back the banner of Foundry or the game system.

| Setting | Default | What it does |
|---|---|---|
| **Image** | Foundry's | Any image, also animated ones. Leave it empty for none. |
| **Opacity** | 100 % | Lower values make the image more transparent |
| **Size** | 100 × 100 | The area of the image in pixels. The image keeps its proportions |
| **Seconds per Rotation** | 5 | 0 is no rotation |
| **Horizontal / Vertical Position** | Center | Where the banner is. The image and the text never leave the screen |
| **Gradient** | On | The dark band behind the image and the text |
| **Pulsing Animation** | On | The image and the text slowly grow and shrink |
| **Show Text**, **Text** | On, Foundry's | Leave the text empty for Foundry's, which everyone sees in their own language |
| **Color**, **Font**, **Font Weight**, **Font Style** | Foundry's | The look of the text. Fonts you added in Foundry's settings can be chosen too |
| **Font Size** | 1.6 em | Long texts are wrapped |
| **Capitalization** | Uppercase | As entered, all uppercase, or the first letter of every word |
| **Shadow** | Off | A soft dark shadow around the text |

---

## What's different from Alternative Pause Icon

- **No reload:** a saved look shows right away, for everyone.
- **Fonts** stay as they are when you change something else, and font weights of your own fonts are remembered.
- **Nothing leaves the screen**, whatever the position, and long texts no longer overlap.
- **Images** aren't stretched, and are loaded before the first pause.
- **System banners** stay until you save a look, and you can go back to them.

The [changelog](CHANGELOG.md) has the full list.

---

## Installation

In Foundry's **Add-on Modules** tab, click **Install Module** and paste this manifest URL:

```
https://github.com/nschoenwald/niks-pause-tweaks/releases/latest/download/module.json
```

---

## Credits and license

MIT license, see [LICENSE](LICENSE). Alternative Pause Icon was created by
[Freeze](https://gitlab.com/Freeze020/pause-icon). The Spanish translation is by Jose Lozano, and parts of the German
one are by Nico Feiertag.

---

All modules by Nik, with what they do: **[nschoenwald.github.io](https://nschoenwald.github.io/)**
