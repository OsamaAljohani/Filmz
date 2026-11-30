import { Sequelize } from 'sequelize';

const connection = new Sequelize({
dialect: 'sqlite',
storage: './filmz.db',
logging: false
});

export default connection;