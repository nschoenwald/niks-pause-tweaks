# Changelog

All notable changes to this project will be documented in this file.

## [14.0.0] - 2026-12-14

First release of Nik's Pause Tweaks, a fork of Alternative Pause Icon 14.001 by Freeze.

### Added
- **Switching from Alternative Pause Icon:** your saved look is copied over once. The data of Alternative Pause Icon stays as it was.
- **Restore Original Banner:** go back to the banner of Foundry or your game system with one click.
- **Show Text:** hide the text and only show the image.

### Changed
- **No reload:** a saved look shows right away, for everyone.
- **Game systems:** the banner of your system, such as the one of D&D 5e, stays until you save a look of your own.
- **Text:** leave it empty, and everyone sees Foundry's text in their own language.
- **Images** keep their proportions, and are loaded before the first pause.
- **Positions** at the edge of the screen keep the whole image and text visible. Banners close to the top or bottom move a little.

### Fixed
- **Font:** saving another setting no longer changes the font to Arial. There is a "Default" option now.
- **Font weight:** the weight of fonts you added yourself is no longer reset when you open the settings.
- **Font names** with numbers, such as "My Font 2", work.
- **Gradient and pulsing animation** come back when you turn them on again.
- **Long texts** and large fonts no longer overlap.
- **Empty or invalid numbers** no longer distort the banner.
- **Older looks:** looks saved before version 13.002 pulse again, and opening the settings no longer moves them to the top.
- **Missing images** leave only the text instead of a broken image.
