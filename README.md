# CDK EC2 Key Pair

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/udondan/cdk-ec2-key-pair/main/.github/header-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/udondan/cdk-ec2-key-pair/main/.github/header-light.webp">
  <img alt="CDK EC2 Key Pair" src="https://raw.githubusercontent.com/udondan/cdk-ec2-key-pair/main/.github/header-light.webp">
</picture>

[![Source](https://img.shields.io/badge/Source-GitHub-blue?logo=github)][source]
[![Construct Hub](https://img.shields.io/badge/Construct%20Hub-cdk--ec2--key--pair-blue)][docs]
[![Test](https://github.com/udondan/cdk-ec2-key-pair/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/udondan/cdk-ec2-key-pair/actions/workflows/test.yml)
[![codecov](https://codecov.io/gh/udondan/cdk-ec2-key-pair/graph/badge.svg)](https://codecov.io/gh/udondan/cdk-ec2-key-pair)
[![Maintainability](https://qlty.sh/gh/udondan/projects/cdk-ec2-key-pair/maintainability.svg)][qlty]
[![GitHub](https://img.shields.io/github/license/udondan/cdk-ec2-key-pair)][license]

[![npm][npm-badge]][npm]
[![PyPI][pypi-badge]][pypi]
[![Maven Central][maven-badge]][maven]
[![NuGet][nuget-badge]][nuget]
[![Go][go-badge]][go]

![Downloads](https://img.shields.io/badge/-DOWNLOADS:-brightgreen?color=gray)
[![npm](https://img.shields.io/npm/dt/cdk-ec2-key-pair?label=npm&color=blueviolet)][npm]
[![PyPI](https://img.shields.io/pypi/dm/cdk-ec2-key-pair?label=pypi&color=blueviolet)][pypi]
[![NuGet](https://img.shields.io/nuget/dt/CDK.EC2.KeyPair?label=nuget&color=blueviolet)][nuget]

> [!NOTE]
> Unofficial community project. Not affiliated with, endorsed or authorized by Amazon Web Services (AWS).

[AWS CDK] L3 construct for managing [EC2 Key Pairs].

Manages RSA and ED25519 Key Pairs in EC2 through a Lambda function.

Support for public key format in:

- OpenSSH
- ssh
- PEM
- PKCS#1
- PKCS#8
- RFC4253 (Base64 encoded)
- PuTTY ppk

> [!NOTE]
> Please be aware, CloudFormation now natively supports creating EC2 Key Pairs via [AWS::EC2::KeyPair](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-keypair.html), so you can generally use [CDK's own KeyPair construct](https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_ec2.KeyPair.html). There are a few differences, though, and this is why the custom construct remains valuable:
>
> - Instead of SSM Parameter Store, keys are stored in [AWS Secrets Manager]
> - Secrets can be **KMS encrypted** - even different KMS keys for the private and public keys. Of course, SSM parameters _can_ be encrypted too, CloudFormation just doesn't do it
> - Optionally, this construct can store and expose the public key, enabling the user to directly use it as input for other resources, e.g. for CloudFront signed urls

## Installation

The construct is available for TypeScript/JavaScript, Python, Java, C#/.NET and Go:

| Language                | Package                                |
| ----------------------- | -------------------------------------- |
| TypeScript / JavaScript | [![npm][npm-badge]][npm]               |
| Python                  | [![PyPI][pypi-badge]][pypi]            |
| Java                    | [![Maven Central][maven-badge]][maven] |
| C# / .NET               | [![NuGet][nuget-badge]][nuget]         |
| Go                      | [![Go][go-badge]][go]                  |

```bash
# TypeScript / JavaScript
npm install cdk-ec2-key-pair

# Python
pip install cdk-ec2-key-pair

# Java (Maven), with the version of the release
#   com.udondan:cdk-ec2-key-pair

# C# / .NET
dotnet add package CDK.EC2.KeyPair

# Go
go get udondan.github.io/cdk-ec2-key-pair/go/cdkec2keypair/v5
```

The package has peer dependencies, which need to be installed along with it:

- aws-cdk-lib (^2.224.0)
- constructs (^10.0.0)

## Usage

```typescript
import cdk = require('aws-cdk-lib');
import { Construct } from 'constructs';
import { KeyPair } from 'cdk-ec2-key-pair';

// ...

// Create the Key Pair
const key = new KeyPair(this, 'A-Key-Pair', {
  keyPairName: 'a-key-pair',
  description: 'This is a Key Pair',
  storePublicKey: true, // by default the public key will not be stored in Secrets Manager
});

// Grant read access to the private key secret
key.privateKeySecret.grantRead(someRole);

// Grant read access to the public key secret (if stored)
key.publicKeySecret?.grantRead(anotherRole);

// Access the secret ARN
const privateKeyArn = key.privateKeySecret.secretArn;

// Use Key Pair on an EC2 instance
new ec2.Instance(this, 'An-Instance', {
  keyPair: key,
  // ...
});
```

The private (and optionally the public) key will be stored in AWS Secrets Manager. The secret names by default are prefixed with `ec2-ssh-key/`. The private key is suffixed with `/private`, the public key is suffixed with `/public`. So in this example they will be stored as `ec2-ssh-key/a-key-pair/private` and `ec2-ssh-key/a-key-pair/public`.

### Accessing Secrets

The construct exposes the secrets as `ISecret` objects:

```typescript
// Access the private key secret
const privateKeySecret = key.privateKeySecret;

// Access the public key secret (if storePublicKey was enabled)
const publicKeySecret = key.publicKeySecret;

// Get the secret ARN
const secretArn = key.privateKeySecret.secretArn;

// Use the secret value in CloudFormation (e.g., for custom resources)
const secretValue = key.privateKeySecret.secretValue;
```

To download the private key via AWS CLI you can run:

```bash
aws secretsmanager get-secret-value \
  --secret-id ec2-ssh-key/a-key-pair/private \
  --query SecretString \
  --output text
```

### Tag support

The construct supports tagging:

```typescript
cdk.Tags.of(key).add('someTag', 'some value');
```

We also use tags to restrict update/delete actions to those, the construct created itself. The Lambda function, which backs the custom CFN resource, is not able to manipulate other keys/secrets. The tag we use for identifying these resources is `CreatedByCfnCustomResource` with value `CFN::Resource::Custom::EC2-Key-Pair`.

### Updates

Since an EC2 KeyPair cannot be updated, you cannot change any property related to the KeyPair. The code has checks in place which will prevent any attempt to do so. If you try, the stack will end in a failed state. In that case you can safely continue the rollback in the AWS console and ignore the key resource.

You can, however, change properties that only relate to the secrets. These are the KMS keys used for encryption, the `secretPrefix`, `description` and `removeKeySecretsAfterDays`.

### Customizing the Lambda runtime

The backing Lambda function defaults to the `NODEJS_24_X` runtime. If you need to pin to a specific Node.js version, pass the `lambdaRuntime` property:

```typescript
import { Runtime } from 'aws-cdk-lib/aws-lambda';

const keyPair = new KeyPair(this, 'A-Key-Pair', {
  keyPairName: 'a-key-pair',
  lambdaRuntime: Runtime.NODEJS_22_X,
});
```

> **Note:** The Lambda function is shared across all `KeyPair` instances in the same stack. Only the value set on the first instance takes effect.

### Encryption

Secrets in the AWS Secrets Manager by default are encrypted with the key `alias/aws/secretsmanager`.

To use a custom KMS key you can pass it to the Key Pair:

```typescript
const kmsKey = new kms.Key(this, 'KMS-key');

const keyPair = new KeyPair(this, 'A-Key-Pair', {
  keyPairName: 'a-key-pair',
  kms: kmsKey,
});
```

This KMS key needs to be created in the same stack. You cannot use a key imported via ARN, because the keys access policy will need to be modified.

To use different KMS keys for the private and public key, use the `kmsPrivateKey` and `kmsPublicKey` instead:

```typescript
const kmsKeyPrivate = new kms.Key(this, 'KMS-key-private');
const kmsKeyPublic = new kms.Key(this, 'KMS-key-public');

const keyPair = new KeyPair(this, 'A-Key-Pair', {
  keyPairName: 'a-key-pair',
  kmsPrivateKey: kmsKeyPrivate,
  kmsPublicKey: kmsKeyPublic,
});
```

### Importing public key

You can create a key pair by importing the public key. Obviously, in this case the private key won't be available in secrets manager.

The public key has to be in OpenSSH format.

```typescript
new KeyPair(this, 'Test-Key-Pair', {
  keyPairName: 'imported-key-pair',
  publicKey: 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCuMmbK...',
});
```

### Using the key pair for CloudFront signed url/cookies

You can use this library for generating keys for CloudFront signed url/cookies.

Make sure to set `publicKeyFormat` to `PublicKeyFormat.PEM` as that is the format required for CloudFront.
You also have to set `exposePublicKey` to `true` so you can actually get the public key.

```typescript
const key = new KeyPair(this, 'Signing-Key-Pair', {
  keyPairName: 'CFN-signing-key',
  exposePublicKey: true,
  storePublicKey: true,
  publicKeyFormat: PublicKeyFormat.PEM,
});

const pubKey = new cloudfront.PublicKey(this, 'Signing-Public-Key', {
  encodedKey: key.publicKeyValue,
});
const trustedKeyGroupForCF = new cloudfront.KeyGroup(
  this,
  'Signing-Key-Group',
  {
    items: [pubKey],
  },
);
```

## Security and contributing

Report vulnerabilities as described in [SECURITY.md](https://github.com/udondan/cdk-ec2-key-pair/blob/main/SECURITY.md). [CONTRIBUTING.md](https://github.com/udondan/cdk-ec2-key-pair/blob/main/CONTRIBUTING.md) describes the setup, the tests and the rules for commits.

## Disclaimer

This is an unofficial, independent open-source project and is not affiliated with, funded or endorsed by Amazon Web Services, Inc. or its affiliates. AWS, AWS CDK, Amazon EC2 and the names of other AWS services are trademarks of Amazon.com, Inc. or its affiliates. The names are used only to describe compatibility. Use at your own risk: the construct creates and deletes key pairs and the secrets that hold their keys.

[AWS CDK]: https://aws.amazon.com/cdk/
[EC2 Key Pairs]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html
[AWS Secrets Manager]: https://aws.amazon.com/secrets-manager/
[npm]: https://www.npmjs.com/package/cdk-ec2-key-pair
[npm-badge]: https://img.shields.io/npm/v/cdk-ec2-key-pair?label=npm&color=3178C6&logo=typescript&logoColor=white
[pypi]: https://pypi.org/project/cdk-ec2-key-pair/
[pypi-badge]: https://img.shields.io/pypi/v/cdk-ec2-key-pair?label=PyPI&color=3776AB&logo=python&logoColor=white
[maven]: https://central.sonatype.com/artifact/com.udondan/cdk-ec2-key-pair
[maven-badge]: https://img.shields.io/maven-central/v/com.udondan/cdk-ec2-key-pair?label=Maven%20Central&color=ED8B00&logo=openjdk&logoColor=white
[nuget]: https://www.nuget.org/packages/CDK.EC2.KeyPair
[nuget-badge]: https://img.shields.io/nuget/v/CDK.EC2.KeyPair?label=NuGet&color=512BD4&logo=dotnet&logoColor=white
[go]: https://pkg.go.dev/udondan.github.io/cdk-ec2-key-pair/go/cdkec2keypair/v5
[go-badge]: https://img.shields.io/github/v/release/udondan/cdk-ec2-key-pair?label=Go&color=00ADD8&logo=go&logoColor=white
[docs]: https://constructs.dev/packages/cdk-ec2-key-pair
[source]: https://github.com/udondan/cdk-ec2-key-pair
[license]: https://github.com/udondan/cdk-ec2-key-pair/blob/main/LICENSE
[qlty]: https://qlty.sh/gh/udondan/projects/cdk-ec2-key-pair
