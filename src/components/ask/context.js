import { createContext, useContext } from "react";

export const AskContext = createContext({ open: false, openChat: () => {}, closeChat: () => {} });
export const useAsk = () => useContext(AskContext);
