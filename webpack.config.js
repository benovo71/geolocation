// webpack.config.js
import path from "path";
import { fileURLToPath } from "url";
import HtmlWebpackPlugin from "html-webpack-plugin";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default (env, argv) => {
  const isProduction = argv.mode === "production";

  return {
    // Точка входа
    entry: "./src/index.js",

    // Выходная папка и имя файла
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: isProduction ? "bundle.[contenthash:8].js" : "bundle.js",
      clean: true, // Очищать dist перед сборкой
      assetModuleFilename: "assets/[name].[hash:8][ext]",
    },

    // Режим сборки
    mode: isProduction ? "production" : "development",

    // Source maps для отладки
    devtool: isProduction ? "source-map" : "eval-source-map",

    // Локальный сервер для разработки
    devServer: {
      static: {
        directory: path.join(__dirname, "dist"),
      },
      port: 8080,
      hot: true, // Hot Module Replacement
      open: true, // Открыть браузер автоматически
      historyApiFallback: true,
    },

    // Модули и правила обработки файлов
    module: {
      rules: [
        // SCSS → CSS
        {
          test: /\.s[ac]ss$/i,
          use: ["style-loader", "css-loader", "sass-loader"],
        },

        // Обычные CSS
        {
          test: /\.css$/i,
          use: ["style-loader", "css-loader"],
        },

        // Изображения (иконки, фото)
        {
          test: /\.(png|jpe?g|gif|svg|webp)$/i,
          type: "asset/resource",
          generator: {
            filename: "img/[name].[hash:8][ext]",
          },
        },

        // Шрифты
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: "asset/resource",
          generator: {
            filename: "fonts/[name].[hash:8][ext]",
          },
        },
      ],
    },

    // Плагины
    plugins: [
      // Генерация index.html с подключённым bundle.js
      new HtmlWebpackPlugin({
        template: "./src/index.html",
        filename: "index.html",
        minify: isProduction
          ? {
              collapseWhitespace: true,
              removeComments: true,
              removeRedundantAttributes: true,
              useShortDoctype: true,
            }
          : false,
      }),
    ],

    // Разрешённые расширения для импортов
    resolve: {
      extensions: [".js", ".json"],
    },

    // Оптимизация для production
    optimization: {
      minimize: isProduction,
    },
  };
};
