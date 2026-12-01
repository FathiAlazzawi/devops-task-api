// Reads configuration from environment variables with safe defaults.
// Accepting `env` as a parameter lets tests pass their own values.
function loadConfig(env = process.env) {
  return {
    port: parseInt(env.PORT, 10) || 3000,
    appEnv: env.APP_ENV || 'development',
    appVersion: env.APP_VERSION || '0.1.0',
  };
}

module.exports = { loadConfig };