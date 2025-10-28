import { useState } from "react";
import './App.css'

function App() {
  const userName = "Jen";
  function greet() {
  return 'Greetings, today was fun!'
}
  return (
  <div>
    <h1>Hello, {userName}!</h1>
      <p>The sum of 2 and 2 is: {2 + 2} </p>
      <p>A message from me: {greet()}</p>
    </div>
  );
}

export default App
