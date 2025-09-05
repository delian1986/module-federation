const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const path = require('path');

module.exports = {
  mode: 'production',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/userCard/',
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        loader: 'babel-loader',
        exclude: /node_modules/,
        options: {
          presets: ['@babel/preset-react'],
        },
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'userCard',
      filename: 'remoteEntry.js',
      exposes: {
        './UserCard': './src/UserCard',
      },
      shared: {
        react: { 
          singleton: true,
          eager: false,
          requiredVersion: '^18.2.0'
        },
        'react-dom': { 
          singleton: true,
          eager: false,
          requiredVersion: '^18.2.0'
        },
      },
    }),
  ],
};