import API from "./api";

export const getDashboardData =
  async () => {

    try {

      // USE EXISTING BACKEND ROUTE
      const response =
        await API.get(
          "/risk"
        );

      return response.data;

    } catch (error) {

      console.error(
        "Error fetching dashboard data:",
        error
      );

      throw error;
    }
  };