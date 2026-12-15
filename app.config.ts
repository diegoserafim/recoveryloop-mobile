export default {
  expo: {
    name: "Recovery Loop Exporter",
    slug: "recovery-loop-mobile",
    version: "1.0.0",
    orientation: "portrait",
    scheme: "recoveryloop",

    ios: {
      bundleIdentifier: "biz.recoveryloop.exporter",
      infoPlist: {
        NSHealthShareUsageDescription:
          "O Recovery Loop precisa ler os seus dados de saúde para gerar relatórios pessoais.",
        NSHealthUpdateUsageDescription:
          "Esta aplicação não grava dados no Apple Health."
      },
      entitlements: {
        "com.apple.developer.healthkit": true
      }
    },

    extra: {
      eas: {
        projectId: "cd6270df-96a0-4857-b6cd-c9086f1dc001"
      }
    },

    plugins: [
      "expo-dev-client",
      [
        "react-native-health",
        {
          isClinicalDataEnabled: false
        }
      ]
    ]
  }
};