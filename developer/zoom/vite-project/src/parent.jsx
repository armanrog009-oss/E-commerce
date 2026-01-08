import React from 'react'
import Child from "./child"
function parent() {
  return (
    <div>
      <h3>Parent phase</h3>
       <Child/>
    </div>
  )
}

export default parent
