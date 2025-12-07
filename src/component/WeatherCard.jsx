import React from "react";

const WeatherCard = ({data}) => {
    if(!data) return null;
  return (
    <div className='bg-slate-800 mt-10 p-6 rounded-2xl shadow-lg text-white
     text-center w-80 mx-auto'>
        <h2 className='text-2xl font-bold mb-2'>{data.name},{data.sys.country} </h2>
        <p className='text-lg capitalize'>
            {data.weather[0].description}
        </p>
        <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} alt='weather icon ' className='mx-auto'/>
          <h2 className='text-3xl font-bold mt-2'> 
            {Math.round(data.main.temp)}°C

          </h2>
          <div className='flex justify-between mt-4 text-sm text-gray-300'>
            <p > Humidity:{data.main.humidity}%
            </p>
                            <p> Wind: { data.wind.speed} m/s</p>


          </div>
    </div>
  )
}

export default WeatherCard