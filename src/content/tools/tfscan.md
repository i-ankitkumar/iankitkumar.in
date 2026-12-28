---
name: "tfscan"
verb: "Scan Terraform"
tagline: "Static security scanner for Terraform"
status: "live"
summary: "Static security scanner for Terraform with deterministic AWS and Azure rules, a severity-ranked report and an optional AI pass that only explains a finding. Parses .tf files locally; no API key is needed for the scan."
problem: "Static analyzers tell you a rule ID fired. They are less good at explaining why a specific finding matters for your resource in language you can paste into a PR comment. Most 'AI scanner' takes put the model in charge and lose reproducibility."
approach: "Rules decide what is wrong; the model only explains. A deterministic parse-and-rule pass runs first and is repeatable, free and independent of any API. Pass --explain and Claude turns each finding into a short, resource-specific explanation of the risk and the fix."
how:
  - "Parses .tf files and evaluates deterministic security and compliance rules across AWS and Azure."
  - "Rules cover open security groups, public S3 and storage buckets, unencrypted volumes, overly-permissive IAM, hardcoded secrets, missing tags and unpinned providers."
  - "Prints a severity-ranked terminal report, usable as a CI gate."
  - "Optional --explain asks Claude for the risk and fix per finding; the model never decides what is wrong."
stack:
  - "Python 3.9+"
  - "Terraform"
  - "Claude (optional)"
links:
  - label: "View on GitHub"
    href: "https://github.com/i-ankitkumar/terraform-security-scanner"
    external: true
confirm: false
order: 2
---
