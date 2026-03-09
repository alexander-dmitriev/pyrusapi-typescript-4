import {
    allDateAndTimeFieldTypes,
    allDateAndTimeResponseKeys,
    dateFieldTypes,
    dateRequestKeys,
    dateTimeFieldTypes,
    dateTimeRequestKeys,
} from "./constants";
import {FormFilter} from "../requests/formFilter";
import {OperatorId} from "../enums/operatorId";
import {CatalogHeader} from "../entities/catalogHeader";

export function toSearchParams(request: object): string {
    return (
        "?" +
        new URLSearchParams(
            Object.entries(request).map(([key, value]) => {
                if (value instanceof Date) {
                    if (dateTimeRequestKeys.includes(key))
                        return [key, toDateTimeString(value)];
                    if (dateRequestKeys.includes(key))
                        return [key, toDateString(value)];
                }
                return [key, value];
            }),
        ).toString()
    );
}

export function extractDates(key: string, value: unknown): unknown {
    // if Field
    if (value instanceof Object && "type" in value && "value" in value) {
        const field = value as {type: unknown; value: unknown};
        if (
            typeof field.type === "string" &&
            (allDateAndTimeFieldTypes as string[]).includes(field.type)
        ) {
            field.value = new Date(field.value as string);
        }
        return value;
    }
    if (allDateAndTimeResponseKeys.includes(key)) {
        return value ? new Date(value as string) : value;
    }

    return value;
}

export function packDates(key: string, value: unknown): unknown {
    if (dateRequestKeys.includes(key)) {
        return value ? toDateString(value as Date | string) : value;
    }
    if (dateTimeRequestKeys.includes(key)) {
        return value ? toDateTimeString(value as Date | string) : value;
    }
    // if Field
    if (value instanceof Object && "type" in value && "value" in value) {
        const field = value as {type: unknown; value: unknown};
        if (typeof field.type === "string") {
            if ((dateTimeFieldTypes as string[]).includes(field.type)) {
                field.value = toDateTimeString(field.value as Date | string);
                return value;
            }
            if ((dateFieldTypes as string[]).includes(field.type)) {
                field.value = toDateString(field.value as Date | string);
                return value;
            }
        }
    }

    return value;
}

export function toJson(obj: unknown): string {
    return JSON.stringify(obj, packDates);
}

export function fromJson<T = unknown>(str: string): T {
    return JSON.parse(str, extractDates) as T;
}

export function trimTrailingSlash(url: string): string {
    return url.endsWith("/") ? url.slice(0, -1) : url;
}

export function toDateTimeString(date: Date | string): string {
    if (typeof date !== "string") date = date.toISOString();
    return date.split(".")[0] + "Z";
}

export function toDateString(date: Date | string): string {
    if (typeof date !== "string") date = date.toISOString();
    return date.split("T")[0];
}

export function toTimeString(date: Date | string): string {
    if (typeof date !== "string") date = date.toISOString();
    return date.split("T")[1].slice(0, 5);
}

type Filters = {
    [index: string]: string;
};
export function processFilters(filters: FormFilter[] | undefined): Filters {
    if (!filters) return {};
    return filters.reduce((prev: Filters, {operator_id, values, field_id}) => {
        switch (operator_id) {
            case OperatorId.Equals:
            case OperatorId.MatchPrefix:
                prev[`fld${field_id}`] = values[0];
                break;
            case OperatorId.LessThan:
                prev[`fld${field_id}`] = `lt${values[0]}`;
                break;
            case OperatorId.GreaterThan:
                prev[`fld${field_id}`] = `gt${values[0]}`;
                break;
            case OperatorId.IsIn:
                prev[`fld${field_id}`] = values.join(",");
                break;
            case OperatorId.Range:
                prev[`fld${field_id}`] = `gt${values[0]},lt${values[1]}`;
                break;
            case OperatorId.IsEmpty:
                prev[`fld${field_id}`] = "empty";
                break;
            case OperatorId.Exists:
                prev[`fld${field_id}`] = "*";
                break;
            default:
                return prev;
        }

        return prev;
    }, {});
}

export function prepareHeadersForCatalogApiRequest(
    headers: string[] | CatalogHeader[],
): string[] {
    return headers.map((header) =>
        typeof header === "string" ? header : header.name,
    );
}
