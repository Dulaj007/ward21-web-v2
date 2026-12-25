import { createContext, useContext } from "react";

export const DownloadContext = createContext(() => {});

/** Returns the function that opens the download window. */
export const useDownload = () => useContext(DownloadContext);
