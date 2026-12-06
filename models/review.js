import Movie from './movie.js';
import User from './user.js';
import { DataTypes } from 'sequelize';
import connection from '../config/database.js';

const reviewSchema = {
id: {
type: DataTypes.INTEGER,
primaryKey: true,
autoIncrement: true,
},
rating: {
type: DataTypes.INTEGER,
allowNull: false
},
comment: {
type: DataTypes.TEXT
},
movie_id: {
type: DataTypes.INTEGER,
},
user_id: {
type: DataTypes.INTEGER,
},
};

const Review = connection.define('reviews', reviewSchema, {timestamps: true, freezeTableName: true});

Review.belongsTo(Movie, { foreignKey: 'movie_id'});
Review.belongsTo(User, { foreignKey: 'user_id'});

export default Review;