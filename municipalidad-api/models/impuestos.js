'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Impuestos extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Impuestos.init({
    contribuyenteId: DataTypes.INTEGER,
    tipoImpuesto: DataTypes.STRING,
    periodo: DataTypes.STRING,
    monto: DataTypes.DECIMAL,
    estado: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Impuestos',
  });
  return Impuestos;
};