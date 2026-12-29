# 🍃 Curso Básico de MongoDB NoSQL

Repositorio con ejercicios prácticos de **MongoDB** realizados en **Mac M5 (Apple Silicon / ARM64)** con **Homebrew** y **mongosh**.

## 📋 Contenido

| Archivo | Descripción |
|---|---|
| `01-crud.js` | Ejercicio 1: CRUD completo (Create, Read, Update, Delete) |
| `02-consultas.js` | Ejercicio 2: Consultas básicas y agregación |
| `comandos-mongo.txt` | Referencia completa de comandos |

---

## ✅ Ejercicio 1: CRUD completo

**Objetivo:** dominar las operaciones básicas sobre una colección.

**Comandos practicados:**

~~~javascript
use("tienda");

// CREATE
db.productos.insertMany([
  { nombre: "Laptop", precio: 15000, stock: 10, categoria: "Electrónica" },
  { nombre: "Mouse", precio: 500, stock: 50, categoria: "Electrónica" }
]);

// READ
db.productos.find();
db.productos.find({ categoria: "Electrónica" });
db.productos.find({ precio: { $gt: 1000 } });

// UPDATE
db.productos.updateOne(
  { nombre: "Laptop" },
  { $set: { precio: 14000 } }
);

// DELETE
db.productos.deleteOne({ nombre: "Mesa" });
~~~

**Aprendizaje clave:**
- `insertMany` inserta varios documentos a la vez
- `find()` sin filtro devuelve todos los documentos
- `updateOne` modifica el primer documento que coincide
- `deleteOne` elimina el primer documento que coincide
- Cada documento recibe un `_id` único automáticamente

---

## ✅ Ejercicio 2: Consultas básicas y agregación

**Objetivo:** practicar filtros, proyecciones, ordenamiento y agregación.

**Comandos practicados:**

~~~javascript
// Igualdad
db.productos.find({ categoria: "Electrónica" });

// Comparación
db.productos.find({ precio: { $gt: 1000 } });
db.productos.find({ stock: { $lte: 10 } });
db.productos.find({ precio: { $gte: 500, $lte: 2000 } });

// Operador IN
db.productos.find({ categoria: { $in: ["Electrónica", "Muebles"] } });

// Proyección
db.productos.find({}, { nombre: 1, precio: 1, _id: 0 });

// Ordenar y limitar
db.productos.find().sort({ precio: -1 }).limit(3);

// Conteo
db.productos.countDocuments();
db.productos.countDocuments({ categoria: "Electrónica" });

// Agregación
db.productos.aggregate([
  { $group: { _id: null, promedio: { $avg: "$precio" } } }
]);
~~~

**Aprendizaje clave:**
- `$gt`, `$gte`, `$lt`, `$lte` para comparaciones
- `$in` para buscar dentro de una lista de valores
- La proyección `{ campo: 1 }` incluye, `{ campo: 0 }` excluye
- `sort({ campo: -1 })` ordena descendente
- `aggregate` permite agrupar y calcular métricas como `$avg`

---

## 🧹 Limpieza

~~~javascript
use("tienda");
db.productos.drop();
~~~

---

## ⚠️ Notas importantes (zsh / Mac M5)

- En **zsh interactivo**, el símbolo `#` **no comenta líneas**. Solo funciona dentro de archivos `.js`
- Apple Silicon usa binarios **arm64** nativos
- MongoDB 9.0.9 se instaló con `brew install mongodb-community@9.0`
- El servicio se arranca con `brew services start mongodb-community@9.0`
- El aviso de "Access control is not enabled" es normal en desarrollo local

---

## 🚀 Cómo usar este repositorio

~~~bash
git clone https://github.com/parisollie/MongoAx.git
cd MongoAx

# Ejecutar ejercicios
mongosh < 01-crud.js
mongosh < 02-consultas.js
~~~

---

## 📚 Referencias

- [Documentación oficial de MongoDB](https://www.mongodb.com/docs/)
- [MongoDB Shell (mongosh)](https://www.mongodb.com/docs/mongodb-shell/)
- [Operadores de consulta](https://www.mongodb.com/docs/manual/reference/operator/query/)
- [Aggregation Pipeline](https://www.mongodb.com/docs/manual/core/aggregation-pipeline/)

---

**Autor:** Paul Felix  
**Fecha:** Diciembre 2026
