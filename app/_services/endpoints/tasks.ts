const prefix = "/tasks";

const tasks = {
  list: `${prefix}/`,
  create: `${prefix}/`,
  get: (uuid: string) => `${prefix}/${uuid}/`,
  update: (uuid: string) => `${prefix}/${uuid}/`,
  delete: (uuid: string) => `${prefix}/${uuid}/`,
  statistics: `${prefix}/statistics`,
};

export default tasks;
