const prefix = "/accounts";

const accounts = {
  // Auth
  auth: {
    google: `${prefix}/google/`,
    sendOtp: `${prefix}/send-otp/`,
    verifyOtp: `${prefix}/verify-otp/`,
    refresh: `${prefix}/token/refresh/`,
  },

  // Staff
  users: {
    list: `${prefix}/list`,
    staff: `${prefix}/staff`,
    userType: `${prefix}/user-type`,
  },

  // Profile
  profile: {
    profile: `${prefix}/profile/`,
    state: `${prefix}/state/`,
  },
};

export default accounts;
