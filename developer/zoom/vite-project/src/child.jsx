import React from 'react'
import Grandchild from './grandchild'
function child() {
  return (
    <div>
      <h3>Child </h3>
      <Grandchild/>
    </div>
  )
}

export default child
