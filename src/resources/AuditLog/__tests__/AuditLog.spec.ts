import API from '../../../APICore.js';
import AuditLog from '../AuditLog.js';

jest.mock('../../../APICore.js');

describe('AuditLog', () => {
    let auditLog: AuditLog;
    const api = new API({accessToken: 'some-token'});
    const serverlessApi = new API({accessToken: 'some-token'});

    beforeEach(() => {
        jest.clearAllMocks();
        auditLog = new AuditLog(api, serverlessApi);
    });

    describe('list', () => {
        it('should make a GET call with the time range', async () => {
            await auditLog.list({from: '2026-12-20T00:00:00Z', to: '2026-12-21T00:00:00Z'});

            expect(api.get).toHaveBeenCalledTimes(1);
            expect(api.get).toHaveBeenCalledWith(
                `${AuditLog.baseUrl}?from=2026-12-20T00%3A00%3A00Z&to=2026-12-21T00%3A00%3A00Z`,
            );
        });

        it('should send the page and the number of events per page', async () => {
            await auditLog.list({from: '2026-12-20T00:00:00Z', to: '2026-12-21T00:00:00Z', page: 2, perPage: 20});

            expect(api.get).toHaveBeenCalledTimes(1);
            expect(api.get).toHaveBeenCalledWith(
                `${AuditLog.baseUrl}?from=2026-12-20T00%3A00%3A00Z&to=2026-12-21T00%3A00%3A00Z&page=2&perPage=20`,
            );
        });
    });
});
