---
name: I_CAAPPLICATIONAREATEXT
description: "Caapplicationareatext"
semantic_vi: "Cung cấp văn bản địa phương hóa cho vùng ứng dụng FI‑CA, bao gồm khóa vùng ứng dụng, ngôn ngữ và văn bản tương ứng được sử dụng trong giao diện người dùng và báo cáo."
keywords:
  - "fi-ca"
  - "application area"
  - "localized text"
  - "text view"
  - "language"
  - "user interface"
  - "report"
  - "địa phương hóa"
  - "vùng ứng dụng"
  - "điều khoản"
semantic_en: "Provides the localized text for a FI‑CA application area, exposing the application area key, language, and the corresponding text used in user interfaces and reports."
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
  - text-view
  - text
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CAAPPLICATIONAREATEXT

**Caapplicationareatext**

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
| `CAApplicationArea` | ✓ | |  |  | `CHAR(1)` | Application Area |
| `Language` | ✓ | |  | `cast( DomainText.ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `CAApplicationAreaText` |  | |  | `cast( DomainText.ddtext as applk_text_kk preserving type )` | `CHAR(60)` | Description for Application Area |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AbapCatalog.viewEnhancementCategory: [#NONE]

@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Application Area - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CAApplicationArea',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CAApplicationAreaText

  as select from           I_CAApplicationArea as ApplArea
    left outer to one join dd07t               as DomainText on  ApplArea.CAApplicationArea = DomainText.domvalue_l
                                                             and DomainText.domname         = 'APPLK_KK'
                                                             and DomainText.as4local        = 'A'
  
    association [0..1] to I_Language          as _Language on $projection.Language = _Language.Language

{
  key ApplArea.CAApplicationArea                                 as CAApplicationArea,

      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key cast( DomainText.ddlanguage as spras preserving type )     as Language,

      @Semantics.text
      cast( DomainText.ddtext as applk_text_kk preserving type ) as CAApplicationAreaText,

      _Language
}
```
