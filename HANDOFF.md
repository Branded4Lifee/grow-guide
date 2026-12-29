# Handoff

Static site. No build step, no accounts, no keys. Edit a file, push, done.

| File | Holds |
| --- | --- |
| `index.html` | Page shell and security policy (add any new web service to `connect-src`) |
| `app.js` | Screens, saved data, strain lookup, calendar math, tools, events |
| `coach.js` | The 12 stages, and `MIX` (notes for named soils) |
| `guides.js` | Guides, problem checker, gear |
| `strains.js` | 75 detailed strains, `recipe()` advice rules, linked studies |
| `strains-db.txt` | Generated library, one strain per line |
| `photo.js` | Photo check: offline color and question match, plus optional Gemini check |
| `pictures.js` | Drawn problem pictures |
| `sw.js` | Offline cache |
| `tools/build_db.py` | Rebuilds `strains-db.txt` |

**After any change, raise `V` in `sw.js`** (`gg-2` to `gg-3`), or phones keep the old version.

## Data

- `strains-db.txt` fields: name | type (I/H/S) | 1 if auto | breeders | parents | flower weeks (seed to harvest for autos) | THC % | CBD % | indoor height cm | indoor yield g/m² | lab: tests, THC median, 10th, 90th percentile, CBD median, CBG median | lab terpenes % | terpenes claimed by breeders.
- Lab values need 5+ flower tests with an exactly matching name. 109,707 tests were used, from CA, FL, HI, MA, MD, MI, NV, NY, OR, RI and UT files. No WA, CO or CT.
- Phone storage: `localStorage.gg` holds plants, own strains and place. IndexedDB `gg/photos` holds photos. Backups contain plants, own strains and photos.
- Imports go through `cleanPlant` and `cleanStrain`. Escape anything shown with `esc()`.

## Honest limits

- No complete strain list exists. Many entries hold only a name, breeder and parents.
- Advice in `recipe()` comes from plant type and reported traits. Published trials cover very few named strains. Add real ones to `STUDIES` with a link you have opened.
- Traits, THC ranges and lineages in the 75 detailed strains are commonly reported figures, not checked one by one against a source.
- Feeding numbers in `recipe()` come from the trials in `FEED_STUDIES` (read as abstracts), fitted by plant type. The split by indica or sativa is grower practice.
- Gear picks are popular lines, not tested.

## Rules to keep

- RSO, BHO and distillate pages stay information only. No solvent or chemical extraction instructions anywhere.
- Rankings use only strains with 20+ lab tests.
- Keep the credits in README and the in-app Sources page. The data licenses require them.
- Open-Meteo's free service is for non-commercial use. If the app earns money, get their paid plan or remove the city search.

## Next steps

1. Photo check now works offline (colors plus questions) and with each user's own Gemini key (saved as `ggKey`, never in backups). For a public release without user keys, add a small server that holds one key and limits use. Never put a key in this repository. An own trained model would need a few hundred openly licensed photos per problem.
2. Real photos beside the drawn pictures (own photos or openly licensed).
3. Reminders and notifications.
4. Plant limits by country and state.
5. More lab data (WA, CO, CT) and languages.
