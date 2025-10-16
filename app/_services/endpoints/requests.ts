const prefix = "/client-requests/requests";

const requests = {
  list: `${prefix}/`,
  create: `${prefix}/`,
  get: (uuid: string) => `${prefix}/${uuid}/`,
  update: (uuid: string) => `${prefix}/${uuid}/`,
  delete: (uuid: string) => `${prefix}/${uuid}/`,
  attachments: (uuid: string) => `${prefix}/${uuid}/attachments/`,
  uploadAttachment: (uuid: string) => `${prefix}/${uuid}/attachments/upload/`,
  deleteAttachment: (uuid: string, attachmentUuid: string) =>
    `${prefix}/${uuid}/attachments/${attachmentUuid}/`,
  statistics: `${prefix}/statistics/`,
};

export default requests;
