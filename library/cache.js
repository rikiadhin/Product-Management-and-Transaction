const { createCache } = require('cache-manager');

const cartCache = createCache({
  store: 'memory',
  max: 1000
});

module.exports = cartCache;
