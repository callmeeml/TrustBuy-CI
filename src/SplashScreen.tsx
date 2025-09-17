import logo from "./assets/WhatsApp Image 2025-09-07 à 18.30.49_171f0421.jpg";

function SplashScreen() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100vw",
        height: "100vh",
        backgroundColor: "white",
      }}   
    >
      <img     
        src={logo}
        alt="Clothing Orders"
        style={{   
          width: "150px",
          height: "auto",
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
}

export default SplashScreen;
