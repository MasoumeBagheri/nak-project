export const getUserFromToken = (token: string) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return {
      username: payload.username,
    };
  } catch (e) {
    console.log(e);
    return null;
  }
};
