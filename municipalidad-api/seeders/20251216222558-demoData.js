'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("Contribuyentes", [
      {
        nombre: "Abraham Reyes",
        identificacion: "12345678",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        nombre: "David Reyes",
        identificacion: "87654321",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
    const impuestos = await queryInterface.bulkInsert("Impuestos", [
  {
    contribuyenteId: 1,
    tipoImpuesto: "BIENES Y MUEBLES",
    periodo: "Q4",
    monto: 1500.00,
    estado: "PENDIENTE",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    contribuyenteId: 1,
    tipoImpuesto: "SERVICIOS PUBLICOS",
    periodo: "Q4",
    monto: 800.00,
    estado: "PENDIENTE",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    contribuyenteId: 2,
    tipoImpuesto: "ISR",
    periodo: "Q4",
    monto: 1200.00,
    estado: "PENDIENTE",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]);
    const pagos = await queryInterface.bulkInsert("Pagos", [
      {
        impuestoId: 1,
        metodoPago: "Efectivo",
        fecha: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        impuestoId: 2,
        metodoPago: "Tarjeta de Crédito",
        fecha: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Contribuyentes", null, {});
    await queryInterface.bulkDelete("Impuestos", null, {});
    await queryInterface.bulkDelete("Pagos", null, {});
  }
};
