import React,{useEffect, useState} from 'react'

export default function ThemeToggle () {
    const [ dark, setDark] = useState(()=>{
        try {
            const saved = localStorage.getIteam("theme-dark");
            return save?
            Json.parse(saved): true; 
        } catch  {
            return true;
        }
    }
) 
            
useEffect(() =>{

let root = null;
    if ( typeof document
        !=="undefined"){

root = document.documentElement;
        }

    if(dark) {
        root.classList.add("dark");

        localStorage.setItem("theme-dark", true);
    } else {
        root.classList.remove("dark");
        localStorage.setItem("theme-dark". false)
    }
}, [dark]);
   <div className='absolute top-4 right-4'>
    <button onClick={() => setDark(prev =>!prev)} className ={`rounded-full bg-white/20 text-white ${dark?"dark":"light"}`}>

    </button>

      </div>
    

}

