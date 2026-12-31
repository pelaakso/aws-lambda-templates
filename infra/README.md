# Infra for AWS Lambda templates

Using:

- TypeScript 6.x
- Node 24.x (at the time of writing the version supported by AWS Lambda)
- pnpm 10.22.0 or later

## Useful commands

- `pnpm run all` run all steps
- `pnpm run watch` watch for changes and compile
- `pnpm run test` perform the jest unit tests
- `pnpm run snap -- -u` accept and update snapshot tests
- `pnpm exec cdk --profile your-profile deploy` deploy this stack to AWS account/region
- `pnpm exec cdk --profile your-profile diff` compare deployed stack with current state
- `pnpm exec cdk --profile your-profile synth` emits the synthesized CloudFormation template

The CDK app is launched with `tsx`, which runs `bin/infra.ts` without type checking.
`pnpm run build` runs `tsc --noEmit` to type-check the project.
Run `pnpm run all` before deployment to lint, format, type-check and test the project.

## Updating dependencies

- `pnpm run npm-check-updates -i --format group --cooldown 3d --target greatest|newest|minor|patch`, do not let ncu install dependencies
  - or you can as well let ncu install the deps, should work too
- `pnpm install`
