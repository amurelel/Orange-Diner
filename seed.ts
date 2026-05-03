import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { menuData } from './src/data/menu.js';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase URL or Key not provided in .env');
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log('Seeding products...');
  
  // Get categories map
  const { data: categorias, error: catError } = await supabase.from('categorias').select('id, nombre');
  if (catError) throw catError;
  
  const catMap = categorias.reduce((acc: any, c: any) => {
    acc[c.nombre] = c.id;
    return acc;
  }, {});

  const dbProducts = menuData.map(p => ({
    nombre: p.nombre,
    descripcion: p.descripcion,
    ingredientes: p.ingredientes,
    precio: p.precio,
    imagen_url: p.imagen_url,
    categoria_id: catMap[p.categoria],
    alergenos: p.alergenos,
    disponible: p.disponible
  }));

  const { error } = await supabase.from('productos').insert(dbProducts);
  if (error) {
    console.error('Error seeding products:', error);
  } else {
    console.log('Successfully seeded products!');
  }
}

seed().catch(console.error);
