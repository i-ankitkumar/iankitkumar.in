---
name: "IDS using MLP + GridSearchCV"
verb: "Detect intrusions with MLP"
type: "Open Source"
status: "research"
period: "2021 – 2022"
summary: "M.Tech research project turned publication: a multilayer-perceptron intrusion detector with GridSearchCV hyperparameter search, evaluated on binary and multi-class intrusion classification. Published in IJMTST (July 2022)."
summaryShort: "MLP intrusion detector with GridSearchCV; 98.10% binary and 97.62% multi-class accuracy. Published in IJMTST, 2022."
problem: "Test how a small, well-tuned MLP performs on a standard intrusion-detection dataset compared to off-the-shelf baselines — and understand the hyperparameter landscape."
architecture: "Sklearn pipeline with feature scaling, an MLPClassifier, and GridSearchCV over hidden-layer sizes, activation, solver, and alpha. Train/test split stratified; metrics on accuracy, precision/recall, and F1."
implementation: "Jupyter-driven experiments; the MLP pipeline exported to a runnable script with reproducible seeds. Results plotted across hyperparameter combinations."
results: "98.10% accuracy on binary classification and 97.62% on multi-class, with five-fold cross-validation selecting the best MLP configuration. Published as 'Intrusion Detection System using Multi-Layer Perceptron with Grid Search CV', IJMTST 8(07), pp. 98–101 (July 2022)."
stack:
  - "Python"
  - "scikit-learn"
  - "Pandas"
  - "NumPy"
tags:
  - "ML"
  - "Security"
  - "Research"
links:
  - label: "Read the paper (DOI)"
    href: "https://doi.org/10.46501/IJMTST0807016"
    external: true
  - label: "View on GitHub"
    href: "https://github.com/i-ankitkumar/IDS_using_MLP-GridSearchCV"
    external: true
featured: false
order: 50
confirm: false
---