import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Contact_list() {
  const [luxuryList, setLuxuryList] = useState([]);

  // List API
  const getLuxuryList = async () => {
    try {
      const response = await axios.get(
        "https://kcozmsalon.com/test/index.php/Kcozm_Api/list_get_contact");

      if (response.data.success === "1") {
        setLuxuryList(response.data.data);
      }
    } catch (error) {
      console.log("API Error:", error);
    }
  };

  useEffect(() => {
    getLuxuryList();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this record?",
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.post(
        "https://kcozmsalon.com/test/index.php/Kcozm_Api/delete_get_contact",
        {
          id: id,
        },
      );

      if (response.data.success === "1") {
        alert(response.data.message);

        // Refresh List
        getLuxuryList();
      }
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  return (
    <main className="nxl-container">
      <div className="nxl-content">
        {/* Page Header */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10">Contact Details</h5>
            </div>

            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">List</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/contact-add" className="btn btn-primary">
              Add Contact Detail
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

                        <th>Title</th> 

                      <th>Description</th> 
                        
                      <th>Full-Name</th>

                      <th>E-mail</th>
                       
                      <th>Phone</th>

                      <th>Permanent_Makeup</th>

                       <th>Message</th>

                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {luxuryList.length > 0 ? (
                      luxuryList.map((item, index) => (
                        <tr key={item.id}>
                          <td>
                            <input type="checkbox" />
                          </td>

                          <td>{index + 1}</td>

                          <td>{item.title}</td>

                          <td>{item.description}</td>

                          <td>{item.full_name}</td>

                          <td>{item.email}</td>

                          <td>{item.phone}</td>

                          <td>{item.permanent_makeup}</td>

                          <td>{item.message}</td>

                          <td>
                            <div className="d-flex justify-content-end gap-2">
                              <Link
                                to={`/contact-view/${item.id}`}
                                className="btn btn-sm btn-info"
                              >
                                View
                              </Link>

                              <Link
                                to={`/contact-edit/${item.id}`}
                                className="btn btn-sm btn-warning"
                              >
                                Edit
                              </Link>

                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDelete(item.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-4">
                          No Data Found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="d-flex justify-content-between align-items-center p-3 border-top">
                <span>
                  Showing {luxuryList.length > 0 ? 1 : 0} to {luxuryList.length}{" "}
                  of {luxuryList.length} entries
                </span>

                <div className="d-flex gap-1">
                  <button className="btn btn-sm btn-light">Prev</button>

                  <button className="btn btn-sm btn-primary">1</button>

                  <button className="btn btn-sm btn-light">Next</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact_list;