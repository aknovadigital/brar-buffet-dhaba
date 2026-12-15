import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { brar: { burgundy: "#651D2C", wine: "#4A1420", ivory: "#F5EDDF", paper: "#EFE3D0", gold: "#B99A69", ink: "#4D3030" } },
    fontFamily: { display: ["Georgia", "Times New Roman", "serif"], body: ["Arial", "Helvetica", "sans-serif"] }
  } },
  plugins: []
};
export default config;