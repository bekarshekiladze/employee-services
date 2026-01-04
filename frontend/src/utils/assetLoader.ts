export const avatar = (file: string) => {
  try {
    return require(`@/assets/images/avatars/${file}`).default.src;
  } catch {
    return "/images/fallback.webp";
  }
};

export const icon = (file: string) => {
  try {
    return require(`@/assets/images/icons/${file}`).default.src;
  } catch {
    return "/images/fallback.webp";
  }
};

export const image = (file: string) => {
  try {
    return require(`@/assets/images/${file}`).default.src;
  } catch {
    return "/images/fallback.webp";
  }
};
