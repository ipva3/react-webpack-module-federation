const path = require("path");

const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

const DIST_DIR = path.resolve(__dirname, "dist");

/** @type {import('webpack').Configuration & { devServer: import('webpack-dev-server').Configuration}} */
module.exports = {
  mode: 'development',
  entry: './src/index.tsx',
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
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      inject: true,
      minify: false
    }),
    new ModuleFederationPlugin({
      name: 'consumer',
      remotes: {
        provider: 'provider@http://localhost:3001/mf-manifest.json'
      },
      shared: {
        react: { singleton: true, eager: true },
        'shared-package': { singleton: true, eager: true }
      }
    })
  ],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
  },
  output: {
    filename: '[name].bundle.js',
    path: DIST_DIR,
    publicPath: 'http://localhost:3000/'
  },
  devServer: {
    port: 3000,
    allowedHosts: 'all',
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  }
}
