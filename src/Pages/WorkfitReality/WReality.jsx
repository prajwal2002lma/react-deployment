import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const BASE_URL = "https://workfit.co.in/WorkFit/index.php/API";

const LIST_API = BASE_URL + "/list_reality_shift";
const DELETE_API = BASE_URL + "/delete_reality_shift";

function WReality() {
  const [realities, setRealities] = useState([]);
  const [checkedAll, setCheckedAll] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const itemsPerPage = 10;

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(LIST_API);

      if (res.data.success === "1" || res.data.status === "true") {
        setRealities(res.data.data || []);
      } else {
        toast.error("Failed to load data");
      }
    } catch (error) {
      toast.error("API Error");
    } finally {
      setLoading(false);
    }
  };

  /* ================= PAGINATION ================= */
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = realities.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(realities.length / itemsPerPage);

  /* ================= CHECK ALL ================= */
  const handleCheckAll = (e) => {
    const checked = e.target.checked;
    setCheckedAll(checked);

    const updated = {};
    realities.forEach((item) => {
      updated[item.id] = checked;
    });
    setCheckedItems(updated);
  };

  /* ================= SINGLE CHECK ================= */
  const handleCheckSingle = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  /* ================= DELETE ================= */
  const deleteReality = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      const res = await axios.post(DELETE_API, { id: id });

      if (res.data.success === "1" || res.data.status === "true") {
        toast.success(res.data.message);
        setRealities((prev) => prev.filter((item) => item.id !== id));
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  /* ================= IMAGE URL ================= */
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "/images/placeholder.png";
    if (imagePath.startsWith("http")) return imagePath;
    return "https://workfit.co.in/WorkFit/" + imagePath;
  };

  return (
    <main className="nxl-container">
      <div className="nxl-content">
        {/* [ page-header ] start */}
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
              <i className="feather-plus me-2" />
              Add Reality
            </Link>
          </div>
        </div>
        {/* [ page-header ] end */}

        {/* ================= TABLE ================= */}
        <div className="main-content">
          <div className="card stretch stretch-full">
            <div className="card-body p-0">

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3 text-muted fs-13">Loading data...</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th style={{ width: "40px" }}>
                          <input
                            type="checkbox"
                            checked={checkedAll}
                            onChange={handleCheckAll}
                          />
                        </th>
                        <th style={{ width: "50px" }}>Sr No</th>
                        <th>Badge</th>
                        <th>Heading</th>
                        <th>Description</th>
                        <th>Sub Heading</th>
                        <th style={{ width: "110px" }}>Button Label</th>
                        <th style={{ width: "120px" }} className="text-end">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {currentItems.map((item, index) => (
                        <tr key={item.id}>
                          <td>
                            <input
                              type="checkbox"
                              checked={checkedItems[item.id] || false}
                              onChange={() => handleCheckSingle(item.id)}
                            />
                          </td>

                          <td className="fs-13 text-gray-600">
                            {indexOfFirstItem + index + 1}
                          </td>

                          {/* BADGE */}
                          <td>
                            <span className="badge bg-soft-success text-success fs-12">
                              {item.reality_badge || "-"}
                            </span>
                          </td>

                          {/*  HEADING */}
                          <td className="fs-13 fw-semibold text-dark">
                            {item.reality_heading || "-"}
                          </td>

                          {/*  2 LINE DESCRIPTION */}
                          <td>
                            <p
                              style={{
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                margin: 0,
                                maxWidth: "150px",
                                fontSize: "13px",
                                color: "#6b7885",
                              }}
                            >
                              {item.reality_description || "-"}
                            </p>
                          </td>

                          {/*  2 LINE SUB HEADING */}
                          <td>
                            <p
                              style={{
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                margin: 0,
                                maxWidth: "150px",
                                fontSize: "13px",
                                color: "#6b7885",
                              }}
                            >
                              {item.reality_subheading || "-"}
                            </p>
                          </td>

                          {/* BUTTON LABEL */}
                          <td>
                            <span className="badge bg-soft-primary text-primary fs-12">
                              {item.reality_btn_label || "-"}
                            </span>
                          </td>

                          {/* ACTIONS */}
                          <td>
                            <div className="hstack gap-2 justify-content-end">
                              <Link
                                to={`/team-view/${item.id}`}
                                className="avatar-text avatar-md"
                                title="View"
                              >
                                <i className="feather-eye" />
                              </Link>

                              <Link
                                to={`/team-edit/${item.id}`}
                                className="avatar-text avatar-md"
                                title="Edit"
                              >
                                <i className="feather-edit-3" />
                              </Link>

                              <span
                                onClick={() => deleteReality(item.id)}
                                className="avatar-text avatar-md text-danger"
                                style={{ cursor: "pointer" }}
                                title="Delete"
                              >
                                <i className="feather-trash-2" />
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {realities.length === 0 && (
                        <tr>
                          <td colSpan="9" className="text-center py-5">
                            <i className="feather-inbox fs-1 text-gray-400 d-block mb-2" />
                            <span className="text-muted fs-13">No data found</span>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {/* ================= PAGINATION ================= */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-between align-items-center p-3 border-top">
                  <span className="fs-12 text-muted">
                    Showing {indexOfFirstItem + 1} to{" "}
                    {Math.min(indexOfLastItem, realities.length)} of{" "}
                    {realities.length} entries
                  </span>
                  <div className="hstack gap-1">
                    <button
                      className="btn btn-sm btn-icon"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((p) => p - 1)}
                    >
                      <i className="feather-chevron-left" />
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          className={`btn btn-sm ${currentPage === page ? "btn-primary" : "btn-light"}`}
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </button>
                      )
                    )}

                    <button
                      className="btn btn-sm btn-icon"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((p) => () => p + 1)}
                    >
                      <i className="feather-chevron-right" />
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

export default WReality;