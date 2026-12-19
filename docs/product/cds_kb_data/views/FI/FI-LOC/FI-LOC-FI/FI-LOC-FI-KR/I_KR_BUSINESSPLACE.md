---
name: I_KR_BUSINESSPLACE
description: "KR Businessplace"
app_component: FI-LOC-FI-KR
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FI
  - FI-LOC
  - FI-LOC-FI
  - interface-view
  - component:FI-LOC-FI-KR
  - lob:Finance
---
# I_KR_BUSINESSPLACE

**KR Businessplace**

| Property | Value |
|---|---|
| App Component | `FI-LOC-FI-KR` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `Branch` | ✓ | |  |  | `CHAR(4)` | Business Place |
| `CompanyCode` | ✓ | |  |  | `CHAR(4)` | Company Code |
| `TaxNumber1` |  | |  |  | `CHAR(16)` | Tax Number 1 |
| `VATRegistration` |  | |  | `TaxNumber2` | `CHAR(11)` | Tax Number 2 |
| `CompanyName` |  | |  |  | `CHAR(40)` | Name 1 |
| `ReportingCompany` |  | |  | `CorporationNumber` | `CHAR(48)` | Parameter value |
| `TaxInvoiceRepresentativeName` |  | |  |  | `CHAR(10)` | Name of Representative |
| `IndustryType` |  | |  |  | `CHAR(30)` | Type of Industry |
| `BusinessType` |  | |  |  | `CHAR(30)` | Type of Business |
| `DistrictTaxOffice` |  | |  |  | `CHAR(3)` | District Tax Office |
| `BusinessPlaceName` |  | |  |  | `CHAR(30)` | Name |
| `PostalCode` |  | |  |  | `CHAR(10)` | City Postal Code |
| `AddressName` |  | |  | `cast( AddressName as idkr_addressname)` | `CHAR(142)` | Business Place Address for South Korea |
| `PhoneNumber` |  | |  |  | `CHAR(30)` | Telephone No.: Dialing Code and Number |
| `CityName` |  | |  |  | `CHAR(40)` | City |
| `StreetName` |  | |  |  | `CHAR(60)` | Street |
| `HouseNumber` |  | |  |  | `CHAR(10)` | House Number |
| `HouseNumberSupplementText` |  | |  |  | `CHAR(10)` | House number supplement |
| `ResponsibleDepartmentName` |  | |  |  | `CHAR(100)` | Department of Person Responsible |
| `ResponsiblePersonName` |  | |  |  | `CHAR(100)` | Name of Person Responsible |
| `ResponsiblePersonEmailAddress` |  | |  |  | `CHAR(100)` | Email Address of Person Responsible |
| `NatlTaxServiceRegnNumber` |  | |  |  | `NUMC(8)` | National Tax Service Registration Number |
| `TaxInvoiceRepresentativeName1` |  | |  |  | `CHAR(100)` | Name of Representative |
| `IndustryTypeList` |  | |  |  | `CHAR(100)` | Type of Industry |
| `BusinessTypeList` |  | |  |  | `CHAR(100)` | Type of Business |
| `MobilePhoneNumber` |  | |  |  | `CHAR(30)` | Telephone No.: Dialing Code and Number |
| `KR_TaxBusinessCode` |  | |  |  | `CHAR(30)` | General Taxable VAT Declaration Business Code |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IKRBUSINESSPLACE'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'VAT Reporting Business Place'
@ClientHandling.algorithm: #SESSION_VARIABLE
@VDM.viewType: #COMPOSITE
//@VDM.viewType: #BASIC
@AbapCatalog.preserveKey:true
//@AccessControl.personalData.blocking: #REQUIRED   //CE2005
@AccessControl.personalData.blocking: #BLOCKED_DATA_INCLUDED   //CE2005
@ObjectModel.usageType.sizeCategory: #XL
@ObjectModel.usageType.serviceQuality: #D
@ObjectModel.usageType.dataClass: #MIXED
@Metadata.ignorePropagatedAnnotations:true
@ObjectModel.supportedCapabilities:
   [ #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE, #UI_PROVIDER_PROJECTION_SOURCE ]     //CE2011   
define view I_KR_BusinessPlace as select from P_KR_I18NBusinessPlace {
    //@Consumption.filter : { selectionType: #RANGE, multipleSelections : true}
    @Consumption.valueHelpDefinition: [{ entity :{ name : 'I_BusinessPlaceVH', element: 'BusinessPlace'}, useAsTemplate : true }]
    @ObjectModel.text.element: [ 'BusinessPlaceName' ]
    key Branch,
    //@Consumption.filter : { selectionType: #SINGLE, multipleSelections : true}
    @Consumption.valueHelpDefinition: [{ entity :{ name : 'I_CompanyCodeVH', element: 'CompanyCode'}, useAsTemplate : true }]
    @ObjectModel.text.element: [ 'CompanyName' ]
    key CompanyCode,
    TaxNumber1,
    TaxNumber2 as VATRegistration,
    CompanyName,
    CorporationNumber as ReportingCompany,
    TaxInvoiceRepresentativeName,
    IndustryType,
    BusinessType,
    DistrictTaxOffice,
    BusinessPlaceName,
    PostalCode,
    cast( AddressName as idkr_addressname) as AddressName,
    PhoneNumber,
    CityName,
    StreetName,
    HouseNumber,
    HouseNumberSupplementText,
    ResponsibleDepartmentName,
    ResponsiblePersonName,
    ResponsiblePersonEmailAddress,
    NatlTaxServiceRegnNumber ,
    TaxInvoiceRepresentativeName1,
    IndustryTypeList,
    BusinessTypeList,
    MobilePhoneNumber, //CE 2208 General VAT Form
    KR_TaxBusinessCode //CE2308 General taxpayer VAT report txt file
}
```
