const Gasto = require('../models/gastosModel');

const getGastos = async (req, res) => {
    const gastos = await Gasto.find();
    res.status(200).json(gastos);
}

const addGastos = async (req, res) => {
    if(!req.body.descripcion) {
        res.status(400);
        throw new Error("Teclea descripción");
    }
    if(!req.body.importe) {
        res.status(400);
        throw new Error("Teclea importe");
    }
    const gasto = await Gasto.create({
        descripcion: req.body.descripcion,
        importe: req.body.importe
    });
    
    if(gasto) {
        res.status(201).json(gasto);
    } else {
        res.status(500);
        throw new Error("Hubo un error al crear el gasto");
    }
}

const deleteGastos = async (req, res) => {
    const gasto = await Gasto.findById(req.params.id);
    if(!gasto) {
        res.status(404);
        throw new Error("No se encontro ese gasto");
    }

    await Gasto.deleteOne(gasto)
    res.status(200).json({ "Mensaje": "Gasto eliminado"});
}

module.exports = {getGastos, addGastos, deleteGastos}