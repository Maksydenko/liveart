# Notes

## Architecture

The app follows **Feature-Sliced Design**: `entities/image` holds the immutable original, `features/uploadImage` and `features/editImage` own upload and editing flows, `pages/home` composes the screen. State that must survive across features lives in Pinia; editor logic is in the `useEditImage` composable.

## Operation model

Edits split into two layers:

- **Crop** — committed to the preview via an undo/redo stack of baked PNG data URLs. Crop coordinates are stored relative to the **original** image and composed when the user crops again.
- **Filters** — non-destructive slider/checkbox state. Preview applies them through CSS `filter` on the cropper; export bakes them onto a canvas.

The original upload is never overwritten. Reset clears filters and the undo stack; “view original” toggles the cropper source back to the original without mutating it.

## Bonus

Completed in full:

- Extra filters: grayscale, sepia, invert (on top of brightness, contrast, saturation).
- **Edit recipe JSON** — export and import with replay on the original image.

Recipe shape:

```json
{
  "version": 1,
  "crop": { "left", "top", "width", "height" },
  "filter": { "brightness", "contrast", "saturate", "grayscale", "sepia", "invert" }
}
```

Export always includes `filter`; `crop` is present only after Apply crop. Replay: restore filter values, then bake crop from the original when the recipe includes it.

## Trade-offs

- **CSS filters for live preview** — instant slider feedback without redrawing the canvas on every move. Export still needs a separate canvas pass to bake filters into the file.

- **Undo stack stores baked PNGs** — each crop step is a ready preview snapshot, so undo/redo stays straightforward.

- **Export always PNG** — one lossless output format, predictable for further processing.

- **Recipe JSON downloads separately from the image** — users usually need either the raster for output or the recipe for reuse, rarely both in one action. No single zip or archive download.
