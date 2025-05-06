import accounts from "./accounts";
import billings from "./billings";
import common from "./common";
import packages from "./packages";
import projects from "./projects";
import stripe from "./stripe";
import tasks from "./tasks";
import requests from "./requests";
import requestStatusHistory from "./request-status-history";
import taskStatusHistory from "./task-status-history";
import tickets from "./tickets";

const endpoints = {
  accounts,
  projects,
  packages,
  common,
  billings,
  tasks,
  stripe,
  requests,
  requestStatusHistory,
  taskStatusHistory,
  tickets,
};

export default endpoints;
