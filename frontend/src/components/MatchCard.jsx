import getMatchExplanation from "../utils/getMatchExplanation";

function MatchCard({ name, score }) {
  const explanation =
    getMatchExplanation(score);

  const handleSendMatch = () => {
    alert(`Match sent to ${name}`);
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">

      <h3 className="text-xl font-semibold mb-2">
        {name}
      </h3>

      <p className="text-green-600 font-bold text-lg">
        {score}% Match
      </p>

      <p className="text-gray-600 text-sm mt-3">
        {explanation}
      </p>

      <button
        onClick={handleSendMatch}
        className="mt-4 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800"
      >
        Send Match
      </button>

    </div>
  );
}

export default MatchCard;