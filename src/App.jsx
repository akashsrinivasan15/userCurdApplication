import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [userName, setUserName] = useState("");
  const [userCity, setUserCity] = useState("");
  const [editUser, setEditUser] = useState(null);
  useEffect(() => {
    //Read
    fetch(`https://jsonplaceholder.typicode.com/users`)
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);
  function handleSubmit(e) {
    //form validation
    e.preventDefault();
    if (!(userName.trim() && userCity.trim())) return alert("enter all");
    const name = userName.trim();
    const city = userCity.trim();
    if (name && city) {
      if (editUser) {
        fetch(`https://jsonplaceholder.typicode.com/users/${editUser.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: name,
            address: {
              city: city,
            },
          }),
        })
          .then((response) => response.json())
          .then((data) =>
            setUsers(users.map((user) => (data.id === user.id ? data : user))),
          );
      } else {
        //Create
        fetch(`https://jsonplaceholder.typicode.com/users`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: name,
            address: {
              city: city,
            },
          }),
        })
          .then((response) => response.json())
          .then((data) => setUsers([...users, data]));
      }
      setUserName("");
      setUserCity("");
    }
  }
  function handleDelete(userId) {
    //Delte
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      method: "DELETE",
    }).then(() => setUsers(users.filter((user) => user.id !== userId)));
  }
  function handleEdit(editUser) {
    setUserName(editUser.username);
    setUserCity(editUser.address.city);
    setEditUser(editUser);
  }

  return (
    <div className="min-h-screen bg-blue-900 py-10">
      <div className="max-w-5xl mx-auto bg-gray-800 text-white shadow-lg rounded-xl p-8">
        <h2 className="text-4xl font-bold text-center text-blue-900 mb-8">
          User CRUD Application
        </h2>
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-8 shadow-olive-700 shadow-sm rounded-2xl"
        >
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-white">Name</label>
            <input
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              placeholder="Enter your name..."
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-white">City</label>
            <input
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              placeholder="Enter your city..."
              value={userCity}
              onChange={(e) => setUserCity(e.target.value)}
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className={`w-full py-3 rounded-lg text-white font-semibold transition ${
                editUser
                  ? "bg-yellow-500 hover:bg-yellow-400"
                  : "bg-blue-900 hover:bg-blue-700"
              }`}
            >
              {editUser ? "Update User" : "Add User"}
            </button>
          </div>
        </form>
        

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-900 text-white ">
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">City</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((item, index) => (
                <tr
                  key={item.id}
                  className={`border-b ${
                    index % 2 === 0 ? "bg-gray-900" : "bg-gray-800"
                  } hover:bg-gray-700 transition`}
                >
                  <td className="p-3 font-medium text-white">
                    {item.username}
                  </td>

                  <td className="p-3 text-white">{item.address.city}</td>

                  <td className="p-3 flex justify-center gap-3">
                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-emerald-700 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-800 hover:bg-red-00 text-white px-4 py-2 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export default App;
