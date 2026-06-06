import { useParams } from "react-router-dom";

import customers from "../data/customers";
import profiles from "../data/profiles";

import Layout from "../components/Layout";
import MatchCard from "../components/MatchCard";

import getMatches from "../utils/getMatches";

function CustomerDetails() {
  const { id } = useParams();

  const customer = customers.find(
    (c) => c.id === Number(id)
  );

  if (!customer) {
    return (
      <Layout>
        <h1>Customer Not Found</h1>
      </Layout>
    );
  }

  const matches = getMatches(
    customer,
    profiles
  );

  return (
    <Layout>
      <div className="bg-white rounded-2xl shadow p-6 mb-6">

        <h1 className="text-3xl font-bold mb-5">
          {customer.firstName} {customer.lastName}
        </h1>

        <div className="grid md:grid-cols-2 gap-4">

          <div>
            <h2 className="font-semibold mb-3">
              Personal Information
            </h2>

            <p>
              <strong>Gender:</strong>{" "}
              {customer.gender}
            </p>

            <p>
              <strong>Age:</strong>{" "}
              {customer.age}
            </p>

            <p>
              <strong>Height:</strong>{" "}
              {customer.height}
            </p>

            <p>
              <strong>Religion:</strong>{" "}
              {customer.religion}
            </p>

            <p>
              <strong>Want Kids:</strong>{" "}
              {customer.wantKids}
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-3">
              Professional Information
            </h2>

            <p>
              <strong>Company:</strong>{" "}
              {customer.company}
            </p>

            <p>
              <strong>Income:</strong>{" "}
              {customer.income}
            </p>

            <p>
              <strong>City:</strong>{" "}
              {customer.city}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {customer.email}
            </p>
          </div>

        </div>

      </div>

      <div className="bg-white rounded-2xl shadow p-6 mb-6">

        <h2 className="text-2xl font-bold mb-4">
          Matchmaker Notes
        </h2>

        <textarea
          rows="4"
          placeholder="Add notes..."
          className="w-full border rounded-lg p-3"
        />

      </div>

      <div>

        <h2 className="text-2xl font-bold mb-4">
          Suggested Matches
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          {matches.map((match) => (
            <MatchCard
              key={match.id}
              name={`${match.firstName} ${match.lastName}`}
              score={match.score}
            />
          ))}

        </div>

      </div>
    </Layout>
  );
}

export default CustomerDetails;