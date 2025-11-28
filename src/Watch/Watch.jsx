import { useState, useRef } from "react";
import Controls from "../Controls/Controls.jsx";
import './Watch.css'


function Watch() {
  const [count, setCount] = useState(0); 
  const intervalRef = useRef(null);
  const [active, setActive] = useState(false);

  function actionCountDown() {
    if (intervalRef.current) {

      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setActive(false);
    } else {
      setActive(true);
      intervalRef.current = setInterval(() => {
        setCount(prev => {
          if (prev > 0) return prev - 1;
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setActive(false);
          return 0;
        });
      }, 1000);
    }
  }

  function resetCountDown() {
    setCount(0); 
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setActive(false);
  }

  return (
    <>
      <div id="watch">
        <div id="numberSquare">{count}</div>
      </div>
      <div id="buttons">
        <button className = "btn" onClick={() => !active && setCount(count + 1)}>+</button>
        <button className = "btn" onClick={() => !active && count > 0 && setCount(count - 1)}>-</button>
      </div>
      <Controls
        active={active}
        actionCountDown={actionCountDown}
        resetCountDown={resetCountDown}
      />
    </>
  );
}

export default Watch;
