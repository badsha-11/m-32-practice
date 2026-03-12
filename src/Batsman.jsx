import { useState } from "react"

function Batsman(){
    const [runs, setRuns]= useState(0)
    const [sixes,setSixes] = useState(0)
    const [single,setSingle] = useState(0)
    
    const hendelSingle = () =>{
        const ubdateRuns = runs + 1
        const totalSingle = single + 1;
        setSingle(totalSingle)
        setRuns(ubdateRuns)
    }
    const hendlFore =()=>{
        const ubdateForeRuns = runs + 4
        setRuns(ubdateForeRuns)
    }
    const hendlSix =()=>{
        const ubdateSixRuns = runs + 6
        const totalSixes = sixes + 1;
        setSixes(totalSixes)
        setRuns(ubdateSixRuns)
    }
    return(
        <div>
            <h3>Player :  Banglar Batsman</h3>
            <p>Total Six : {sixes}</p>
            <p>Total Single : {single}</p>
            <p>Score : {runs}</p>
            <button onClick={hendelSingle}>Single</button>
            <button onClick={hendlFore}>Fore</button>
            <button onClick={hendlSix}>Six</button>
        </div>
    )
}
export default Batsman