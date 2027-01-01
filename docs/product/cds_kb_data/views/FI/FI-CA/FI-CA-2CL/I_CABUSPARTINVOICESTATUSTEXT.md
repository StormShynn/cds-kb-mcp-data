---
name: I_CABUSPARTINVOICESTATUSTEXT
description: "CABusiness PartnerINVOICESTATUSTEXT"
semantic_vi: "Cung cấp văn bản địa phương hóa cho trạng thái hóa đơn đối tác kinh doanh được sử dụng trong quy trình lập hóa đơn FI‑CA, cho phép ứng dụng hiển thị mô tả trạng thái theo ngôn ngữ của người dùng."
keywords:
  - "business partner"
  - "invoice status"
  - "text view"
  - "fi-ca"
  - "localized text"
  - "đối tác kinh doanh"
  - "trạng thái hóa đơn"
  - "địa phương hóa"
  - "billing"
  - "finance"
  - "lịch sử"
semantic_en: "Provides the localized text for a business partner invoice status used in FI‑CA billing processes, allowing applications to display the status description in the user’s language."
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
  - business-partner
  - text
  - status
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CABUSPARTINVOICESTATUSTEXT

**CABusiness PartnerINVOICESTATUSTEXT**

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
| `CABusPartnerInvoiceStatus` | ✓ | |  | `cast( left( dd07t.domvalue_l,2 ) as inv_status_dc_kk preserving type )` | `CHAR(2)` | Invoice Status |
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `CABusPartnerInvoiceStatusText` |  | |  | `cast( ddtext as inv_status_dc_text_kk preserving type )` | `CHAR(60)` | Description for Status of Invoice |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Business Partner Invoice Status - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CABusPartnerInvoiceStatus',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CABusPartInvoiceStatusText
  as select from dd07t
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  key cast( left( dd07t.domvalue_l,2 ) as inv_status_dc_kk preserving type ) as CABusPartnerInvoiceStatus,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key cast( ddlanguage as spras preserving type )                            as Language,

      @Semantics.text
      cast( ddtext as inv_status_dc_text_kk preserving type )                as CABusPartnerInvoiceStatusText,

      _Language
}
where
      domname  = 'INV_STATUS_DC_KK'
  and as4local = 'A'
```
