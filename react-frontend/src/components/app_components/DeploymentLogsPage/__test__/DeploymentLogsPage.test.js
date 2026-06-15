import React from "react";
import { render, screen } from "@testing-library/react";

import DeploymentLogsPage from "../DeploymentLogsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders deploymentLogs page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <DeploymentLogsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("deploymentLogs-datatable")).toBeInTheDocument();
    expect(screen.getByRole("deploymentLogs-add-button")).toBeInTheDocument();
});
