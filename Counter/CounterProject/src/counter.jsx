import React, {useState} from 'react';

function Counter(){
    
    const [name, setName] = useState("Guest");
    const [age, setAge] = useState(0);
    const [imployed, setImployed] = useState(false);

    const updateName = () => {
        setName("Bimbimbambam")
    }

    const updateAge = () => {
        setAge(age + 1)
    }

    const updateEmploy = () => {
        setImployed(!imployed);
    }
    return(
        <div>
            <p>Name: {name}</p>
            <button onClick={updateName}>Set Name</button>
            <p>Age: {age}</p>
            <button onClick={updateAge}>Set Age</button>
            <p>Is Employed: {imployed ? "Yes" : "No"}</p>
            <button onClick={updateEmploy}>Toggle</button>
        </div>
    );

}
export default Counter