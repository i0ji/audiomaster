const path = require('path');
const { defineConfig } = require('webpack');

module.exports = defineConfig({
  entry: './src/index.html',
  output: {
    filename: '[contenthash].js',
    htmlFilename: 'index.html',
    cssFilename: 'style.css',
    assetModuleFilename: 'assets/[name].[contenthash][ext]',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
    copy: [{ from: 'src/img', to: 'img' }],
  },
  experiments: { html: true, css: true },
  module: {
    rules: [
      {
        test: /\.s[ac]ss$/i,
        use: ['sass-loader'],
        type: 'css/auto',
      },
      {
        test: /\.(woff2?|ttf|eot|svg)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'assets/fonts/[name].[contenthash][ext]',
        },
      },
    ],
  },
  devServer: {
    static: { directory: path.join(__dirname, 'src') },
    open: true,
    compress: true,
    port: 9000,
  },
});
