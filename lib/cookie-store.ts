import { deleteCookie, getCookie, setCookie } from "cookies-next/client";

export const CookieStore = {
  set: (key: string, value: string) =>
    setCookie(key, value, {
      expires: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    }),

  get: (key: string) => getCookie(key),

  remove: (key: string) => deleteCookie(key),
};
