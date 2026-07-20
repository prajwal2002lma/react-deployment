//*************List code and delete code STATIC **************************

import React from "react";
import { Link } from "react-router-dom";

function Demo() {
  return (
    <main className="nxl-container">
      <div className="nxl-content">

        {/* Page Header */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10">Reality Shift</h5>
            </div>

            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">List</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/team-create" className="btn btn-primary">
              Add Reality
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="main-content">
          <div className="card stretch stretch-full">
            <div className="card-body p-0">

              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>
                        <input type="checkbox" />
                      </th>
                      <th>Sr No</th>
                      <th>Badge</th>
                      <th>Heading</th>
                      <th>Description</th>
                      <th>Sub Heading</th>
                      <th>Button Label</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>

                  <tbody>

                    <tr>
                      <td>
                        <input type="checkbox" />
                      </td>

                      <td>1</td>

                      <td>
                        <span className="badge bg-success">
                          Premium
                        </span>
                      </td>

                      <td>Sample Heading</td>

                      <td>
                        This is sample description.
                      </td>

                      <td>
                        Sample Sub Heading
                      </td>

                      <td>
                        <span className="badge bg-primary">
                          Get Started
                        </span>
                      </td>

                      <td>
                        <div className="d-flex justify-content-end gap-2">

                          <Link
                            to="/team-view/1"
                            className="btn btn-sm btn-info"
                          >
                            View
                          </Link>

                          <Link
                            to="/team-edit/1"
                            className="btn btn-sm btn-warning"
                          >
                            Edit
                          </Link>

                          <button
                            className="btn btn-sm btn-danger"
                          >
                            Delete
                          </button>

                        </div>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <input type="checkbox" />
                      </td>

                      <td>2</td>

                      <td>
                        <span className="badge bg-success">
                          Gold
                        </span>
                      </td>

                      <td>Another Heading</td>

                      <td>
                        Another sample description.
                      </td>

                      <td>
                        Another Sub Heading
                      </td>

                      <td>
                        <span className="badge bg-primary">
                          Join Now
                        </span>
                      </td>

                      <td>
                        <div className="d-flex justify-content-end gap-2">

                          <Link
                            to="/team-view/2"
                            className="btn btn-sm btn-info"
                          >
                            View
                          </Link>

                          <Link
                            to="/team-edit/2"
                            className="btn btn-sm btn-warning"
                          >
                            Edit
                          </Link>

                          <button
                            className="btn btn-sm btn-danger"
                          >
                            Delete
                          </button>

                        </div>
                      </td>
                    </tr>

                  </tbody>
                </table>
              </div>

              {/* Static Pagination */}
              <div className="d-flex justify-content-between align-items-center p-3 border-top">
                <span>
                  Showing 1 to 2 of 2 entries
                </span>

                <div className="d-flex gap-1">
                  <button className="btn btn-sm btn-light">
                    Prev
                  </button>

                  <button className="btn btn-sm btn-primary">
                    1
                  </button>

                  <button className="btn btn-sm btn-light">
                    Next
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Demo;









//*************Add code STATIC**************************
import React from "react";
import { Link } from "react-router-dom";

function Demo_add() {
  return (
    <main className="nxl-container">
      <div className="nxl-content">

        {/* Page Header */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10">Reality Shift</h5>
            </div>

            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Create</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/demo" className="btn btn-primary">
              Reality List
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div className="row">
            <div className="col-12">
              <div className="card stretch stretch-full">
                <div className="card-body">

                  <div className="mb-4">
                    <h5 className="fw-bold">Add Reality Shift</h5>
                  </div>

                  {/* Row 1 */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Heading</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter heading"
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Description</label>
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
                      <label className="form-label">Sub Heading</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter sub heading"
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Button Label</label>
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
                      <label className="form-label">Badge</label>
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
                      Add Reality Shift
                    </button>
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

export default Demo_add;







//*************Edit code STATIC**************************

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





//*************View code STATIC**************************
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