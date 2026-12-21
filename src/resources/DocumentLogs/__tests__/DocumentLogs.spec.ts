import API from '../../../APICore.js';
import {DocumentLogsDocumentIdMatching, IndexingPipelineLogResults} from '../../Enums.js';
import DocumentLogs from '../DocumentLogs.js';
import {DocumentLogsFacetModel, GetDocumentLogsFacetsParams, GetDocumentLogsParams} from '../DocumentLogsInterfaces.js';

jest.mock('../../../APICore.js');

describe('DocumentLogs', () => {
    let documentLogs: DocumentLogs;
    const api = new API({accessToken: 'some-token'});
    const serverlessApi = new API({accessToken: 'some-token'});

    const facetsParams: GetDocumentLogsFacetsParams = {
        from: '2026-12-01T00:00:00.000Z',
        to: '2026-12-02T00:00:00.000Z',
        documentId: 'https://doc',
        documentIdMatching: DocumentLogsDocumentIdMatching.exact,
    };
    const filters: DocumentLogsFacetModel = {
        sourcesIds: ['sourceId'],
        excludeResults: [IndexingPipelineLogResults.completed],
    };
    const expectedQuery =
        'from=2026-12-01T00%3A00%3A00.000Z&to=2026-12-02T00%3A00%3A00.000Z&documentId=https%3A%2F%2Fdoc&documentIdMatching=EXACT';

    beforeEach(() => {
        jest.clearAllMocks();
        documentLogs = new DocumentLogs(api, serverlessApi);
    });

    describe('get', () => {
        it('should make a POST call to the document logs base url', async () => {
            const params: GetDocumentLogsParams = {...facetsParams, page: 1, perPage: 50};

            await documentLogs.get(params, filters);

            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith(
                `/rest/organizations/{organizationName}/documentlogs?${expectedQuery}&page=1&perPage=50`,
                filters,
            );
        });

        it('should send an empty body when no filters are provided', async () => {
            await documentLogs.get({from: 'now'});

            expect(api.post).toHaveBeenCalledWith('/rest/organizations/{organizationName}/documentlogs?from=now', {});
        });
    });

    describe('getFacets', () => {
        it('should make a POST call to the document logs facets url', async () => {
            await documentLogs.getFacets(facetsParams, filters);

            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith(
                `/rest/organizations/{organizationName}/documentlogs/facets?${expectedQuery}`,
                filters,
            );
        });
    });

    describe('getFacetsStats', () => {
        it('should make a POST call to the document logs facets stats url', async () => {
            await documentLogs.getFacetsStats(facetsParams, filters);

            expect(api.post).toHaveBeenCalledTimes(1);
            expect(api.post).toHaveBeenCalledWith(
                `/rest/organizations/{organizationName}/documentlogs/facetsStats?${expectedQuery}`,
                filters,
            );
        });
    });
});
