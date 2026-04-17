import React,{useState} from "react"
import {analyzeStock} from "../api"

export default function AnalysisBox({ticker}){

const[result,setResult]=useState("")

const runAnalysis=()=>{
analyzeStock(ticker).then(res=>{
setResult(res.data.analysis)
})
}

return(
<div>

<button onClick={runAnalysis}>
AI Analyze
</button>

<p>{result}</p>

<p style={{color:"red"}}>
This is AI generated analysis and not financial advice
</p>

</div>
)
}