const prefix = "/client-requests/request-status-history";

const requestStatusHistory = {
  list: `${prefix}/`,
  create: `${prefix}/`,
  get: (uuid: string) => `${prefix}/${uuid}/`,
  update: (uuid: string) => `${prefix}/${uuid}/`,
  delete: (uuid: string) => `${prefix}/${uuid}/`,
};

export default requestStatusHistory;
