// Adapted from the supplied query documentation for mongosh scripts.
printjson(db.adminCommand({listDatabases: 1, nameOnly: true}));
db = db.getSiblingDB("ecommerce_db");
print(db.getName());
printjson(db.getCollectionNames());
