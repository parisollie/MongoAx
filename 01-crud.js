// ===== CONECTAR A LA BASE DE DATOS =====
use("tienda");

// Limpiar colección para empezar de cero
db.productos.drop();

// ===== CREATE =====
db.productos.insertMany([
  { nombre: "Laptop", precio: 15000, stock: 10, categoria: "Electrónica" },
  { nombre: "Mouse", precio: 500, stock: 50, categoria: "Electrónica" },
  { nombre: "Teclado", precio: 800, stock: 30, categoria: "Electrónica" },
  { nombre: "Silla", precio: 2500, stock: 5, categoria: "Muebles" },
  { nombre: "Mesa", precio: 4000, stock: 3, categoria: "Muebles" }
]);

// ===== READ =====
print("=== Todos los productos ===");
db.productos.find().forEach(printjson);

print("\n=== Productos de Electrónica ===");
db.productos.find({ categoria: "Electrónica" }).forEach(printjson);

print("\n=== Productos con precio > 1000 ===");
db.productos.find({ precio: { $gt: 1000 } }).forEach(printjson);

// ===== UPDATE =====
db.productos.updateOne(
  { nombre: "Laptop" },
  { $set: { precio: 14000 } }
);
print("\n=== Laptop actualizada ===");
db.productos.find({ nombre: "Laptop" }).forEach(printjson);

// ===== DELETE =====
db.productos.deleteOne({ nombre: "Mesa" });
print("\n=== Productos después de eliminar Mesa ===");
db.productos.find().forEach(printjson);
