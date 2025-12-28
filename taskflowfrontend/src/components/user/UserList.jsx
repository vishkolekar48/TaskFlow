import axios from "axios";
import { useEffect, useState } from "react";
import { BsFillPencilFill } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { IoIosAddCircle } from "react-icons/io";

function UserList() {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState([]);
  
  useEffect(() =>{
    fetchUSerData();
  },[])
  const fetchUSerData = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/get-user");
      setUserDetails(res.data);
    } catch (err) {
      console.log(err);
    }
  };
 const editUser = (id) => {
  navigate(`/update-user/${id}`);
 }
 const deleteUser = async (id) => {
  try{
    const res = await axios.delete(`http://localhost:8080/api/delete-user/${id}`);
    fetchUSerData();
  }catch(err){
    console.log(err);
  }
 }
  return (
    <>
      <div className="container bg-light p-5 mt-3 w-75 rounded-5 ">
        <h1 className="text-primary text-center ">User List</h1>
        
        <div className="" >
          <table className="table table-bordered mt-5 w-100 text-center">
            <thead className="">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
                <th>Pages</th>
              </tr>
            </thead>
            <tbody>
              {userDetails.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td className="fs-5">
                  <BsFillPencilFill style={{cursor:"pointer"}} onClick={()=> editUser(user._id)}/> 
                  <MdDelete style={{cursor:"pointer"}} className="ms-2" onClick={()=>deleteUser(user._id)}/>
                  </td>
                  <td className="fs-5"><IoIosAddCircle style={{cursor:"pointer"}} onClick={()=>navigate('/add-user')}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default UserList;
