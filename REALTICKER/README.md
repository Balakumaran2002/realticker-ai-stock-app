# RealTicker – AI Powered Stock Insights Platform

RealTicker is a full-stack web application that displays top stocks and provides AI-based investment insights using historical data.

##🚀 Features:

- Display *Top 10 stocks*
- View *stock historical prices (6 months)*
- *Interactive stock price chart*
- *AI powered stock analysis* using HuggingFace
- Beginner friendly *investment insights*
- Responsive React frontend

---

##🛠 Tech Stack:

Frontend:
- React.js
- Axios
- Chart.js
- Bootstrap

Backend:
- Python
- FastAPI

AI:
- HuggingFace Transformers

---

##📊Application Flow:

User opens the React application and views the Top 10 stocks table.

1. User selects a stock.
2. React calls the backend API.
3. FastAPI returns historical price data.
4. Chart.js displays the stock price trend.
5. User clicks *AI Analyze*.
6. HuggingFace model analyzes historical data and returns insights.

---
## How to Run:

Backend:
cd backend
pip install -r requirements.txt
uvicorn main --reload

Backend runs at:

http://127.0.0.1:8000

Frontend:
cd frontend
npm install
npm start

Frontend runs at:

http://localhost:3000

## 📡 API Endpoints:

GET /api/stocks/top10
Returns the top 10 stocks.

GET /api/stocks/{ticker}/history
Returns historical price data for a stock.

POST /api/stocks/{ticker}/analyze
Generates AI-based stock analysis

### Get Top Stocks

Demo – Working Application :

Top 10 Stocks Table:
![alt text](<Screenshot 1.png>)

Stock Price History and Chart:
![alt text](screenshot2.png)

AI Generated Stock Analysis:
![alt text](<Screenshot 3.png>)