import { useState } from "react";

export default function BatsMan() {
    const [run, setRun] = useState(0)
    const [six, countSix] = useState(0);
    const [four, countFour] = useState(0);

    const handleSingle = () => {
        const updateRuns = run + 1;
        setRun(updateRuns);
    }

    const handlefour = () => {
        const updateRuns = run + 4;
        setRun(updateRuns);
        const updateFour = four + 1;
        countFour(updateFour)
    }

    const handleSix = () => {
        const updateRuns = run + 6;
        const updateSix = six + 1;
        setRun(updateRuns);
        countSix(updateSix); 
    }
    return(
        <div>
            <h3>Player : Bangladeshi Batsman</h3>
            {
                run > 50 && <p>your score : 50+ </p>
            }
            <h3>Your Six is : {six}</h3>
            <h3>Your Four is : {four}</h3>
            <h1>Score : {run}</h1>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handlefour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}