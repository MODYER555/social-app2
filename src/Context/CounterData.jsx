import { createContext, useState } from "react";


export let CounterContext = createContext();//1



export function CounterContextProvider(props){
    const [counter, setcounter] = useState(10);
    function changeCount(){
        setcounter(Math.round(Math.random()*100))
    }

    return <CounterContext.Provider value={ {counter ,setcounter, changeCount} }>

        {props.children}

    </CounterContext.Provider>
}