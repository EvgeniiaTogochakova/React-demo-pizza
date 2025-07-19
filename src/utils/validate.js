export const isValidId = (id ) => {
  const parsedId = String(id).trim(); 
  return /^\d+$/.test(parsedId) && parseInt(parsedId) >= 0;
}
