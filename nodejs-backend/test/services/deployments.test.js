const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("deployments service", async () => {
  let thisService;
  let deploymentCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("deployments");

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
    assert.ok(thisService, "Registered the service (deployments)");
  });

  describe("#create", () => {
    const options = {"projectId":"new value","appName":"new value","githubUrl":"new value","domain":"new value","port":"new value","appPath":"new value","status":"new value"};

    beforeEach(async () => {
      deploymentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new deployment", () => {
      assert.strictEqual(deploymentCreated.projectId, options.projectId);
assert.strictEqual(deploymentCreated.appName, options.appName);
assert.strictEqual(deploymentCreated.githubUrl, options.githubUrl);
assert.strictEqual(deploymentCreated.domain, options.domain);
assert.strictEqual(deploymentCreated.port, options.port);
assert.strictEqual(deploymentCreated.appPath, options.appPath);
assert.strictEqual(deploymentCreated.status, options.status);
    });
  });

  describe("#get", () => {
    it("should retrieve a deployment by ID", async () => {
      const retrieved = await thisService.Model.findById(deploymentCreated._id);
      assert.strictEqual(retrieved._id.toString(), deploymentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"projectId":"updated value","appName":"updated value","githubUrl":"updated value","domain":"updated value","port":"updated value","appPath":"updated value","status":"updated value"};

    it("should update an existing deployment ", async () => {
      const deploymentUpdated = await thisService.Model.findByIdAndUpdate(
        deploymentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(deploymentUpdated.projectId, options.projectId);
assert.strictEqual(deploymentUpdated.appName, options.appName);
assert.strictEqual(deploymentUpdated.githubUrl, options.githubUrl);
assert.strictEqual(deploymentUpdated.domain, options.domain);
assert.strictEqual(deploymentUpdated.port, options.port);
assert.strictEqual(deploymentUpdated.appPath, options.appPath);
assert.strictEqual(deploymentUpdated.status, options.status);
    });
  });

  describe("#delete", async () => {
    it("should delete a deployment", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const deploymentDeleted = await thisService.Model.findByIdAndDelete(deploymentCreated._id);
      assert.strictEqual(deploymentDeleted._id.toString(), deploymentCreated._id.toString());
    });
  });
});