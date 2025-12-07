import React from "react";
import { getDayName } from '../utils'

const Forecast = ( {list}) => {
  
    const Forecast = ({ list}) =>{
        if (!list || Array.isArray(list) || list.length ===0){
            return null;

        }
        return (
            <div className="mt-6 w-full max-3xl mx-auto">
                  <div className="text-lg font-semi-bold mb-4 text-center">
                    5-days forecast

                  </div>
                  <div className="flex gap-3 justify-center flex-wap">
                    {list.map((item, index) =>{
                        const iconCode = item.weather?.[0]?.icom;
                        const weatherMain = item.weather?.[0]?.main;

                        if (!iconCode || weatherMain === undefined){
                            return null;

                        }
                        return (
                        
                                <div key ={item.dt} className="bg-white/10 rounded-xl p-3 w-28 text-center">
                                    <div className="text-sm">
                                              {getDayName(item.dt)}
                                        </div>
                                        <img src ={`https://openweathermap.org/img/wn/${iconCode}@2x.png`} alt =" weather icon" className="w-10 h-10 mx-auto"/>
                                        <div className="font-bold">
                                              {Math.round(item.temp)}°C
                                        </div>
                                        <div className="text-xs mt-1 text-white/80 capitalize">
                                             {weatherMain}
                                        </div>

                                </div>


                        )
                    })}

                  </div>

            </div>
        )
    }


}

export default Forecast