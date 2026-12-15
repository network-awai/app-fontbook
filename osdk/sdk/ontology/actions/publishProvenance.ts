import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishProvenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactPath: {
      displayName: 'ArtifactPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationStatus: {
      displayName: 'PublicationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceCommitSha: {
      displayName: 'SourceCommitSha';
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
   * Mark a compiled WASM artifact as published with its source commit and build timestamp.
   */
  export interface Params {
    readonly artifactPath: ActionParam.PrimitiveType<'string'>;

    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceCommitSha: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a compiled WASM artifact as published with its source commit and build timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishProvenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishProvenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a compiled WASM artifact as published with its source commit and build timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactPath
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [publicationStatus]
 * @param {ActionParam.PrimitiveType<"string">} sourceCommitSha
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishProvenance extends ActionDefinition<publishProvenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishProvenance';
    description: 'Mark a compiled WASM artifact as published with its source commit and build timestamp.';
    displayName: 'Publish Provenance';
    modifiedEntities: {
      ProvenanceArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: publishProvenance.ParamsDefinition;
    rid: 'ri.action.publish-provenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-provenance';

    signatures: publishProvenance.Signatures;
  };
  apiName: 'publishProvenance';
  type: 'action';
  unsanitizedApiName: 'publish-provenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishProvenance: publishProvenance = {
  apiName: 'publishProvenance',
  type: 'action',
  unsanitizedApiName: 'publish-provenance',
  osdkMetadata: $osdkMetadata,
};
