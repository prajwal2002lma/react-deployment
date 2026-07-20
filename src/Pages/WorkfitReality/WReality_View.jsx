import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const BASE_URL = "https://workfit.co.in/WorkFit/index.php/API";

function WReality_View() {
  const { id } = useParams();
  const [reality, setReality] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= GET BY ID ================= */
  useEffect(() => {
    if (!id) return;

    // Sirf JSON bhej rahe hain FormData nahi
    axios
      .post(`${BASE_URL}/get_by_id_reality_shift`, { id: id })
      .then((res) => {
        if (res.data.success === "1" || res.data.status === "true") {
          setReality(res.data.data);
        } else {
          toast.error("Reality Shift not found");
        }
      })
      .catch(() => {
        toast.error("Error while fetching data");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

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
              <i className="feather-arrow-left me-2" />
              Back to List
            </Link>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="main-content">
          <div className="card stretch stretch-full position-relative">
            {/* CLOSE BUTTON */}
            <Link to="/team" className="position-absolute top-0 end-0 m-3">
              <button type="button" className="btn-close" />
            </Link>

            <div className="card-body">
              <h5 className="fw-bold mb-4">View Reality Shift</h5>

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : reality ? (
                <div className="row">
                  
                  <div className="col-lg-12">
                    
                    <div className="mb-3">
                      <label className="form-label fs-12 fw-bold text-uppercase text-gray-500">Badge</label>
                      <div>
                        <span className="badge bg-soft-success text-success fs-13">
                          {reality.reality_badge || "-"}
                        </span>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fs-12 fw-bold text-uppercase text-gray-500">Heading</label>
                      <p className="fs-14 text-gray-600 mb-0">{reality.reality_heading || "-"}</p>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fs-12 fw-bold text-uppercase text-gray-500">Description</label>
                      <p className="fs-13 text-gray-600 mb-0" style={{ whiteSpace: "pre-line" }}>
                        {reality.reality_description || "-"}
                      </p>
                    </div>

                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label className="form-label fs-12 fw-bold text-uppercase text-gray-500">Sub Heading</label>
                        <p className="fs-13 text-gray-600 mb-0">{reality.reality_subheading || "-"}</p>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fs-12 fw-bold text-uppercase text-gray-500">Button Label</label>
                        <div>
                          <span className="badge bg-soft-primary text-primary fs-13">
                            {reality.reality_btn_label || "-"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-0">
                      <label className="form-label fs-12 fw-bold text-uppercase text-gray-500">Created At</label>
                      <p className="fs-13 text-gray-600 mb-0">{reality.created_at || "-"}</p>
                    </div>

                  </div>
                </div>
              ) : (
                <div className="text-center py-5">
                  <i className="feather-inbox fs-1 text-gray-400 d-block mb-2" />
                  <span className="text-muted fs-13">No data found</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default WReality_View;