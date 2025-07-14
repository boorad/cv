const webpack = require('webpack');

module.exports = {
  babel: {
    plugins: [
      ['react-native-unistyles/plugin', { root: 'src' }]
    ]
  },
  webpack: {
    configure: (webpackConfig) => {
      // Allow importing from outside of src/ directory
      const scopePluginIndex = webpackConfig.resolve.plugins.findIndex(
        ({ constructor }) => constructor && constructor.name === 'ModuleScopePlugin'
      );
      if (scopePluginIndex !== -1) {
        webpackConfig.resolve.plugins.splice(scopePluginIndex, 1);
      }

      // Define __DEV__ for react-native-unistyles
      webpackConfig.plugins.push(
        new webpack.DefinePlugin({ __DEV__: process.env.NODE_ENV !== 'production' })
      );

      return webpackConfig;
    },
  },
};
