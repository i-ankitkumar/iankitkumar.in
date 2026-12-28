---
name: "Email spam detection web portal"
verb: "Flag spam email"
type: "Machine Learning"
status: "archived"
period: "2021"
summary: "M.Tech seminar project: an NLTK + scikit-learn pipeline and Streamlit app that classify a pasted email as spam or legitimate, trained on a UCI email dataset. A soft-voting ensemble of SVC, Multinomial Naive Bayes and Extra Trees reached about 98% accuracy."
summaryShort: "Streamlit app that classifies email as spam or legitimate using NLTK preprocessing and a soft-voting sklearn ensemble on a UCI dataset."
problem: "The Special Topic Seminar (116P07S301) asked for a working detector rather than another notebook: a model someone could paste an email into and get an answer from."
architecture: "NLTK preprocessing (tokenise, stop-word removal, Porter stemming) into TF-IDF features; several classifiers compared side by side (Multinomial Naive Bayes, SVC, logistic regression, decision tree, random forest, KNN) plus a soft-voting ensemble and a stacking classifier; the chosen model is pickled and served by a Streamlit app."
implementation: "Built the notebook and app.py at KJ Somaiya College of Engineering. The app loads the TF-IDF vectoriser and the pickled model, transforms the pasted message, and prints Spam or Not Spam."
results: "The soft-voting classifier (SVC + Multinomial Naive Bayes + Extra Trees) scored 97.97% accuracy and 0.976 precision on the held-out split; individual models ranged from ~91% (KNN) to ~97.5% (SVC)."
stack:
  - "Python"
  - "scikit-learn"
  - "NLTK"
  - "Streamlit"
  - "TF-IDF"
tags:
  - "ML"
  - "Security"
  - "NLP"
links:
  - label: "View on GitHub"
    href: "https://github.com/i-ankitkumar/EmailSpamDetection"
    external: true
featured: false
order: 65
confirm: false
---
