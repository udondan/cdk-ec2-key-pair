# Security

## Reporting a vulnerability

Please report vulnerabilities privately through [GitHub security advisories](https://github.com/udondan/cdk-ec2-key-pair/security/advisories/new), not in a public issue.

## Scope

The construct adds a CloudFormation custom resource to your stack. A Lambda function in your account creates, updates and deletes the EC2 key pair. The construct sends nothing outside your AWS account.

Where the keys go:

- The private key of a created key pair is stored in AWS Secrets Manager as `<secretPrefix><keyPairName>/private` (`secretPrefix` defaults to `ec2-ssh-key/`). An imported key pair has no private key, so there is no such secret.
- The public key is stored as `<secretPrefix><keyPairName>/public` only with `storePublicKey`.
- The secrets are encrypted with `alias/aws/secretsmanager`, or with the KMS keys given as `kms`, `kmsPrivateKey` and `kmsPublicKey`. The Lambda role gets encrypt and decrypt on those keys.
- The private key is not part of the response to CloudFormation, so it never appears in stack outputs or attributes. The response holds the key pair name, ID and fingerprint, the ARNs of the secrets and, only with `exposePublicKey`, the public key.
- Access to the private key is up to you, for example with `keyPair.privateKeySecret.grantRead(role)`.

The Lambda role may:

- describe key pairs and list secrets in the account,
- create key pairs and secrets only with the tag `CreatedByCfnCustomResource`,
- change, read and delete only key pairs and secrets that carry this tag.

When the resource is deleted, the key pair is deleted, and so are its secrets, without recovery by default. `removeKeySecretsAfterDays` (7 to 30) keeps them recoverable for that many days.
