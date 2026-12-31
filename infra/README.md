# Infra for AWS Lambda templates

Using:

- TypeScript 6.x
- Node.js 26.x
- pnpm 10.22.0 or later

## Useful commands

- `pnpm run all` run all steps
- `pnpm run watch` watch for changes and type-check
- `pnpm run test` perform the jest unit tests
- `pnpm run snap -- -u` accept and update snapshot tests
- `pnpm exec cdk --profile your-profile deploy` deploy this stack to AWS account/region
- `pnpm exec cdk --profile your-profile diff` compare deployed stack with current state
- `pnpm exec cdk --profile your-profile synth` emits the synthesized CloudFormation template

The CDK app is launched with `tsx`, which runs `bin/infra.ts` without type checking.
`pnpm run build` runs `tsc` to type-check the project.
`noEmit` in `tsconfig.json` keeps both `pnpm run build` and `pnpm run watch` from emitting JavaScript or declarations.
Run `pnpm run all` before deployment to lint, format, type-check and test the project.

## Removing previously generated files

Checkouts used with older versions of this project may contain `tsc`-generated `*.js` and `*.d.ts` files next to the TypeScript sources in `bin/`, `lib/`, `test/` and `typescript/`, left behind by the emit-enabled watch mode.
Jest resolves `.js` before `.ts`, so such stale files silently shadow the TypeScript sources in tests.

Identify them from `infra/`:

```sh
find bin lib test typescript -type f \( -name '*.js' -o -name '*.d.ts' \)
```

Review the list, then remove the files:

```sh
find bin lib test typescript -type f \( -name '*.js' -o -name '*.d.ts' \) -delete
```

The handwritten configuration files `jest.config.js`, `.prettierrc.js` and `eslint.config.mjs` live at the project root and are not matched by these paths.

## Updating dependencies

- `pnpm run npm-check-updates -i --format group --cooldown 3d --target greatest|newest|minor|patch`, do not let ncu install dependencies
  - or you can as well let ncu install the deps, should work too
- `pnpm install`
