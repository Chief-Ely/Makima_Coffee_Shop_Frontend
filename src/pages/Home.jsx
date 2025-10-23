import React from "react";

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        backgroundImage: "url('/images/bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        overflow: "hidden", // ensure child elements don't spill
      }}>
      {/* Hero Section */}
      <div
        className="container-fluid p-0 position-relative"
      // style={{
      //   // backgroundImage: "url('/images/bg.webp')",
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      //   backgroundRepeat: "no-repeat",
      //   height: "95vh",
      //   overflow: "hidden", // ensure child elements don't spill
      // }}
      >
        {/* Triangle overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "160%", // 60% longer to the left
            height: "100%",
            clipPath: "polygon(45% 0, 100% 10%, 100% 50%, 10% 110%)", // angled triangle
            backgroundColor: "rgba(0,0,0,0.9)",
            zIndex: 1,
          }}
        ></div>
        {/* Shard 1 - Slanted thin shard
        <div
          style={{
            position: "absolute",
            top: "60%",
            right: 90,
            width: "30px",
            height: "40px",
            clipPath: "polygon(70% 0, 100% 0, 90% 100%, 60% 100%)",
            backgroundColor: "rgba(0,0,0,0.9)",
            zIndex: 1,
          }}
        ></div> */}

        <div className="row g-0 align-items-stretch h-100 flex-md-row position-relative" style={{ zIndex: 2 }}>
          <div className="col-md-6 text-center text-md-start p-5 d-flex flex-column justify-content-center">
            <h1 className="display-4 fw-bold mb-3" style={{ color: "white" }}>Welcome, {user?.name}!</h1>
            <p className="lead mb-4" style={{ color: "white" }}>
              Explore our exclusive collection of premium coffees. Your perfect cup awaits.
            </p>
            <a href="/shopping" className="btn btn-lg" style={{ background: "gray", color: "white" }}>
              Start Shopping
            </a>
          </div>

          <div className="col-md-6">
            <img
              src="/images/makima.png"
              alt="Makima Coffee"
              className="img-fluid"
              style={{ objectFit: "cover", height: "90vh" }}
            />
          </div>
        </div>
      </div>



      {/* Products Section */}
      <div className="container py-5" style={{ height: "100vh" }}>
        <h2 className="text-center mb-5">Our Products</h2>
        <div className="row g-4 justify-content-center">
          {/* Americano */}
          <div className="col-sm-6 col-md-4 text-center">
            <div className="card shadow-sm h-100">
              <img
                src="/images/americano.jpeg"
                className="card-img-top"
                alt="Americano"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">Americano</h5>
                <p className="card-text">Classic black coffee, bold and refreshing.</p>
              </div>
            </div>
          </div>

          {/* Mocha */}
          <div className="col-sm-6 col-md-4 text-center">
            <div className="card shadow-sm h-100">
              <img
                src="/images/mocha.jpg"
                className="card-img-top"
                alt="Mocha"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">Mocha</h5>
                <p className="card-text">Chocolate-infused coffee for a sweet treat.</p>
              </div>
            </div>
          </div>

          {/* Cappuccino */}
          <div className="col-sm-6 col-md-4 text-center">
            <div className="card shadow-sm h-100">
              <img
                src="/images/cappuccino.jpg"
                className="card-img-top"
                alt="Cappuccino"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">Cappuccino</h5>
                <p className="card-text">Creamy and frothy, a coffee classic.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
