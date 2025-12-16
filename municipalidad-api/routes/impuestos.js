var express = require('express');
var router = express.Router();

const {getImpuestos} = require("../controllers/impuestos");

router.get("/listaImpuestos", getImpuestos);

module.exports = router;