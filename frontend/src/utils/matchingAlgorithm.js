function calculateMatchScore(customer, profile) {
  let score = 0;

  // Male Customer Logic
  if (customer.gender === "Male") {

    if (profile.gender !== "Female") {
      return 0;
    }

    // Younger
    if (profile.age < customer.age) {
      score += 25;
    }

    // Shorter
    if (profile.height < customer.height) {
      score += 20;
    }

    // Lower Income
    if (profile.income < customer.income) {
      score += 20;
    }

    // Kids Preference
    if (
      profile.wantKids === customer.wantKids
    ) {
      score += 35;
    }
  }

  // Female Customer Logic
  else {

    if (profile.gender !== "Male") {
      return 0;
    }

    if (
      profile.openToRelocate ===
      customer.openToRelocate
    ) {
      score += 25;
    }

    if (
      profile.wantKids === customer.wantKids
    ) {
      score += 30;
    }

    if (
      profile.city === customer.city
    ) {
      score += 20;
    }

    if (
      profile.company === customer.company
    ) {
      score += 25;
    }
  }

  return score;
}

export default calculateMatchScore;