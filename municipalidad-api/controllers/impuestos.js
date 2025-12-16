const {impuestos} = require("../models")

const { Impuestos } = require("../models");

const getImpuestos = async (req, res) => {
  try {
    const { id } = req.query;

    if (!id) {
      return res.status(400).json({
        status: "Bad Request",
        message: "id es requerido",
      });
    }

    const impuestos = await Impuestos.findAll({
      where: { id },
    });

    if (!impuestos || impuestos.length === 0) {
      return res.status(404).json({
        status: "no se encuentran impuestos",
        message: "No se encuentran impuestos para este usuario",
      });
    }
    res.status(200).json(impuestos);
  } catch (error) {
    res.status(500).json({
      status: "Error",
      message: error.message,
    });
  }
};

module.exports = { getImpuestos };

