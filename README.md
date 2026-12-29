# LED Board

The historical Board L firmware target was build-only.

This repository includes documentation and one historical SWD adapter specification approved for redistribution, `scripts/schgen/swd_adapter_spec.py`. Only the schematic output path (`OUT`) differs from the historical revision linked below. The sheet UUID seed (`PROJECT_NAME`) remains `swd-adapter`. The generated sheet UUID has not been verified here.

The controller design, firmware, complete symbol set and schematic generator are absent, so this checkout cannot reproduce the native KiCad build. Inclusion of the specification does not establish design adoption, PCB or hardware validation, or approval for fabrication or production.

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
