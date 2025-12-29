export const avatar = (file: string) => {
  return new URL(`../assets/images/avatars/${file}`, import.meta.url).href;
};

export const icon = (file: string) => {
  return new URL(`../assets/images/icons/${file}`, import.meta.url).href;
};

export const image = (file: string) => {
  return new URL(`../assets/images/${file}`, import.meta.url).href;
};
