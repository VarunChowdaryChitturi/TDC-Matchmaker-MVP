import { useNavigate } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import JourneyTimeline from "../components/JourneyTimeline";
function CustomerCard({ customer }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/customer/${customer.id}`)}
      className="bg-white p-5 rounded-xl shadow cursor-pointer hover:shadow-lg transition duration-300"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-slate-300 flex items-center justify-center font-bold text-lg">
          {customer.firstName?.[0]}
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            {customer.firstName} {customer.lastName}
          </h2>

          <p className="text-sm text-gray-500">
            {customer.company}
          </p>
        </div>
      </div>

      <p>
        <strong>Age:</strong> {customer.age}
      </p>

      <p>
        <strong>City:</strong> {customer.city}
      </p>

      <p>
        <strong>Status:</strong> {customer.maritalStatus}
      </p>

      <div className="mt-4">
        <StatusBadge status={customer.status} />
      </div>
      <div className="mb-6">
  <JourneyTimeline
    currentStatus={customer.status}
  />
</div>
    </div>
    
  );
}

export default CustomerCard;