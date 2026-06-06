import { useState } from "react";

import getMatchExplanation from "../utils/getMatchExplanation";
import SendMatchModal from "./SendMatchModal";

import { generateIntro } from "../services/openRouterService";

function MatchCard({
  customer,
  match,
  name,
  score,
}) {
  const [open, setOpen] = useState(false);

  const [loading, setLoading] =
    useState(false);

  const [intro, setIntro] =
    useState("");

  const explanation =
    getMatchExplanation(score);

  const handleGenerateIntro =
    async () => {
      try {
        setLoading(true);

        const result =
          await generateIntro(
            customer,
            match
          );

        setIntro(result);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  return (
    <>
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

        {intro && (
          <div className="mt-4 p-3 bg-slate-100 rounded-lg text-sm">
            {intro}
          </div>
        )}

        <div className="flex gap-3 mt-4 flex-wrap">

          <button
            onClick={handleGenerateIntro}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            {loading
              ? "Generating..."
              : "💞Match Intro"}
          </button>

          <button
            onClick={() => setOpen(true)}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800"
          >
            Send Match
          </button>

        </div>

      </div>

      <SendMatchModal
        isOpen={open}
        onClose={() => setOpen(false)}
        matchName={name}
      />
    </>
  );
}

export default MatchCard;