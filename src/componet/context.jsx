import { createContext } from "react";


export const Usercontext = createContext()

export const Userprovider = ({children})=>{

    const userinfo ={
        name: "chima",
        age: 10,
    };

    return(
        <>
        <Usercontext.Provider value={userinfo}>
            {children}
            </Usercontext.Provider>
        </>
    )
}   