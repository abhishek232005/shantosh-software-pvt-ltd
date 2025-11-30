import React from "react";

export default function Topbar({ title = "Dashboard" }){
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <header className="flex items-center justify-between bg-white p-4 border-b">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div>
        <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
      </div>
    </header>
  );
}
