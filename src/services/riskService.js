import API from "./api";


// ================================
// GET RISK MAP DATA
// ================================
export const getRiskMap =
  async () => {

    try {

      const response =
        await API.get("/risk");

      console.log(
        "Risk API Full Response:",
        response
      );

      console.log(
        "Risk API Data:",
        response.data
      );



      /*
        BACKEND RETURNS:

        {
          success: true,
          riskData: [...]
        }
      */



      return response.data;

    }

    catch (error) {

      console.error(
        "Error fetching risk map:",
        error
      );

      return {

        success: false,

        riskData: [],
      };
    }
  };




// ================================
// GET REGIONS
// ================================
export const getRegions =
  async () => {

    try {

      const response =
        await API.get("/risk");

      return (
        response.data?.riskData ||
        []
      );

    }

    catch (error) {

      console.error(
        "Error fetching regions:",
        error
      );

      return [];
    }
  };




// ================================
// GET AI INSIGHTS
// ================================
export const getInsights =
  async () => {

    try {

      const response =
        await API.get("/risk");

      return (
        response.data?.aiInsights ||
        []
      );

    }

    catch (error) {

      console.error(
        "Error fetching insights:",
        error
      );

      return [];
    }
  };




// ================================
// GET REPORTS
// ================================
export const getReports =
  async () => {

    try {

      const response =
        await API.get("/cases");

      return (
        response.data || []
      );

    }

    catch (error) {

      console.error(
        "Error fetching reports:",
        error
      );

      return [];
    }
  };