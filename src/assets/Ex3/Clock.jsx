import React, { useEffect, useState } from 'react'
import "./Clockindex.css"
function Clock() {
    var [second, setSecond] = useState(0)
    if (second <= 60) {
        useEffect(() => {
            const interval1 = setInterval(() => {
                setSecond(data1 => data1 + 1);
            }, 1000);
            return () => {
                clearInterval(interval1)
            }

        })
    }

    var [minute, setMinute] = useState(0)
    var [hour, setHour] = useState(0)
    useEffect(() => {
        if (second == 60) {
            setSecond(0);
            setMinute(minute + 1)
        }
        if (minute == 60) {
            setMinute(0)
            setHour(hour + 1)
        }




    })





    return (
        <div className='main'>
            <b><h2>Time : {hour} : {minute} : {second}</h2></b>
        </div>
        
    )

}

export default Clock