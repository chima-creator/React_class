import React, { useContext, useEffect, useState } from "react";
import { Usercontext } from "./context";
import axios from "axios";

function Home(){
    const [item, setitem] = useState([]);

    useEffect(() => {
        const getdata = async () => {
        const res = axios.get("https://fakestoreapi.com/products/1");

        const data = await res

        console.log(data);
setitem(data.data)
        };
        getdata()
    }
);

   const data = useContext(Usercontext)

   console.log(data);

    return (
      <div className="">

          <div>
            <h1>welcome</h1>
            <h2>{item.title} </h2>
            <img src= {`${item.image}`} alt="" />
        </div>
        
        {/* <div>
            <h1 className=" text-[20px] font-bold bg-amber-400 p text-green-600" >This is the home page</h1>

            <p>
                <mark> Hello {data.name} you are {data.age} years old {" "}

                </mark>
            </p>
        </div> */}
      </div>

    );
}


export default Home