import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeWeight {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isDeterminable: {
      displayName: 'IsDeterminable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    numericWeight: {
      displayName: 'NumericWeight';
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
    weightBadge: {
      displayName: 'WeightBadge';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Derive numeric weight from the font binary; set isDeterminable to false and badge 'Weight unknown' when undeterminable.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeterminable: ActionParam.PrimitiveType<'boolean'>;

    readonly numericWeight: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightBadge: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derive numeric weight from the font binary; set isDeterminable to false and badge 'Weight unknown' when undeterminable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeWeight.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeWeight.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derive numeric weight from the font binary; set isDeterminable to false and badge 'Weight unknown' when undeterminable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDeterminable
 * @param {ActionParam.PrimitiveType<"integer">} numericWeight
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} weightBadge
 */
export interface computeWeight extends ActionDefinition<computeWeight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeWeight';
    description: "Derive numeric weight from the font binary; set isDeterminable to false and badge 'Weight unknown' when undeterminable.";
    displayName: 'Compute Weight';
    modifiedEntities: {
      WeightRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: computeWeight.ParamsDefinition;
    rid: 'ri.action.compute-weight';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-weight';

    signatures: computeWeight.Signatures;
  };
  apiName: 'computeWeight';
  type: 'action';
  unsanitizedApiName: 'compute-weight';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeWeight: computeWeight = {
  apiName: 'computeWeight',
  type: 'action',
  unsanitizedApiName: 'compute-weight',
  osdkMetadata: $osdkMetadata,
};
