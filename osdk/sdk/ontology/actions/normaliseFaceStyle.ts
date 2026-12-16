import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace normaliseFaceStyle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    faceFilePath: {
      displayName: 'FaceFilePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    installedAt: {
      displayName: 'InstalledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isDuplicate: {
      displayName: 'IsDuplicate';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isFlaggedForReview: {
      displayName: 'IsFlaggedForReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    normalisedStyle: {
      displayName: 'NormalisedStyle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Normalises variant style names (Book, Roman, Normal, Text) to canonical labels.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly faceFilePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isDuplicate: ActionParam.PrimitiveType<'boolean'>;

    readonly isFlaggedForReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly normalisedStyle: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Normalises variant style names (Book, Roman, Normal, Text) to canonical labels.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: normaliseFaceStyle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<normaliseFaceStyle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Normalises variant style names (Book, Roman, Normal, Text) to canonical labels.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} faceFilePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [installedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} isDuplicate
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlaggedForReview]
 * @param {ActionParam.PrimitiveType<"string">} normalisedStyle
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface normaliseFaceStyle extends ActionDefinition<normaliseFaceStyle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'normaliseFaceStyle';
    description: 'Normalises variant style names (Book, Roman, Normal, Text) to canonical labels.';
    displayName: 'Normalise Face Style';
    modifiedEntities: {
      FontFace: {
        created: true;
        modified: false;
      };
    };
    parameters: normaliseFaceStyle.ParamsDefinition;
    rid: 'ri.action.normalise-face-style';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'normalise-face-style';

    signatures: normaliseFaceStyle.Signatures;
  };
  apiName: 'normaliseFaceStyle';
  type: 'action';
  unsanitizedApiName: 'normalise-face-style';
  osdkMetadata: typeof $osdkMetadata;
}

export const normaliseFaceStyle: normaliseFaceStyle = {
  apiName: 'normaliseFaceStyle',
  type: 'action',
  unsanitizedApiName: 'normalise-face-style',
  osdkMetadata: $osdkMetadata,
};
