import calculateMatchScore from "./matchingAlgorithm";

function getMatches(customer, profiles) {
  const matches = profiles
    .map((profile) => ({
      ...profile,
      score: calculateMatchScore(
        customer,
        profile
      ),
    }))
    .filter((profile) => profile.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return matches;
}

export default getMatches;