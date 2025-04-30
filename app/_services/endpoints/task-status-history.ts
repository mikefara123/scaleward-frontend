const prefix = "/tasks/status-history";

const taskStatusHistory = {
  list: `${prefix}/`,
  create: `${prefix}/`,
  get: (uuid: string) => `${prefix}/${uuid}/`,
  update: (uuid: string) => `${prefix}/${uuid}/`,
  delete: (uuid: string) => `${prefix}/${uuid}/`,
};

export default taskStatusHistory;
