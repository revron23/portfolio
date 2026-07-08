import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  {
    ignores: ["dist/**", ".next/**", ".next-raghav/**", "node_modules/**"]
  },
  ...nextVitals
];

export default config;
