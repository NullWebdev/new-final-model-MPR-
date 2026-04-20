import { useEffect, useState } from "react";

export default function AQI(){

const [aqi,setAqi] = useState(null);
const [city,setCity] = useState("");
const [loading,setLoading] = useState(true);

useEffect(()=>{

fetch("https://api.waqi.info/feed/mumbai/?token=54921ac14ea5eb201216e0309737dfa323c1e1f1")

.then(res=>res.json())

.then(data=>{

setAqi(data.data.aqi);
setCity(data.data.city.name);
setLoading(false);

});

},[]);

function getColor(aqi){

if(aqi<=50) return "green";
if(aqi<=100) return "yellow";
if(aqi<=150) return "orange";
if(aqi<=200) return "red";
if(aqi<=300) return "purple";

return "maroon";

}

if(loading) return <p>Loading AQI...</p>;

return(

<div>

<h2>{city}</h2>

<h1 style={{
color:getColor(aqi),
fontSize:"48px"
}}>

{aqi}

</h1>

<p>AQI Index</p>

</div>

);

}
