exports.up = function(knex) {
  return knex.schema
    .createTable('users', function(table) {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('linkedin_id').unique().notNullable();
      table.string('email').unique().notNullable();
      table.string('first_name');
      table.string('last_name');
      table.string('display_name');
      table.string('profile_visibility').defaultTo('private');
      table.enum('status', ['requested', 'approved', 'active', 'deactivated']).defaultTo('requested');
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.timestamp('updated_at').defaultTo(knex.fn.now());
      table.timestamp('last_login');
    })
    .createTable('friend_nominations', function(table) {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('nominated_by').notNullable().references('users.id');
      table.string('friend_name').notNullable();
      table.string('friend_email');
      table.string('friend_linkedin_profile');
      table.string('nomination_message');
      table.enum('status', ['pending', 'approved', 'rejected']).defaultTo('pending');
      table.uuid('approved_by').references('users.id');
      table.timestamp('approved_at');
      table.text('rejection_reason');
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.timestamp('updated_at').defaultTo(knex.fn.now());
    })
    .createTable('friend_users', function(table) {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('user_id').notNullable().references('users.id');
      table.uuid('friend_id').notNullable().references('friend_nominations.id');
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.unique(['user_id', 'friend_id']);
    })
    .createTable('activities', function(table) {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('title').notNullable();
      table.text('description');
      table.timestamp('start_time').notNullable();
      table.timestamp('end_time');
      table.string('location');
      table.boolean('is_public').defaultTo(false);
      table.uuid('created_by').notNullable().references('users.id');
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.timestamp('updated_at').defaultTo(knex.fn.now());
    })
    .createTable('activity_attendees', function(table) {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('activity_id').notNullable().references('activities.id');
      table.uuid('user_id').notNullable().references('users.id');
      table.enum('response', ['attending', 'maybe', 'not_attending']).defaultTo('attending');
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.unique(['activity_id', 'user_id']);
    })
    .createTable('content', function(table) {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('user_id').notNullable().references('users.id');
      table.string('type').notNullable();
      table.string('title').notNullable();
      table.text('body');
      table.jsonb('metadata');
      table.boolean('is_published').defaultTo(false);
      table.boolean('is_public').defaultTo(false);
      table.uuid('approved_by').references('users.id');
      table.timestamp('approved_at');
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.timestamp('updated_at').defaultTo(knex.fn.now());
    })
    .createTable('moderation_logs', function(table) {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('admin_id').notNullable().references('users.id');
      table.string('action_type').notNullable();
      table.string('target_type').notNullable();
      table.uuid('target_id');
      table.text('reason');
      table.jsonb('details');
      table.timestamp('created_at').defaultTo(knex.fn.now());
    });
};

exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('moderation_logs')
    .dropTableIfExists('content')
    .dropTableIfExists('activity_attendees')
    .dropTableIfExists('activities')
    .dropTableIfExists('friend_users')
    .dropTableIfExists('friend_nominations')
    .dropTableIfExists('users');
};
