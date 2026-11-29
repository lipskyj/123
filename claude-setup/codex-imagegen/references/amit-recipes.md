# AMIT recipes for codex-imagegen

All commands: `python C:\Users\User\.claude\skills\codex-imagegen\scripts\codex_imagegen.py ...` (tool timeout ≥ 360000 ms).

## A batch by ID (game assets, film scenes)
Keep the image list in the project (`docs/image-prompts.md`: id, prompt, size, where it goes). Then one call per line, in the background, saving by id:
```powershell
$skill = "C:\Users\User\.claude\skills\codex-imagegen\scripts\codex_imagegen.py"
$style = "<the project's style block>"
$items = @(
  @{ id = "07"; prompt = "a villager carrying a bucket" },
  @{ id = "08"; prompt = "a wooden church with a tall spire" }
)
foreach ($it in $items) {
  python $skill generate "$style. $($it.prompt). Isolated object on a fully transparent background, no ground, no shadow, no text." -o "<project>\assets\$($it.id).png" --size 1024x1024 --quality medium --json
}
```
Write `STATUS: done 07,08 · redo 09 (wrong angle)` in the project's notes, then look at every file with Read.

## Checking a cutout's alpha channel (stdlib only)
```powershell
python - <<'EOF'
import struct, zlib, sys
p = r"<project>\assets\07.png"
d = open(p, "rb").read()
w, h, depth, ctype = struct.unpack(">IIBB", d[16:26])
print("size", w, h, "colortype", ctype, "(6 = RGBA, 2 = RGB: no alpha at all)")
EOF
```
Colour type 2 or an RGBA file whose alpha is 255 everywhere means no real transparency: strip the background with rembg (`-m birefnet-general`, MIT) or the project's `tools/cutout.py`, then check the edges by eye (halo, cut-off parts).

## Photo targets for a 3D scene (3d-build-loop step 2)
```powershell
python $skill generate --prompt-file "raw\targets\A-prompt.txt" -i "raw\targets\A-screenshot.png" -o "raw\targets\A-target.png" --size 1536x1024 --quality high --json
```
The prompt file holds `3d-build-loop/references/prompts.md` §4 with the view's name and the one sun side. Check: same camera, every object in the same place and size, sun from the written side. Redo with "keep the exact framing of the reference image" if it drifted.

## Film illustrations (explainer-film / video-studio)
Prompt = the style sentence of the chosen image style (`explainer-film/references/styles.md`, with the film's hex colours) + "on a pure white background, no text, no border, lots of empty space, wide 16:9; subject: <scene>; keep the drawing on the right half of the frame, the other half empty". Size `1536x1024`. Save as `assets\sceneNN_<name>_v1.png`, then shrink with `explainer-film/scripts/prepare-images.ps1`.

## A 16:9 still for a photo-story film
`--size 1680x944 --quality high`, "no text in the image", realistic, labelled "איור" in the film if it looks real but is invented.

## Edits
`-i "assets\07.png"` + "change only the colour of the bucket to red; keep everything else identical".
