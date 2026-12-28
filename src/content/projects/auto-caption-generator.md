---
name: "Auto Caption Generator"
verb: "Caption a video in Hindi"
type: "Publication"
status: "archived"
period: "2019 – 2020"
summary: "Undergraduate research project: a pipeline that takes a video, extracts the audio, transcribes it with a bidirectional LSTM speech model, and writes an .srt subtitle file, with machine translation from English into Hindi and Marathi. Published in IJLTEMAS (April 2020)."
summaryShort: "Video captioning pipeline — speech recognition into .srt, translated to Hindi and Marathi. Published in IJLTEMAS, 2020."
problem: "Most video has no captions, so viewers who rely on text, or who speak Hindi or Marathi, cannot follow it."
architecture: "Video → .wav via avconv → MFCC features → five-layer network (bidirectional LSTM, ReLU hidden layers, softmax output, CTC loss) trained on LibriSpeech → CTC beam-search decoder with a language model → .srt subtitle writer. A machine translation stage renders captions in Hindi or Marathi."
implementation: "Team of three with a faculty co-author at KC College of Engineering; the paper sets out the pipeline end to end and the English-to-Hindi translation motivation."
results: "End-to-end pipeline described and published as 'Auto Caption Generator', IJLTEMAS, Vol. 9, Issue 4, April 2020, pp. 51–53."
stack:
  - "Python"
  - "TensorFlow"
  - "LSTM"
  - "CTC"
  - "MFCC"
  - "Machine Translation"
tags:
  - "ML"
  - "Speech"
  - "Publication"
links:
  - label: "Read the paper (PDF)"
    href: "https://ijltemas.in/DigitalLibrary/Vol.9Issue4/51-53.pdf"
    external: true
featured: false
order: 70
confirm: false
---
