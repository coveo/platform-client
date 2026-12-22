import {Paginated, PaginatedResponse} from '../BaseInterfaces.js';

export interface GetAuditLogParams extends Paginated {
    /**
     * The inclusive lower bound of the event timestamp, in ISO 8601 format.
     */
    from: string;
    /**
     * The inclusive upper bound of the event timestamp, in ISO 8601 format.
     * It is at most 24 hours after `from`, and at least one hour in the past.
     * Events of the last hour are not available yet.
     */
    to: string;
}

export interface OcsfProduct {
    /**
     * The name of the product.
     */
    name: string;
    /**
     * The name of the vendor of the product.
     */
    vendor_name: string;
}

export interface OcsfMetadata {
    /**
     * The version of the OCSF schema that the event follows.
     */
    version: string;
    /**
     * The product that reported the event.
     */
    product: OcsfProduct;
    /**
     * The unique identifier of the event. Use it to remove duplicate events.
     */
    uid: string;
    /**
     * The identifier of the request that produced the event. Only present on API Activity events.
     */
    correlation_uid?: string;
    /**
     * The OCSF profiles that the event uses. Always cloud, because the event has the cloud attribute.
     */
    profiles: string[];
    /**
     * The name of the log that the event comes from. Always audit.
     */
    log_name: string;
    /**
     * The version of the Coveo format from which the event was converted.
     */
    log_version: string;
}

/**
 * A user or a security principal. Always has either uid or name.
 */
export interface OcsfUser {
    /**
     * The unique identifier of the user, or the identifier of the API key. Absent when the actor has no identity: an anonymous call, or an actor that Coveo could not identify.
     */
    uid?: string;
    /**
     * Only present when uid is absent: anonymous for an anonymous call, unknown for an actor that Coveo could not identify.
     */
    name?: string;
    /**
     * The display name of the user, or the name of the API key. Absent when it is not known.
     */
    display_name?: string;
    /**
     * The email address of the user. Absent when it is not known.
     */
    email_addr?: string;
    /**
     * The OCSF user type identifier: 0 (Unknown) for an anonymous call, 1 (User) for a user session or a user OAuth token, 3 (System) for an API key, a platform token, or a search token, 4 (Service) for an OAuth client token.
     */
    type_id: 0 | 1 | 3 | 4;
    /**
     * The caption of type_id.
     */
    type: 'Unknown' | 'User' | 'System' | 'Service';
}

export interface OcsfIdp {
    /**
     * The name of the identity provider. COVEO for an API key, a platform token, a search token, or an OAuth client token.
     */
    name: string;
}

export interface OcsfActor {
    /**
     * The user who performed the action.
     */
    user: OcsfUser;
    /**
     * The identity provider of the actor.
     */
    idp?: OcsfIdp;
}

export interface OcsfService {
    /**
     * The name of the service.
     */
    name: string;
}

export interface OcsfApiRequest {
    /**
     * The identifier of the request.
     */
    uid: string;
}

export interface OcsfApi {
    /**
     * The HTTP method of the API call.
     */
    operation: string;
    /**
     * The service that received the call.
     */
    service: OcsfService;
    /**
     * The request of the call.
     */
    request: OcsfApiRequest;
}

export interface OcsfUrl {
    /**
     * The path of the URL, without the query string.
     */
    path: string;
}

export interface OcsfHttpRequest {
    /**
     * The HTTP method of the request.
     */
    http_method: string;
    /**
     * The URL of the request.
     */
    url: OcsfUrl;
    /**
     * The user agent of the client. Absent when the client did not send one.
     */
    user_agent?: string;
}

export interface OcsfHttpResponse {
    /**
     * The HTTP status code of the response.
     */
    code: number;
}

export interface OcsfEndpoint {
    /**
     * The IP address of the endpoint.
     */
    ip: string;
    /**
     * The host name of the endpoint. Only present when it differs from the IP address.
     */
    hostname?: string;
}

export interface OcsfAccount {
    /**
     * The identifier of the Coveo organization.
     */
    uid: string;
}

export interface OcsfCloud {
    /**
     * The cloud provider.
     */
    provider: string;
    /**
     * The cloud account.
     */
    account: OcsfAccount;
}

export interface OcsfCoveoAttributes {
    /**
     * The identifier of the Coveo organization.
     */
    organization_id: string;
    /**
     * The version of the Coveo format from which the event was converted.
     */
    schema_version: string;
    /**
     * The identifier of the request that produced the event. Only present on API Activity events.
     */
    xrequest_id?: string;
    /**
     * How the actor authenticated. Absent when it is not known.
     */
    authentication_type?: 'ANONYMOUS' | 'SESSION_TOKEN' | 'API_KEY' | 'SEARCH_TOKEN' | 'OAUTH_TOKEN' | 'PLATFORM_TOKEN';
    /**
     * The identity provider of the actor. Absent when it is not known.
     */
    authentication_provider?: string;
    /**
     * The template of the API key. Only present when the actor used an API key.
     */
    api_key_template_id?: string;
    /**
     * The privacy level of the API key. Only present when the actor used an API key.
     */
    api_key_privacy_level?: 'PRIVATE' | 'PUBLIC';
}

export interface OcsfUnmapped {
    /**
     * The attributes specific to Coveo.
     */
    coveo: OcsfCoveoAttributes;
}

/**
 * An audit log event of an organization, in the OCSF 1.9.0 format. An API request is an API Activity event (class_uid 6003). An authentication is an Authentication event (class_uid 3002). See https://schema.ocsf.io/1.9.0.
 */
export interface OcsfAuditLogEvent {
    /**
     * Information about the event and its source.
     */
    metadata: OcsfMetadata;
    /**
     * The date and time at which the event occurred, in milliseconds since the Unix epoch (UTC).
     */
    time: number;
    /**
     * The OCSF category identifier: 6 (Application Activity) or 3 (Identity & Access Management).
     */
    category_uid: 3 | 6;
    /**
     * The caption of category_uid.
     */
    category_name: 'Identity & Access Management' | 'Application Activity';
    /**
     * The OCSF class identifier: 6003 (API Activity) or 3002 (Authentication).
     */
    class_uid: 3002 | 6003;
    /**
     * The caption of class_uid.
     */
    class_name: 'Authentication' | 'API Activity';
    /**
     * The OCSF activity identifier. For API Activity, from the HTTP method: 1 (Create) for POST, 2 (Read) for GET, 3 (Update) for PUT and PATCH, 4 (Delete) for DELETE, 99 (Other) for any other method. For Authentication: 1 (Logon) for a successful or an unsuccessful authentication, 2 (Logoff) for a logout.
     */
    activity_id: 1 | 2 | 3 | 4 | 99;
    /**
     * The caption of activity_id. For 99 (Other), the HTTP method.
     */
    activity_name: string;
    /**
     * The OCSF event type identifier: class_uid * 100 + activity_id.
     */
    type_uid: number;
    /**
     * The OCSF severity identifier: 1 (Informational) for a successful activity, 2 (Low) for a failed activity.
     */
    severity_id: 1 | 2;
    /**
     * The caption of severity_id.
     */
    severity: 'Informational' | 'Low';
    /**
     * The OCSF status identifier. For API Activity, from the HTTP status code: 1 (Success) for 1xx to 3xx, 2 (Failure) for 4xx and 5xx. For Authentication, from the authentication outcome: 1 (Success) or 2 (Failure).
     */
    status_id: 1 | 2;
    /**
     * The caption of status_id.
     */
    status: 'Success' | 'Failure';
    /**
     * For API Activity, the HTTP status code. For a failed Authentication, the failure reason. Absent for a successful Authentication.
     */
    status_code?: string;
    /**
     * Who performed the activity.
     */
    actor?: OcsfActor;
    /**
     * The user the event is about.
     */
    user?: OcsfUser;
    /**
     * The API call of the event.
     */
    api?: OcsfApi;
    /**
     * The HTTP request of the event.
     */
    http_request?: OcsfHttpRequest;
    /**
     * The HTTP response of the event.
     */
    http_response?: OcsfHttpResponse;
    /**
     * Where the request came from.
     */
    src_endpoint?: OcsfEndpoint;
    /**
     * The service of the event.
     */
    service?: OcsfService;
    /**
     * The cloud environment of the event.
     */
    cloud: OcsfCloud;
    /**
     * The attributes that have no OCSF equivalent.
     */
    unmapped: OcsfUnmapped;
}

export interface AuditLogResponse extends PaginatedResponse {
    /**
     * The audit log events of the page.
     */
    items: OcsfAuditLogEvent[];
}
