---
name: "n8n hub"
verb: "Automate DevOps toil"
tagline: "Five n8n DevOps workflows and a linter"
status: "live"
summary: "Five importable n8n workflows for common DevOps toil, plus n8nhublint, a small structural linter that keeps every workflow valid before you import it."
problem: "n8n workflow JSON exports are easy to hand-edit and easy to break: n8n connects nodes by name, not id, so a renamed or deleted node fails quietly at import or, worse, at runtime."
approach: "Each workflow ships alongside a linter that checks the things that actually cause those failures (duplicate node names, connections to missing nodes), so every workflow here is verified importable rather than plausible-looking."
how:
  - "ci-pipeline-failure-alert: parses a pipeline-failure webhook and posts a Slack alert only when the build actually failed."
  - "pr-auto-triage: fetches changed files, sizes the PR, flags Terraform, pipeline and Dockerfile changes, applies labels and pings the infra-review channel."
  - "terraform-drift-check: runs terraform plan with -detailed-exitcode daily, files a Jira ticket and Slack alert only when drift is detected."
  - "tfscan-security-digest: runs tfscan weekly against your infra and posts a severity-counted digest to the security channel."
  - "oncall-incident-bootstrap: normalizes a Prometheus Alertmanager webhook and opens an on-call incident workspace."
  - "n8nhublint checks every workflow's structure and connections so none of them break on import."
stack:
  - "n8n"
  - "Python (linter)"
links:
  - label: "View on GitHub"
    href: "https://github.com/i-ankitkumar/n8n-devops-automation-hub"
    external: true
confirm: false
order: 6
---
