import React, { useState } from 'react';
import './index.css';
// import Card from './components/Card.jsx';
// import Navbar from './components/navbar.jsx';


function App() {
  let COUNTER = 15;

  const [Addvalue, setAddvalue] = useState(COUNTER);
   const addvalue = () => {
    if (Addvalue < 20) {
      setAddvalue(Addvalue + 1);
    }
  };

  const emovevalue = () => {
    if (Addvalue > 0) {
      setAddvalue(Addvalue - 1);
    }
  };

  return (
    <>
      {/* <Navbar /> */}
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="bg-black-400 rounded-lg p-4 text-center w-580 flex flex-col items-center justify-center font-bold">
          COUNTER VALUE: {Addvalue}
        </h1>
        <br />

        <button
          onClick={addvalue}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-center"
        >
          Add value
        </button>
        <br />

        <button
          onClick={emovevalue}
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Remove value
        </button>
        <br />

        {/* <Card username="John Doe" /> */}
      </div>

      <Pg />
    </>
  );
}

export default App;
