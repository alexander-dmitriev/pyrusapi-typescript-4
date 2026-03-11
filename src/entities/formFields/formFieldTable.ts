import {FormFieldBase} from "./formFieldBase";
import {FormFieldType} from "../../enums/formFieldType";
import {FormFieldCommonRequest, FormFieldCommonResponse} from "./formField";

type TableRowBase = {
    row_id: number;
    position?: number;
};

export type TableRowRequest = TableRowBase & {
    cells?: FormFieldCommonRequest[];
    delete?: boolean;
};

export type TableRowResponse = TableRowBase & {
    cells?: FormFieldCommonResponse[];
    deleted?: boolean;
};

export type FormFieldTableRequest = FormFieldBase & {
    type?: typeof FormFieldType.Table;
    value?: TableRowRequest[];
};

export type FormFieldTableResponse = FormFieldBase & {
    type?: typeof FormFieldType.Table;
    value?: TableRowResponse[];
};

/** @deprecated Use FormFieldTableRequest or FormFieldTableResponse */
export type FormFieldTable = FormFieldTableRequest | FormFieldTableResponse;
