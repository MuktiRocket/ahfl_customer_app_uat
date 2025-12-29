const request = require("request");
const thirdPartyApi = require("../utils/thirdPartyApi");

const createApplyLoanLeadBank = async (req, res, next) => {
  const requestData = req.body;
  try {
    const fetchLoanLeadBank = (callback) => {
      const options = {
        // method: "POST",
        // url: "https://amwuat.aadharhousing.com/leaduat/1.0/LeadBank",
        // headers: {
        //   Authorization: "Bearer bb6e3357-ab80-3d68-a7df-0f3ccaed59da",
        //   "Content-Type": "application/json",
        // },
        method: thirdPartyApi.getApplyLoanLeadBank.method,
        url: thirdPartyApi.getApplyLoanLeadBank.endpoint,
        headers: thirdPartyApi.getApplyLoanLeadBank.headers,
        data: JSON.stringify(requestData),
		proxy: "http://10.130.1.1:8080s" 
      };

      request(options, function (error, response) {
        if (error) {
          callback(error, null);
        } else {
          const apiResponse = response.body;
          callback(null, apiResponse);
        }
      });
    };

    fetchLoanLeadBank((error, apiResponse) => {
      if (error) {
        console.error(error);
      } else {
        req.apiData = apiResponse;
        next();
      }
    });
  } catch (error) {
    //console.log("Error is fetching data from server:", error);
    res.status(500).json({
      success: false,
      statuse: 500,
      message: "Internal Server Error",
    });
  }
};

module.exports = { createApplyLoanLeadBank };
