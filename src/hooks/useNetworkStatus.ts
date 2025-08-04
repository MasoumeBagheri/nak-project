import { useEffect } from "react";
import { toast } from "react-toastify";

export const useNetworkStatus = () => {
  useEffect(() => {
    const handleOnline = () => {
      toast.dismiss("network");
      toast.success("You are back online", { toastId: "network" });
    };

    const handleOffline = () => {
      toast.dismiss("network");
      toast.error("You are offline", { toastId: "network" });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    if (!navigator.onLine) {
      toast.error("You are offline", { toastId: "network" });
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
};
