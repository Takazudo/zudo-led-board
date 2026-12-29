# LED Board

This repository contains KiCad project settings and schematic source files for the Board L lamp controller and its SWD adapter.

| Project | KiCad settings | Specification in `scripts/schgen/` |
| --- | --- | --- |
| Board L | `boards/zudo-led-board/zudo-led-board.kicad_pro` | `board_l_spec.py` |
| SWD adapter | `boards/zudo-led-board-swd-adapter/zudo-led-board-swd-adapter.kicad_pro` | `swd_adapter_spec.py` |

The LED schematic generator files in `scripts/schgen/` are `gen_schematic.py`, `schgen_core.py` and `sexp.py`. Static comparison with the historical revision below confirmed that all three files are byte-for-byte unchanged. The project settings differ only in project and sheet filenames and display names. Each specification changes only its output path (`OUT`) and retains its original `PROJECT_NAME` seed (`board-l` or `swd-adapter`).

The Board L and SWD adapter directories each contain a `sym-lib-table` and an `fp-lib-table`. All four tables use the `zudo-led-lamp` alias and paths relative to the KiCad project directory. The symbol tables point to `../../symbols/zudo-led-lamp.kicad_sym` and the footprint tables to `../../footprints/kicad/zudo-led-lamp.pretty`.

**Rebuild limits.** Both libraries are missing from this checkout. The schematic generator requires the symbol library. No native rebuild was performed, and generated sheet UUIDs remain unverified. The repository contains no generated schematics, PCB layouts or firmware. The historical firmware target was build-only. These file checks do not validate hardware or establish readiness for fabrication, assembly or production.

[Historical source revision](https://github.com/Takazudo/zudo-pd/tree/f700caa21759c2ef99a6296e100664f996eb4b43) · [Repository](https://github.com/Takazudo/zudo-led-board)

The reserved documentation origin is `https://zudo-led-board.zudolab.dev`. This tree has no deployment workflow.

## Local documentation checks

Use Node 26.15.1 and pnpm 11.5.2.

```sh
pnpm install --frozen-lockfile --strict-peer-dependencies
pnpm check
pnpm build
pnpm check:links
```

These checks cover local documentation only. Circuit validation and publication review remain separate.

## Template provenance

The documentation host adapts the [default template](https://github.com/Takazudo/zudo-circuit-doc/tree/1a1fa15921cb7e6af1da392a58ef82775b356af1/packages/create-zudo-circuit-doc/templates/default). Its MIT notice is preserved in [LICENSE.template](LICENSE.template). This notice covers the template materials only.
