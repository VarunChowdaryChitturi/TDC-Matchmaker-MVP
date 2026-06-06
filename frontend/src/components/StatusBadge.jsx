function StatusBadge({ status }) {
  const statusColors = {
    "Actively Matching":
      "bg-yellow-100 text-yellow-700",

    "Profile Verified":
      "bg-green-100 text-green-700",

    "Match Sent":
      "bg-blue-100 text-blue-700",

    "New Lead":
      "bg-purple-100 text-purple-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        statusColors[status] ||
        "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;