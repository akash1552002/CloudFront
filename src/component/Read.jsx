import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, updateUser, deleteUser } from "../feature/userSlice";
import { useNavigate } from "react-router-dom";

function Read() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.users);

  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <h2 className="text-center mt-10 text-lg">Loading...</h2>;
  if (error) return <h2 className="text-center text-red-600 text-lg">Error: {error}</h2>;

  const handleEdit = (user) => {
    setSelectedUser({ ...user });
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (selectedUser) {
      dispatch(updateUser(selectedUser));
    }
    alert("Updated successfully");
    setShowModal(false);
  };

  const handleDelete = async () => {
    if (selectedUser?.id) {
      await dispatch(deleteUser(selectedUser.id));
      await dispatch(fetchUsers());
      setShowModal(false);
    }
  };

  return (
    <div className="min-h-screen w-screen bg-gray-100 p-8 font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">User Management</h1>
        <button
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-medium"
          onClick={() => navigate("/create")}
        >
          ➕ Create User
        </button>
      </div>

      {/* User cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition-shadow duration-200"
          >
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
              <p className="text-gray-600 mt-2"><strong>Age:</strong> {user.age}</p>
              <p className="text-gray-600"><strong>Gender:</strong> {user.gender}</p>
            </div>
            <button
              className="self-end mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              onClick={() => handleEdit(user)}
            >
              ✏️ Edit
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && selectedUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-80 shadow-xl">
            <h2 className="text-center text-xl font-semibold mb-4 text-black">Edit User</h2>

            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={selectedUser.name}
              onChange={handleChange}
              className="text-black w-full border border-gray-300 rounded-md px-3 py-2 mb-3 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <label className="block text-gray-700 font-medium mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={selectedUser.age}
              onChange={handleChange}
              className="text-black w-full border border-gray-300 rounded-md px-3 py-2 mb-3 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <label className="block text-gray-700 font-medium mb-1">Gender</label>
            <input
              type="text"
              name="gender"
              value={selectedUser.gender}
              onChange={handleChange}
              className="text-black w-full border border-gray-300 rounded-md px-3 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <div className="flex justify-between">
              <button
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
                onClick={handleSave}
              >
                Save
              </button>
              <button
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md"
                onClick={handleDelete}
              >
                Delete
              </button>
              <button
                className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Read;
