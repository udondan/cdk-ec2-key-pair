# Contributing

## Setup

Node and Bun are pinned in `mise.toml`, as are the workflow linters (actionlint, shellcheck, zizmor). Bun is the package manager. Node still runs jsii, vitest, the CDK CLI and the Lambda function, and npm is only used for `npm pack` and `npm publish`.

```sh
mise install
mise run install   # bun install --frozen-lockfile
```

The root package and the CDK app in `test/` (a Bun workspace) share the root `bun.lock`. `mise run install-root` installs only the dependencies of the root package, which is enough for the unit tests.

`lambda/` is not part of the workspace. It has its own `bun.lock`, and `lambda/build` installs its dependencies into `lambda/node_modules` and zips them with the compiled code into `lambda/code.zip`, which ships in the package. It uses `tsc` of the root package, so run `mise run install` first. It takes the time of the last commit of the Lambda as file time, so it needs the full git history or `SOURCE_DATE_EPOCH`.

For the git hooks you also need [mise](https://mise.jdx.dev), [qlty](https://docs.qlty.sh/cli/quickstart) and [jq](https://jqlang.org/download/). Install the hooks once per clone:

```sh
mise run hooks
```

It links the scripts from `.githooks` into the hooks directory shared by all worktrees. Run it again in the main checkout after a hook was added. The `pre-commit` hook runs the fast checks of CI: `mise run eslint` (ESLint with Prettier), `qlty check --all` and the qlty smells that are new against `origin/main`. When the commit changes `.github/` or `mise.toml`, it also runs actionlint (with shellcheck) and zizmor (offline) in the versions of `mise.toml`. It needs `node_modules`, so run `mise run install` first. There is no `pre-push` hook; run the unit tests with `mise run test`.

All project tasks are mise tasks in `mise.toml`. `mise tasks` lists them.

| Command                     | What it does                                                               |
| --------------------------- | -------------------------------------------------------------------------- |
| `mise run build`            | Compiles the construct with jsii.                                          |
| `mise run eslint`           | Runs ESLint with Prettier.                                                 |
| `mise run test`             | Runs the unit tests with coverage.                                         |
| `mise run lambda`           | Builds the Lambda function into `lambda/code.zip`.                         |
| `mise run package`          | Builds the construct, then the packages of all languages with jsii-pacmak. |
| `mise run validate-package` | Checks that `npm pack` contains the Lambda zip and the compiled construct. |
| `mise run clean`            | Removes all `node_modules` directories.                                    |

## Tests

The unit tests in `tests/` run with vitest. They never call AWS: they replace `send` of the AWS SDK clients and the response to CloudFormation with mocks.

```sh
mise run test
bunx vitest run tests/lambda.test.ts             # one file
bunx vitest run tests/lambda.test.ts -t "name"   # one test by name
```

Every line of `lib/` and `lambda/` must be covered by tests. `mise run test` fails below 100 %, and so does Codecov on pull requests. `coverage/` holds the report.

## Testing in AWS

`test/` is a CDK app that deploys the construct for real, into the stack `EC2KeyPair` in `us-east-1`, with the AWS credentials of your shell. It creates several key pairs and secrets with fixed names (like `CFN-signing-key`) and a CloudFront public key. Use an AWS account of your own that you can clean up, never a production account.

```sh
mise run aws:deploy    # builds the Lambda and deploys the stack
mise run aws:diff      # shows what a deploy would change
mise run aws:destroy   # deletes the stack, the key pairs and their secrets
```

With `with_ec2=true`, the stack also launches an EC2 instance in the default VPC, which costs money until you destroy it.

CI runs the same deploy and destroy for pull requests in its own AWS account, one run at a time, and only after the unit tests passed.

## CI

On pull requests, the unit tests and the AWS test only run if the pull request changes code or build files, as listed in the `changes` filter of `.github/workflows/test.yml`. When the code or the deployment starts to depend on another file, add it there, or the tests are skipped. CI also runs actionlint, zizmor and qlty, which fails on new code smells compared to main.

CodeQL (`.github/workflows/codeql.yml`) runs from the Test workflow, one analysis per language, each only when its `codeql-<language>` filter matches. The `required` job covers it: a skipped analysis passes, and an analysis fails on an open alert of severity `error` or of security severity high or above. Fix such an alert, or dismiss a false positive on GitHub with its reason (for example "used in tests"): a dismissed alert no longer blocks.

## Code style

- TypeScript in strict mode (`noImplicitAny`, `strictNullChecks`, `noUnusedLocals`, `noUnusedParameters`).
- Prettier with single quotes, checked by `mise run eslint` for the code and by qlty for all other files (`.prettierignore` excludes the generated `CHANGELOG.md`).
- ESLint enforces `@typescript-eslint/naming-convention` and `prefer-template`. Prefix unused variables and arguments with `_`.
- Group imports: external packages (like `aws-cdk-lib` and `constructs`) first, then local ones. Use named imports.
- Public methods have explicit return types.
- Every public API has JSDoc, with `@default` for optional properties.
- Constructs report invalid properties with `Annotations.of(this).addError()`.

## Commits

Commit messages and pull request titles follow [Conventional Commits](https://www.conventionalcommits.org):

- `feat:` and `fix:` only for changes to the construct or the Lambda function that users get.
- `chore:` for tooling, CI, tests and development dependencies.
- `build(deps):` for updates of dependencies that ship to users, like the dependencies of `lambda/package.json`, which are bundled into the construct.
- `docs:` for documentation only.

Pull requests are squash merged with their title as commit message, so the title must be a conventional commit too. `.github/workflows/pr-conventional-title.yml` checks it.

## Releases

release-please builds `CHANGELOG.md` and a draft release from the conventional commits on main. `release-please.yml` then starts `publish.yml`, which builds the packages from the tag, publishes them to npm, PyPI, NuGet, Maven Central and the Go module proxy, and publishes the release last.
