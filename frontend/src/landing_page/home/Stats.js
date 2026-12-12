import React from "react";

function Stats() {
  return (
    <div className="container py-5">
      <div className="row align-items-center ">
        <div className="col-lg-6 col-md-12 mb-5">
          <h1 className="fw-bold mb-4">Trust with confidence</h1>

          <div className="mb-4 p-3 border rounded shadow-sm">
            <h5 className="fw-semibold">Customer-first always</h5>
            <p className="text-muted mb-0">
              That's why 1.3+ crore customers trust TradeFlow with ₹3.5+ lakh
              crores worth of equity investments.
            </p>
          </div>

          <div className="mb-4 p-3 border rounded shadow-sm">
            <h5 className="fw-semibold">No spam or gimmicks</h5>
            <p className="text-muted mb-0">
              No gimmicks, spam, "gamification", or annoying push notifications.
              High quality apps that you use at your pace, the way you like.
            </p>
          </div>

          <div className="mb-4 p-3 border rounded shadow-sm">
            <h5 className="fw-semibold">The TradeFlow universe</h5>
            <p className="text-muted mb-0">
              Not just an app, but a whole ecosystem. Our investments in 30+
              fintech startups offer you tailored services specific to your
              needs.
            </p>
          </div>

          <div className="mb-4 p-3 border rounded shadow-sm">
            <h5 className="fw-semibold">Do better with money</h5>
            <p className="text-muted mb-0">
              With initiatives like Nudge and Kill Switch, we don't just
              facilitate transactions, but actively help you do better with your
              money.
            </p>
          </div>
        </div>


        <div className="col-lg-6 col-md-12 text-center mb-5">
          <img
            src="media/images/ecosystem.png"
            alt="ecosystem"   
            className="img-fluid mb-4"
            style={{ width: "100%" }}
          />

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a href="#" className="btn px-4" 
            style={{  backgroundColor: "#1e81b0", color: "white"}}>
              Explore our products
              <i class="fa-solid fa-arrow-right-long ms-2"></i>
            </a>
            <a href="#" className="btn btn-outline-dark px-4" >
              Try kite demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
