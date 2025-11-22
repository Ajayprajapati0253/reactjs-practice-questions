// !9. create a component that changes its background color when clicked 

import React, { useState } from 'react'

const Nine = () => {
    const [backgroundColor, setBackgroundColor] = useState('green');

    const handleClick = ()=>{
        const newColor = backgroundColor === 'green'?'orange':'green';
        setBackgroundColor(newColor);
    }

  return (
    <div onClick={handleClick}
     style={{
        backgroundColor,
        width:'200px',
        height:'200px',
        cursor:'pointer'

    }}>
        Click me to change the color
    </div>
  )
}

export default Nine