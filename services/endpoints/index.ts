import accounts from "./accounts";
import billings from "./billings";
import common from "./common";
import packages from "./packages";
import projects from "./projects";
import stripe from "./stripe";
import tasks from "./tasks";

const endpoints = {
  accounts,
  projects,
  packages,
  common,
  billings,
  tasks,
  stripe,
};

export default endpoints;
