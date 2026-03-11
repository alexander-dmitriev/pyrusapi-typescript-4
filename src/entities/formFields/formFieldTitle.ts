import {FormFieldBase} from "./formFieldBase";
import {FormFieldType} from "../../enums/formFieldType";
import {Checkmark} from "../../enums/checkmark";
import {FormFieldCommonRequest, FormFieldCommonResponse} from "./formField";

type TitleBase = {
    checkmark?: Checkmark;
};

type TitleRequest = TitleBase & {
    fields?: FormFieldCommonRequest[];
};

type TitleResponse = TitleBase & {
    fields?: FormFieldCommonResponse[];
};

export type FormFieldTitleRequest = FormFieldBase & {
    type?: typeof FormFieldType.Title;
    value?: TitleRequest;
};

export type FormFieldTitleResponse = FormFieldBase & {
    type?: typeof FormFieldType.Title;
    value?: TitleResponse;
};

/** @deprecated Use FormFieldTitleRequest or FormFieldTitleResponse */
export type FormFieldTitle = FormFieldTitleRequest | FormFieldTitleResponse;
