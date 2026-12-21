import {Paginated} from '../BaseInterfaces.js';
import {
    DocumentLogsDocumentIdMatching,
    IndexingPipelineLogOperations,
    IndexingPipelineLogResults,
    IndexingPipelineLogTasks,
} from '../Enums.js';

export interface GetDocumentLogsFacetsParams {
    /**
     * The start of the time range, in ISO 8601 format.
     */
    from: string;
    /**
     * The end of the time range, in ISO 8601 format.
     */
    to?: string;
    /**
     * The unique identifier of the document to filter on.
     */
    documentId?: string;
    /**
     * How to match the `documentId` against the document identifiers.
     */
    documentIdMatching?: DocumentLogsDocumentIdMatching;
}

export interface GetDocumentLogsParams extends GetDocumentLogsFacetsParams, Paginated {}

export interface DocumentLogsFacetModel {
    sourcesIds?: string[];
    resourceIds?: string[];
    tasks?: IndexingPipelineLogTasks[];
    operations?: IndexingPipelineLogOperations[];
    results?: IndexingPipelineLogResults[];
    excludeSourceIds?: string[];
    excludeResourceIds?: string[];
    excludeTasks?: IndexingPipelineLogTasks[];
    excludeOperations?: IndexingPipelineLogOperations[];
    excludeResults?: IndexingPipelineLogResults[];
}

export interface DocumentLogEntry {
    guid: string;
    id: string;
    organizationId: string;
    sourceId: string;
    resourceId: string;
    task: IndexingPipelineLogTasks;
    operation: IndexingPipelineLogOperations;
    result: IndexingPipelineLogResults;
    datetime: string;
    requestId: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    meta: Record<string, any>;
}

export interface DocumentLogsModel {
    documentLogEntries: DocumentLogEntry[];
    hasNextPage: boolean;
}

export interface DocumentLogsFacetStatsModel {
    sourcesIds: Record<string, number>;
    resourcesIds: Record<string, number>;
    tasks: Partial<Record<IndexingPipelineLogTasks, number>>;
    operations: Partial<Record<IndexingPipelineLogOperations, number>>;
    results: Partial<Record<IndexingPipelineLogResults, number>>;
}
