export const academyContact = {
  email: 'pizzahubsignature@gmail.com', phone: '+880 1974-378067', phoneHref: 'tel:+8801974378067',
  address: 'Classic Autos Building, 2nd Floor, Mirboxtula, Nayasarak, Sylhet 3100',
};
export const academySchedule = { months: 1, classes: 12, practical: 10, theory: 2, classHours: 2, batches: 4, batchSize: 6, start: '11:00 AM', end: '9:00 PM', recipesMin: 12, recipesMax: 15 };
export const courseBenefits = ['12–15 authentic and genuine recipes', 'Introduction to kitchen equipment', 'Essential cooking techniques', 'Food plating and garnishing', 'Multi-cuisine food knowledge', 'Professional knife skills'];
export const careerSupport = ['Chef job interview preparation', 'CV preparation', 'Professional grooming', 'Overseas chef job preparation'];
export const commonOrientation = ['Food hygiene & personal hygiene', 'Occupational health & safety', 'Food safety standards & quality control', 'HACCP principles & practices', 'Food contamination & cross contamination', 'Cleaning & sanitization procedures', 'Kitchen rules, discipline & uniform standards', 'Teamwork & professional kitchen communication'];
export const courseCatalog = [
  { id: 'japanese-cuisine', name: 'Japanese Cuisine (Sushi)', image: '/site-assets/886151222f99742b.jpg', fee: 20000, description: 'Classic sushi rolls, nigiri, sashimi, and professional sushi techniques.',
    groups: [
      { title: 'Classic Sushi Rolls', items: ['Chicken Maki Roll', 'Shrimp Tempura Roll', 'Fried Maki Roll', 'Vegetable Maki Roll', 'Temaki Sushi (Hand Roll)'] },
      { title: 'Nigiri Sushi', items: ['Salmon Nigiri', 'Prawn Nigiri', 'Avocado Nigiri'] },
      { title: 'Traditional Sushi', items: ['Chicken Sushi', 'Prawn Sushi', 'Uramaki Sushi'] },
      { title: 'Japanese Specialty', items: ['Sashimi'] },
      { title: 'Professional Sushi Skills', items: ['Sushi rice preparation', 'Sushi vinegar seasoning', 'Nori sheet handling', 'Rolling techniques (Maki & Uramaki)', 'Sushi knife skills', 'Plating & presentation', 'Food safety & hygiene'] },
    ], orientation: ['Sushi hygiene & food safety', 'Sushi rice preparation basics', 'Nori sheet & sushi mat handling', 'Sushi knife safety', 'Raw fish & seafood handling basics'] },
  { id: 'continental-cuisine', name: 'Continental Cuisine', image: '/site-assets/7c66f053006b19ae.jpg', fee: 20000, description: 'Steaks, European mains, restaurant sides, salads, and comforting soups.',
    groups: [
      { title: 'Main Course', items: ['T-Bone Steak', 'Chicken Cordon Bleu', 'Grilled Chicken Breast'] },
      { title: 'Side Dishes', items: ['Sautéed Vegetables', 'Mashed Potato'] },
      { title: 'Appetizers', items: ['Deep Fried Calamari', 'Fish & Chips', 'French Fries', 'Buffalo Chicken Wings'] },
      { title: 'Salads', items: ['Caesar Salad'] },
      { title: 'Soups', items: ['Cream of Mushroom Soup', 'Cream of Chicken Soup'] },
    ], orientation: ['Grill & pan safety', 'Meat handling & storage', 'Sauce & soup preparation basics', 'Steak cooking temperatures', 'Plating & presentation basics'] },
  { id: 'classic-italian-pizza', name: 'Classic Italian Pizza', image: '/site-assets/c46df7bf8e9cbc38.jpg', fee: 20000, description: 'Authentic pizza, handmade dough, Italian pasta, mains, and appetizers.',
    groups: [
      { title: 'Classic Italian Pizza — Our Specialty', items: ['Pizza Margherita', 'Pizza Marinara', 'Meat Lover Pizza', 'Quattro Formaggi Pizza', 'Pepperoni Pizza', 'Authentic pizza dough preparation', 'Traditional pizza sauce', 'Cheese selection', 'Dough fermentation techniques'] },
      { title: 'Italian Pasta', items: ['Fettuccine Alfredo', "Penne all’Arrabbiata", 'Spaghetti Aglio e Olio'] },
      { title: 'Italian Main Course', items: ['Chicken Cacciatore'] },
      { title: 'Italian Appetizers', items: ['Bruschetta', 'Arancini', 'Bruschetta with Grana Padano'] },
      { title: 'Italian Soup', items: ['Minestrone Soup'] },
    ], orientation: ['Pizza oven safety', 'Pizza dough handling & fermentation', 'Fresh pasta handling', 'Italian herbs & ingredients basics', 'Pizza & pasta kitchen workflow'] },
  { id: 'bakery-pastry', name: 'Baking & Pastry', image: '/site-assets/23474fee00361df2.jpg', fee: 15000, description: 'Cakes, cookies, breads, croissants, and beautifully finished desserts.',
    groups: [
      { title: 'Brownies & Cakes', items: ['Brownie', 'Red Velvet Cake', 'Fruit Toast', 'Burger Bun'] },
      { title: 'Specialty Items', items: ['Tiramisu', 'Birthday Cake'] },
      { title: 'Cookies & Swiss Roll', items: ['Salted Cookies', 'Pound Cake', 'Swiss Roll'] },
      { title: 'Donuts & Muffins', items: ['Donut', 'Muffin'] },
      { title: 'Bread', items: ['White Bread', 'Croissant'] },
    ], orientation: ['Bakery equipment safety', 'Baking tools & measuring techniques', 'Ingredients & their functions', 'Oven safety & temperature control', 'Dough & batter handling basics'] },
] as const;
export const formatCourseFee = (fee: number) => `৳${fee.toLocaleString('en-US')}`;
