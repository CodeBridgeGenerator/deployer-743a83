
    module.exports = function (app) {
        const modelName = "deployment_logs";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            deploymentId: { type: Schema.Types.ObjectId, ref: "deployments", comment: "Deployment Id, dropdown, false, true, true, true, true, true, true, deployments, deployments, one-to-one, projectId," },
step: { type:  String , comment: "Step, p, false, true, true, true, true, true, true, , , , ," },
message: { type:  String , comment: "Message, p, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , comment: "Status, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };