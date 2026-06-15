import React from "react";
import { render, screen } from "@testing-library/react";

import DeploymentLogsEditDialogComponent from "../DeploymentLogsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders deploymentLogs edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <DeploymentLogsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("deploymentLogs-edit-dialog-component")).toBeInTheDocument();
});
