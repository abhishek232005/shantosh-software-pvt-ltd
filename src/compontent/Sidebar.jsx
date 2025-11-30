import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar(){
  return (
    <aside className="w-64 bg-white border-r min-h-screen p-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold">SSPL Admin</h2>
      </div>
      <nav className="flex flex-col space-y-2">
        <Link to="/" className="py-2 px-3 rounded hover:bg-gray-100">Dashboard</Link>
        <Link to="/contacts" className="py-2 px-3 rounded hover:bg-gray-100">Contacts</Link>
      </nav>
    </aside>
  );
}
