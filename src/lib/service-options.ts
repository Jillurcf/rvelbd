export const serviceTitles = {
  lpgReticulation: "LPG Reticulation",
  lpgSupply: "LPG Supply",
  sngSupplyManufacturing: "SNG Supply & Manufacturing",
  installation: "Installation",
  polycarbonate: "RVEL Polycarbonate",
  powerSupply: "RVEL Power Supply",
  solarSystem: "RVEL Solar System",
  fireSafety: "RVEL Fire Safety",
  landScaping: "RVEL Land Scaping",
} as const;

export const serviceOptions: readonly string[] = Object.values(serviceTitles);

export const powerSupplyTitles = {
  lift: "Lift",
  generator: "Generator",
  substation: "Substation",
  transformer: "Transformer",
} as const;

export const powerSupplyOptions: readonly string[] =
  Object.values(powerSupplyTitles);
