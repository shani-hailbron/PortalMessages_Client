const HtmlWebPackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const { EnvironmentPlugin } = require("webpack");
const path = require('path');
const { Agent } = require("http");
const { getEnvVariables } = require('./env.config');

const deps = require("./package.json").dependencies;
module.exports = ({ sviva }) => {

  const PORT = 8525;

  const envVriables = {
    local: {
      mode: 'development',
      output: {
        publicPath: `http://localhost:${PORT}/`,
        clean: true,
      },
      devtool: 'eval-source-map',
      sviva: 'dev-'
    },

    dev: {
      mode: 'production',
      output: {
        path: path.resolve(__dirname, 'build'),
        filename: "[name].[contenthash].js",
        clean: true,
      },
      devtool: 'source-map',
      sviva: 'dev-'
    },

    test: {
      mode: 'production',
      output: {
        path: path.resolve(__dirname, 'build'),
        filename: "[name].[contenthash].js",
        clean: true,
      },
      devtool: 'source-map',
      sviva: 'test-'
    },
    lrn: {
      mode: 'production',
      output: {
        path: path.resolve(__dirname, 'build'),
        filename: "[name].[contenthash].js",
        clean: true,
      },
      devtool: 'source-map',
      sviva: 'lrn-'
    },

    prod: {
      mode: 'production',
      output: {
        path: path.resolve(__dirname, 'build'),
        filename: "[name].[contenthash].js",
        clean: true,
      },
      devtool: 'false', //'none'
      sviva: ''
    }

  }

  const config = {

    output: envVriables[sviva].output,
    devtool: 'source-map',
    resolve: {
      extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
    },

    devServer: {
      port: PORT,
      historyApiFallback: true,
      proxy: {
        '/api': {
          target: 'http://localhost:29165',
          agent: new Agent({
            maxSockets: 100,
            keepAlive: true,
            maxFreeSockets: 10,
            keepAliveMsecs: 100000,
            timeout: 6000000,
            keepAliveTimout: 90000
          }),
          onProxyRes: (proxyRes) => {
            var key = 'www-authenticate';
            proxyRes.headers[key] = proxyRes.headers[key] && proxyRes.headers[key].split(',');
          }
        }
      }

    },

    module: {
      rules: [
        {
          test: /\.m?js/,
          type: "javascript/auto",
          resolve: {
            fullySpecified: false,
          },
        },
        {
          test: /\.(css|s[ac]ss)$/i,
          use: ["style-loader",
            {
              loader: "css-loader",
              options: {
                modules: {
                  auto: true,
                  localIdentName: '[name]__[local]--[hash:base64:5]'
                }
              }
            },
            // {
            //   loader: 'string-replace-loader',
            //   options: {
            //     search: 'dev-repository01',
            //     replace: `${envVriables[sviva].sviva}repository01`,
            //     flags: 'g'
            //   }
            // },
            "postcss-loader"],
        },
        {
          test: /\.(png|jpg|jpeg|gif|pdf)$/i,
          type: 'asset/resource',
        },
        {
          test: /\.svg$/i,
          type: 'asset',
          resourceQuery: /url/, // *.svg?url
        },
        {
          test: /\.svg$/i,
          issuer: /\.[jt]sx?$/, // ensures that SVGR will only apply if the SVG is imported from a js or a ts file
          resourceQuery: { not: [/url/] }, // exclude react component if *.svg?url
          use: ['@svgr/webpack'],
        },
        {
          test: /\.(json)$/,
          type: 'json',
        },
        {
          test: /\.(ttf|otf)$/,
          include: path.resolve(__dirname, 'src/assets/font-pdf'),
          use: [{
            loader: 'file-loader', options: {
              name: '[name].[ext]',
              outputPath: 'font-pdf/',
            },
          },],
        },
        {
          test: /\.(ts|tsx|js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
          },
        },
      ],
    },

    plugins: [
      new ModuleFederationPlugin({
        name: "PortalChadashotAndIdkunim_Client",//name as it will shown in host's remotes array
        filename: "remoteEntry.js",
        exposes: {

        },
        shared: {
          ...deps,
          react: {
            singleton: true,
            requiredVersion: deps.react,
          },
          "react-dom": {
            singleton: true,
            requiredVersion: deps["react-dom"],
          },
          "react-router-dom": {
            singleton: true,
            requiredVersion: deps["react-router-dom"],
          },
        },
      }),
      new HtmlWebPackPlugin({
        template: "./src/index.html",
      }),

      new EnvironmentPlugin(getEnvVariables(envVriables[sviva].sviva))
    ],
  };

  return config;
};
