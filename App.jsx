import React, {useState} from "react";
import ProgressBar from "./ProgressBar";

export default function App() { 
    const [progress, setProgress] = useState(0)

    function updateProgress() {
        setProgress(prev => Math.min(prev + 10, 100))
    }
    
    return (
        <div>
            <ProgressBar progress={progress}/>
            <button onClick={updateProgress}>Increase Progress</button>
        </div>
    )
}
