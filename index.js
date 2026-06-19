import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let idCounter = 0;

function generateId() {
    idCounter += 1;
    return idCounter;
}

let productosTecnologia = [
    { id: generateId(), nombre: 'Mantenimiento Computador', tipo: 'servicio', precio: 50000 },
    { id: generateId(), nombre: 'Auriculares Diadema Synvox', tipo: 'producto', precio: 120000 }
];

// LISTAR
app.get('/api/productos', (req, res) => {
    res.status(200).json(productosTecnologia);
});

// CREATE
app.post('/api/productos', (req, res) => {
    const { nombre, tipo, precio } = req.body;

    if (!nombre || tipo === undefined || precio === undefined) {
        return res.status(400).json({
            error: 'Faltan datos requeridos'
        });
    }

    const nuevoProducto = {
        id: generateId(),
        nombre,
        tipo,
        precio: Number(precio)
    };

    productosTecnologia = [...productosTecnologia, nuevoProducto];

    res.status(201).json({
        mensaje: `${nuevoProducto.nombre} agregado correctamente`,
        producto: nuevoProducto
    });
});

// UPDATE
app.put('/api/productos/:id', (req, res) => {
    const idBuscar = Number(req.params.id);
    const { nombre, tipo, precio } = req.body;

    const existe = productosTecnologia.find(producto => producto.id === idBuscar);

    if (!existe) {
        return res.status(404).json({
            error: `Producto con id ${idBuscar} no encontrado`
        });
    }

    productosTecnologia = productosTecnologia.map(producto => {
        if (producto.id === idBuscar) {
            return {
                ...producto,
                nombre,
                tipo,
                precio: Number(precio),
            };
        }

        return producto;
    });

    res.status(200).json({
        mensaje: `Producto con id ${idBuscar} actualizado correctamente`
    });
});

app.delete('/api/productos/:id', (req, res) => {
    const idBuscar = Number(req.params.id);

    const existe = productosTecnologia.find(productos => productos.id === idBuscar);

    if (!existe) {
        return res.status(404).json({
            error: `Producto con id ${idBuscar} no fue encontrado`
        });
    }
    productosTecnologia = productosTecnologia.filter(producto => producto.id !== idBuscar)
    res.status(200).json({
        mensaje: `Producto con id ${idBuscar} eliminado correctamente`
    });
})

app.listen(PORT, () => {
    console.log(`Servidor en el puerto http://localhost:${PORT}`);
});