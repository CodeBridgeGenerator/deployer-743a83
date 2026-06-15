
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
projectId: faker.lorem.sentence(1),
appName: faker.lorem.sentence(1),
githubUrl: faker.lorem.sentence(1),
domain: faker.lorem.sentence(1),
port: faker.lorem.sentence(1),
appPath: faker.lorem.sentence(1),
status: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
