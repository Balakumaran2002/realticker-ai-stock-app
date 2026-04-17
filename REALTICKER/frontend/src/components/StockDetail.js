import React,{useState,useEffect} from "react"
import {getHistory} from "../api"

import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";

import { Line } from "react-chartjs-2"

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);



export default function StockDetail({ticker}){

const[history,setHistory]=useState([])

useEffect(()=>{
if(ticker)
getHistory(ticker).then(res=>setHistory(res.data))
},[ticker])

return(
<div>
<h2>{ticker} History</h2>

<ul>
{history.slice(0,10).map(h=>(
<li key={h.date}>
{h.date} : {h.price}
</li>
))}
</ul>
<Line
data={{
labels: history.map(h => h.date),
datasets: [{
label: "Stock Price",
data: history.map(h => h.price),
borderColor: "blue",
fill: false
}]
}}
/>
</div>
)
}