function StatusBadge({ status }) {
  const styles = {
    "New Lead":
      "bg-purple-100 text-purple-700",

    "Profile Verified":
      "bg-green-100 text-green-700",

    "Consultation Done":
      "bg-indigo-100 text-indigo-700",

    "Actively Matching":
      "bg-yellow-100 text-yellow-700",

    "Match Sent":
      "bg-blue-100 text-blue-700",

    "Under Discussion":
      "bg-orange-100 text-orange-700",

    Success:
      "bg-emerald-100 text-emerald-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        styles[status] ||
        "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;