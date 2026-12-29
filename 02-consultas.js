use("tienda");

print("=== 1. Filtrar por igualdad ===");
db.productos.find({ categoria: "Electrónica" }).forEach(printjson);

print("\n=== 2. Comparación: precio mayor a 1000 ===");
db.productos.find({ precio: { $gt: 1000 } }).forEach(printjson);

print("\n=== 3. Comparación: stock menor o igual a 10 ===");
db.productos.find({ stock: { $lte: 10 } }).forEach(printjson);

print("\n=== 4. Rango: precio entre 500 y 2000 ===");
db.productos.find({ precio: { $gte: 500, $lte: 2000 } }).forEach(printjson);

print("\n=== 5. Operador IN ===");
db.productos.find({ categoria: { $in: ["Electrónica", "Muebles"] } }).forEach(printjson);

print("\n=== 6. Proyección: solo nombre y precio ===");
db.productos.find({}, { nombre: 1, precio: 1, _id: 0 }).forEach(printjson);

print("\n=== 7. Ordenar por precio descendente ===");
db.productos.find().sort({ precio: -1 }).forEach(printjson);

print("\n=== 8. Límite: top 3 más caros ===");
db.productos.find().sort({ precio: -1 }).limit(3).forEach(printjson);

print("\n=== 9. Conteo ===");
print("Total de productos: " + db.productos.countDocuments());
print("Productos de Electrónica: " + db.productos.countDocuments({ categoria: "Electrónica" }));

print("\n=== 10. Agregación: promedio de precios ===");
db.productos.aggregate([
  { $group: { _id: null, promedio: { $avg: "$precio" } } }
]).forEach(printjson);
