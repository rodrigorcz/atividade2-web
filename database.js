import { Sequelize } from "sequelize";

// formato de banco de dados em memória recomendado
const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: ":memory:",
    logging: false
});

export default sequelize;