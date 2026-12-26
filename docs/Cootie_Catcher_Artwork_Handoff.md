# Cootie Catcher artwork: handoff for a fresh chat

Prepared 7 October 2026. Attach **this Markdown file** and `Cootie_Catcher_Artwork_Source.zip` to the new chat. The ZIP contains the current public site's editable static source and its accepted Halloween artwork. The old classroom handoff is historical context; the source in this ZIP describes the product to update.

## Task to give the new chat

> Improve the **existing free public Class Cootie Catchers site** by replacing the sparse corner icons with original, richly detailed black-and-white drawings that children aged 9–12 can color. Halloween already looks good and must remain the visual quality reference. Create artwork for every other menu choice: **43 named occasions plus one reusable “My own occasion” design**. Integrate the drawings into the supplied site, check every printed corner crop, both languages and both paper sizes, and publish the finished update to the same public site. Keep the accepted folding and print geometry, challenge generation, student/adult name features, and existing Halloween picture. Work through all themes; a few sample pictures are not a completed task.

## Current product and authority

- Public site: <https://class-cootie-catchers.icedrift66.chatgpt.site/>
- Sites project ID: `appgprj_6ac5ab3d4b1c81918136a56c831ea951`. Reuse this exact project; do not create a replacement site.
- Source checkpoint at handoff: commit `bcf5f021fb74ae5974e88e4ecd2b48a6dfaf45e4`, deployed version 2 (`appgprj_6ac5ab3d4b1c81918136a56c831ea951~appgver_37d56780b7dc8191a22e6fd07089e2f0`). If the live source has advanced, open the existing Site and reconcile before editing.
- It is a static, account-free English/Thai generator for US, UK and Thai classroom holidays and festivals. Teachers can paste student names, choose 0–10 named adults, create individual class pages, and print A4 or US Letter. Names and edits stay in the browser.
- The user physically accepted the original 200 mm foldable paper layout. **Preserve it.** The Halloween page is the accepted example of full, interesting coloring art. The user's current feedback is: “Halloween page looks good because of embedded drawings for coloring. All others don't look good.”
- The previous `Cootie_Catcher_Public_Business_Handoff.md` described an older standalone classroom file and an undecided paid offering. That is no longer the current product scope. Do not infer a paid tier or use its classroom roster in this public site.

## What is in the ZIP

| Path | Purpose |
| --- | --- |
| `site/.openai/hosting.json` | Existing Site ID and static directory. |
| `site/dist/index.html` | UI and the accepted printable SVG template. |
| `site/dist/style.css` | Screen and print CSS. |
| `site/dist/data.js` | All exact theme IDs, English/Thai labels, and activity data. |
| `site/dist/app.js` | Page generation, `decorate()`, rendering and printing. |
| `site/dist/halloween.png` | Accepted 1254 × 1254 px black-and-white collage; retain it. |
| `site/dist/*.ttf` and license files | Bundled print fonts and their licenses. |
| `reference/crop-map.svg` | Diagram of the four current crop windows over a 1254 × 1254 image. This is a placement aid, not artwork for publication. |

There are no student rosters, browser data, passwords or Git credentials in the ZIP. The older standalone accepted HTML has real classroom names embedded, so it is deliberately excluded. The current site source already contains its accepted printable geometry.

## Artwork target

Create **one original themed collage image per choice**, matching the Halloween file's dimensions and ability to fill four 48 × 48 mm corner windows. Each image should have enough varied, recognizably themed doodles across the *actual crop areas*, with large enclosed white regions that children can color. It should feel like a complete coloring illustration, not four small symbols floating in white boxes. Adapt density and tone to the occasion: Halloween can be spooky; remembrance, faith and civic occasions should be respectful.

Recommended first route: generate a 1254 × 1254 px square collage for each occasion, then use the existing four SVG crop windows unchanged. This is the smallest code change and uses the Halloween method already proven by printing. The crop windows overlap and do **not** correspond to the four corners of the source PNG; inspect the supplied crop map before composing or selecting art. If repeated collage attempts cannot make all four print crops look good, generate four controlled square illustrations for that theme and alter only the corner-image filling code. Keep the four 48 mm locations and all paper geometry fixed.

**Image brief for every theme:** clean black ink outlines on white; lively hand-drawn coloring-page look with varied object sizes, decorative details and clear closed coloring areas; four dense and balanced crop regions; no gray wash, gradients or colored fills; no words, dates, numerals, logos or watermarks inside the image (the UI is bilingual, and generated text is unreliable); no heavy black masses that make coloring pointless. The art should remain legible on an ordinary black-and-white classroom printer.

### Exact crop geometry to preserve

The source image is 1254 × 1254 px. `index.html` contains four nested SVG windows, clockwise from the printed page's top left:

| Printed corner | Page SVG `(x,y)` in the 200 mm square | Size | Source `viewBox` |
| --- | --- | --- | --- |
| Top left | `(1,1)` | 48 × 48 mm | `0 470 570 570` |
| Top right | `(151,1)` | 48 × 48 mm | `754 0 500 500` |
| Bottom right | `(151,151)` | 48 × 48 mm | `430 824 430 430` |
| Bottom left | `(1,151)` | 48 × 48 mm | `350 300 690 690` |

The printable cut square is 200 × 200 mm. On A4 it begins at `(5,30)` mm; on US Letter the app shifts it to `(8,22)` mm. Do not move the cut boundary, dashed guides, numbers, challenge triangles or four corner windows. The current Halloween crop is the functional reference.

## Complete art checklist and suggested motifs

These are creative starting points, not instructions to copy existing illustrations. Draw culturally specific objects accurately; check unfamiliar details against reliable cultural or official sources before generation. The image itself should have no text. Theme IDs are exact and must become asset filenames such as `art/new-year.png`.

### Shared occasions (13 new images)

| Theme ID | Occasion | Motifs for a rich coloring collage |
| --- | --- | --- |
| `new-year` | New Year | Clock, confetti, streamers, party hats, fireworks. |
| `lunar-new-year` | Lunar New Year | Lanterns, dragon dance, plum blossoms, drums, firework patterns. |
| `valentines` | Valentine's Day | Paper hearts, cards, flowers, ribbons, small gifts. |
| `eid-fitr` | Eid al-Fitr | Crescent, lanterns, sweets or dates, geometric patterns, sharing. |
| `eid-adha` | Eid al-Adha | Crescent, sheep, lanterns, sharing food or gifts; no sacrifice or gore. |
| `easter` | Easter | Decorated eggs, chick, basket, spring flowers and leaves. |
| `earth-day` | Earth Day | Globe, leaves, trees, water drops, hands caring for plants. |
| `vesak` | Vesak / Visakha Bucha | Lotus flowers, bodhi leaves, candles, lanterns, temple details; no Buddha portrait. |
| `diwali` | Diwali | Diyas (oil lamps), rangoli patterns, lanterns, blossoms, sparkles. |
| `hanukkah` | Hanukkah | **Nine-light hanukkiah**, dreidel, oil jug, festive food; no invented Hebrew lettering. |
| `christmas` | Christmas | Tree, bells, stockings, stars, wrapped gifts. |
| `end-term` | End of term | Books, pencils, ribbons, balloons, paper confetti. |
| `school-fair` | School fair | Bunting, game stalls, tickets without text, balloons, craft tables. |

### United States (10 new images)

| Theme ID | Occasion | Motifs for a rich coloring collage |
| --- | --- | --- |
| `mlk` | Martin Luther King Jr. Day | Open book, microphone, joined hands, dove, hopeful sun; no invented portrait or quotations. |
| `presidents` | Presidents' Day | US flag, White House outline, history book, stars; no official seal. |
| `memorial` | Memorial Day | Poppy wreath, flag, candle, dove; quiet, respectful composition. |
| `juneteenth` | Juneteenth | Broken chain, rising sun, stars, community celebration; avoid reducing it to generic fireworks. |
| `us-independence` | Independence Day | US flags, stars, bunting, fireworks, Liberty Bell. |
| `us-labor` | Labor Day | Work gloves, tools, gears, hands building or helping. |
| `indigenous` | Indigenous Peoples' Day | Learning circle, books, local landscapes and native plants; **no generic headdresses, tipis or pan-Indigenous costume motifs**. |
| `veterans` | Veterans Day | Flag, poppies, candle, dove, remembrance ribbon; respectful tone. |
| `thanksgiving` | Thanksgiving | Harvest produce, autumn leaves, gratitude cards without words, shared table; no pilgrim/Indigenous caricatures. |
| `kwanzaa` | Kwanzaa | **Seven-candle kinara**, woven mat, corn, harvest fruit and gifts. |

### United Kingdom (9 new images)

| Theme ID | Occasion | Motifs for a rich coloring collage |
| --- | --- | --- |
| `burns` | Burns Night | Scottish thistle, poetry book, quill, tartan-inspired ribbon. |
| `pancake` | Pancake Day | Pancake stack, pan, lemon, spatula, swirling batter. |
| `st-david` | St David's Day | Daffodils, leek, Welsh dragon, bunting. |
| `st-patrick` | St Patrick's Day | **Three-leaf shamrocks**, harp, ribbons, decorative knotwork. |
| `st-george` | St George's Day | St George's cross flag, rose, shield, castle or storybook dragon. |
| `may-day` | May Day | Maypole ribbons, spring flowers, leaves and sunshine. |
| `bonfire` | Bonfire Night | Bonfire, fireworks, sparks, night sky; lively but classroom appropriate. |
| `remembrance` | Remembrance Day | Poppies, wreath, candle, dove; quiet, respectful composition. |
| `boxing` | Boxing Day | Parcels, thank-you cards without words, winter scarf, family game objects. |

### Thailand (11 new images)

| Theme ID | Occasion | Motifs for a rich coloring collage |
| --- | --- | --- |
| `childrens-th` | Children's Day | Kites, balloons, games, books and cheerful school details. |
| `teachers-th` | Teachers' Day | Flowers, books, pencils and appreciative classroom details. |
| `makha` | Makha Bucha | Lotus, candle, temple roof details, moon; calm and respectful. |
| `chakri` | Chakri Day | Thai flag, heritage architecture, floral garland, decorative ribbon; no royal portraits/emblems. |
| `songkran` | Songkran | Water splashes, bowls, flowers, garlands and playful water patterns. |
| `asalha` | Asalha Bucha | Lotus, candle, bodhi leaves, temple details; calm and respectful. |
| `buddhist-lent` | Buddhist Lent | Large candle, lotus, rain clouds and temple details. |
| `mothers-th` | Mother's Day (Thailand) | Jasmine blossoms, family hands, hearts and a blank card. |
| `fathers-th` | Father's Day (Thailand) | Family hands, flowers, hearts and a blank card. |
| `loy-krathong` | Loy Krathong | Floating krathong with lotus leaves and candle, water ripples, moon, blossoms. |
| `th-national` | National Day (Thailand) | Thai flag, floral border, stars and landscape motifs; no royal portrait/emblem. |

### Flexible choice (1 new image)

| Theme ID | Occasion | Motifs for a rich coloring collage |
| --- | --- | --- |
| `custom` | My own occasion | Neutral classroom celebration: bunting, stars, balloons, craft supplies, ribbons. Do not assume a holiday or religion. |

Keep `halloween.png` as the **45th** menu choice's artwork; it is not one of the 44 new images.

## Integration plan

1. Open the supplied existing Site source and inspect `dist/index.html` and `dist/app.js`. In `decorate(svg, theme)` around line 178, only `halloween` currently keeps the four image viewports and assigns `./halloween.png`. All other themes remove the viewports and insert four sparse vector icons.
2. Add the approved new images under `dist/art/<theme-id>.png`. Keep `dist/halloween.png` unchanged. For a one-image-per-theme approach, assign the matching image URL to the four existing viewport `<image>` nodes; use `./halloween.png` for Halloween and `./art/<theme-id>.png` for the others. This preserves the accepted crop geometry. Remove the icon branch only after the new image path works, or retain it as a genuine missing-asset fallback.
3. Update the current `print()` image readiness logic: it preloads only Halloween around line 248. The selected theme's artwork must finish loading or decoding **before** invoking browser print, so preview and every class page print with drawings. A failed load should be surfaced clearly, not silently treated as finished art.
4. Keep the source static and self-contained: bundled local image files, no remote image URLs or image-generation calls at runtime. Keep English/Thai switching, A4/Letter, student and adult names, challenge editing, class printing and browser-only privacy working.
5. Work in identifiable batches and keep a 44/44 completion checklist. Do not publish a partial set as though all themes are finished. If a tool or time limit stops work, save the created assets and identify the exact remaining IDs for continuation.

## Acceptance checks before publication

- For **each of the 44 new themes**, render the actual printable page and inspect **all four** 48 mm image windows. Check that no crop is blank, badly cut off, mostly solid black, too faint or unrelated to that occasion. Inspect the page at a realistic print size, not only the full source collage.
- Make a contact sheet of printed-corner crops, with theme IDs and corner labels, so omissions and repeated generic images are obvious. Review solemn and religious occasions separately for accuracy and tone.
- Verify the asset files match all theme IDs in `data.js`: 43 non-Halloween presets plus `custom`; there should be no missing paths or accidental duplicates. Halloween must still use its original image.
- Test both English and Thai, A4 and US Letter, selected-page and whole-class printing. Confirm that drawings load before printing and that the 200 mm cut square, fold guides, number and challenge text positions are unchanged. New how-to instructions remain off printed student pages.
- Do a real printer sample of at least one newly illustrated page if possible. The current code's geometry was physically accepted, but the new art's line weight and coloring spaces have not yet been physically checked.
- Once complete, publish to the same existing public Site and confirm the deployment succeeded. Report the live URL, artwork count, and any motifs needing further cultural review.

## Cultural and source checks

Use original drawings; do not trace copyrighted clip art, borrow logos, or insert AI-rendered words. Avoid stereotypes and invented sacred imagery. For faith, remembrance and Indigenous observances, use the specific occasion's objects with a respectful tone and verify unfamiliar motifs before publication. Some useful starting references: the [Smithsonian's Kwanzaa symbols](https://nmaahc.si.edu/explore/stories/seven-principles-kwanzaa), [My Jewish Learning's Hanukkah symbols](https://www.myjewishlearning.com/article/symbols-of-hanukkah/), the [Royal British Legion on remembrance poppies](https://www.britishlegion.org.uk/get-involved/remembrance/the-poppy), and the [Tourism Authority of Thailand on Songkran and Loy Krathong](https://www.tatnews.org/2016/03/why-rivers-and-water-are-at-the-heart-of-thai-culture/). These are motif references, not art to copy.

## Handoff completion status

**Prepared only:** no new drawings have been generated in this handoff, and the live site's artwork is unchanged. The ZIP is a source snapshot for the fresh chat. The next chat's objective is to produce and integrate all 44 new designs, preserve Halloween, verify the print result and publish the completed update.
