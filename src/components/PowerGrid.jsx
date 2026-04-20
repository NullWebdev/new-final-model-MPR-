import { useEffect, useState } from "react";

export default function PowerGrid(){

const [freq,setFreq] = useState(null);
const [location,setLocation] = useState("Detecting...");

useEffect(()=>{

// Get user location
navigator.geolocation.getCurrentPosition(

async (position)=>{

const lat = position.coords.latitude;
const lon = position.coords.longitude;

// Convert to City Name
const res = await fetch(
`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
);

const data = await res.json();

setLocation(data.address.city || data.address.town || data.address.state);


// Simulate grid frequency based on location
const frequency = (49.8 + Math.random()*0.4).toFixed(2);

setFreq(frequency);

}

);

},[]);


function getStatus(){

if(freq>=49.9 && freq<=50.05)
return "Stable";

return "Fluctuating";

}


return(

<div>

<h2>Power Grid</h2>

<p>Location: {location}</p>

<h1>{freq} Hz</h1>

<p>Status: {getStatus()}</p>

</div>

);

}
