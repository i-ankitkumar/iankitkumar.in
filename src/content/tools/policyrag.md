---
name: "policyrag"
verb: "Ask your policy docs"
tagline: "RAG over internal policy documents, no vector database"
status: "live"
summary: "A retrieval-augmented Q&A bot for internal policy documents (data retention, access control, incident response, vendor risk, GDPR/DSGVO). Ask in plain English and get the exact excerpts that answer it, each with a precise citation."
problem: "Most policy chatbot demos reach for an embedding model and a vector database on day one. For a few dozen governance documents that adds a paid API dependency, a component that can drift from the source files and scoring you cannot inspect."
approach: "TF-IDF retrieval is exact, deterministic and explainable, and sufficient for a policy corpus where questions and answers share vocabulary. Heading-aware chunking keeps citations precise; an LLM optionally turns the retrieved excerpts into a readable, still-cited answer."
how:
  - "Heading-aware chunking of policies/*.md into chunks; TF-IDF index built locally."
  - "Ask a question in plain English and get ranked excerpts with exact citations."
  - "explain() shows precisely which words matched a chunk."
  - "Optional LLM stage turns retrieved excerpts into a readable answer without dropping citations."
stack:
  - "Python 3.10+"
  - "TF-IDF"
links:
  - label: "View on GitHub"
    href: "https://github.com/i-ankitkumar/compliance-policy-bot"
    external: true
confirm: false
order: 4
---
