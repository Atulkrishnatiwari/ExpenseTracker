export const createId = () => {
  const segment = Math.random().toString(36).slice(2, 9);
  return `${Date.now()}-${segment}`;
};
