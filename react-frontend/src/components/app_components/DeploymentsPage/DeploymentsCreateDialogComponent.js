import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";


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

const DeploymentsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [], setError);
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
            projectId: _entity?.projectId,appName: _entity?.appName,githubUrl: _entity?.githubUrl,domain: _entity?.domain,port: _entity?.port,appPath: _entity?.appPath,status: _entity?.status,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("deployments").create(_data);
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Deployments created successfully" });
        props.onCreateResult(result);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Deployments" });
        }
        setLoading(false);
    };

    

    

    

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

    

    return (
        <Dialog header="Create Deployments" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="deployments-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="projectId">Project Id:</label>
                <InputText id="projectId" className="w-full mb-3 p-inputtext-sm" value={_entity?.projectId} onChange={(e) => setValByKey("projectId", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["projectId"]) ? (
              <p className="m-0" key="error-projectId">
                {error["projectId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="appName">App Name:</label>
                <InputText id="appName" className="w-full mb-3 p-inputtext-sm" value={_entity?.appName} onChange={(e) => setValByKey("appName", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["appName"]) ? (
              <p className="m-0" key="error-appName">
                {error["appName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="githubUrl">Github Url:</label>
                <InputText id="githubUrl" className="w-full mb-3 p-inputtext-sm" value={_entity?.githubUrl} onChange={(e) => setValByKey("githubUrl", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["githubUrl"]) ? (
              <p className="m-0" key="error-githubUrl">
                {error["githubUrl"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="domain">Domain:</label>
                <InputText id="domain" className="w-full mb-3 p-inputtext-sm" value={_entity?.domain} onChange={(e) => setValByKey("domain", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["domain"]) ? (
              <p className="m-0" key="error-domain">
                {error["domain"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="port">Port:</label>
                <InputText id="port" className="w-full mb-3 p-inputtext-sm" value={_entity?.port} onChange={(e) => setValByKey("port", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["port"]) ? (
              <p className="m-0" key="error-port">
                {error["port"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="appPath">App Path:</label>
                <InputText id="appPath" className="w-full mb-3 p-inputtext-sm" value={_entity?.appPath} onChange={(e) => setValByKey("appPath", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["appPath"]) ? (
              <p className="m-0" key="error-appPath">
                {error["appPath"]}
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

export default connect(mapState, mapDispatch)(DeploymentsCreateDialogComponent);
