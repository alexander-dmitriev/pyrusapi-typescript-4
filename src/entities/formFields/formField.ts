import {FormFieldAuthor} from "./formFieldAuthor";
import {FormFieldCatalog} from "./formFieldCatalog";
import {FormFieldCheckmark} from "./formFieldCheckmark";
import {FormFieldCreateDate} from "./formFieldCreateDate";
import {FormFieldDate} from "./formFieldDate";
import {FormFieldDueDate} from "./formFieldDueDate";
import {FormFieldDueDateTime} from "./formFieldDueDateTime";
import {FormFieldEmail} from "./formFieldEmail";
import {FormFieldFile} from "./formFieldFile";
import {FormFieldFlag} from "./formFieldFlag";
import {FormFieldFormLink} from "./formFieldFormLink";
import {FormFieldMoney} from "./formFieldMoney";
import {FormFieldMultipleChoiceRequest, FormFieldMultipleChoiceResponse} from "./formFieldMultipleChoice";
import {FormFieldNewFile} from "./formFieldNewFile";
import {FormFieldNote} from "./formFieldNote";
import {FormFieldNumber} from "./formFieldNumber";
import {FormFieldPerson} from "./formFieldPerson";
import {FormFieldPhone} from "./formFieldPhone";
import {FormFieldProject} from "./formFieldProject";
import {FormFieldStatus} from "./formFieldStatus";
import {FormFieldStep} from "./formFieldStep";
import {FormFieldTableRequest, FormFieldTableResponse} from "./formFieldTable";
import {FormFieldText} from "./formFieldText";
import {FormFieldTime} from "./formFieldTime";
import {FormFieldTitleRequest, FormFieldTitleResponse} from "./formFieldTitle";
import {
    FormFieldIdentifier,
    IdRequired,
    NameRequired,
} from "../../helpers/types";

type FormFieldLeaf =
    | FormFieldAuthor
    | FormFieldCatalog
    | FormFieldCheckmark
    | FormFieldCreateDate
    | FormFieldDate
    | FormFieldDueDate
    | FormFieldDueDateTime
    | FormFieldEmail
    | FormFieldFile
    | FormFieldFlag
    | FormFieldFormLink
    | FormFieldMoney
    | FormFieldNewFile
    | FormFieldNote
    | FormFieldNumber
    | FormFieldPerson
    | FormFieldPhone
    | FormFieldProject
    | FormFieldStatus
    | FormFieldStep
    | FormFieldText
    | FormFieldTime;

export type FormFieldCommonRequest =
    | FormFieldLeaf
    | FormFieldMultipleChoiceRequest
    | FormFieldTableRequest
    | FormFieldTitleRequest;

export type FormFieldCommonResponse =
    | FormFieldLeaf
    | FormFieldMultipleChoiceResponse
    | FormFieldTableResponse
    | FormFieldTitleResponse;

/** @deprecated Use FormFieldCommonRequest or FormFieldCommonResponse */
export type FormFieldCommon = FormFieldCommonRequest | FormFieldCommonResponse;

type IdAndNameRequired = IdRequired & NameRequired;

export type FormField = FormFieldCommonResponse & IdAndNameRequired;

export type FormFieldIdentified = FormFieldCommonRequest & FormFieldIdentifier;
