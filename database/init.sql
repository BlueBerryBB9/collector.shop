CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(40) NOT NULL,
  label VARCHAR(80) NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  icon VARCHAR(8) NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(180) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'buyer'
);

INSERT INTO products (name, category, label, price, icon, description) VALUES
('Polaroid Land Camera', 'tech', 'Tech retro', 145, '◉', 'Un appareil instantane iconique pour les images qui restent.'),
('Walkman WM-2', 'tech', 'Tech retro', 89, '▣', 'Le lecteur nomade qui a donne un visage au son des annees 80.'),
('Vase Memphis 1984', 'design', 'Design', 120, '◒', 'Une piece graphique inspiree du mouvement Memphis.'),
('Figurine Astro Boy', 'pop', 'Pop culture', 75, '✦', 'Une figurine culte pour les collectionneurs de science-fiction.'),
('Game Boy Pocket', 'tech', 'Tech retro', 110, '▤', 'La console compacte qui tient dans toutes les poches.'),
('Lampe Mushroom', 'design', 'Design', 64, '◓', 'Une lampe douce aux lignes rondes pour un bureau singulier.')
ON CONFLICT DO NOTHING;

INSERT INTO users (email, password, role) VALUES
('demo@collector.shop', 'demo', 'buyer')
ON CONFLICT (email) DO NOTHING;
