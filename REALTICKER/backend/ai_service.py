from transformers import pipeline

generator = pipeline("text-generation",
                     model="distilgpt2")

def analyze(history):

    prices=[p["price"] for p in history]

    prompt=f"""
Analyze this stock price list for trend risk and suggestion.

prices:{prices}

Return format:

Trend:
Risk:
Suggestion:
"""

    result=generator(prompt,max_length=200)

    return result[0]["generated_text"]