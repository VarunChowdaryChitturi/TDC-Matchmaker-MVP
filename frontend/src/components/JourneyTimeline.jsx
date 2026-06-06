function JourneyTimeline({ currentStatus }) {
  const stages = [
    "New Lead",
    "Profile Verified",
    "Consultation Done",
    "Actively Matching",
    "Match Sent",
    "Under Discussion",
    "Success",
  ];

  const currentIndex =
    stages.indexOf(currentStatus);

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-xl font-bold mb-5">
        Matchmaking Journey
      </h2>

      <div className="space-y-4">

        {stages.map((stage, index) => (
          <div
            key={stage}
            className="flex items-center gap-3"
          >
            <div
              className={`w-4 h-4 rounded-full ${
                index <= currentIndex
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            />

            <span>{stage}</span>
          </div>
        ))}

      </div>

    </div>
  );
}

export default JourneyTimeline;