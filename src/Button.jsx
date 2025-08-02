import React from 'react'

const clicko = () => {
 alert('clicked')
}
export const 
 Button = () => {
  return (
    <button onClick={clicko}>
      click me 
    </button>
  )
}

export default Button;