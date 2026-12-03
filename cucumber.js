'use strict';

require('dotenv/config');

module.exports = {
  default: require('./dist/src/config/cucumber.js').cucumberConfig
};
