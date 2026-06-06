import Layout from "../components/Layout";

import customers from "../data/customers";
import profiles from "../data/profiles";

import getMatches from "../utils/getMatches";

function Matches() {

  const allMatches = [];

  customers.forEach((customer) => {
    const matches = getMatches(
      customer,
      profiles
    );

    matches.forEach((match) => {
      allMatches.push({
        customer:
          customer.firstName +
          " " +
          customer.lastName,

        match:
          match.firstName +
          " " +
          match.lastName,

        score: match.score,
      });
    });
  });

  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-6">
        All Suggested Matches
      </h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>
              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-left">
                Suggested Match
              </th>

              <th className="p-4 text-left">
                Score
              </th>
            </tr>

          </thead>

          <tbody>

            {allMatches.map(
              (item, index) => (
                <tr
                  key={index}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.customer}
                  </td>

                  <td className="p-4">
                    {item.match}
                  </td>

                  <td className="p-4 text-green-600 font-semibold">
                    {item.score}%
                  </td>
                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

    </Layout>
  );
}

export default Matches;