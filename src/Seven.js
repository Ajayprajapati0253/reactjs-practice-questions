//! 7. build a timer that counts down from a specified time

import React, { useEffect, useState } from 'react'



const Seven = () => {
  const [time, setTime] = useState(60);

  useEffect(()=>{
    if(time>0){
      // const timer = setTimeout(()=> setTime(time-1),1000);
      setTimeout(()=> setTime(time-1),1000);
      return ()=> clearInterval;
    }
  },[time])

  return (
    <div>
      Time Left: {time} second
    </div>
  )
}

export default Seven