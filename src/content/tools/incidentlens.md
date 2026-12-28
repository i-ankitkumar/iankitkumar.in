---
name: "incidentlens"
verb: "Reconstruct an incident"
tagline: "Turn alerts and logs into one incident report"
status: "live"
summary: "Turns a pile of raw alerts and log lines from a cascading failure into one structured incident report: what broke first, how far it spread, which service was noisiest, and optionally a short AI-written narrative, all traceable to the exact events."
problem: "Most AI incident summarizer demos dump logs into a model prompt and hope for a coherent story: expensive per incident, non-deterministic (ask twice, get two root causes) and opaque."
approach: "A deterministic pass over the timeline does the actual reconstruction: clusters events, picks the earliest actionable signal as the likely origin and counts the blast radius using only timestamps and severities. An LLM only gets involved, optionally, to turn the structured report into prose for a status page or handoff note."
how:
  - "Parses incidents/*.jsonl into chronological events and clusters them with a 15-minute gap rule."
  - "Finds the likely origin (earliest actionable signal), blast radius and noisiest service from the timeline."
  - "Optional AI narrative turns the structured report into a few sentences, traceable to the source events."
stack:
  - "Python 3.10+"
links:
  - label: "View on GitHub"
    href: "https://github.com/i-ankitkumar/ai-incident-summarizer"
    external: true
confirm: false
order: 3
---
