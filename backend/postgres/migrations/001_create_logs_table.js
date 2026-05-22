exports.up = async (knex) =>
  knex.schema.createTable('logs', (table) => {
    table.increments('id').primary();
    table.string('level').notNullable();
    table.string('message').notNullable();
    table.jsonb('meta');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });

exports.down = async (knex) => knex.schema.dropTableIfExists('logs');
