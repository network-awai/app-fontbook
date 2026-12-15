import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagDuplicateFace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    faceLabel: {
      displayName: 'FaceLabel';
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
    installSource: {
      displayName: 'InstallSource';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isDuplicate: {
      displayName: 'IsDuplicate';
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
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    styleName: {
      displayName: 'StyleName';
      multiplicity: false;
      nullable: false;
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
   * Mark a face as a duplicate installation rather than merging it with its counterpart.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly faceLabel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly isDuplicate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly normalisedStyle: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly styleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a face as a duplicate installation rather than merging it with its counterpart.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagDuplicateFace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagDuplicateFace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a face as a duplicate installation rather than merging it with its counterpart.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} faceLabel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [installSource]
 * @param {ActionParam.PrimitiveType<"boolean">} [isDuplicate]
 * @param {ActionParam.PrimitiveType<"string">} normalisedStyle
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} styleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagDuplicateFace extends ActionDefinition<flagDuplicateFace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagDuplicateFace';
    description: 'Mark a face as a duplicate installation rather than merging it with its counterpart.';
    displayName: 'Flag Duplicate Face';
    modifiedEntities: {
      FontFace: {
        created: true;
        modified: false;
      };
    };
    parameters: flagDuplicateFace.ParamsDefinition;
    rid: 'ri.action.flag-duplicate-face';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-duplicate-face';

    signatures: flagDuplicateFace.Signatures;
  };
  apiName: 'flagDuplicateFace';
  type: 'action';
  unsanitizedApiName: 'flag-duplicate-face';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagDuplicateFace: flagDuplicateFace = {
  apiName: 'flagDuplicateFace',
  type: 'action',
  unsanitizedApiName: 'flag-duplicate-face',
  osdkMetadata: $osdkMetadata,
};
