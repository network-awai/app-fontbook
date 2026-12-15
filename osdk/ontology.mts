import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-fontbook under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFontFamily = defineObject({
  apiName: "FontFamily",
  displayName: "Font Family",
  pluralDisplayName: "Font Familys",
  description: "A top-level grouping of related typefaces sharing a common design lineage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    familyName: str(),
    designer: str(),
    releaseYear: int(),
    isSystemFont: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFontFace = defineObject({
  apiName: "FontFace",
  displayName: "Font Face",
  pluralDisplayName: "Font Faces",
  description: "A specific face identified by family plus style, not by file path; duplicates are surfaced rather than merged.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    faceLabel: str(),
    styleName: str(),
    normalisedStyle: str(),
    installSource: str(),
    isDuplicate: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeightRecord = defineObject({
  apiName: "WeightRecord",
  displayName: "Weight Record",
  pluralDisplayName: "Weight Records",
  description: "A numeric weight entry for a face; undeterminable weight is nil, never guessed as 400.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    numericWeight: int(),
    weightBadge: str(),
    isDeterminable: bool(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceArtifact = defineObject({
  apiName: "ProvenanceArtifact",
  displayName: "Provenance Artifact",
  pluralDisplayName: "Provenance Artifacts",
  description: "Build and publication provenance metadata for a compiled WASM weight module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    sourceCommitSha: str(),
    buildTimestamp: ts(),
    publicationStatus: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogEntry = defineObject({
  apiName: "CatalogEntry",
  displayName: "Catalog Entry",
  pluralDisplayName: "Catalog Entrys",
  description: "A single row in the fontbook catalog keyed by face identity rather than file path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogKey: str(),
    sortOrder: int(),
    entryStatus: str(),
    indexedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeightParityCheck = defineObject({
  apiName: "WeightParityCheck",
  displayName: "Weight Parity Check",
  pluralDisplayName: "Weight Parity Checks",
  description: "A test run verifying that computed weights match expected values across the catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkResult: str(),
    mismatchCount: int(),
    totalChecked: int(),
    ranAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFamilyContainsFace = defineLink({
  apiName: "familyContainsFace",
  one: {
    object: objFontFamily,
    metadata: {
      apiName: "faces",
      displayName: "faces",
      pluralDisplayName: "faces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFontFace,
    metadata: {
      apiName: "family",
      displayName: "family",
      pluralDisplayName: "family",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFaceHasWeight = defineLink({
  apiName: "faceHasWeight",
  one: {
    object: objFontFace,
    metadata: {
      apiName: "weightRecords",
      displayName: "weightRecords",
      pluralDisplayName: "weightRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeightRecord,
    metadata: {
      apiName: "face",
      displayName: "face",
      pluralDisplayName: "face",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFaceIndexedInEntry = defineLink({
  apiName: "faceIndexedInEntry",
  one: {
    object: objFontFace,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogEntry,
    metadata: {
      apiName: "face",
      displayName: "face",
      pluralDisplayName: "face",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWeightModuleProvenance = defineLink({
  apiName: "weightModuleProvenance",
  one: {
    object: objWeightRecord,
    metadata: {
      apiName: "provenanceArtifacts",
      displayName: "provenanceArtifacts",
      pluralDisplayName: "provenanceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceArtifact,
    metadata: {
      apiName: "weightRecord",
      displayName: "weightRecord",
      pluralDisplayName: "weightRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParityCheckVerifiesWeight = defineLink({
  apiName: "parityCheckVerifiesWeight",
  one: {
    object: objWeightParityCheck,
    metadata: {
      apiName: "checkedWeights",
      displayName: "checkedWeights",
      pluralDisplayName: "checkedWeights",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeightRecord,
    metadata: {
      apiName: "parityCheck",
      displayName: "parityCheck",
      pluralDisplayName: "parityCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionNormaliseFaceStyle = defineCreateObjectAction({
  objectType: objFontFace,
  apiName: "normalise-face-style",
  displayName: "Normalise Face Style",
  description: "Apply normalisation rules to collapse Book, Roman, Normal, Text, and empty style into Regular.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    faceLabel: reqStr(),
    styleName: reqStr(),
    normalisedStyle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeWeight = defineCreateObjectAction({
  objectType: objWeightRecord,
  apiName: "compute-weight",
  displayName: "Compute Weight",
  description: "Derive numeric weight from the font binary; set isDeterminable to false and badge 'Weight unknown' when undeterminable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    numericWeight: reqInt(),
    weightBadge: reqStr(),
    isDeterminable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagDuplicateFace = defineCreateObjectAction({
  objectType: objFontFace,
  apiName: "flag-duplicate-face",
  displayName: "Flag Duplicate Face",
  description: "Mark a face as a duplicate installation rather than merging it with its counterpart.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    faceLabel: reqStr(),
    styleName: reqStr(),
    normalisedStyle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProvenance = defineCreateObjectAction({
  objectType: objProvenanceArtifact,
  apiName: "publish-provenance",
  displayName: "Publish Provenance",
  description: "Mark a compiled WASM artifact as published with its source commit and build timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    sourceCommitSha: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunWeightParity = defineCreateObjectAction({
  objectType: objWeightParityCheck,
  apiName: "run-weight-parity",
  displayName: "Run Weight Parity Check",
  description: "Execute a parity test comparing computed weights against expected catalog values.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkResult: reqStr(),
    mismatchCount: reqInt(),
    totalChecked: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
