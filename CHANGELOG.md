# Changelog

## [5.2.1](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.2.0...v5.2.1) (2026-11-30)


### Bug Fixes

* do not log the private key at debug level ([#1758](https://github.com/udondan/cdk-ec2-key-pair/issues/1758)) ([17500d5](https://github.com/udondan/cdk-ec2-key-pair/commit/17500d5ef0606993661c34aa2f9f1736684a37a0)), closes [#1757](https://github.com/udondan/cdk-ec2-key-pair/issues/1757)

## [5.2.0](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.1.7...v5.2.0) (2026-11-10)


### Features

* publish to Maven Central and as Go module ([#1700](https://github.com/udondan/cdk-ec2-key-pair/issues/1700)) ([7314e2d](https://github.com/udondan/cdk-ec2-key-pair/commit/7314e2d092b75815ea171c11951d3e9bf24bdcfc))

## [5.1.7](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.1.6...v5.1.7) (2026-11-09)


### Dependencies

* **deps:** update dependency aws-cloudformation-custom-resource to v5.1.5 ([#1672](https://github.com/udondan/cdk-ec2-key-pair/issues/1672)) ([fcc6ce7](https://github.com/udondan/cdk-ec2-key-pair/commit/fcc6ce71f45694cc77696c4af6176bcc16e1a894))

## [5.1.6](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.1.5...v5.1.6) (2026-11-02)


### Bug Fixes

* **deps:** override minimatch to patched version ([#1665](https://github.com/udondan/cdk-ec2-key-pair/issues/1665)) ([133d49a](https://github.com/udondan/cdk-ec2-key-pair/commit/133d49aaa688df63a96d7129ce36972b0593e385))


### Dependencies

* **deps:** update dependency aws-cloudformation-custom-resource to v5.1.4 ([#1650](https://github.com/udondan/cdk-ec2-key-pair/issues/1650)) ([64ffa04](https://github.com/udondan/cdk-ec2-key-pair/commit/64ffa04d1fda6d3cce5ed57cd4b1a533f789d577))

## [5.1.5](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.1.4...v5.1.5) (2026-10-26)


### Dependencies

* **deps:** update dependency aws-cloudformation-custom-resource to v5.1.3 ([#1633](https://github.com/udondan/cdk-ec2-key-pair/issues/1633)) ([7713b7a](https://github.com/udondan/cdk-ec2-key-pair/commit/7713b7ae4f4006ea0337055ff76d6e22ab2ef75f))

## [5.1.4](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.1.3...v5.1.4) (2026-10-19)

Only development dependencies were updated. Nothing changed for users.

## [5.1.3](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.1.2...v5.1.3) (2026-10-14)


### Dependencies

* **deps:** update dependency aws-cloudformation-custom-resource to v5.1.2 ([#1611](https://github.com/udondan/cdk-ec2-key-pair/issues/1611)) ([1e13c18](https://github.com/udondan/cdk-ec2-key-pair/commit/1e13c188f81ec706c574801f24bf8aa4bb4ec683))

## [5.1.2](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.1.1...v5.1.2) (2026-09-30)


### Dependencies

* **deps:** update dependency aws-cloudformation-custom-resource to v5.1.1 ([#1604](https://github.com/udondan/cdk-ec2-key-pair/issues/1604)) ([eff2199](https://github.com/udondan/cdk-ec2-key-pair/commit/eff21994c3986e98013abf2c6dc8eceeb3a8d936))

## [5.1.1](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.1.0...v5.1.1) (2026-09-17)


### Bug Fixes

* update dependencies (maintenance release) ([aa46d32](https://github.com/udondan/cdk-ec2-key-pair/commit/aa46d32b2c3fb7944788486d60c59f9ef2479c34))

## [5.1.0](https://github.com/udondan/cdk-ec2-key-pair/compare/v5.0.0...v5.1.0) (2026-06-17)


### Features

* add lambdaRuntime prop and bump default to NODEJS_24_X ([#1469](https://github.com/udondan/cdk-ec2-key-pair/issues/1469)) ([070017d](https://github.com/udondan/cdk-ec2-key-pair/commit/070017de4fc6037fb79cd8362c58f819b2044905))


### Bug Fixes

* import KeyPairReference from interfaces submodule ([#1452](https://github.com/udondan/cdk-ec2-key-pair/issues/1452)) ([6fabc04](https://github.com/udondan/cdk-ec2-key-pair/commit/6fabc040a6d47a7a161a974a969deadb5225ec60)), closes [#1334](https://github.com/udondan/cdk-ec2-key-pair/issues/1334)

## [5.0.0](https://github.com/udondan/cdk-ec2-key-pair/compare/v4.1.0...v5.0.0) (2025-10-24)


### ⚠ BREAKING CHANGES

* The properties `privateKeyArn` and `publicKeyArn` have been removed. Use `privateKeySecret.secretArn` and `publicKeySecret?.secretArn` instead. The methods `grantReadOnPrivateKey()` and `grantReadOnPublicKey()` have been removed. Use `privateKeySecret.grantRead()` and `publicKeySecret?.grantRead()` instead.

### Features

* expose secrets as ISecret instead of ARN strings ([#1247](https://github.com/udondan/cdk-ec2-key-pair/issues/1247)) ([a489529](https://github.com/udondan/cdk-ec2-key-pair/commit/a489529eee6d0f1b2165ccb91dd8b7b18b4c9ef5))

## [4.1.0](https://github.com/udondan/cdk-ec2-key-pair/compare/v4.0.1...v4.1.0) (2025-10-23)


### Features

* update lambda runtime to Node.js 22 ([#1243](https://github.com/udondan/cdk-ec2-key-pair/issues/1243)) ([79d828c](https://github.com/udondan/cdk-ec2-key-pair/commit/79d828c12a588e455386f5c64d6aa6ea55ecc4cd))


### Bug Fixes

* add keyPairRef property to satisfy IKeyPair interface in CDK 2.219.0+ ([#1240](https://github.com/udondan/cdk-ec2-key-pair/issues/1240)) ([3f36420](https://github.com/udondan/cdk-ec2-key-pair/commit/3f36420cc541e28aeb05379d2be35ba6a6ab251b))

## [4.0.1](https://github.com/udondan/cdk-ec2-key-pair/compare/v4.0.0...v4.0.1) (2024-03-25)


### Bug Fixes

* ensure all expected files are included in the resulting package ([#300](https://github.com/udondan/cdk-ec2-key-pair/issues/300)) ([509e42c](https://github.com/udondan/cdk-ec2-key-pair/commit/509e42c4fb9fd3d1667babffd11c3bfce0761b75))

## [4.0.0](https://github.com/udondan/cdk-ec2-key-pair/compare/v3.3.3...v4.0.0) (2024-03-23)


### ⚠ BREAKING CHANGES

* adds support for ED25519 Key Pairs and a wide range of public key formats ([#290](https://github.com/udondan/cdk-ec2-key-pair/issues/290))
* implements IKeyPair interface ([#279](https://github.com/udondan/cdk-ec2-key-pair/issues/279))
* renames lambda property to lambdaFunction ([#277](https://github.com/udondan/cdk-ec2-key-pair/issues/277))
* for consistency, the property name now is renamed to keyPairName ([#258](https://github.com/udondan/cdk-ec2-key-pair/issues/258))
* removes fixed name from lambda function ([#253](https://github.com/udondan/cdk-ec2-key-pair/issues/253))

### Features

* adds fingerprint and public key format as resource properties ([#291](https://github.com/udondan/cdk-ec2-key-pair/issues/291)) ([046e41d](https://github.com/udondan/cdk-ec2-key-pair/commit/046e41da8dd3b55f52f86f665b8857236373bc50))
* adds logLevel option, so users can debug lambda functions ([#286](https://github.com/udondan/cdk-ec2-key-pair/issues/286)) ([6f28d82](https://github.com/udondan/cdk-ec2-key-pair/commit/6f28d8224f1c2810d869c3bf2069a62bf4a6adcb))
* adds support for ED25519 Key Pairs and a wide range of public key formats ([#290](https://github.com/udondan/cdk-ec2-key-pair/issues/290)) ([35ece30](https://github.com/udondan/cdk-ec2-key-pair/commit/35ece30b405ce0d4e39980c328c2308b6218c70e))
* for consistency, the property name now is renamed to keyPairName ([#258](https://github.com/udondan/cdk-ec2-key-pair/issues/258)) ([a39e251](https://github.com/udondan/cdk-ec2-key-pair/commit/a39e2519d1c4b8e4de510f913e9d8464cdb2a480))
* implements IKeyPair interface ([#279](https://github.com/udondan/cdk-ec2-key-pair/issues/279)) ([0457985](https://github.com/udondan/cdk-ec2-key-pair/commit/045798526a71587640fc1e52156a79cc49ddff16))
* removes fixed name from lambda function ([#253](https://github.com/udondan/cdk-ec2-key-pair/issues/253)) ([56e17ef](https://github.com/udondan/cdk-ec2-key-pair/commit/56e17ef736dd174a1732745d484f1bd06731b13a))


### Miscellaneous Chores

* renames lambda property to lambdaFunction ([#277](https://github.com/udondan/cdk-ec2-key-pair/issues/277)) ([e43879a](https://github.com/udondan/cdk-ec2-key-pair/commit/e43879a83595ae9c3d1fa4aa9a64baecd9250af4))
