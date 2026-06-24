use("sistema_biblioteca");

db.estudiantes.insertMany([
  {
    carnet: "2026-ING-001",
    nombre_completo: "Ana Beatriz Gómez",
    correo: "ana.gomez@alumno.edu.sv",
    telefono: "7123-4567",
    carrera: "Ingeniería Industrial",
    activo: true
  }, 
  {
    carnet: "2026-ARQ-008",
    nombre_completo: "Luis Roberto Peña",
    correo: "luis.pena@alumno.edu.sv",
    telefono: "2233-4455",
    carrera: "Arquitectura",
    activo: true
  },
  {
    carnet: "2026-PSI-012",
    nombre_completo: "Gabriela Alejandra Rivas",
    correo: "gabriela.rivas@alumno.edu.sv",
    telefono: "7541-9685",
    carrera: "Licenciatura en Psicología",
    activo: false
  },
  {
    carnet: "2026-DER-034",
    nombre_completo: "Diego Alejandro Castaneda",
    correo: "diego.castaneda@alumno.edu.sv",
    telefono: "6011-2233",
    carrera: "Licenciatura en Ciencias Jurídicas",
    activo: true
  },
  {
    carnet: "2026-ADM-115",
    nombre_completo: "Sofía Valeria Henríquez",
    correo: "sofia.henriquez@alumno.edu.sv",
    telefono: "7988-7766",
    carrera: "Licenciatura en Administración de Empresas",
    activo: true
  }
]);


use("sistema_biblioteca");

db.usuarios.insertMany([
  {
    nombre_completo: "Carlos Alberto Torres",
    correo: "carlos.torres@biblioteca.com",
    password: "$2b$10$eFzR3Mv18H2vP9Z7xXyYue7k9...", // Simulación de contraseña encriptada
    rol: "Administrador",
    estado: "activo",
    fecha_registro: new Date("2026-01-15T08:30:00Z")
  },
  {
    nombre_completo: "Elena María Mendoza",
    correo: "elena.mendoza@biblioteca.com",
    password: "$2b$10$9KxF4jL32M1vQ8W7xZzFue8m2...",
    rol: "Personal",
    estado: "activo",
    fecha_registro: new Date("2026-02-10T09:15:00Z")
  },
  {
    nombre_completo: "Jorge Luis Ramírez",
    correo: "jorge.ramirez@gmail.com",
    password: "$2b$10$7JzG5hK43N2wR9V8wAayGve9n3...",
    rol: "Usuario",
    estado: "activo",
    fecha_registro: new Date("2026-03-22T14:45:00Z")
  },
  {
    nombre_completo: "Claudia Patricia Flores",
    correo: "claudia.flores@biblioteca.com",
    password: "$2b$10$5HxF6jI54O3xS0U9bBbzHwe0o4...",
    rol: "Personal",
    estado: "desactivo",
    fecha_registro: new Date("2026-04-05T11:00:00Z")
  },
  {
    nombre_completo: "Mauricio Alexander Rivera",
    correo: "mauricio.rivera@outlook.com",
    password: "$2b$10$3JvK7lL65P4yT1R0cCcxIxe1p5...",
    rol: "Usuario",
    estado: "activo",
    fecha_registro: new Date("2026-06-18T10:20:00Z")
  }
]);

use("sistema_biblioteca");

db.categorias.insertMany([
  {
    _id: ObjectId("660000000000000000000001"),
    nombre: "Literatura Latinoamericana",
    descripcion: "Obras literarias escritas por autores de América Latina."
  },
  {
    _id: ObjectId("660000000000000000000002"),
    nombre: "Matemáticas",
    descripcion: "Libros de texto sobre cálculo, álgebra, geometría y ciencias exactas."
  },
  {
    _id: ObjectId("660000000000000000000003"),
    nombre: "Informática",
    descripcion: "Material sobre programación, desarrollo de software y bases de datos."
  },
  {
    _id: ObjectId("660000000000000000000004"),
    nombre: "Literatura Clásica",
    descripcion: "Grandes obras maestras de la literatura universal histórica."
  },
  {
    _id: ObjectId("660000000000000000000005"),
    nombre: "Medicina",
    descripcion: "Tratados, manuales y guías sobre salud, anatomía y fisiología."
  }
]);

use("sistema_biblioteca");

db.libros.insertMany([
  {
    codigo: "LIB-001",
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    editorial: "Editorial Sudamericana",
    anio_publicacion: NumberInt(1967),
    categoria_referencia: {
      id_categoria: ObjectId("660000000000000000000001"),
      nombre: "Literatura Latinoamericana"
    },
    archivo: {
      url_archivo: "https://biblioteca.edu.sv/archivos/cien-anos-soledad.pdf",
      tamano_mb: Double(4.5)
    },
    estado: "disponible"
  },
  {
    codigo: "LIB-002",
    titulo: "Cálculo de una Variable",
    autor: "James Stewart",
    editorial: "Cengage Learning",
    anio_publicacion: NumberInt(2015),
    categoria_referencia: {
      id_categoria: ObjectId("660000000000000000000002"),
      nombre: "Matemáticas"
    },
    archivo: {
      url_archivo: "https://biblioteca.edu.sv/archivos/calculo-stewart-7va.pdf",
      tamano_mb: Double(32.4)
    },
    estado: "prestado"
  },
  {
    codigo: "LIB-003",
    titulo: "Introducción a la Programación con Python",
    autor: "Andrés Marzal",
    editorial: "Universitat Jaume I",
    anio_publicacion: NumberInt(2021),
    categoria_referencia: {
      id_categoria: ObjectId("660000000000000000000003"),
      nombre: "Informática"
    },
    archivo: {
      url_archivo: "https://biblioteca.edu.sv/archivos/python-marzal.pdf",
      tamano_mb: Double(12.8)
    },
    estado: "disponible"
  },
  {
    codigo: "LIB-004",
    titulo: "Don Quijote de la Mancha",
    autor: "Miguel de Cervantes",
    editorial: "Real Academia Española",
    anio_publicacion: NumberInt(2004),
    categoria_referencia: {
      id_categoria: ObjectId("660000000000000000000004"),
      nombre: "Literatura Clásica"
    },
    archivo: {
      url_archivo: "https://biblioteca.edu.sv/archivos/don-quijote-rae.pdf",
      tamano_mb: Double(8.2)
    },
    estado: "mantenimiento"
  },
  {
    codigo: "LIB-005",
    titulo: "Principios de Anatomía y Fisiología",
    autor: "Gerard J. Tortora",
    editorial: "Editorial Médica Panamericana",
    anio_publicacion: NumberInt(2018),
    categoria_referencia: {
      id_categoria: ObjectId("660000000000000000000005"),
      nombre: "Medicina"
    },
    archivo: {
      url_archivo: "https://biblioteca.edu.sv/archivos/anatomia-tortora-15ed.pdf",
      tamano_mb: Double(54.0)
    },
    estado: "disponible"
  }
]);

use("sistema_biblioteca");

db.prestamos.insertMany([
  {
    id_estudiante: ObjectId("661000000000000000000001"),
    id_usuario_registra: ObjectId("662000000000000000000002"),
    id_libro: ObjectId("663000000000000000000001"),
    fecha_prestamo: new Date("2026-06-01T09:00:00Z"),
    fecha_limite: new Date("2026-06-15T18:00:00Z"),
    fecha_devolucion: null,
    tipo_accion: "En_Fisico",
    estado: "activo"
  },
  {
    id_estudiante: ObjectId("661000000000000000000002"),
    id_usuario_registra: ObjectId("662000000000000000000002"),
    id_libro: ObjectId("663000000000000000000002"),
    fecha_prestamo: new Date("2026-05-10T14:30:00Z"),
    fecha_limite: new Date("2026-05-24T18:00:00Z"),
    fecha_devolucion: new Date("2026-05-20T11:15:00Z"),
    tipo_accion: "lectura_en_linea",
    estado: "devuelto"
  },
  {
    id_estudiante: ObjectId("661000000000000000000003"),
    id_usuario_registra: ObjectId("662000000000000000000004"),
    id_libro: ObjectId("663000000000000000000005"),
    fecha_prestamo: new Date("2026-04-01T08:15:00Z"),
    fecha_limite: new Date("2026-04-15T18:00:00Z"),
    fecha_devolucion: null,
    tipo_accion: "En_Fisico",
    estado: "mora"
  },
  {
    id_estudiante: ObjectId("661000000000000000000004"),
    id_usuario_registra: ObjectId("662000000000000000000001"),
    id_libro: ObjectId("663000000000000000000003"),
    fecha_prestamo: new Date("2026-06-18T16:00:00Z"),
    fecha_limite: new Date("2026-07-02T18:00:00Z"),
    tipo_accion: "descarga",
    estado: "activo"
  },
  {
    id_estudiante: ObjectId("661000000000000000000005"),
    id_usuario_registra: ObjectId("662000000000000000000004"),
    id_libro: ObjectId("663000000000000000000004"),
    fecha_prestamo: new Date("2026-05-01T10:45:00Z"),
    fecha_limite: new Date("2026-05-15T18:00:00Z"),
    fecha_devolucion: new Date("2026-05-14T15:30:00Z"),
    tipo_accion: "En_Fisico",
    estado: "devuelto"
  }
]);

