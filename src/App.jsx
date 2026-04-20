
import Dashboard from "./components/Dashboard";



function App() {

  return (

    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>

      {/* Cityscape Background */}

      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          zIndex: "0",
        }}
      >
        <img 
          src="/dramatic-cityscape-dusk-black-white-generated-by-ai.jpg"
          alt="Cityscape Background"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>


      {/* TITLE OVERLAY */}

      <div
        style={{
          position: "absolute",
          top: "40%",
          width: "100%",
          textAlign: "center",
          zIndex: "2",
          color: "white",
        }}
      >

        <h1
          style={{
            fontSize: "64px",
            fontWeight: "bold",
            margin: "0",
            letterSpacing: "4px",
          }}
        >
          PULSEHUBCITY
        </h1>


        <h2
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            marginTop: "10px",
            opacity: "0.9",
            
          }}
        >
          OUR SMART CITY COMMAND CENTRE
        </h2>

      </div>


      {/* Dashboard */}

      <div style={{ position: "relative", zIndex: "1" }}>
        <Dashboard />
      </div>

    </div>

  );

}

export default App;
