import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runWeightParity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkResult: {
      displayName: 'CheckResult';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mismatchCount: {
      displayName: 'MismatchCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ranAt: {
      displayName: 'RanAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalChecked: {
      displayName: 'TotalChecked';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Execute a parity test comparing computed weights against expected catalog values.
   */
  export interface Params {
    readonly checkResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mismatchCount: ActionParam.PrimitiveType<'integer'>;

    readonly ranAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalChecked: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a parity test comparing computed weights against expected catalog values.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runWeightParity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runWeightParity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a parity test comparing computed weights against expected catalog values.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} mismatchCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [ranAt]
 * @param {ActionParam.PrimitiveType<"integer">} totalChecked
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runWeightParity extends ActionDefinition<runWeightParity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runWeightParity';
    description: 'Execute a parity test comparing computed weights against expected catalog values.';
    displayName: 'Run Weight Parity Check';
    modifiedEntities: {
      WeightParityCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: runWeightParity.ParamsDefinition;
    rid: 'ri.action.run-weight-parity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-weight-parity';

    signatures: runWeightParity.Signatures;
  };
  apiName: 'runWeightParity';
  type: 'action';
  unsanitizedApiName: 'run-weight-parity';
  osdkMetadata: typeof $osdkMetadata;
}

export const runWeightParity: runWeightParity = {
  apiName: 'runWeightParity',
  type: 'action',
  unsanitizedApiName: 'run-weight-parity',
  osdkMetadata: $osdkMetadata,
};
