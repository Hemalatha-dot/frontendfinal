import { useState } from "react";
import { createContext } from "react";

export const StoreContext = createContext(null);
const StoreContextProvider=(props)=>{
    const url="http://localhost:4000";
    const [token,setToken]= useState("");
    console.log("token is",token);

const contextValue={
    token,
    url,
    setToken
}
return(
    <StoreContext.Provider value={contextValue}>
        {props.children}
    </StoreContext.Provider>
)
}
export {StoreContextProvider}