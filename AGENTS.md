# Agent Guidelines for cdk-ec2-key-pair

Instructions for coding agents. `CLAUDE.md` is a symlink to this file.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you change anything: its rules for setup, tests and commits apply to agents too. Run `mise run hooks` before the first commit, and never bypass the git hooks with `--no-verify`.

## Layout

- `lib/index.ts`: the jsii construct `KeyPair`, its props and the IAM policy of the Lambda role.
- `lib/types.ts` is a symlink to `lambda/types.ts`, so construct and Lambda share the enums and the property types.
- `lambda/`: the Lambda function behind the custom resource. `index.ts` handles create, update and delete, `key-pair.ts` talks to EC2, `secrets.ts` to Secrets Manager, `tags.ts` handles tags.
- `test/`: the CDK app for the AWS test. `test/cdk.json` runs it with `bun bin/test.ts`, without ts-node.
- `tests/`: the unit tests.
