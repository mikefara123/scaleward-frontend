const prefix = "/projects";

const projects = {
  list: `${prefix}/`,
  create: `${prefix}/`,
  get: (uuid: string) => `${prefix}/${uuid}/`,
  update: (uuid: string) => `${prefix}/${uuid}/`,
  delete: (uuid: string) => `${prefix}/${uuid}/`,

  assign: {
    list: `${prefix}/assigned-user/`,
    assignedUserRole: (uuid: string) => `${prefix}/assigned-user-role/${uuid}/`,
    assignUser: `${prefix}/assignee-user/`,
    delete: (id: number) => `${prefix}/assigned-user/delete/${id}/`,
  },
  roleGroup: `${prefix}/project-role-group/`,
};

export default projects;
