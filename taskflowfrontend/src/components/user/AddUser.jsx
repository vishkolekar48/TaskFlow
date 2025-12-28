import axios from "axios";
import { useEffect, useState } from "react";
import { BsFillPencilFill } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";

function User() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
  });
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };
 
  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/user", user);
      setUser({
        name: "",
        email: "",
      });
      navigate("/user-list");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
      <div className="container bg-light p-5 mt-3 w-50 rounded-5 ">
        <h1 className="text-primary text-center ">Add User</h1>
        <div className="d-flex flex-column gap-2 justify-content-center align-items-center">
          <input
            type="text "
            className="rounded-pill text-center"
            name="name"
            placeholder="User Name"
            value={user.name}
            onChange={handleChange}
          />
          <input
            type="email"
            className="rounded-pill text-center"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
          />
        </div>
        <div className="d-flex justify-content-center mt-3">
          <button
            className="rounded-pill bg-success text-light"
            onClick={handleSubmit}
          >
            Submit
          </button>
          <button
            className="rounded-pill bg-success text-light ms-3"
            onClick={() => navigate("/user-list")}
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  );
}

export default User;
