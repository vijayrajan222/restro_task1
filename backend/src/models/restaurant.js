'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Restaurant extends Model {
    static associate(models) {
      // Define associations here as the platform grows (e.g., MenuItems, Reviews)
    }
  }

  Restaurant.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(120),
        allowNull: false,
        validate: {
          notNull: { msg: 'Restaurant name is required' },
          notEmpty: { msg: 'Restaurant name cannot be empty' },
          len: {
            args: [2, 120],
            msg: 'Restaurant name must be between 2 and 120 characters',
          },
        },
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notNull: { msg: 'Address is required' },
          notEmpty: { msg: 'Address cannot be empty' },
          len: {
            args: [5, 500],
            msg: 'Address must be between 5 and 500 characters',
          },
        },
      },
      contact: {
        type: DataTypes.STRING(30),
        allowNull: false,
        validate: {
          notNull: { msg: 'Contact number is required' },
          notEmpty: { msg: 'Contact number cannot be empty' },
          len: {
            args: [7, 30],
            msg: 'Contact number must be between 7 and 30 characters',
          },
        },
      },
      email: {
        type: DataTypes.STRING(150),
        allowNull: true,
        validate: {
          isEmailOrEmpty(value) {
            if (value !== null && value !== undefined && value !== '') {
              const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
              if (!emailRegex.test(value)) {
                throw new Error('Please provide a valid email address');
              }
            }
          },
        },
      },
      cuisine: {
        type: DataTypes.STRING(80),
        allowNull: true,
        validate: {
          len: {
            args: [0, 80],
            msg: 'Cuisine type must be at most 80 characters',
          },
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      rating: {
        type: DataTypes.DECIMAL(2, 1),
        allowNull: true,
        validate: {
          min: { args: [0], msg: 'Rating cannot be less than 0' },
          max: { args: [5], msg: 'Rating cannot be greater than 5' },
        },
      },
    },
    {
      sequelize,
      modelName: 'Restaurant',
      tableName: 'restaurants',
      underscored: true,
      timestamps: true,
    }
  );

  return Restaurant;
};
