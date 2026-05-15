import API from "./api";


// GET ALERTS
export const getAlerts =
  async () => {

    try {

      const response =
        await API.get(
          "/alerts"
        );

      // RETURN ONLY ARRAY
      return response.data.data;

    } catch (error) {

      console.error(
        "Error fetching alerts:",
        error
      );

      throw error;
    }
  };


// SUBSCRIBE
export const subscribeToAlerts =
  async (data) => {

    try {

      const response =
        await API.post(
          "/alerts/subscribe",
          data
        );

      return response.data;

    } catch (error) {

      console.error(
        "Subscription error:",
        error
      );

      throw error;
    }
  };