import {FormFieldBase} from "./formFieldBase";
import {FormFieldType} from "../../enums/formFieldType";
import {FormFieldCommonRequest, FormFieldCommonResponse} from "./formField";

type MultipleChoiceBase = {
    choice_id?: number;
    choice_ids?: number[];
    choice_names?: string[];
};

type MultipleChoiceRequest = MultipleChoiceBase & {
    fields?: FormFieldCommonRequest[];
};

type MultipleChoiceResponse = MultipleChoiceBase & {
    fields?: FormFieldCommonResponse[];
};

export type FormFieldMultipleChoiceRequest = FormFieldBase & {
    type?: typeof FormFieldType.MultipleChoice;
    value?: MultipleChoiceRequest;
};

export type FormFieldMultipleChoiceResponse = FormFieldBase & {
    type?: typeof FormFieldType.MultipleChoice;
    value?: MultipleChoiceResponse;
};

/** @deprecated Use FormFieldMultipleChoiceRequest or FormFieldMultipleChoiceResponse */
export type FormFieldMultipleChoice = FormFieldMultipleChoiceRequest | FormFieldMultipleChoiceResponse;
