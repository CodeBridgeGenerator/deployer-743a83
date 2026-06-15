
    module.exports = function (app) {
        const modelName = "deployments";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            projectId: { type:  String , comment: "Project Id, p, false, true, true, true, true, true, true, , , , ," },
appName: { type:  String , comment: "App Name, p, false, true, true, true, true, true, true, , , , ," },
githubUrl: { type:  String , comment: "Github Url, p, false, true, true, true, true, true, true, , , , ," },
domain: { type:  String , comment: "Domain, p, false, true, true, true, true, true, true, , , , ," },
port: { type:  String , comment: "Port, p, false, true, true, true, true, true, true, , , , ," },
appPath: { type:  String , comment: "App Path, p, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , comment: "Status, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };