---
title: "How Speech to Text Works: Plain English Guide"
description: "How does speech to text work? A plain English explanation of how voice dictation turns your speech into text on screen, from sound waves to words."
publishDate: 2026-08-15
updatedDate: 2026-08-15
category: "tech"
author: "SuperSpeech Team"
faq:
  - question: "How accurate is speech to text?"
    answer: "Modern speech to text systems are highly accurate for clear speech in quiet environments. OpenAI reports that Whisper approaches human-level accuracy for English. Accuracy drops with background noise, heavy accents, or uncommon vocabulary. A good microphone and a quiet room are the two biggest factors you can control."
  - question: "Does speech to text work with accents?"
    answer: "Yes. Modern systems like Whisper are trained on hundreds of thousands of hours of audio from around the world, including many accents and dialects. Accuracy is highest for well represented accents and may be lower for less common ones."
  - question: "How does speech to text handle background noise?"
    answer: "Modern models are trained on real world audio that includes noise, which makes them more resilient than older systems. However, significant background noise still reduces accuracy. A directional microphone or headset helps in noisy environments."
---

You hold a key, speak, and words appear on screen. That takes about half a second. Here is what happens during that half second, explained without jargon.

---

## Step 1: Your voice becomes numbers.

When you speak, your vocal cords vibrate and push air. Those vibrations travel as sound waves to your microphone. The microphone converts the sound waves into an electrical signal, and your computer converts that electrical signal into a series of numbers. This is digital audio.

The result is a long sequence of numbers that represents the volume and frequency of your voice at each tiny fraction of a second. A typical recording captures 16,000 samples per second. Your computer now has a numerical representation of your speech, but it has no idea what you said.

---

## Step 2: The numbers become a picture of sound.

The next step converts the raw audio numbers into something more useful: a spectrogram. A spectrogram is a visual map that shows which sound frequencies are present at each moment in time. Low frequencies (like the hum of your voice) appear at the bottom. High frequencies (like the hiss of an "s" sound) appear at the top. Louder sounds appear brighter.

The specific type used by modern dictation systems is called a mel spectrogram. "Mel" refers to a scale that spaces frequencies the way human hearing perceives them (we are better at distinguishing low frequencies than high ones). The mel spectrogram compresses the raw frequency data into a representation that matches how our ears actually work.

The result looks like a heat map. Each column is a moment in time. Each row is a frequency band. The brightness shows how loud that frequency is at that moment. A trained model can read this heat map the way you read a sentence.

---

## Step 3: A neural network reads the picture.

This is where the AI comes in. A neural network (specifically a type called a transformer) takes the spectrogram and predicts what words were spoken.

The transformer has two parts. The encoder reads the spectrogram and extracts patterns (which sounds are present, in what order, with what rhythm and emphasis). The decoder takes those patterns and predicts text, one word at a time, left to right, like a person typing out what they heard.

Each word prediction is informed by the words that came before it. If the model has already predicted "I will send you the," it is more likely to predict "document" or "report" next than "banana" or "helicopter." This context awareness is what makes modern speech to text so much more accurate than older systems that recognized each sound in isolation.

The model also handles punctuation. Based on pauses, intonation, and sentence structure, it decides where to place periods, commas, and question marks. This is why modern dictation tools do not require you to say "period" after every sentence.

---

## How the model learned to do this.

The model was not programmed with rules about English grammar or phonetics. It learned by example.

OpenAI's Whisper, one of the most widely used speech to text models, was trained on 680,000 hours of audio paired with transcripts collected from the internet. That is roughly 77 years of continuous audio. The training data includes many languages, accents, recording qualities, and background noise levels.

During training, the model was shown a spectrogram and the correct transcript, over and over, millions of times. It gradually learned to map the visual patterns in spectrograms to the words they represent. It learned that a particular pattern of frequencies means "hello" and a different pattern means "schedule." It learned that a rising intonation pattern at the end of a sentence usually means a question mark.

This approach, called weakly supervised learning (because the training transcripts are imperfect, not hand-verified), produces models that handle real world audio far better than older systems trained on clean, studio quality recordings. Whisper handles background noise, accents, and domain specific vocabulary because it learned from audio that contains all of those things.

Whisper's model weights are open source under the MIT license. This means anyone can use, modify, and build on the model. Many dictation apps, including those that run on device, use Whisper or a derivative of it.

---

## Why modern dictation is better than it used to be.

Older speech recognition systems (from the 1990s and 2000s) worked differently. They used hand crafted rules about phonemes (individual speech sounds), grammar models, and pronunciation dictionaries. You had to "train" the software by reading passages aloud so it could learn your voice. If you had an accent or unusual speech pattern, accuracy suffered.

Modern systems do not need voice training. They do not use phoneme rules. They learn from data. The shift from rule-based recognition to neural network recognition, combined with vastly larger training datasets, is why dictation went from unreliable and frustrating to fast and accurate.

Three specific improvements matter most for daily dictation.

**Context awareness.** Older systems recognized sounds in isolation. Modern systems consider the full sentence. "I need to" followed by a pause is more likely to continue with "go" or "check" than with "gnu" or "Czech." This reduces errors on common phrases.

**Noise handling.** Older systems required quiet rooms. Modern systems, trained on noisy real world audio, maintain accuracy with moderate background noise. A quiet room still helps, but it is no longer a requirement.

**Automatic punctuation.** Older systems required you to say every punctuation mark. Modern systems infer punctuation from speech patterns. Pauses, intonation drops, and sentence structure tell the model where periods, commas, and question marks belong.

---

## What this means for you.

You do not need to understand spectrograms, transformers, or neural network training to use dictation. The engineering runs in the background. You hold a key, speak, and text appears.

But understanding how it works explains why certain things affect accuracy. A good microphone produces a cleaner spectrogram, which gives the model more to work with. A quiet room means the spectrogram contains your voice and less noise. Speaking in complete sentences gives the model more context to predict words accurately.

If you want to try it, SuperSpeech turns this technology into a single key press. Hold fn, speak, release. The spectrogram, the encoder, the decoder, and the punctuation model all run in under a second.

[Download SuperSpeech free](https://superspeech.ai/download)

For more on dictation speed and research, see [Why voice dictation is 3x faster than typing](/blog/voice-dictation-faster-than-typing).

---

## Frequently asked questions.

**How accurate is speech to text?**
Modern systems are highly accurate for clear speech in quiet environments. OpenAI reports that Whisper approaches human-level accuracy for English. Accuracy drops with background noise, heavy accents, or uncommon vocabulary. A good microphone and a quiet room are the two biggest factors you can control.

**Does speech to text work with accents?**
Yes. Modern systems like Whisper are trained on hundreds of thousands of hours of audio from around the world, including many accents and dialects. Accuracy is highest for well represented accents and may be lower for less common ones.

**How does speech to text handle background noise?**
Modern models are trained on real world audio that includes noise, which makes them more resilient than older systems. Significant background noise still reduces accuracy. A directional microphone or headset helps in noisy environments. For microphone recommendations, see [Best microphones for dictation on Mac](/blog/best-microphone-dictation-mac).
