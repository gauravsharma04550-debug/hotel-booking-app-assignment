import { useEffect, useState, useCallback } from "react";
import { fetchHotels } from "../api/hotels.js";

/**
 * Loads hotel data once and exposes loading / error / data state,
 * plus a refetch function so the UI can offer a retry action.
 */
export function useHotels() {
  const [hotels, setHotels] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const data = await fetchHotels();
      setHotels(data);
      setStatus("success");
    } catch (err) {
      setError(err.message || "Something went wrong");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { hotels, status, error, refetch: load };
}
