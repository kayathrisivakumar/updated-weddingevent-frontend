import React from "react";
import { Link } from "react-router-dom";
import bgwed from '../assets/bgwed.jpg';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="d-flex flex-column justify-content-center align-items-center text-center"
        style={{
          minHeight: "80vh",
          background: "linear-gradient(to bottom right, #fff0f5, #ffe4e1)",
          backgroundImage: `url(${bgwed})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#b76e79",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255, 248, 249, 0.6)",
            zIndex: 1,
          }}
        ></div>

        <div style={{ position: "relative", zIndex: 2 }}>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "4rem",
              fontWeight: "700",
              textShadow: "2px 2px 6px rgba(183,110,121,0.4)",
            }}
          >
            WeddingWise
          </h1>
          <p
            className="lead mt-3"
            style={{ fontSize: "1.6rem", maxWidth: "600px", margin: "0 auto" }}
          >
            Plan your dream wedding effortlessly, with trusted vendors and easy budget tracking.
          </p>

          <div className="mt-4">
            <Link
              to="/register"
              className="btn text-white"
              style={{
                backgroundColor: "#b76e79",
                borderRadius: "50px",
                marginRight: "15px",
                padding: "12px 30px",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="btn text-white"
              style={{
                backgroundColor: "#d4af37",
                borderRadius: "50px",
                padding: "12px 30px",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section
        className="py-5"
        style={{ backgroundColor: "#fff8f9", color: "#b76e79", fontFamily: "'Roboto', sans-serif" }}
      >
        <div className="container text-center">
          <h2
            className="mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.8rem" }}
          >
            Our Story
          </h2>

          <p style={{ fontSize: "1.2rem", maxWidth: "800px", margin: "0 auto", lineHeight: "1.8" }}>
            WeddingWise began with a simple mission: to make wedding planning stress-free and
            joyful for couples everywhere. Over the years, we have helped hundreds of couples
            organize unforgettable weddings by connecting them with trusted vendors and providing
            easy-to-use tools to track events, vendors, and budgets.
          </p>

          <p style={{ fontSize: "1.2rem", maxWidth: "800px", margin: "20px auto 0 auto", lineHeight: "1.8" }}>
            Our platform has grown with a passionate team of wedding planners, designers, and
            tech enthusiasts dedicated to creating seamless experiences. Thanks to their hard
            work and the trust of our users, WeddingWise has successfully organized over
            <span style={{ fontWeight: "700", color: "#d4af37" }}> 500+ weddings</span> across the country!
          </p>

          <div className="mt-4">
            <Link
              to="/register"
              className="btn text-white"
              style={{
                backgroundColor: "#b76e79",
                borderRadius: "50px",
                padding: "12px 30px",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Join Us Today
            </Link>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section
        className="py-5"
        style={{ backgroundColor: "#fff0f5", color: "#b76e79", fontFamily: "'Roboto', sans-serif" }}
      >
        <div className="container">
          <h2
            className="text-center mb-5"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.8rem" }}
          >
            Our Achievements
          </h2>

          <div className="row text-center">
            {[
              { icon: "💒", title: "500+ Weddings", text: "Successfully planned over 500 weddings with happy couples." },
              { icon: "🎉", title: "1000+ Happy Clients", text: "Thousands of satisfied clients who trusted our services." },
              { icon: "🤝", title: "200+ Vendors", text: "Partnered with top-quality vendors nationwide." },
              { icon: "🏆", title: "Award-Winning Team", text: "Our planning team has received recognition for excellence." },
            ].map((item, index) => (
              <div className="col-md-3 mb-4" key={index}>
                <div
                  className="card shadow-sm h-100 p-4"
                  style={{
                    borderRadius: "20px",
                    border: "none",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-10px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div className="card-body">
                    <div style={{ fontSize: "3rem", marginBottom: "15px" }}>{item.icon}</div>
                    <h5 style={{ fontFamily: "'Playfair Display', serif", color: "#b76e79" }}>{item.title}</h5>
                    <p style={{ fontSize: "1rem", color: "#555" }}>{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
