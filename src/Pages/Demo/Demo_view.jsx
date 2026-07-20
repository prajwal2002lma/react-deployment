import React from "react";
import { Link } from "react-router-dom";

function Demo_view() {
  return (
    <main className="nxl-container">
      <div className="nxl-content">

        {/* PAGE HEADER */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10">Reality Shift</h5>
            </div>

            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">View</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/team" className="btn btn-light-brand">
              Back to List
            </Link>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="main-content">
          <div className="card stretch stretch-full position-relative">

            {/* Close Button */}
            <Link to="/team" className="position-absolute top-0 end-0 m-3">
              <button type="button" className="btn-close"></button>
            </Link>

            <div className="card-body">
              <h5 className="fw-bold mb-4">
                View Reality Shift
              </h5>

              <div className="row">
                <div className="col-lg-12">

                  {/* Badge */}
                  <div className="mb-3">
                    <label className="form-label">
                      Badge
                    </label>
                    <div>
                      <span className="badge bg-success">
                        Sample Badge
                      </span>
                    </div>
                  </div>

                  {/* Heading */}
                  <div className="mb-3">
                    <label className="form-label">
                      Heading
                    </label>
                    <p>
                      Sample Heading
                    </p>
                  </div>

                  {/* Description */}
                  <div className="mb-3">
                    <label className="form-label">
                      Description
                    </label>
                    <p>
                      This is a sample description for reality shift.
                    </p>
                  </div>

                  {/* Sub Heading + Button Label */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">
                        Sub Heading
                      </label>
                      <p>
                        Sample Sub Heading
                      </p>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">
                        Button Label
                      </label>
                      <div>
                        <span className="badge bg-primary">
                          Get Started
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Created At */}
                  <div className="mb-0">
                    <label className="form-label">
                      Created At
                    </label>
                    <p>
                      2026-06-18 10:30:00
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Demo_view;