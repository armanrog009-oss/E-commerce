import { useState, useCallback } from "react";
import Usercontext from "./usercontext";
import Parent from './parent'

function App() {
  const { user, setuser } = useState("Arman")
  return (
    <>
      <usercontext.Provider value={user}>
        <div style={{ padding: '20px', border: '1px solid blue' }}>
          <h1>Affan</h1>
          <Parent />
        </div>
      </usercontext.Provider>
    </>
  )

}
