'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert(
      'restaurants',
      [
        {
          name: 'Saffron Courtyard',
          address: '42 MG Road, Indiranagar, Bengaluru, KA 560038',
          contact: '+91 80 4123 7890',
          email: 'hello@saffroncourtyard.in',
          cuisine: 'Indian',
          description: 'Contemporary North & South Indian dining with wood-fired breads and coastal curries.',
          rating: 4.6,
          created_at: now,
          updated_at: now,
        },
        {
          name: 'Trattoria Verona',
          address: '118 Church Street, Shanthala Nagar, Bengaluru, KA 560001',
          contact: '+91 80 4567 2345',
          email: 'reservations@trattoriaverona.com',
          cuisine: 'Italian',
          description: 'Hand-rolled pasta, Neapolitan sourdough pizzas, and espresso desserts.',
          rating: 4.5,
          created_at: now,
          updated_at: now,
        },
        {
          name: 'Kuro Ramen Bar',
          address: '17 Lavelle Road, Ashok Nagar, Bengaluru, KA 560001',
          contact: '+91 80 4890 1122',
          email: 'info@kuroramen.jp',
          cuisine: 'Japanese',
          description: 'Slow-simmered tonkotsu broths, gyoza, and seasonal small plates.',
          rating: 4.7,
          created_at: now,
          updated_at: now,
        },
        {
          name: 'Mesa Verde Kitchen',
          address: '9 12th Main Road, HAL 2nd Stage, Bengaluru, KA 560038',
          contact: '+91 80 4321 6677',
          email: 'table@mesaverde.co',
          cuisine: 'Mexican',
          description: 'Char-grilled tacos, house salsas, and bright citrus-forward bowls.',
          rating: 4.4,
          created_at: now,
          updated_at: now,
        },
        {
          name: 'Olive & Hearth',
          address: '74 Koramangala 4th Block, Bengaluru, KA 560034',
          contact: '+91 80 4012 9988',
          email: 'contact@oliveandhearth.com',
          cuisine: 'Mediterranean',
          description: 'Fresh mezze platters, hearth-roasted vegetables, and artisan flatbreads.',
          rating: 4.3,
          created_at: now,
          updated_at: now,
        },
      ],
      {}
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('restaurants', null, {});
  },
};
