import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
      if (Object.hasOwnProperty.call(errorObj.errors, key)) {
        const element = errorObj.errors[key];
        if (element?.message) {
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const DeploymentLogsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [deploymentId, setDeploymentId] = useState([])

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [deploymentId], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
        
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            deploymentId: _entity?.deploymentId?._id,step: _entity?.step,message: _entity?.message,status: _entity?.status,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("deploymentLogs").create(_data);
        const eagerResult = await client
            .service("deploymentLogs")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "deploymentId",
                    service : "deployments",
                    select:["projectId"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Deployment Logs updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Deployment Logs" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount deployments
                    client
                        .service("deployments")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleDeploymentsId } })
                        .then((res) => {
                            setDeploymentId(res.data.map((e) => { return { name: e['projectId'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Deployments", type: "error", message: error.message || "Failed get deployments" });
                        });
                }, []);

    const renderFooter = () => (
        <div className="flex justify-content-end">
            <Button label="save" className="p-button-text no-focus-effect" onClick={onSave} loading={loading} />
            <Button label="close" className="p-button-text no-focus-effect p-button-secondary" onClick={props.onHide} />
        </div>
    );

    const setValByKey = (key, val) => {
        let new_entity = { ..._entity, [key]: val };
        set_entity(new_entity);
        setError({});
    };

    const deploymentIdOptions = deploymentId.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Create Deployment Logs" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="deploymentLogs-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="deploymentId">Deployment Id:</label>
                <Dropdown id="deploymentId" value={_entity?.deploymentId?._id} optionLabel="name" optionValue="value" options={deploymentIdOptions} onChange={(e) => setValByKey("deploymentId", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["deploymentId"]) ? (
              <p className="m-0" key="error-deploymentId">
                {error["deploymentId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="step">Step:</label>
                <InputText id="step" className="w-full mb-3 p-inputtext-sm" value={_entity?.step} onChange={(e) => setValByKey("step", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["step"]) ? (
              <p className="m-0" key="error-step">
                {error["step"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="message">Message:</label>
                <InputText id="message" className="w-full mb-3 p-inputtext-sm" value={_entity?.message} onChange={(e) => setValByKey("message", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["message"]) ? (
              <p className="m-0" key="error-message">
                {error["message"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="status">Status:</label>
                <InputText id="status" className="w-full mb-3 p-inputtext-sm" value={_entity?.status} onChange={(e) => setValByKey("status", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["status"]) ? (
              <p className="m-0" key="error-status">
                {error["status"]}
              </p>
            ) : null}
          </small>
            </div>
            <small className="p-error">
                {Array.isArray(Object.keys(error))
                ? Object.keys(error).map((e, i) => (
                    <p className="m-0" key={i}>
                        {e}: {error[e]}
                    </p>
                    ))
                : error}
            </small>
            </div>
        </Dialog>
    );
};

const mapState = (state) => {
    const { user } = state.auth;
    return { user };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(DeploymentLogsCreateDialogComponent);
