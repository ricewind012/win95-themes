# Fluxer

![Preview](../assets/preview/fluxer/chat.png)

## Installing

> [!NOTE]
> This currently does not work due to [this](https://feedback.fluxer.com/p/4846/cannot-import-css-files-from-trusted-sites) bug.
>
> For now, install from this link: https://fluxer.com/theme/04d3e82df041ed99. That means no auto-updating.
>
> For other colors, put the below links' contents into your quick CSS right at the bottom.

1. Open Settings > Themes > Quick CSS.
2. Add `https://raw.githubusercontent.com` to "Trusted Sites".
3. Paste this URL into the theme box:

   ```
   https://raw.githubusercontent.com/ricewind012/win95-themes/refs/heads/dist/dist/fluxer.css
   ```

   If you wish to use other colors, paste one of these links into the text box:

   ```
   https://raw.githubusercontent.com/ricewind012/win95-themes/refs/heads/master/src/shared/colors/hotdogstand.css
   https://raw.githubusercontent.com/ricewind012/win95-themes/refs/heads/master/src/shared/colors/vgui.css
   https://raw.githubusercontent.com/ricewind012/win95-themes/refs/heads/master/src/shared/colors/win2000.css
   ```

## Caveats

1. This theme assumes default Fluxer settings (but supports native & in-app titlebars).
2. These things are not themed because they are stupid duplicates of already existing components:

   - All the various popovers (e.g. forum sorting), and tooltips (e.g. message reaction)
   - All the various settings sections/text
   - Guild header popout
   - Threads view (kind of)
