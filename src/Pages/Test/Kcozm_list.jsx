
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const BASE_URL = "https://kcozmsalon.com/test/index.php/Kcozm_Api"

const LIST_API = BASE_URL + "/list_home_luxury_detail"
const DELETE_API = BASE_URL + "/delete_home_luxury_detail"

function Kcozm_list() {
    const [realites, setRealites] = useState([])
    // const [checkedAll, setCheckedAll] = useState(false);
    const [checkedItems, setCheckedItems] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const itemsPerPage = 10;

    useEffect(() => {
        fetchData();
    }, [])
    
    const fetchData = async () => {
        setLoading(true);

        try{
            const res = await axios.get(LIST_API);

            if (res.data.success === "1" || res.data.status === "true") {
                setRealites(res.data.data || []);
                
            } else {
                toast.error("Failed to load data");
            }
        } catch(error){
            toast.error("api error")
        }finally{
            setLoading(false);
        }
    }
    
    // /* ================= PAGINATION ================= */
    const indexOfLastItems = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItems - itemsPerPage       
    const currentItems = realites.slice(indexOfFirstItem,indexOfLastItems);                    
    const totalPages = Math.ceil(realites.length / itemsPerPage);

//     const handleCheckAll = (e) => {
//     const checked = e.target.checked;
//     setCheckedAll(checked);

//     const updated = {};
//     realites.forEach((item) => {
//       updated[item.id] = checked;
//     });
//     setCheckedItems(updated);
//   };


  const handleCheckSingle = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      const res = await axios.post(DELETE_API, { id: id });

      if (res.data.success === "1" || res.data.status === "true") {
        toast.success(res.data.message);
        setRealites((prev) => prev.filter((item) => item.id !== id));
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error("Delete failed");
    }
  };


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
            <Link to="/test-add" className="btn btn-primary">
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
                      {/* <th>Badge</th> */}
                      <th>Heading</th>
                      <th>Description</th>
                      <th>Main title</th>
                      {/* <th>Button Label</th> */}
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentItems.map((item,index) => (
                    <tr>
                      <td>
                        <input type="checkbox" 
                        type="checkbox"
                              checked={checkedItems[item.id] || false}
                              onChange={() => handleCheckSingle(item.id)}
                        />
                      </td>

                      <td>
                        {indexOfFirstItem + index + 1}
                      </td>

                      {/* <td>
                        <span className="badge bg-success">
                          Premium
                        </span>
                      </td> */}

                      <td>
                        {item.pre_heading || "-"}
                      </td>

                      <td>
                        {item.description}
                      </td>

                      <td>
                        {item.main_title || "-"}
                      </td>

                      {/* <td>
                        <span className="badge bg-primary">
                          Get Started
                        </span>
                      </td> */}

                      <td>
                        <div className="d-flex justify-content-end gap-2">

                          <Link
                             to={`/kcozm-view/${item.id}`}
                            className="btn btn-sm btn-info"
                          >
                            View
                          </Link>

                          <Link
                             to={`/kcozm-edit/${item.id}`}
                            className="btn btn-sm btn-warning"
                          >
                            Edit
                          </Link>

                          <buttton
                            className="btn btn-sm btn-danger"
                            onClick={()=> handleDelete(item.id)}
                            
                          >
                            Delete
                          </buttton>

                        </div>
                      </td>
                    </tr>
                    ))}
                    

                    {realites.length === 0 && (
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

export default Kcozm_list;









// //Easy Code //

// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";

// function Kcozm_list() {
//   const [luxuryList, setLuxuryList] = useState([]);

//   // List API
//   const getLuxuryList = async () => {
//     try {
//       const response = await axios.get(
//         "https://kcozmsalon.com/test/index.php/Kcozm_Api/list_home_luxury_detail");

//       if (response.data.success === "1") {
//         setLuxuryList(response.data.data);
//       }
//     } catch (error) {
//       console.log("API Error:", error);
//     }
//   };

//   useEffect(() => {
//     getLuxuryList();
//   }, []);

//   const handleDelete = async (id) => {
//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this record?",
//     );

//     if (!confirmDelete) return;

//     try {
//       const response = await axios.post(
//         "https://kcozmsalon.com/test/index.php/Kcozm_Api/delete_home_luxury_detail",
//         {
//           id: id,
//         },
//       );

//       if (response.data.success === "1") {
//         alert(response.data.message);

//         // Refresh List
//         getLuxuryList();
//       }
//     } catch (error) {
//       console.log("Delete Error:", error);
//     }
//   };

//   return (
//     <main className="nxl-container">
//       <div className="nxl-content">
//         {/* Page Header */}
//         <div className="page-header">
//           <div className="page-header-left d-flex align-items-center">
//             <div className="page-header-title">
//               <h5 className="m-b-10">Home Luxury Detail</h5>
//             </div>

//             <ul className="breadcrumb">
//               <li className="breadcrumb-item">
//                 <a href="/">Home</a>
//               </li>
//               <li className="breadcrumb-item">List</li>
//             </ul>
//           </div>

//           <div className="page-header-right ms-auto">
//             <Link to="/test-add" className="btn btn-primary">
//               Add Luxury Detail
//             </Link>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="main-content">
//           <div className="card stretch stretch-full">
//             <div className="card-body p-0">
//               <div className="table-responsive">
//                 <table className="table table-hover">
//                   <thead>
//                     <tr>
//                       <th>
//                         <input type="checkbox" />
//                       </th>

//                       <th>Sr No</th> 

//                       <th>Heading</th>

//                       <th>Description</th>

//                       <th>Main Title</th>

//                       <th className="text-end">Actions</th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {luxuryList.length > 0 ? (
//                       luxuryList.map((item, index) => (
//                         <tr key={item.id}>
//                           <td>
//                             <input type="checkbox" />
//                           </td>

//                           <td>{index + 1}</td>

//                           <td>{item.pre_heading}</td>

//                           <td>{item.main_title}</td>

//                           <td>{item.description}</td>

//                           <td>
//                             <div className="d-flex justify-content-end gap-2">
//                               <Link
//                                 to={`/kcozm-view/${item.id}`}
//                                 className="btn btn-sm btn-info"
//                               >
//                                 View
//                               </Link>

//                               <Link
//                                 to={`/kcozm-edit/${item.id}`}
//                                 className="btn btn-sm btn-warning"
//                               >
//                                 Edit
//                               </Link>

//                               <button
//                                 className="btn btn-sm btn-danger"
//                                 onClick={() => handleDelete(item.id)}
//                               >
//                                 Delete
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))
//                     ) : (
//                       <tr>
//                         <td colSpan="6" className="text-center py-4">
//                           No Data Found
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Pagination */}
//               <div className="d-flex justify-content-between align-items-center p-3 border-top">
//                 <span>
//                   Showing {luxuryList.length > 0 ? 1 : 0} to {luxuryList.length}{" "}
//                   of {luxuryList.length} entries
//                 </span>

//                 <div className="d-flex gap-1">
//                   <button className="btn btn-sm btn-light">Prev</button>

//                   <button className="btn btn-sm btn-primary">1</button>

//                   <button className="btn btn-sm btn-light">Next</button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

// export default Kcozm_list;