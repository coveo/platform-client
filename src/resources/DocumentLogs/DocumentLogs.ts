import API from '../../APICore.js';
import Resource from '../Resource.js';
import {
    DocumentLogsFacetModel,
    DocumentLogsFacetStatsModel,
    DocumentLogsModel,
    GetDocumentLogsFacetsParams,
    GetDocumentLogsParams,
} from './DocumentLogsInterfaces.js';

export default class DocumentLogs extends Resource {
    static baseUrl = `/rest/organizations/${API.orgPlaceholder}/documentlogs`;

    /**
     * Get document logs for an organization.
     * @param params The time range and document to get logs for.
     * @param filters The facet values to include or exclude.
     * @returns A page of document log entries.
     */
    get(params: GetDocumentLogsParams, filters: DocumentLogsFacetModel = {}) {
        return this.api.post<DocumentLogsModel>(this.buildPath(DocumentLogs.baseUrl, params), filters);
    }

    /**
     * Get the available document log facets for an organization.
     * @param params The time range and document to get logs for.
     * @param filters The facet values to include or exclude.
     * @returns The facet values available for the given time range.
     */
    getFacets(params: GetDocumentLogsFacetsParams, filters: DocumentLogsFacetModel = {}) {
        return this.api.post<DocumentLogsFacetModel>(this.buildPath(`${DocumentLogs.baseUrl}/facets`, params), filters);
    }

    /**
     * Get document log facet statistics for an organization.
     * @param params The time range and document to get logs for.
     * @param filters The facet values to include or exclude.
     * @returns The number of document logs for each facet value.
     */
    getFacetsStats(params: GetDocumentLogsFacetsParams, filters: DocumentLogsFacetModel = {}) {
        return this.api.post<DocumentLogsFacetStatsModel>(
            this.buildPath(`${DocumentLogs.baseUrl}/facetsStats`, params),
            filters,
        );
    }
}
