// const { Sequelize } = require('sequelize');
module.exports = (Sequelize, DataTypes) => {
    return Sequelize.define('Joke', {
        id: { type: DataTypes.INTEGER, primaryKey: true },
        type: { type: DataTypes.STRING, allowNull: true },
        punchline: { type: DataTypes.STRING  },
        setup: { type: DataTypes.STRING },
        created_at: { type: DataTypes.DATE, allowNull: true },
        updated_at: { type: DataTypes.DATE, allowNull: true }
    }, {
        freezeTableName: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'  
    })
}