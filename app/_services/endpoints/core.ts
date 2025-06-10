const prefix = "/core";

const core = {
  terms: `${prefix}/terms-of-service/`,
  privacy: `${prefix}/privacy-policy/`,
  captcha: {
    recaptchaKey: `${prefix}/recaptcha/site-key/`,
    verify: `${prefix}/recaptcha/verify/`,
  },
};

export default core;
