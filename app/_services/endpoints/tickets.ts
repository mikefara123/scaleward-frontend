const prefix = "/tickets";

const tickets = {
  list: `${prefix}/`,
  create: `${prefix}/create`,
  get: (uuid: string) => `${prefix}/detail/${uuid}/`,
  getMessages: (uuid: string) => `${prefix}/tickets/${uuid}/messages/`,
  createMessage: `${prefix}/tickets/reply/`,
};

export default tickets;
