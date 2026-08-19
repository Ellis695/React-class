import "./Counter.css";
import { useState } from "react";

// const Counter = () => {
//   const [count, setCount] = useState(0);

//   function handleIncrement() {
//     setCount(count +5);
//   }
//   function handleDecrement() {
//     setCount(count -5);
//   }

//   return (
//     <div className="counter">
//       <button className="dec" onClick={handleDecrement}>
//         (Decrement -)
//       </button>
//       <span>{count}</span>
//       <button className="incr" onClick={handleIncrement}>
//         (Increment +)
//       </button>
//     </div>
//   );
// };

// export default Counter;

const Counter = () => {
  const [count, setCount, reset] = useState(0);
  const [show, setShow] = useState(true);

  function handleIncrement() {
    setCount(count + 10.29);
  }
  function handleDecrement() {
    setCount(count - 10.29);
  }



  function handleReset() {
    setCount(0);
  }

  function handleShow() {   
  setShow(!show);
}

  return (

    <>
    
      <button onClick={handleShow}> {show ? "Hide Counter" : "Show Counter"}
      </button>

      {show && (
    <div className="counter">
      <button className="dec" onClick={handleDecrement}>
        (Decrement -)
      </button>
      <span>{count}</span>
      <button className="incr" onClick={handleIncrement}>
        (Increment +)
      </button>
      <button className="reset" onClick={handleReset}>
        (Reset)
      </button>
    </div>
      )}
    </>
  );
};

export default Counter;
