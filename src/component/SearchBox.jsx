import { useState } from "react"

export default function Searchbox({ onSearch, onUseLocation})
{
    const [city, setCity] = useState ("");
     
    const handleSearch = () =>{
        if (city.trim ()==="") return;
        onSearch(city);
        setCity("");
    }
  return (
    <div className="flex justify-center o=items-center gap-2 mt-10">
        <input 
        type="text"
        value={city}
        onChange={(e) =>
            setCity(e.target.value)
        }
        placeholder="Enter city name...." className="px-4 py-2 rounded-lg text-black outline-none w-60"/>
        <button
            onClick={handleSearch} className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg font-semibold">
                Search
        </button>
        <button onClick = {onUseLocation} 
        className="bg-green-700 px-3 py-2 rounded-lg text-white" title =" Use current location">

        </button>

    </div>
  )
}

