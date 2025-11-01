import { useEffect, useState } from "react";

function DigitalClock(){
    const [time, setTime] = useState(new Date())

    useEffect(()=>{
       let setTimer = setInterval(()=>{
            setTime(new Date()), 1000
    })
        return ()=>clearInterval(setTimer)
    },[])

    function formatTime(){
        let hours = time.getHours();
        const minutes = time.getMinutes().toString().padStart(2, "0")
        const seconds = time.getSeconds().toString().padStart(2, "0")
        const meridiem = hours >=12 ? "P.M" : "A.M"
        hours = hours % 12 ||  12
        hours = hours.toString().padStart(2, "0")

        return (`${hours} : ${minutes}: ${seconds} ${meridiem}`)
    }

    return(
        <div className="clock">
            <span>{formatTime()}</span>
        </div>
    );
}
export default DigitalClock;