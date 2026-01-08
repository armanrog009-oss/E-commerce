import React from 'react'
import Usercontext from './usercontext'
import { useContext } from 'react'

function grandchild() {
    const usercontext = useContext(Usercontext)
  return (
    <div style={{ padding:'10px', border:'1px solid'}}>
      <h3>Grand Child</h3>
      <p>Username: <strong>USername</strong></p>

    </div>
  );
}

export default grandchild
