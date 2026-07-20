import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const BASE_URL = "https://workfit.co.in/WorkFit/index.php/API";

function WReality_Edit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [formData, setFormData] = useState({
    reality_badge: "",
    reality_heading: "",
    reality_description: "",
    reality_subheading: "",
    reality_btn_label: "",
  });

  /* ================= GET BY ID ================= */
  useEffect(() => {
    if (!id) return;

    // Sirf JSON bhej rahe hain (FormData nahi)
    axios
      .post(`${BASE_URL}/get_by_id_reality_shift`, { id: id })
      .then((res) => {
        if (res.data.success === "1" || res.data.status === "true") {
          const data = res.data.data;
          setFormData({
            reality_badge: data.reality_badge || "",
            reality_heading: data.reality_heading || "",
            reality_description: data.reality_description || "",
            reality_subheading: data.reality_subheading || "",
            reality_btn_label: data.reality_btn_label || "",
          });
        } else {
          toast.error("Reality Shift not found");
        }
      })
      .catch(() => {
        toast.error("Error while fetching data");
      })
      .finally(() => {
        setFetching(false);
      });
  }, [id]);

  /* ================= INPUT CHANGE ================= */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= UPDATE ================= */
  const handleUpdate = async () => {
    if (!formData.reality_heading.trim()) {
      alert("Please enter heading");
      return;
    }

    setLoading(true);

    try {
      // Image nhi hai isliye FormData ki jarurat nhi hai, sidha JSON Object bheje
      const payload = {
        id: id,
        reality_badge: formData.reality_badge,
        reality_heading: formData.reality_heading,
        reality_description: formData.reality_description,
        reality_subheading: formData.reality_subheading,
        reality_btn_label: formData.reality_btn_label, 
      };

      const res = await axios.post(`${BASE_URL}/update_reality_shift`, payload);

      if (res.data.success === "1" || res.data.status === "true") {
        toast.success(res.data.message);
        navigate("/team");
      } else {
        toast.error(res.data.message || "Update failed");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* ================= CANCEL ================= */
  const handleCancel = () => {
    navigate("/team");
  };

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
                <a href="javascript:void(0)">Home</a>
              </li>
              <li className="breadcrumb-item">Edit</li>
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
          <div className="row">
            <div className="col-12">
              <div className="card stretch stretch-full">
                <div className="card-body">

                  {fetching ? (
                    <div className="text-center py-5">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="mt-3 text-muted fs-13">Loading data...</p>
                    </div>
                  ) : (
                    <div className="row">
                      <div className="col-lg-8">
                        <div className="mb-4">
                          <h5 className="fw-bold">Edit Reality Shift</h5>
                        </div>

                        {/* ROW 1: heading + description */}
                        <div className="row mb-3">
                          <div className="col-md-6 mb-3 mb-md-0">
                            <label className="form-label">Heading</label>
                            <input
                              type="text"
                              className="form-control"
                              name="reality_heading"
                              value={formData.reality_heading}
                              onChange={handleInputChange}
                              placeholder="Enter heading"
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Description</label>
                            <input
                              type="text"
                              className="form-control"
                              name="reality_description"
                              value={formData.reality_description}
                              onChange={handleInputChange}
                              placeholder="Enter description"
                            />
                          </div>
                        </div>

                        {/* ROW 2: subheading + btn_label */}
                        <div className="row mb-3">
                          <div className="col-md-6 mb-3 mb-md-0">
                            <label className="form-label">Sub Heading</label>
                            <input
                              type="text"
                              className="form-control"
                              name="reality_subheading"
                              value={formData.reality_subheading}
                              onChange={handleInputChange}
                              placeholder="Enter sub heading"
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Button Label</label>
                            <input
                              type="text"
                              className="form-control"
                              name="reality_btn_label"
                              value={formData.reality_btn_label}
                              onChange={handleInputChange}
                              placeholder="Enter button label"
                            />
                          </div>
                        </div>

                        {/* ROW 3: badge */}
                        <div className="row mb-3">
                          <div className="col-md-6">
                            <label className="form-label">Badge</label>
                            <input
                              type="text"
                              className="form-control"
                              name="reality_badge"
                              value={formData.reality_badge}
                              onChange={handleInputChange}
                              placeholder="Enter badge text"
                            />
                          </div>
                        </div>

                        {/* BUTTONS */}
                        <div className="d-flex justify-content-end gap-2 mt-4">
                          <button
                            className="btn btn-md bg-soft-danger text-danger"
                            onClick={handleCancel}
                            disabled={loading}
                          >
                            Cancel
                          </button>
                          <button
                            className="btn btn-md btn-primary"
                            onClick={handleUpdate}
                            disabled={loading}
                          >
                            {loading ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" />
                                Updating...
                              </>
                            ) : (
                              "Update Reality Shift"
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default WReality_Edit;