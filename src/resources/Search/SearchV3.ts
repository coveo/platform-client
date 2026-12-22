import Search from './Search.js';
import {ListFieldValuesBodyQueryParams, ListFieldValuesResponse} from './SearchInterfaces.js';

/**
 * Search API v3 (`/rest/search/v3`).
 *
 * Same methods, request and response shapes as {@link Search} (v2), but every call targets `/rest/search/v3`.
 */
export default class SearchV3 extends Search {
    static baseUrl = `/rest/search/v3`;

    /**
     * Lists the values of a field.
     *
     * Search API v3 has no `GET /values` endpoint, so unlike v2 this calls `POST /rest/search/v3/values`
     * with the parameters in the body. `organizationId` and `viewAllContent` stay in the query string.
     * @param fieldName The name of the field to list the values of.
     * @param params The field values parameters.
     * @returns The values of the field.
     */
    override getFieldValues(fieldName: string, params?: ListFieldValuesBodyQueryParams) {
        const {organizationId, viewAllContent, ...bodyParameters} = params ?? {};

        return this.api.post<ListFieldValuesResponse>(
            this.buildPath(`${SearchV3.baseUrl}/values`, {
                organizationId: organizationId ?? this.api.organizationId,
                viewAllContent,
            }),
            {...bodyParameters, field: fieldName},
        );
    }
}
