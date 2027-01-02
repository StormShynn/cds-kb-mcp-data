---
name: I_CREDITACCOUNTADDITIONALINFO
description: "Creditaccountadditionalinfo"
app_component: FIN-FSCM-CR-2CL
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
  - FIN
  - FIN-FSCM
  - FIN-FSCM-CR
  - interface-view
  - credit
  - component:FIN-FSCM-CR-2CL
  - lob:Other
---
# I_CREDITACCOUNTADDITIONALINFO

**Creditaccountadditionalinfo**

| Property | Value |
|---|---|
| App Component | `FIN-FSCM-CR-2CL` |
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
| `BusinessPartner` | ✓ | |  | `partner` | `CHAR(10)` | Business Partner Number |
| `CreditSegment` | ✓ | |  | `cast(criter as ukm_credit_sgmnt preserving type)` | `CHAR(10)` | Credit Segment |
| `CrdtAcctInformationCategory` | ✓ | |  | `addtype` | `NUMC(2)` | Information Category |
| `CrdtAcctInformationType` | ✓ | |  | `data_type` | `NUMC(2)` | Information Type |
| `CrdtAcctAddInfoUTCDateTime` | ✓ | |  | `timestamp` | `DEC(15)` | UTC Time Stamp in Short Form (YYYYMMDDhhmmss) |
| `AdditionalCreditDocSequence` | ✓ | |  | `counter` | `NUMC(4)` | Counter |
| `ExceptionIsCreditCheckRelevant` |  | |  | `cast(xfeld as ukm_check_relevant preserving type )` | `CHAR(1)` | Relevance for Credit Check |
| `AddlCreditDocAmtInTransacCrcy` |  | |  | `amnt` | `CURR(15)` | Amount |
| `TransactionCurrency` |  | |  | `curr` | `CUKY(5)` | Currency |
| `ValidityStartDate` |  | |  | `cast(datefr as ukm_validity_start_date preserving type )` | `DATS(8)` | Start Date of Validity |
| `ValidityEndDate` |  | |  | `cast(dateto as ukm_validity_end_date preserving type)` | `DATS(8)` | End Date of Validity |
| `CreditAccountResubmissionDate` |  | |  | `cast(addate as ukm_resubmission_date preserving type)` | `DATS(8)` | Resubmission Date |
| `AdditionalCreditDocComment` |  | |  | `cast(text as ukm_comment preserving type)` | `CHAR(60)` | Additional Information |
| `_BusinessPartner` | | ✓ | | | | |
| `_CreditManagementSegment` | | ✓ | | | | |
| `_CrdtAcctInfoCategory` | | ✓ | | | | |
| `_CrdtAcctInformationType` | | ✓ | | | | |
| `_Currency` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BusinessPartner` | `I_BusinessPartner` | [0..1] |
| `_CreditManagementSegment` | `I_CreditManagementSegment` | [0..1] |
| `_CrdtAcctInfoCategory` | `I_CrdtAcctInfoCategory` | [0..1] |
| `_CrdtAcctInformationType` | `I_CrdtAcctInformationType` | [0..1] |
| `_Currency` | `I_Currency` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Credit Account Additional Information'
@AbapCatalog.sqlViewName: 'ICRDTACCTADDINFO'
@VDM.viewType: #BASIC
@AbapCatalog.buffering.status: #NOT_ALLOWED
@AccessControl.personalData.blocking: #REQUIRED
@AccessControl.authorizationCheck: #CHECK
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.representativeKey: 'AdditionalCreditDocSequence'
@ObjectModel.usageType.serviceQuality: #B
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #TRANSACTIONAL
@Analytics.internalName:#LOCAL
@AbapCatalog.preserveKey:true
@AbapCatalog.compiler.compareFilter:true
@Metadata.ignorePropagatedAnnotations:true
@Metadata.allowExtensions:true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,
                                     #CDS_MODELING_DATA_SOURCE ]
@Consumption.dbHints: [ 'USE_HEX_PLAN' ]                                      
define view I_CreditAccountAdditionalInfo
  as select from bp3100

  association [0..1] to I_BusinessPartner         as _BusinessPartner         on  $projection.BusinessPartner = _BusinessPartner.BusinessPartner
  association [0..1] to I_CreditManagementSegment as _CreditManagementSegment on  $projection.CreditSegment = _CreditManagementSegment.CreditSegment
  association [0..1] to I_CrdtAcctInfoCategory    as _CrdtAcctInfoCategory    on  $projection.CrdtAcctInformationCategory = _CrdtAcctInfoCategory.CrdtAcctInformationCategory
  association [0..1] to I_CrdtAcctInformationType as _CrdtAcctInformationType on  $projection.CrdtAcctInformationCategory = _CrdtAcctInformationType.CrdtAcctInformationCategory
                                                                              and $projection.CrdtAcctInformationType     = _CrdtAcctInformationType.CrdtAcctInformationType
  association [0..1] to I_Currency                as _Currency                on  $projection.TransactionCurrency = _Currency.Currency
{
      @ObjectModel.foreignKey.association: '_BusinessPartner'
  key partner                                                  as BusinessPartner,
      @ObjectModel.foreignKey.association: '_CreditManagementSegment'
  key cast(criter as ukm_credit_sgmnt preserving type)         as CreditSegment,
      @ObjectModel.foreignKey.association: '_CrdtAcctInfoCategory'
  key addtype                                                  as CrdtAcctInformationCategory,
      @ObjectModel.foreignKey.association: '_CrdtAcctInformationType'
  key data_type                                                as CrdtAcctInformationType,
      @Semantics.businessDate.from:true
  key timestamp                                                as CrdtAcctAddInfoUTCDateTime,
  key counter                                                  as AdditionalCreditDocSequence,

      @Semantics: { booleanIndicator: true }
      cast(xfeld as ukm_check_relevant preserving type )       as ExceptionIsCreditCheckRelevant,

      @Semantics: { amount: { currencyCode: 'TransactionCurrency' } }
      amnt                                                     as AddlCreditDocAmtInTransacCrcy,

      @Semantics: { currencyCode: true }
      curr                                                     as TransactionCurrency,

      @Semantics: { businessDate: { from: true } }
      cast(datefr as ukm_validity_start_date preserving type ) as ValidityStartDate,

      @Semantics: { businessDate: { to: true } }
      cast(dateto as ukm_validity_end_date preserving type)    as ValidityEndDate,

      @Semantics: { businessDate: { at: true } }
      cast(addate as ukm_resubmission_date preserving type)    as CreditAccountResubmissionDate,

      @Semantics: { text: true }
      cast(text as ukm_comment preserving type)                as AdditionalCreditDocComment,

      _BusinessPartner,
      _CreditManagementSegment,
      _CrdtAcctInfoCategory,
      _CrdtAcctInformationType,
      _Currency
};
```
