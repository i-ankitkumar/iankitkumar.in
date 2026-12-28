---
name: "azpipegen"
verb: "Generate a pipeline"
tagline: "Plain English to a working azure-pipelines.yml"
status: "live"
summary: "Turns a plain-English CI/CD description into a valid, ready-to-commit azure-pipelines.yml, assembled from a library of current Azure Pipelines task definitions for build, test, lint and deploy targets."
problem: "Azure Pipelines YAML is powerful but verbose, and most pipelines are copy-pasted from an old project and hoped to still match the current task versions."
approach: "Rules decide what; the model improves the rest. A small library of correct, current task definitions is assembled deterministically from keywords in the description, so the output is reproducible. Pass --enhance and Claude fills in exactly the gaps the deterministic pass flagged as uncertain."
how:
  - "Reads a sentence like 'Build a Python 3.11 app, run pytest, then deploy to an Azure Web App on push to main'."
  - "Produces a valid azure-pipelines.yml from a deterministic task library."
  - "Optional --enhance fills in only the uncertain gaps with Claude."
stack:
  - "Python 3.10+"
  - "Azure Pipelines"
  - "Claude (optional)"
links:
  - label: "View on GitHub"
    href: "https://github.com/i-ankitkumar/azure-pipeline-generator"
    external: true
confirm: false
order: 5
---
