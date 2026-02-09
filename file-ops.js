// file-ops.js
const fs = require('fs');

// Créer le fichier welcome.txt avec "Hello Node"
fs.writeFileSync('welcome.txt', 'Hello Node', 'utf8');
console.log('welcome.txt créé avec succès.');

// Lire le fichier et afficher son contenu
const data = fs.readFileSync('welcome.txt', 'utf8');
console.log('Contenu du fichier :', data);
