export const isValidId = (id:string ):boolean => {
  const parsedId = String(id).trim(); 
  return /^\d+$/.test(parsedId) && parseInt(parsedId) >= 0;
}
