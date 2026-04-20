import TrafficMap from "./TrafficMap";
import AQI from "./AQI";
import News from "./News";
import PowerGrid from "./PowerGrid";
import Aurora from "./Aurora";
import "./Dashboard.css";

export default function Dashboard(){

return(

<div style={{width:"100vw",height:"100vh"}}>

<Aurora/>

<div className="container">

<div className="row">

<div className="box">
<h3>Traffic</h3>
<TrafficMap/>
</div>

<div className="box">
<h3>AQI</h3>
<AQI/>
</div>

</div>

<div className="box">
<h3>News</h3>
<News/>
</div>

<div className="box">
<h3>Power Grid</h3>
<PowerGrid/>
</div>

</div>

</div>

);

}
