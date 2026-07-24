# ADR-0008: Use Terraform for Infrastructure as Code

## Status

Accepted

## Context

The infrastructure includes: a Lambda function, API Gateway HTTP API, DynamoDB table, IAM roles and policies, S3 bucket for frontend hosting, and CloudFront distribution. These resources must be reproducible, version-controlled, and tear-downable.

## Decision

We will use **Terraform** with the AWS provider for all infrastructure provisioning.

### Why Terraform over alternatives?

| Tool | Multi-cloud | State management | Community | DX |
|------|-------------|-----------------|-----------|-----|
| Terraform | Yes | Built-in (S3 backend) | Huge | Good |
| AWS SAM | AWS only | CloudFormation | AWS-specific | Good for Lambda |
| AWS CDK | AWS only | CloudFormation | Growing | Good (TypeScript) |
| SST v3 | AWS only | CloudFormation | Growing | Excellent (live lambda dev) |

Terraform was chosen for the MVP because:
- The infrastructure is small (~225 lines of HCL)
- Terraform state is easy to manage with S3 backend
- No additional Node.js/TypeScript runtime needed for IaC
- `terraform destroy` cleanly tears down all resources for cost control

### What we provision

```
infra/main.tf (225 lines)
├── IAM role + policy for Lambda (DynamoDB + CloudWatch Logs)
├── DynamoDB table (on-demand, pk + sk)
├── Lambda function (ARM64, 256MB, 5s timeout)
├── API Gateway HTTP API (GET/POST /changes)
├── Lambda permission for API Gateway invocation
├── S3 bucket for frontend static hosting
├── S3 bucket policy for public read
└── CloudFront distribution for frontend CDN
```

## Consequences

**Positive:**
- Single `terraform apply` deploys the entire stack
- `terraform destroy` removes everything to stop billing
- State file in S3 enables team collaboration and locking
- IAM policies are least-privilege and version-controlled

**Neutral:**
- Terraform state must be stored remotely (S3 + DynamoDB lock) for team use — currently using local state (acceptable for single-developer MVP)

**Negative:**
- Terraform syntax can be verbose for simple resources
- `terraform plan` requires network access to AWS for `filesha256()` on the lambda zip
- The `aws_lambda_function` resource requires the zip file to exist at plan time — build step must run before `terraform apply`
