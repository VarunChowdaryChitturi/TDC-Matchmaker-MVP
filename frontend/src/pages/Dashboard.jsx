import { useState } from "react";

import customers from "../data/customers";
import CustomerCard from "../components/CustomerCard";
import Layout from "../components/Layout";

function Dashboard() {
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter(
    (customer) =>
      `${customer.firstName} ${customer.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="bg-white shadow p-5 rounded-xl mb-6">
        <h1 className="text-3xl font-bold">
          Matchmaker Dashboard
        </h1>

        <p className="text-gray-500">
          Manage customer matchmaking journeys
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">
            Total Customers
          </h3>

          <p className="text-3xl font-bold">
            {customers.length}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">
            Active Matches
          </h3>

          <p className="text-3xl font-bold">
            42
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">
            Verified Profiles
          </h3>

          <p className="text-3xl font-bold">
            87
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">
            Success Rate
          </h3>

          <p className="text-3xl font-bold">
            68%
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <input
          type="text"
          placeholder="Search customer..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full p-3 border rounded-lg"
        />
      </div>

      {/* Customer Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCustomers.map((customer) => (
          <CustomerCard
            key={customer.id}
            customer={customer}
          />
        ))}
      </div>
    </Layout>
  );
}

export default Dashboard;