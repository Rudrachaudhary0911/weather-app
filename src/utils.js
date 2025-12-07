export function weatherToBg (main){
    switch (( main || "").tolowerCase()){
        case "clear": return "from-yellow-400 via-orange-400 to amber-500";
        case "clouds": return "from-slate-400 via-slate-500 to slate-600";
        case "rain":
            case "drizzle": return "from-blue-600 via-indigo-600 to-sky-700";
            case "thunderstrom": return "from-white/90 via-slate-300"
            case "mist":
                case "haze":
                    case "fog":
                        return "from-stone-400 via-slate-200 to-stone-600"
                        default:
                            return "from-blue-400 via-blue-600 to-cyan-500"
        
    }
}
export const getDayName = (timestamp) =>{
    if ( !timestamp) return "";
    const date = new Date(timestamp*1000);
    const options = { weekday: "long"};
    return
    date.toLocaleDateString("en-Us", options);
}