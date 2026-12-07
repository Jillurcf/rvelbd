export const serviceTitles = {
  lpgReticulation: "LPG Reticulation",
  lpgSupply: "LPG Supply",
  sngcSupplyManufacturing: "SNGC Supply & Manufacturing",
  installation: "Installation",
  polycarbonate: "RVEL Polycarbonate",
  powerSupply: "RVEL Power Supply",
  solarSystem: "RVEL Solar System",
  fireSafety: "RVEL Fire Safety",
  waterPurifier: "RVEL Water Purifier",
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
