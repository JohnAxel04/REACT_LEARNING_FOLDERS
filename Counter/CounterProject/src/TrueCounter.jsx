import React, {useState} from "react";

function TrueCounter(){
    // const [text, setText] = useState()
    const [count, setCount] = useState(0);
    // const [minus, minusCounter] = useState();
    // const [reset, resetCounter] = useState(0);
    // const [add, addCounter] = useState();
    
    const doMinus = () => {
        setCount(count - 1);
    }
    const doReset = () => {
        setCount(0)
    }
    const doAdd = () => {
        setCount(count + 1);
    }

    let text = "";
    if(count < 0){
        text = "Number is Negative"
    } else if(count > 0){
        text = "Number is Positive"
    }
    return(
        <>
            <div className="container">
                <h1 className="mainCounter">{count}</h1>
                <p>{text}</p>
                <div className="btn">
                    <button onClick={doMinus}>Minus</button>
                    <button onClick={doReset}>Reset</button>
                    <button onClick={doAdd}>Add</button>
                </div>
            </div>
        </>
    );    

}

export default TrueCounter