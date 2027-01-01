# The Forbidden Archive

A bold, editorial, dark-academia-inspired visual identity for a combined Data Structures & Algorithms assignment platform.

## Run
Open `src/index.html` in a modern browser. The project uses native ES modules; if your browser blocks modules on `file://`, run a local server:
- VS Code: install/use Live Server and open `src/index.html`.
- Or run `python -m http.server 8000` from the project folder, then visit `http://localhost:8000/src/`.

## Deployment
Upload the contents of `src/` to the root of a new GitHub repository, then enable GitHub Pages from Settings → Pages → Deploy from a branch → main → /(root).

## Visual identity
- Name: The Forbidden Archive
- Descriptor: A Field Guide to Computation
- Palette: archival parchment, ink-black, oxblood red, antique brass and specimen green
- Typography: literary serif display, neutral sans-serif UI, monospaced technical annotations
- Interaction metaphor: archive volumes, specimen plates, observation desk, curator's notes

## Information architecture
- The Index
- Volume I: Memory & Address; Sorting Experiments
- Volume II: Linear Specimens; The Tree Room; Heap Mechanics; Hashing & Collision

## Important implementation status
This is the visual identity and navigable architecture foundation. It includes the complete module map and a shared interactive array observation desk as a UI prototype. It does not yet implement the final algorithm engines. Those should be built as isolated modules under `src/modules/`, with separate state, operations, trace generation and complexity metadata, then connected to each chamber.
