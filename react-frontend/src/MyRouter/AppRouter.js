import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SingleDeploymentsPage from "../components/app_components/DeploymentsPage/SingleDeploymentsPage";
import DeploymentProjectLayoutPage from "../components/app_components/DeploymentsPage/DeploymentProjectLayoutPage";
import SingleDeploymentLogsPage from "../components/app_components/DeploymentLogsPage/SingleDeploymentLogsPage";
import DeploymentLogProjectLayoutPage from "../components/app_components/DeploymentLogsPage/DeploymentLogProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
<Route path="/deployments/:singleDeploymentsId" exact element={<SingleDeploymentsPage />} />
<Route path="/deployments" exact element={<DeploymentProjectLayoutPage />} />
<Route path="/deploymentLogs/:singleDeploymentLogsId" exact element={<SingleDeploymentLogsPage />} />
<Route path="/deploymentLogs" exact element={<DeploymentLogProjectLayoutPage />} />
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>{/* ~cb-add-protected-route~ */}</Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
