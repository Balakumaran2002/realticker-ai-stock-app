from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from stock_service import load_stocks,get_history
from ai_service import analyze

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/stocks/top10")
def top10():
    return load_stocks()


@app.get("/api/stocks/{ticker}/history")
def history(ticker:str):
    return get_history()


@app.post("/api/stocks/{ticker}/analyze")
def ai_analysis(ticker:str):
    history=get_history()
    result=analyze(history)

    return {
        "ticker":ticker,
        "analysis":result,
        "disclaimer":"This is AI generated analysis and not financial advice"
    }