export const extractNameInitial = (fullName: string) => {
  const nameInitials = fullName
    .split(" ") // split by space
    .filter(Boolean) // remove empty strings (in case of double spaces)
    .map((word) => word[0].toUpperCase()) // take first letter & uppercase
    .join("");

  return nameInitials;
};
