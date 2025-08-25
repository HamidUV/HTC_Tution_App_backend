import { DataTypes } from "sequelize";
import sequelize from "../Config/db.js";

const TutorSchedule = sequelize.define('TutorSchedule', {
    day: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    startTime: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    endTime: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    subjects:{
        type: DataTypes.STRING,
        
    }
});



export default TutorSchedule;