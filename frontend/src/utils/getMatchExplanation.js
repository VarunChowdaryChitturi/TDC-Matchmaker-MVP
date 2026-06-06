function getMatchExplanation(score) {
  if (score >= 90) {
    return "High Potential Match. Strong alignment in lifestyle, future goals and overall compatibility.";
  }

  if (score >= 75) {
    return "Good Match. Several important preferences align well between both profiles.";
  }

  if (score >= 60) {
    return "Moderate Match. There are some compatible traits worth exploring further.";
  }

  return "Basic Match. Additional review by the matchmaker is recommended.";
}

export default getMatchExplanation;