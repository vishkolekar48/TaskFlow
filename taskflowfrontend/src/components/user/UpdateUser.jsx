import axios from "axios";
import { use, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function User() {

    const {id} = useParams();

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

useEffect(() => {
  const fetchUserById = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/get-user-by-id/${id}`
      );

      setUser({
        ...res.data,
      });
    } catch (error) {
      console.log(error);
    }
  };
    fetchUserById();
}, [id]);

  const handleSubmit = async () => {
    try {
      const res = await axios.put(`http://localhost:8080/api/update-user/${id}`, user);
      setUser({
        name: "",
        email: "",
      });
        navigate("/add-user");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="container bg-light p-5 mt-3 w-50 rounded-5 ">
        <h1 className="text-primary text-center ">Update User</h1>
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
        <div className="d-flex justify-content-center mt-3 gap-3">
          <button
            className="rounded-pill bg-success text-light"
            onClick={handleSubmit}
          >
            Submit
          </button>
          <button
            className="rounded-pill bg-success text-light"
            onClick={() => window.history.back()}
          >
            Cancel
          </button>
        </div>
        
      </div>
    </>
  );
}

export default User;
