//consultas con filtro simples
use("sistema_biblioteca");
db.estudiantes.find({ activo: true });

use("sistema_biblioteca");
db.libros.find({ estado: "disponible" });

use("sistema_biblioteca");
db.usuarios.find({ rol: "Administrador" });

//consultas con operadores de comparacion
use("sistema_biblioteca");
db.libros.find({ anio_publicacion: { $gt: 2010 } });

use("sistema_biblioteca");
db.usuarios.find({ estado: { $ne: "desactivo" } });

use("sistema_biblioteca");
db.prestamos.find({ tipo_accion: { $in: ["En_Fisico", "descarga"] } });

//consultas con operadores logicos
use("sistema_biblioteca");
db.estudiantes.find({ 
  $and: [ 
    { carrera: "Ingeniería Industrial" }, 
    { activo: true } 
  ] 
});

use("sistema_biblioteca");
db.prestamos.find({ 
  $or: [ 
    { estado: "mora" }, 
    { estado: "activo" } 
  ] 
});

use("sistema_biblioteca");
db.libros.find({ 
  estado: { $not: { $eq: "mantenimiento" } } 
});

//consultas con proyeccion
use("sistema_biblioteca");
db.estudiantes.find({}, { carnet: 1, nombre_completo: 1, _id: 0 });

use("sistema_biblioteca");
db.libros.find({}, { titulo: 1, autor: 1, estado: 1 });

use("sistema_biblioteca");
db.usuarios.find({ estado: "activo" }, { correo: 1, rol: 1, password: 0 });

//consultas con sort()
use("sistema_biblioteca");
db.libros.find().sort({ anio_publicacion: -1 });

use("sistema_biblioteca");
db.estudiantes.find().sort({ nombre_completo: 1 });

//consultas con limit()
use("sistema_biblioteca");
db.libros.find().sort({ anio_publicacion: -1 }).limit(3);

use("sistema_biblioteca");
db.usuarios.find().sort({ fecha_registro: 1 }).limit(2);

//consultas sobre objestos embebidos
use("sistema_biblioteca");
db.libros.find({ "categoria_referencia.nombre": "Informática" });

use("sistema_biblioteca");
db.libros.find({ "archivo.tamano_mb": { $gt: 20.0 } });

//consultas sobre arreglos
use("sistema_biblioteca");
db.libros.find({ palabras_clave: "literatura" });

use("sistema_biblioteca");
db.libros.find({ palabras_clave: { $size: 3 } });
