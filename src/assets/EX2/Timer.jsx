import React, { useEffect, useState } from 'react'
import "./index1.css"

function Timer() {
  const [data, setData] = useState(0)
  const [isdata, setIsdata] = useState(false);
  useEffect(() => {
    if (isdata) {
      const interval = setInterval(() => {
        setData(data1 => data1 + 1);
      }, 1000);
      return () => {
        clearInterval(interval)
      }
    }
  })
  const restart = () => {
    setIsdata(false);
    setData(0);
  }

  return (
    <div className='main'>
      <b><h2>Timer : {data}</h2></b><div className="bt">
        <button id='bt1' onClick={() => setIsdata(true)}>Start</button>
        <button id='bt2' onClick={() => setIsdata(false)}>Stop</button>
        <button id='bt3' onClick={restart}>Restart</button>

      </div>
    </div>
  )
}

export default Timer