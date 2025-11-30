const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'https://cricapi.com', // CricAPI base URL
      changeOrigin: true,
      pathRewrite: {
        '^/api': '', // Removes "/api" prefix when sending the request
      },
    })
  );
};
