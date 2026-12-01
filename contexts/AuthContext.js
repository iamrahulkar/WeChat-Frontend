import { createContext } from "react";

const AuthContext = createContext({
  token: null,
  user: null,
  signIn: () => {},
  signUp: () => {},
  signOut: () => {},
  updateToken: () => {},
});

export default AuthContext;
