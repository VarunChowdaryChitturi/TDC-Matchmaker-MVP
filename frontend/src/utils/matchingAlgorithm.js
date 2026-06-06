function calculateMatchScore(customer, profile) {
  let score = 0;

  // Opposite gender matching
  if (customer.gender === profile.gender) {
    return 0;
  }

  // Age Compatibility
  const ageDifference = Math.abs(
    customer.age - profile.age
  );

  if (ageDifference <= 3) {
    score += 20;
  } else if (ageDifference <= 5) {
    score += 10;
  }

  // Children Preference
  if (
    customer.wantKids === profile.wantKids
  ) {
    score += 25;
  }

  // Relocation Preference
  if (
    customer.openToRelocate ===
    profile.openToRelocate
  ) {
    score += 15;
  }

  // Language Compatibility
  if (
    customer.languages?.some((lang) =>
      profile.languages?.includes(lang)
    )
  ) {
    score += 15;
  }

  // Religion Compatibility
  if (
    customer.religion === profile.religion
  ) {
    score += 10;
  }

  // Same City
  if (
    customer.city === profile.city
  ) {
    score += 10;
  }

  // Education Compatibility
  if (
    customer.education === profile.education
  ) {
    score += 5;
  }

  return score;
}

export default calculateMatchScore;