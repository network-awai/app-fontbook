export const REPO_FULL_NAME = "network-awai/app-fontbook" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-fontbook-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appfontbook" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppFontbook" as const;
export const ONTOLOGY_DISPLAY_NAME = "Font Book Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloguing font families, faces, weights, and provenance within the mokuroku font-book application, enforcing normalisation and deduplication invariants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-fontbook-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FontFamily": "entityId",
  "FontFace": "entityId",
  "WeightRecord": "entityId",
  "ProvenanceArtifact": "entityId",
  "CatalogEntry": "entityId",
  "WeightParityCheck": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "normalise-face-style": {
    "objectType": "FontFace",
    "primaryKey": "entityId"
  },
  "compute-weight": {
    "objectType": "WeightRecord",
    "primaryKey": "entityId"
  },
  "flag-duplicate-face": {
    "objectType": "FontFace",
    "primaryKey": "entityId"
  },
  "publish-provenance": {
    "objectType": "ProvenanceArtifact",
    "primaryKey": "entityId"
  },
  "run-weight-parity": {
    "objectType": "WeightParityCheck",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
