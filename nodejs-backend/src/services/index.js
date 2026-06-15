const deployments = require("./deployments/deployments.service.js");
const deploymentLogs = require("./deploymentLogs/deploymentLogs.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(deployments);
  app.configure(deploymentLogs);
    // ~cb-add-configure-service-name~
};
