import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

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

  const [notes, setNotes] = useState("");

  useEffect(() => {
    const savedNotes = localStorage.getItem(
      `customer-notes-${id}`
    );

    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, [id]);

  useEffect(() => {
    localStorage.setItem(
      `customer-notes-${id}`,
      notes
    );
  }, [notes, id]);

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
              <strong>Languages:</strong>{" "}
              {customer.languages?.join(", ")}
            </p>

            <p>
              <strong>Want Kids:</strong>{" "}
              {customer.wantKids}
            </p>

            <p>
              <strong>Relocate:</strong>{" "}
              {customer.openToRelocate}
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
              {customer.income} LPA
            </p>

            <p>
              <strong>City:</strong>{" "}
              {customer.city}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {customer.email}
            </p>

            <p>
              <strong>Education:</strong>{" "}
              {customer.education}
            </p>
          </div>

        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-6 mb-6">

        <h2 className="text-2xl font-bold mb-4">
          Matchmaker Notes
        </h2>

        <textarea
          rows="5"
          value={notes}
          onChange={(e) =>
            setNotes(e.target.value)
          }
          placeholder="Add notes..."
          className="w-full border rounded-lg p-3"
        />

        <p className="text-sm text-green-600 mt-2">
          Notes saved automatically.
        </p>

      </div>

      <div>

        <h2 className="text-2xl font-bold mb-4">
          Suggested Matches
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          {matches.map((match) => (
            <MatchCard
              key={match.id}
              customer={customer}
              match={match}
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