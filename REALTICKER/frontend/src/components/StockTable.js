import React,{useEffect,useState} from "react"
import {getTopStocks} from "../api"

export default function StockTable({selectStock}){

const[stocks,setStocks]=useState([])
const [loading,setLoading] = useState(true)

useEffect(() => {
  getTopStocks().then(res => {
    setStocks(res.data)
    setLoading(false)
  })
}, [])
if (loading) return <p>Loading stocks...</p>
return(
<table className="table table-bordered table-striped">
<thead>
<tr>
<th>Ticker</th>
<th>Company</th>
<th>Price</th>
<th>Change%</th>
<th>Volume</th>
</tr>
</thead>

<tbody>
{stocks.map(s=>(
<tr key={s.ticker} onClick={()=>selectStock(s.ticker)}>
<td>{s.ticker}</td>
<td>{s.company}</td>
<td>{s.price}</td>
<td>{s.change}</td>
<td>{s.volume}</td>
</tr>
))}
</tbody>
</table>
)
}