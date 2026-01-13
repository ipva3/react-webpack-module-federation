const path = require("path");
const webpack = require('webpack');

const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');

const DIST_DIR = path.resolve(__dirname, "dist");

/** @type {import('webpack').Configuration & { devServer: import('webpack-dev-server').Configuration}} */
module.exports = {
  mode: 'development',
  entry: './src/index.ts',
  devtool: 'inline-source-map',
  target: 'web',
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'provider',
      exposes: {
        '.': './src/index.ts',
        './Button': './src/Button.tsx',
      },
      shared: {
        react: { singleton: true, eager: true },
        'shared-package': { singleton: true, eager: true }
      }
    }),
    new webpack.HotModuleReplacementPlugin()
  ],
  output: {
    filename: '[name].bundle.js',
    path: DIST_DIR,
    publicPath: 'http://localhost:3001/'
  },
  devServer: {
    port: 3001,
    hot: true,
    allowedHosts: 'all',
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  }
}
