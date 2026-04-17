import React,{useState} from "react"
import StockTable from "./components/StockTable"
import StockDetail from "./components/StockDetail"
import AnalysisBox from "./components/AnalysisBox"

function App(){

const[selected,setSelected]=useState(null)

return(

<div>

<h1>RealTicker</h1>

<StockTable selectStock={setSelected}/>

{selected && (
<>
<StockDetail ticker={selected}/>
<AnalysisBox ticker={selected}/>
</>
)}

</div>
)
}

export default App