
import { faker } from "@faker-js/faker";
export default (user,count,deploymentIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
deploymentId: deploymentIdIds[i % deploymentIdIds.length],
step: faker.lorem.sentence(""),
message: faker.lorem.sentence(""),
status: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
