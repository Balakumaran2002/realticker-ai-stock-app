import json
import random
from datetime import datetime, timedelta

def load_stocks():
    with open("stocks.json") as f:
        return json.load(f)

def get_history():
    history=[]
    base=150

    for i in range(180):
        date=datetime.now()-timedelta(days=i)
        price=base+random.uniform(-10,10)
        history.append({"date":str(date.date()),"price":round(price,2)})

    return history