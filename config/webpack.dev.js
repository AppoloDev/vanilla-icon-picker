const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const path = require("path");

module.exports = {
    mode: 'development',

    cache: false,

    entry: {
        'dist/icon-picker.min': path.resolve('./src/js/IconPicker.js'),
        'dist/themes/bootstrap-5.min': path.resolve('./src/scss/themes/icon-picker.bootstrap-5.scss'),
        'dist/themes/default.min': path.resolve('./src/scss/themes/icon-picker.default.scss'),
    },

    output: {
        filename: '[name].js',
        publicPath: '/',
        library: {
            type: 'umd',
            name: 'IconPicker',
            export: 'default',
            umdNamedDefine: true
        }
    },

    devServer: {
        static: '.',
        hot: false
    },

    module: {
        rules: [
            {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                    'sass-loader'
                ]
            }
        ]
    },

    plugins: [
        new MiniCssExtractPlugin({
            filename: '[name].css'
        })
    ]
};
