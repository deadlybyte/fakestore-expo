module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        "babel-preset-expo",
        {
          jsxImportSource: "nativewind",
          // Enable the Expo React Compiler preset options (incremental adoption)
          "react-compiler": {
            // empty object uses default behavior; adjust when adopting incrementally
          },
        },
      ],
      "nativewind/babel",
    ],
  };
};
