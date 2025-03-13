export const isAtLeast18YearsOld = (birthDate) => {
  const today = new Date();
  const eighteenYearsAgo = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate() + 1);
  return birthDate <= eighteenYearsAgo;
};
