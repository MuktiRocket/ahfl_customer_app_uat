/*require("dotenv").config()

module.exports = {

    getCustomerDetailsUsingMobile: {
        endpoint: "https://amw.ahflonline.com/intCust/1.0/getCustDet",
        method: "post",
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    },

    getCustomerDetailsUsingDob: {
        endpoint: "https://amw.ahflonline.com/lmsApplicationCustomerApi/1.0.0/lmsApplicationCustomerApi",
        method: "post",
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    },

    getLoanOutstanding: {
        endpoint: "https://amw.ahflonline.com/custdue/1.0/ahfl_outstanding",
        method: 'post',
        headers: {
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
            "Content-Type": 'application/json',
        }
    },

    getLoanApplicationStatus: {
        endpoint: "https://amw.ahflonline.com/lmsApplicationCustomerStatus/1.0.0/lmsApplicationCustomerStatus",
        method: 'post',
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    },

    getApplyLoanLeadBank: {
        endpoint: "https://amw.ahflonline.com/lead/1.0/LeadBank",
        method: "post",
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    },

    getCRMToken: {
        endpoint: "https://g21m17.tcsion.com/CRM/crmrest/clientCom/generateToken",
        method: "post",
        headers: {
            'Content-type': 'application/json',
            user_name: process.env.CRM_TOKEN_USERNAME,
            password: process.env.CRM_TOKEN_PASSWORD,
            identifier: process.env.CRM_TOKEN_IDENTIFIER,
        },
    },

    getCRMDetails: {
        endpoint: "https://g21m17.tcsion.com/CRM/crmrest/crmGetCase/casefileuploadsknew",
        method: "post",
        headers: {
            "Content-Type": "multipart/form-data",
            identifier: process.env.CRM_TOKEN_IDENTIFIER,
        },
    },

    getTokenForLetterGeneration: {
        endpoint: "https://ihbmum-tcslsp.tcsapps.com/ihbmum000/token",
        method: "post",
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: 'Basic ' + Buffer.from(`${process.env.Third_Party_LetterApi_Username}:${process.env.Third_Party_LetterApi_Password}`).toString('base64'),
        },
        data: {
            grant_type: process.env.GRANT_TYPE_LETTER_GENERATION,
        }
    },

    getGeneratedToken: {
        endpoint: "https://ihbmum-tcslsp.tcsapps.com/ihbmum000/ReportGeneration/1.0/LetterGeneration",
        method: "post",
        headers: {
            "Content-Type": "application/json",
        },
    },

    postEmiPayment: {
        endpoint: "https://amw.ahflonline.com/paypost/1.0/ahfl_post",
        method: "post",
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    }
};*/

require("dotenv").config()

module.exports = {

    getCustomerDetailsUsingMobile: {
        //endpoint: "https://amwuat.aadharhousing.com/direct/0.1/getCustDet",
		endpoint: "https://ahfuat.aadharhousing.com/intCust/1.0.0/getCustDet",
        method: "post",
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    },

    getCustomerDetailsUsingDob: {
        //endpoint: "https://amwuat.aadharhousing.com/lmsApplicationCustomerApi/1.0.0/lmsApplicationCustomerApi",
		endpoint: "https://ahfuat.aadharhousing.com/lmsApplicationCustomerApi/1.0.0/lmsApplicationCustomerApi",
        method: "post",
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    },

    getLoanOutstanding: {
        //endpoint: "https://amwuat.aadharhousing.com/uat/1.0/ahfl_outstanding",
		endpoint: "https://ahfuat.aadharhousing.com/ahfl_outstanding/1.0.0/ahfl_outstanding",
        method: 'post',
        headers: {
            'Authorization': 'Bearer ' + process.env["Third_Party_Api_Token"],
            'Content-Type': 'application/json',
        }
    },

    getLoanApplicationStatus: {
        //endpoint: "https://amwuat.aadharhousing.com/lmsApplicationCustomerStatus/1.0.0/lmsApplicationCustomerStatus",
		endpoint: "https://ahfuat.aadharhousing.com/applicantStatus/1.0.0/getApplicantStatus",
        method: 'post',
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    },

    getApplyLoanLeadBank: {
        //endpoint: "https://amwuat.aadharhousing.com/leaduat/1.0/LeadBank",
		endpoint: "https://ahfuat.aadharhousing.com/leadBank/1.0.0/leadBank",
        method: "post",
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    },

    getCRMToken: {
        endpoint: "https://staging.tcsion.com/CRM/crmrest/clientCom/generateToken",
        method: "post",
        headers: {
            'Content-type': 'application/json',
            user_name: process.env.CRM_TOKEN_USERNAME,
            password: process.env.CRM_TOKEN_PASSWORD,
            identifier: process.env.CRM_TOKEN_IDENTIFIER,
        },
    },

    getCRMDetails: {
        endpoint: "https://staging.tcsion.com/CRM/crmrest/crmGetCase/casefileuploadsknew",
        method: "post",
        headers: {
            "Content-Type": "multipart/form-data",
            identifier: process.env.CRM_TOKEN_IDENTIFIER,
        },
    },

    getTokenForLetterGeneration: {
        endpoint: "https://ihbuat-tcslsp.tcsapps.com/ihbuat001/token",
        method: "post",
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: 'Basic ' + Buffer.from(process.env.Third_Party_LetterApi_Token),
        },
        data: {
            grant_type: process.env.GRANT_TYPE_LETTER_GENERATION,
        }
    },

    getGeneratedToken: {
        endpoint: "https://ihbuat-tcslsp.tcsapps.com/ihbuat001/ReportGeneration/1.0/LetterGeneration",
        method: "post",
        headers: {
            "Content-Type": "application/json",
        },
    },

    postEmiPayment: {
        //endpoint: "https://amwuat.aadharhousing.com/paypost/1.0/ahfl_post",
		endpoint: "https://ahfuat.aadharhousing.com/paymentPosting/1.0.0/paymentPosting",
        method: "post",
        headers: {
            "Content-Type": "application/json",
            Authorization: 'Bearer ' + process.env["Third_Party_Api_Token"],
        }
    },
	
	sendOtpViaGupshup: {
        endpoint: "https://enterprise.smsgupshup.com/GatewayAPI/rest",
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        }
    }
};