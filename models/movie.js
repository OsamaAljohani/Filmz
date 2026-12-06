import { DataTypes } from 'sequelize';
import connection from '../config/database.js';
const movieSchema = {
id: {
type: DataTypes.INTEGER,
primaryKey: true,
autoIncrement: true,
},
title: {
type: DataTypes.TEXT,
allowNull: false
},
genre: {
type: DataTypes.TEXT,
allowNull: false
},
year: {
type: DataTypes.INTEGER
},
description: {
type: DataTypes.TEXT
},
poster: {
type: DataTypes.TEXT
}
};

const Movie = connection.define('movies', movieSchema, {timestamps: true, freezeTableName: true});

export default Movie;