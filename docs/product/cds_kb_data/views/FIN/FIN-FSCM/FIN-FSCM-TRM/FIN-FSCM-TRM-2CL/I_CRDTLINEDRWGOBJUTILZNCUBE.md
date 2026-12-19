---
name: I_CRDTLINEDRWGOBJUTILZNCUBE
description: "Credit Line Drawing Obj Utilzn - Cube"
app_component: FIN-FSCM-TRM-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_CRDTLINEDRWGOBJUTILZNCUBE')/$value
semantic_en: "Credit Line Drawing Obj Utilzn - Cube"
tags:
  - FIN
  - component:FIN-FSCM-TRM-2CL
  - FIN-FSCM
  - FIN-FSCM-TRM
  - FIN-FSCM-TRM-2CL
  - interface-view
  - lob:finance
  - metadata-only
---
# I_CRDTLINEDRWGOBJUTILZNCUBE

**Credit Line Drawing Obj Utilzn - Cube**

| Property | Value |
|---|---|
| App Component | `FIN-FSCM-TRM-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-mcp-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_CRDTLINEDRWGOBJUTILZNCUBE')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `CompanyCode` |  | |  |  | `CHAR(4)` | Company Code |
| `FinancialTransaction` |  | |  |  | `CHAR(13)` | Financial Transaction |
| `KeyDate` |  | |  |  | `DATS(8)` | Key Date |
| `Counterparty` |  | |  |  | `CHAR(10)` | Counterparty Number |
| `SyndicatedCounterparty` |  | |  |  | `CHAR(10)` | Syndicated Counterparty |
| `FacilityAuthorizedCompanyCode` |  | |  |  | `CHAR(4)` | Company Code |
| `FcltyAuthorizedTransacCrcy` |  | |  |  | `CUKY(5)` | Currency Key |
| `FcltyAuthzdBusinessPartner` |  | |  |  | `CHAR(10)` | Authorized Business Partner |
| `FacilityAuthorizedProductType` |  | |  |  | `CHAR(3)` | Product Type |
| `FcltyAuthzdTransactionType` |  | |  |  | `CHAR(3)` | Financial Transaction Type |
| `CreditLineReportingPeriod` |  | |  |  | `CHAR(10)` | Reporting Period |
| `TransactionCurrency` |  | |  |  | `CUKY(5)` | Transaction Currency |
| `FinancialInstrumentProductType` |  | |  |  | `CHAR(3)` | Product Type |
| `FinancialInstrTransactionType` |  | |  |  | `CHAR(3)` | Financial Instrument Transaction Type |
| `FinancialInstrProductCategory` |  | |  |  | `NUMC(3)` | Financial Instrument Product Category |
| `FinInstrTransactionCategory` |  | |  |  | `NUMC(3)` | Transaction Category |
| `CompanyCodeCountry` |  | |  |  | `CHAR(3)` | Country/Region Key of Company Code |
| `Portfolio` |  | |  |  | `CHAR(10)` | Portfolio |
| `CreditLineIdentifier` |  | |  |  | `CHAR(3)` | Line of Credit |
| `CrdtLineDrwgObjectCompanyCode` |  | |  |  | `CHAR(4)` | Company Code |
| `CrdtLineDrwgObjectFinTransac` |  | |  |  | `CHAR(13)` | Financial Transaction |
| `CrdtLineDrawingObjectCurrency` |  | |  |  | `CUKY(5)` | FTR Assignment Management: Currency of Profile Change |
| `CrdtLineDrwgObjectProductType` |  | |  |  | `CHAR(3)` | Product Type |
| `CrdtLineDrwgObjTransactionType` |  | |  |  | `CHAR(3)` | Financial Instrument Transaction Type |
| `CrdtLineDrwgObjectCounterparty` |  | |  |  | `CHAR(10)` | Counterparty Number |
| `CrdtLineUtilznAmtInDrwgObjCrcy` |  | |  |  | `CURR(17)` | Utilized Amount in Transaction Currency |
| `UtilizedAmountInTransCrcy` |  | |  |  | `CURR(17)` | Utilized Amount in Transaction Currency |
| `UtilizedAmountInDisplayCrcy` |  | |  |  | `CURR(17)` | Utilized Amount in Display Currency |
| `DisplayCurrency` |  | |  |  | `CUKY(5)` | Display Currency |
| `FcltyTermEndExceededIsAllowed` |  | |  |  | `CHAR(1)` | Exceedance of End of Term |
| `ExchangeRateType` |  | |  |  | `CHAR(4)` | Exchange Rate Type |
| `FacilityAllCoCodesAreAllowed` |  | |  |  | `CHAR(1)` | Áll Company Codes Are Allowed |
| `FcltyAllCurrenciesAreAllowed` |  | |  |  | `CHAR(1)` | All currencies are allowed |
| `FcltyAllBizPartnersAreAllwd` |  | |  |  | `CHAR(1)` | All business partners are allowed |
| `FcltyAllTransacTypesAreAllwd` |  | |  |  | `CHAR(1)` | All transaction types are allowed |
