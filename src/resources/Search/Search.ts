import API from '../../APICore.js';
import Resource from '../Resource.js';
import {
    ItemPreviewHtmlParameters,
    ListFieldValuesResponse,
    RestFacetSearchParameters,
    RestFacetSearchResponse,
    RestQueryParams,
    RestQueryResult,
    RestTokenParams,
    SearchListFieldsParams,
    SearchListFieldsResponse,
    SearchResponse,
    SingleItemParameters,
    TokenModel,
} from './SearchInterfaces.js';
import {ListFieldValuesBodyQueryParams, PostSearchQuerySuggestBodyParams} from './index.js';

export default class Search extends Resource {
    static baseUrl = `/rest/search/v2`;

    /**
     * The base URL used by the instance methods. It reads the `baseUrl` static of the actual class,
     * so a subclass can target another version of the Search API by overriding `static baseUrl`.
     * @returns The base URL of the Search API version targeted by this class.
     */
    protected get baseUrl(): string {
        return (this.constructor as typeof Search).baseUrl;
    }

    createToken(tokenParams: RestTokenParams) {
        return this.api.post<TokenModel>(`${this.baseUrl}/token?organizationId=${API.orgPlaceholder}`, tokenParams);
    }

    listFields(params?: SearchListFieldsParams) {
        return this.api.get<SearchListFieldsResponse>(
            this.buildPath(
                `${this.baseUrl}/fields`,
                {
                    ...params,
                    organizationId: params?.organizationId ?? this.api.organizationId,
                },
                {skipEmptyString: false}, // otherwise we cannot use the empty pipeline (`pipeline=`)
            ),
        );
    }

    getFieldValues(fieldName: string, params?: ListFieldValuesBodyQueryParams) {
        return this.api.get<ListFieldValuesResponse>(
            this.buildPath(`${this.baseUrl}/values`, {
                field: encodeURI(`${fieldName}`),
                ...params,
                organizationId: params?.organizationId ?? this.api.organizationId,
            }),
        );
    }

    // For more info about restQueryParameters values available
    // See: https://platform.cloud.coveo.com/docs?api=SearchApi#!/Search/post_rest_search_v2
    // or : https://docs.coveo.com/en/13/cloud-v2-api-reference/search-api#operation/searchUsingGet
    query(restQueryParameters: RestQueryParams) {
        const {viewAllContent, ...bodyParameters} = restQueryParameters;

        return this.api.post<SearchResponse>(
            this.buildPath(this.baseUrl, {
                organizationId: this.api.organizationId,
                viewAllContent: viewAllContent ? 1 : undefined,
            }),
            bodyParameters,
        );
    }

    /**
     * Exports search results to a Microsoft Excel™ spreadsheet
     * @param restQueryParameters Parameters of the query
     * @returns A .xlsx file containing the search results of the specified query
     */
    exportQuery(restQueryParameters: RestQueryParams) {
        const {viewAllContent, ...bodyParameters} = restQueryParameters;

        return this.api.post<Blob>(
            this.buildPath(this.baseUrl, {
                organizationId: this.api.organizationId,
                viewAllContent: viewAllContent ? 1 : undefined,
            }),
            {...bodyParameters, format: 'xlsx'},
            {responseBodyFormat: 'blob'},
        );
    }

    querySuggestPost(restQuerySuggestParameters: PostSearchQuerySuggestBodyParams) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return this.api.post<any>(
            this.buildPath(`${this.baseUrl}/querySuggest`, {
                organizationId: this.api.organizationId,
            }),
            restQuerySuggestParameters,
        );
    }

    /**
     * Get an item's preview in HTML format
     * @param params The item to preview and the preview options. The query parameters go in the query string, the rest in the body.
     * @returns The HTML preview of the item.
     */
    previewHTML(params: ItemPreviewHtmlParameters) {
        const {
            enableNavigation,
            findNext,
            findPrevious,
            organizationId,
            page,
            requestedOutputSize,
            uniqueId,
            viewAllContent,
            ...body
        } = params;

        return this.api.post<string>(
            this.buildPath(`${this.baseUrl}/html`, {
                enableNavigation,
                findNext,
                findPrevious,
                page,
                requestedOutputSize,
                uniqueId,
                viewAllContent,
                organizationId: organizationId ?? this.api.organizationId,
            }),
            body,
            {responseBodyFormat: 'text'},
        );
    }

    /**
     * Get item in JSON format
     * @param params The item to get and the search parameters to use.
     * @returns The item.
     */
    getDocument(params: SingleItemParameters) {
        return this.api.get<RestQueryResult>(
            this.buildPath(
                `${this.baseUrl}/document`,
                {
                    ...params,
                    organizationId: params.organizationId ?? this.api.organizationId,
                },
                {skipEmptyString: false}, // otherwise we cannot use the empty pipeline (`pipeline=`)
            ),
        );
    }

    /**
     * Executes a facet search request.
     * @param params The facet search request.
     * @returns The facet values matching the request.
     */
    searchFacet(params: RestFacetSearchParameters) {
        const {viewAllContent, organizationId, ...bodyParameters} = params;

        return this.api.post<RestFacetSearchResponse>(
            this.buildPath(`${this.baseUrl}/facet`, {
                organizationId: organizationId ?? this.api.organizationId,
                viewAllContent,
            }),
            bodyParameters,
        );
    }
}
