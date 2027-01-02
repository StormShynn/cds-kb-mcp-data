---
name: I_CACHARGESSCHEMA
description: "Cachargesschema"
semantic_vi: "Cung cấp định nghĩa các sơ đồ phí được sử dụng trong kế toán hợp đồng, cho phép hệ thống xác định các khoản phí áp dụng cho hợp đồng và cách tính chúng."
keywords:
  - "charge schema"
  - "contract accounting"
  - "fi-ca"
  - "billing"
  - "định nghĩa phí"
  - "hợp đồng"
  - "kế toán"
  - "sơ đồ phí"
  - "fi"
  - "finance"
semantic_en: "Provides the definition of charge schemas used in contract accounting, enabling the system to identify which charges apply to a contract and how they are calculated."
app_component: FI-CA-2CL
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
  - FI-CA
  - interface-view
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CACHARGESSCHEMA

**Cachargesschema**

| Property | Value |
|---|---|
| App Component | `FI-CA-2CL` |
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
| `CAChargesSchema` | ✓ | |  | `chgid` | `CHAR(2)` | Charges Schedule |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CAChargesSchemaText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Charges Schema'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                representativeKey: 'CAChargesSchema',
                sapObjectNodeType.name: 'ContrAcctgChargesSchema',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CAChargesSchema
  as select from tfk047e

  association [0..*] to I_CAChargesSchemaText as _Text on $projection.CAChargesSchema = _Text.CAChargesSchema

{
      @ObjectModel.text.association: '_Text'
  key chgid as CAChargesSchema,

      _Text
}
```
