import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Kcozm_img() {
  const [bannerList, setBannerList] = useState([]);

  const getBannerList = async () => {
    try {
      const response = await axios.get(
        "https://kcozmsalon.com/test/index.php/Kcozm_Api/list_home_banner",
      )

      if(response.data.success === "1"){
        setBannerList(response.data.data);
      }
    } catch (error) {
      console.log("Api error:", error);
      
    }
  }

  useEffect(() => {
    getBannerList();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this record?"
    )

    if(!confirmDelete) return;

    try {
      const response = await axios.post(
        "https://kcozmsalon.com/test/index.php/Kcozm_Api/delete_home_banner",
        {
          id: id,
        }
      )

      if(response.data.success === "1"){
        alert(response.data.msg)

        getBannerList();
      }
    } catch (error) {
      console.log("delete error : ", error);
       
    }
  }

  return (
    <main className="nxl-container">
      <div className="nxl-content">

        {/* Page Header */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10"> Kcozm List</h5>
            </div>

            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">List</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/kcozm-img-add" className="btn btn-primary">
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
                    {bannerList.length > 0 ? (
                        bannerList.map((item,index) => (
                            <tr key={item.id}>
                      <td>
                        <input type="checkbox" />
                      </td>

                      <td>{index + 1 }</td>

                      <td>
                        <img
                          src={item.image}
                          alt={item.heading}
                          style={{
                                width: "60px",
                                height: "60px",
                                objectFit: "cover",
                                borderRadius: "6px",
                              }}
                        />
                      </td>

                      <td>{item.heading}</td>

                      <td>
                        {item.description}
                      </td>

                      <td>
                        {item.sub_heading}
                      </td>

                      {/* <td>
                        <span className="badge bg-primary">
                          Get Started
                        </span>
                      </td> */}

                      <td>
                        <div className="d-flex justify-content-end gap-2">

                          <Link
                            to={`/kcozm-img-view/${item.id}`}
                            className="btn btn-sm btn-info"
                          >
                            View
                          </Link>

                          <Link
                            to={`/kcozm-img-edit/${item.id}`}
                            className="btn btn-sm btn-warning"
                          >
                            Edit
                          </Link>

                          <button
                            className="btn btn-sm btn-danger"
                            onClick={()=> handleDelete(item.id)}
                          >
                            Delete
                          </button>

                        </div>
                      </td>
                    </tr>
                        ))
                    ): (
                      <tr>
                        <td colSpan="8" className="text-center py-4">
                          No Data Found
                        </td>
                      </tr>
                    )}
                  

                   
                  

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

export default Kcozm_img;