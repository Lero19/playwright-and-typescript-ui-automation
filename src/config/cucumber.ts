import 'dotenv/config';

export const cucumberConfig = {
  paths: ['features/**/*.feature'],
  require: ['dist/src/**/*.js', 'dist/features/**/*.steps.js'],
  format: [
    'progress',
    ['allure-cucumberjs/reporter', 'logs/allure-cucumberjs-reporter.log']
  ],
  parallel: Number(process.env.CUCUMBER_PARALLEL ?? 1),
  worldParameters: {
    baseUrl: process.env.BASE_URL ?? 'https://demowebshop.tricentis.com'
  }
};
