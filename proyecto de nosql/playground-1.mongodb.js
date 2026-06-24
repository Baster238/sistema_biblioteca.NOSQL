 use("sistema_biblioteca");

db.createCollection('categorias', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['nombre', 'descripcion'],
      properties: {
        nombre: { bsonType: 'string', minLength: 3 },
        descripcion: { bsonType: 'string' }
      }
    }
  },
  validationLevel: 'strict',
  validationAction: 'error'
});

use("sistema_biblioteca");

db.createCollection('estudiantes', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['carnet', 'nombre_completo', 'correo', 'telefono', 'carrera', 'activo'],
      properties: {
        carnet: { bsonType: 'string', pattern: '^2026-[A-Z]{2,3}-[0-9]{3}$' },
        nombre_completo: { bsonType: 'string', minLength: 5 },
        correo: { bsonType: 'string', pattern: '^[a-zA-Z0-9._%+-]+@alumno\\.edu\\.sv$' },
        telefono: { bsonType: 'string', pattern: '^[0-9]{4}-[0-9]{4}$' },
        carrera: { bsonType: 'string' },
        activo: { bsonType: 'bool' }
      }
    }
  },
  validationLevel: 'strict',
  validationAction: 'error'
});

use("sistema_biblioteca");

db.createCollection('usuarios', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['nombre_completo', 'correo', 'password', 'rol', 'estado', 'fecha_registro'],
      properties: {
        nombre_completo: { bsonType: 'string', minLength: 4 },
        correo: { bsonType: 'string', pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' },
        password: { bsonType: 'string' },
        rol: { enum: ['Administrador', 'Personal', 'Usuario'] },
        estado: { enum: ['activo', 'desactivo'] },
        fecha_registro: { bsonType: 'date' }
      }
    }
  },
  validationLevel: 'strict',
  validationAction: 'error'
});

use("sistema_biblioteca");

db.createCollection('libros', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['codigo', 'titulo', 'autor', 'editorial', 'anio_publicacion', 'categoria_referencia', 'archivo', 'estado'],
      properties: {
        codigo: { bsonType: 'string' },
        titulo: { bsonType: 'string' },
        autor: { bsonType: 'string' },
        editorial: { bsonType: 'string' },
        anio_publicacion: { bsonType: 'int', minimum: 1900 },
        categoria_referencia: {
          bsonType: 'object',
          required: ['id_categoria', 'nombre'],
          properties: {
            id_categoria: { bsonType: 'objectId' },
            nombre: { bsonType: 'string' }
          }
        },
        archivo: {
          bsonType: 'object',
          required: ['url_archivo', 'tamano_mb'],
          properties: {
            url_archivo: { bsonType: 'string' },
            tamano_mb: { bsonType: 'double' }
          }
        },
        estado: { enum: ['disponible', 'prestado', 'mantenimiento'] }
      }
    }
  },
  validationLevel: 'strict',
  validationAction: 'error'
});

use("sistema_biblioteca");

db.createCollection('prestamos', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['id_estudiante', 'id_usuario_registra', 'id_libro', 'fecha_prestamo', 'fecha_limite', 'tipo_accion', 'estado'],
      properties: {
        id_estudiante: { bsonType: 'objectId' },
        id_usuario_registra: { bsonType: 'objectId' },
        id_libro: { bsonType: 'objectId' },
        fecha_prestamo: { bsonType: 'date' },
        fecha_limite: { bsonType: 'date' },
        fecha_devolucion: { bsonType: ['date', 'null'] },
        tipo_accion: { enum: ['lectura_en_linea', 'descarga','En_Fisico'] },
        estado: { enum: ['activo', 'devuelto', 'mora'] },
      }
    }
  },
  validationLevel: 'strict',
  validationAction: 'error'
});

