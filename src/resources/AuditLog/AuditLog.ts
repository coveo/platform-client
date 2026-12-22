import API from '../../APICore.js';
import Resource from '../Resource.js';
import {AuditLogResponse, GetAuditLogParams} from './AuditLogInterfaces.js';

export default class AuditLog extends Resource {
    static baseUrl = `/api/v1/organizations/${API.orgPlaceholder}/audit-log`;

    /**
     * Get the audit log events of an organization, in the OCSF format.
     * The events of Coveo employees are excluded, and the most recent events come first.
     * The time range covers at most 24 hours and ends at least one hour in the past.
     * @param params The time range and pagination options to get events for.
     * @returns A page of audit log events.
     */
    list(params: GetAuditLogParams) {
        return this.api.get<AuditLogResponse>(this.buildPath(AuditLog.baseUrl, params));
    }
}
