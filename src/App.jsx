import { useState } from 'react'

function App() {
  const [generatedExcuse, setGeneratedExcuse] = useState('') // FIXED: consistent naming

  const generaterandomExcuse = (excuse) => {
    // FIXED: removed trailing slash from URL
    fetch(`https://excuser-three.vercel.app/v1/excuse/${excuse}`)
      .then((response) => response.json())
      .then((data) => {
        setGeneratedExcuse(data[0].excuse); // FIXED: using correct setter
      })
      .catch((error) => {
        console.error("Error fetching excuse:", error);
        setGeneratedExcuse("Failed to load excuse. Please try again."); // FIXED: using correct setter
      });
  }

  return (
    <div>
      <h1>Generate random excuse</h1>
      
      <button onClick={() => generaterandomExcuse("party")}>Party</button>
      <button onClick={() => generaterandomExcuse("family")}>Family</button>
      <button onClick={() => generaterandomExcuse("office")}>Office</button>

      <p>{generatedExcuse || "Click a button to get an excuse!"}</p>
    </div>
  )
}

export default App