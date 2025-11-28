import { useEffect, useState } from "react";


function Controls({actionCountDown,resetCountDown,active}){

let btnTxt=active== false?"Start":"Stop";


    return(
    <div id="actionBtns">
        <button id="actionBtn" onClick={actionCountDown} className="start actbtn">{btnTxt}</button>
        <button id="resetBtn" onClick={resetCountDown} className="reset actbtn">Reset</button>
    </div> 
    )
}

export default Controls;