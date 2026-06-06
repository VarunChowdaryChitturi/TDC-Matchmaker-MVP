import customers from "../data/customers";
import CustomerCard from "../components/CustomerCard";
import Layout from "../components/Layout";

function Dashboard() {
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
          <h3 className="text-gray-500">Customers</h3>
          <p className="text-3xl font-bold">120</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">Active Matches</h3>
          <p className="text-3xl font-bold">42</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">Verified</h3>
          <p className="text-3xl font-bold">87</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">Success Rate</h3>
          <p className="text-3xl font-bold">68%</p>
        </div>
      </div>

      <div>
        <input
          type="text"
          placeholder="Search customer..."
          className="w-full p-3 border rounded-lg mb-6 bg-white"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {customers.map((customer) => (
            <CustomerCard
              key={customer.id}
              customer={customer}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;