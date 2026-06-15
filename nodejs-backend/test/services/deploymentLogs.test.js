const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("deploymentLogs service", async () => {
  let thisService;
  let deploymentLogCreated;
  let usersServiceResults;
  let users;

  const deploymentsCreated = await app.service("deployments").Model.create({"deploymentId":"parentObjectId","projectId":"new value","appName":"new value","githubUrl":"new value","domain":"new value","port":"new value","appPath":"new value","status":"new value"});

  beforeEach(async () => {
    thisService = await app.service("deploymentLogs");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (deploymentLogs)");
  });

  describe("#create", () => {
    const options = {"deploymentId":`${deploymentsCreated._id}`,"projectId":"new value","appName":"new value","githubUrl":"new value","domain":"new value","port":"new value","appPath":"new value","status":"new value","step":"new value","message":"new value"};

    beforeEach(async () => {
      deploymentLogCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new deploymentLog", () => {
      assert.strictEqual(deploymentLogCreated.deploymentId.toString(), options.deploymentId.toString());
assert.strictEqual(deploymentLogCreated.step, options.step);
assert.strictEqual(deploymentLogCreated.message, options.message);
assert.strictEqual(deploymentLogCreated.status, options.status);
    });
  });

  describe("#get", () => {
    it("should retrieve a deploymentLog by ID", async () => {
      const retrieved = await thisService.Model.findById(deploymentLogCreated._id);
      assert.strictEqual(retrieved._id.toString(), deploymentLogCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"deploymentId":`${deploymentsCreated._id}`,"step":"updated value","message":"updated value","status":"updated value"};

    it("should update an existing deploymentLog ", async () => {
      const deploymentLogUpdated = await thisService.Model.findByIdAndUpdate(
        deploymentLogCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(deploymentLogUpdated.deploymentId.toString(), options.deploymentId.toString());
assert.strictEqual(deploymentLogUpdated.step, options.step);
assert.strictEqual(deploymentLogUpdated.message, options.message);
assert.strictEqual(deploymentLogUpdated.status, options.status);
    });
  });

  describe("#delete", async () => {
    it("should delete a deploymentLog", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("deployments").Model.findByIdAndDelete(deploymentsCreated._id);;

      const deploymentLogDeleted = await thisService.Model.findByIdAndDelete(deploymentLogCreated._id);
      assert.strictEqual(deploymentLogDeleted._id.toString(), deploymentLogCreated._id.toString());
    });
  });
});