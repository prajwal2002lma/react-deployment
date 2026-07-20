import React from "react";
import { Link } from "react-router-dom";

function Demo_edit() {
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
              <li className="breadcrumb-item">Edit</li>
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
          <div className="row">
            <div className="col-12">
              <div className="card stretch stretch-full">
                <div className="card-body">

                  <div className="row">
                    <div className="col-lg-8">

                      <div className="mb-4">
                        <h5 className="fw-bold">
                          Edit Reality Shift
                        </h5>
                      </div>

                      {/* Row 1 */}
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label">
                            Heading
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter heading"
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label">
                            Description
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter description"
                          />
                        </div>
                      </div>

                      {/* Row 2 */}
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label">
                            Sub Heading
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter sub heading"
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label">
                            Button Label
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter button label"
                          />
                        </div>
                      </div>

                      {/* Row 3 */}
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label">
                            Badge
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter badge text"
                          />
                        </div>
                      </div>

                      {/* Buttons */}
                      <div className="d-flex justify-content-end gap-2 mt-4">
                        <button className="btn btn-danger">
                          Cancel
                        </button>

                        <button className="btn btn-primary">
                          Update Reality Shift
                        </button>
                      </div>

                    </div>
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

export default Demo_edit;