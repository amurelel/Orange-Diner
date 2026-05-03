import fs from 'fs';
import path from 'path';

const csv = fs.readFileSync('menu.csv', 'utf8');
const lines = csv.split('\n').filter(Boolean);
const headers = lines[0].split(',');

const data = lines.slice(1).map(line => {
  const matches = line.match(/(?:\"([^\"]*)\"|([^,]+))/g) || [];
  const values = matches.map(m => m.replace(/^"|"$/g, '').trim());
  
  return {
    id: values[0],
    categoria: values[1],
    nombre: values[2],
    descripcion: values[3],
    ingredientes: values[4],
    precio: parseFloat(values[5]),
    alergenos: values[6] ? values[6].split(',').map(a => a.trim()).filter(a => a !== 'Ninguno') : [],
    disponible: values[7] === 'TRUE',
    imagen_url: `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`
  };
});

data.forEach(item => {
  if (item.categoria === 'Entrantes') item.imagen_url = 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80';
  if (item.categoria === 'Arroces') item.imagen_url = 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80';
  if (item.categoria === 'Carnes') item.imagen_url = 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80';
  if (item.categoria === 'Pescados') item.imagen_url = 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80';
  if (item.categoria === 'Postres') item.imagen_url = 'https://images.unsplash.com/photo-1551024506-0efabc4158c8?auto=format&fit=crop&w=800&q=80';
  if (item.categoria === 'Bebidas') item.imagen_url = 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80';
});

const tsContent = `export interface Product {
  id: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  ingredientes: string;
  precio: number;
  alergenos: string[];
  disponible: boolean;
  imagen_url: string;
}

export const menuData: Product[] = ${JSON.stringify(data, null, 2)};
`;

fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/menu.ts', tsContent);
console.log('src/data/menu.ts created.');
