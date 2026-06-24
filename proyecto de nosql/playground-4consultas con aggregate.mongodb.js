//consultas con operador $match
use("sistema_biblioteca");
db.prestamos.aggregate([
  { $match: { estado: "mora" } }
]);

use("sistema_biblioteca");
db.libros.aggregate([
  { $match: { estado: "disponible" } }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  { $match: { tipo_accion: "En_Fisico" } }
]);

use("sistema_biblioteca");
db.libros.aggregate([
  { $match: { anio_publicacion: { $gte: 2015 } } }
]);

use("sistema_biblioteca");
db.usuarios.aggregate([
  { $match: { rol: "Administrador" } }
]);

//consultas con operador $group
use("sistema_biblioteca");
db.libros.aggregate([
  { $group: { _id: "$estado", total: { $sum: 1 } } }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  { $group: { _id: "$tipo_accion", total: { $sum: 1 } } }
]);

use("sistema_biblioteca");
db.libros.aggregate([
  { $group: { _id: "$categoria_referencia.nombre", promedio_tamano: { $avg: "$archivo.tamano_mb" } } }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  { $group: { _id: "$estado", total: { $sum: 1 } } }
]);

use("sistema_biblioteca");
db.libros.aggregate([
  { $group: { _id: "$editorial", total_libros: { $sum: 1 } } }
]);

//consultas con operador $sort
use("sistema_biblioteca");
db.libros.aggregate([
  { $sort: { anio_publicacion: -1 } }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  { $sort: { fecha_prestamo: -1 } }
]);

use("sistema_biblioteca");
db.categorias.aggregate([
  { $sort: { nombre: 1 } }
]);

use("sistema_biblioteca");
db.libros.aggregate([
  { $sort: { "archivo.tamano_mb": 1 } }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  { $sort: { fecha_limite: 1 } }
]);

//consultas con operador $limit
use("sistema_biblioteca");
db.libros.aggregate([
  { $limit: 5 }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  { $limit: 3 }
]);

use("sistema_biblioteca");
db.categorias.aggregate([
  { $limit: 2 }
]);

use("sistema_biblioteca");
db.estudiantes.aggregate([
  { $limit: 10 }
]);

use("sistema_biblioteca");
db.usuarios.aggregate([
  { $limit: 4 }
]);

//consultas con operador $lookup
use("sistema_biblioteca");
db.libros.aggregate([
  {
    $lookup: {
      from: "categorias",
      localField: "categoria_referencia.id_categoria",
      foreignField: "_id",
      as: "detalle_categoria"
    }
  }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  {
    $lookup: {
      from: "libros",
      localField: "id_libro",
      foreignField: "_id",
      as: "info_libro"
    }
  }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  {
    $lookup: {
      from: "estudiantes",
      localField: "id_estudiante",
      foreignField: "_id",
      as: "info_estudiante"
    }
  }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  {
    $lookup: {
      from: "usuarios",
      localField: "id_usuario_registra",
      foreignField: "_id",
      as: "info_usuario"
    }
  }
]);

use("sistema_biblioteca");
db.categorias.aggregate([
  {
    $lookup: {
      from: "libros",
      localField: "_id",
      foreignField: "categoria_referencia.id_categoria",
      as: "libros_asociados"
    }
  }
]);

//consultas con pipelines combinados
use("sistema_biblioteca");
db.libros.aggregate([
  { $group: { _id: "$categoria_referencia.nombre", total: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $limit: 3 }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  { $match: { estado: "activo", tipo_accion: "En_Fisico" } },
  { $sort: { fecha_limite: 1 } },
  { $limit: 5 }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  { $match: { estado: "mora" } },
  {
    $lookup: {
      from: "libros",
      localField: "id_libro",
      foreignField: "_id",
      as: "libro"
    }
  },
  {
    $lookup: {
      from: "estudiantes",
      localField: "id_estudiante",
      foreignField: "_id",
      as: "estudiante"
    }
  }
]);

use("sistema_biblioteca");
db.libros.aggregate([
  { $match: { estado: "disponible", "categoria_referencia.nombre": "Informática" } },
  { $sort: { "archivo.tamano_mb": -1 } },
  { $limit: 3 }
]);

use("sistema_biblioteca");
db.prestamos.aggregate([
  { $match: { tipo_accion: "descarga" } },
  { $group: { _id: "$id_libro", total_descargas: { $sum: 1 } } },
  { $sort: { total_descargas: -1 } },
  {
    $lookup: {
      from: "libros",
      localField: "_id",
      foreignField: "_id",
      as: "datos_libro"
    }
  }
]);