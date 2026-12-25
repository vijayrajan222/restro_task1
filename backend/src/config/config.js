require('dotenv').config();

const sslConfig =
  process.env.DB_SSL === 'true'
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      }
    : {};

const baseConfig = {
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'restro_db',
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 5432,
  dialect: 'postgres',
  dialectOptions: sslConfig,
};

module.exports = {
  development: process.env.DATABASE_URL
    ? {
        use_env_variable: 'DATABASE_URL',
        dialect: 'postgres',
        dialectOptions: sslConfig,
        logging: false,
      }
    : {
        ...baseConfig,
        logging: false,
      },
  test: {
    ...baseConfig,
    database: process.env.DB_TEST_NAME || 'restro_test_db',
    logging: false,
  },
  production: process.env.DATABASE_URL
    ? {
        use_env_variable: 'DATABASE_URL',
        dialect: 'postgres',
        dialectOptions:
          process.env.DB_SSL === 'false'
            ? {}
            : {
                ssl: {
                  require: true,
                  rejectUnauthorized: false,
                },
              },
        logging: false,
        pool: {
          max: 10,
          min: 2,
          acquire: 30000,
          idle: 10000,
        },
      }
    : {
        ...baseConfig,
        logging: false,
        pool: {
          max: 10,
          min: 2,
          acquire: 30000,
          idle: 10000,
        },
      },
};
