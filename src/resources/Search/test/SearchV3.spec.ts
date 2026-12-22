import API from '../../../APICore.js';
import Search from '../Search.js';
import SearchV3 from '../SearchV3.js';
import {RestFacetSearchParameters, RestTokenParams} from '../SearchInterfaces.js';

jest.mock('../../../APICore.js');

describe('SearchV3', () => {
    let search: SearchV3;
    const api = new API({accessToken: 'some-token'});
    const serverlessApi = new API({accessToken: 'some-token'});

    const withOrganizationId = async (organizationId: string, callback: () => Promise<unknown>) => {
        const previous = api.organizationId;
        Object.defineProperty(api, 'organizationId', {value: organizationId, writable: true});
        try {
            await callback();
        } finally {
            Object.defineProperty(api, 'organizationId', {value: previous, writable: true});
        }
    };

    beforeEach(() => {
        jest.clearAllMocks();
        search = new SearchV3(api, serverlessApi);
    });

    it('is a Search resource targeting /rest/search/v3', () => {
        expect(search).toBeInstanceOf(Search);
        expect(SearchV3.baseUrl).toBe('/rest/search/v3');
        expect(Search.baseUrl).toBe('/rest/search/v2');
    });

    describe('createToken', () => {
        it('makes a POST call to /rest/search/v3/token', async () => {
            const tokenParams: RestTokenParams = {
                userIds: [{name: 'asmith@example.com', provider: 'Email Security Provider'}],
                pipeline: 'InternalSearch',
                searchHub: 'SupportHub',
                validFor: 3600000,
            };

            await search.createToken(tokenParams);

            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith(
                `/rest/search/v3/token?organizationId=${API.orgPlaceholder}`,
                tokenParams,
            );
        });
    });

    describe('listFields', () => {
        it('makes a GET call to /rest/search/v3/fields with its params', async () => {
            await search.listFields({viewAllContent: true, organizationId: 'my-org', pipeline: 'pipeline'});

            expect(api.get).toHaveBeenCalledTimes(1);
            expect(api.get).toHaveBeenCalledWith(
                '/rest/search/v3/fields?viewAllContent=true&organizationId=my-org&pipeline=pipeline',
            );
        });

        it('keeps an empty pipeline', async () => {
            await search.listFields({organizationId: 'my-org', pipeline: ''});

            expect(api.get).toHaveBeenCalledWith('/rest/search/v3/fields?organizationId=my-org&pipeline=');
        });

        it('adds the organizationId from the config when missing', async () => {
            await withOrganizationId('my-org', () => search.listFields());

            expect(api.get).toHaveBeenCalledWith('/rest/search/v3/fields?organizationId=my-org');
        });
    });

    describe('query', () => {
        it('makes a POST call to /rest/search/v3', async () => {
            await search.query({q: 'hello'});

            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith('/rest/search/v3', {q: 'hello'});
        });

        it('passes the debug and index parameters in the body', async () => {
            await search.query({q: '', debug: true, index: 'my-index-id'});

            expect(api.post).toHaveBeenCalledWith('/rest/search/v3', {q: '', debug: true, index: 'my-index-id'});
        });

        it.each([true, 1])('adds viewAllContent=1 to the query string when set to %p', async (viewAllContent) => {
            await search.query({q: '', viewAllContent});

            expect(api.post).toHaveBeenCalledWith('/rest/search/v3?viewAllContent=1', {q: ''});
        });

        it.each([false, 0, undefined])(
            'does not add viewAllContent to the query string when set to %p',
            async (viewAllContent) => {
                await search.query({q: '', viewAllContent});

                expect(api.post).toHaveBeenCalledWith('/rest/search/v3', {q: ''});
            },
        );

        it('adds the organizationId from the config', async () => {
            await withOrganizationId('my-org', () => search.query({q: ''}));

            expect(api.post).toHaveBeenCalledWith('/rest/search/v3?organizationId=my-org', {q: ''});
        });
    });

    describe('exportQuery', () => {
        it('makes a POST call to /rest/search/v3 with the xlsx format', async () => {
            await search.exportQuery({q: '', viewAllContent: true});

            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith(
                '/rest/search/v3?viewAllContent=1',
                {q: '', format: 'xlsx'},
                {responseBodyFormat: 'blob'},
            );
        });
    });

    describe('previewHTML', () => {
        it('makes a POST call to /rest/search/v3/html', async () => {
            await search.previewHTML({uniqueId: 'document-id', viewAllContent: true, pipeline: ''});

            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith(
                '/rest/search/v3/html?uniqueId=document-id&viewAllContent=true',
                {pipeline: ''},
                {responseBodyFormat: 'text'},
            );
        });
    });

    describe('searchFacet', () => {
        const searchFacetRequest: RestFacetSearchParameters = {
            field: 'field',
            type: 'specific',
            numberOfValues: 15,
            query: 'query',
            searchContext: {},
        };

        it('makes a POST call to /rest/search/v3/facet', async () => {
            await search.searchFacet({...searchFacetRequest, organizationId: 'specific-org-id', viewAllContent: true});

            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith(
                '/rest/search/v3/facet?organizationId=specific-org-id&viewAllContent=true',
                searchFacetRequest,
            );
        });

        it('adds the organizationId from the config when missing', async () => {
            await withOrganizationId('my-org', () => search.searchFacet(searchFacetRequest));

            expect(api.post).toHaveBeenCalledWith('/rest/search/v3/facet?organizationId=my-org', searchFacetRequest);
        });
    });

    describe('getDocument', () => {
        it('makes a GET call to /rest/search/v3/document', async () => {
            await search.getDocument({uniqueId: 'document-id', pipeline: ''});

            expect(api.get).toHaveBeenCalledTimes(1);
            expect(api.get).toHaveBeenCalledWith('/rest/search/v3/document?uniqueId=document-id&pipeline=');
        });
    });

    describe('querySuggestPost', () => {
        it('makes a POST call to /rest/search/v3/querySuggest', async () => {
            await search.querySuggestPost({q: ''});

            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith('/rest/search/v3/querySuggest', {q: ''});
        });
    });

    describe('getFieldValues', () => {
        it('makes a POST call to /rest/search/v3/values with the params in the body', async () => {
            const commerce = {catalogId: 'test-id', filter: 'test-filter', operation: 'test-operation'};

            await search.getFieldValues('author', {
                ignoreAccents: false,
                commerce,
                organizationId: 'test-org-id',
                viewAllContent: true,
            });

            expect(api.get).not.toHaveBeenCalled();
            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith(
                '/rest/search/v3/values?organizationId=test-org-id&viewAllContent=true',
                {
                    ignoreAccents: false,
                    commerce,
                    field: 'author',
                },
            );
        });

        it('adds the organizationId from the config when missing', async () => {
            await withOrganizationId('my-org', () => search.getFieldValues('author'));

            expect(api.post).toHaveBeenCalledWith('/rest/search/v3/values?organizationId=my-org', {field: 'author'});
        });
    });
});
