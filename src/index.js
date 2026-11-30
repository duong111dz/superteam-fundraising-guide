function assessReadiness(projectData) {
  const { hasPitchDeck, hasTokenomics, hasTraction, teamSize } = projectData;
  let score = 0;
  if (hasPitchDeck) score += 30;
  if (hasTokenomics) score += 30;
  if (hasTraction) score += 30;
  if (teamSize >= 2) score += 10;
  return {
    score,
    readyForFundraising: score >= 70
  };
}

module.exports = { assessReadiness };