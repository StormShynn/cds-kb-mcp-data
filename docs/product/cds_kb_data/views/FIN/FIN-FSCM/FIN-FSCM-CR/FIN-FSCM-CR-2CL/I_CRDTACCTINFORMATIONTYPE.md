---
name: I_CRDTACCTINFORMATIONTYPE
description: "Crdtacctinformationtype"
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
  - component:FIN-FSCM-CR-2CL
  - lob:Other
---
# I_CRDTACCTINFORMATIONTYPE

**Crdtacctinformationtype**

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
| `CrdtAcctInformationCategory` | ✓ | |  | `infocategory` | `NUMC(2)` | Category of Additional Information in SAP Credit Management |
| `CrdtAcctInformationType` | ✓ | |  | `infotype` | `NUMC(2)` | Type of Additional Information for Business Partner |
| `_Text` | | ✓ | | | | |
| `_CrdtAcctInfoCategory` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CrdtAcctInformationTypeText` | [0..*] |
| `_CrdtAcctInfoCategory` | `I_CrdtAcctInfoCategory` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Information Type at Credit Mgmt Account'
@VDM: { viewType:  #BASIC,
        lifecycle: { contract.type: #PUBLIC_LOCAL_API }
      }

//@ObjectModel: { dataCategory: #TEXT,
@ObjectModel:  { usageType: { serviceQuality: #A,
                              sizeCategory:   #S,
                              dataClass:      #CUSTOMIZING
                            },
                representativeKey: 'CrdtAcctInformationType',
                supportedCapabilities: [#SQL_DATA_SOURCE,
                                        #CDS_MODELING_DATA_SOURCE,
                                        #CDS_MODELING_ASSOCIATION_TARGET
                                     ]
              }

@AbapCatalog: { sqlViewName: 'ICRDTACCTINFTYP',
                compiler.compareFilter: true,
                preserveKey: true
              }

@AccessControl:  { authorizationCheck: #NOT_REQUIRED }

@ClientHandling: { algorithm: #SESSION_VARIABLE }
@Metadata.ignorePropagatedAnnotations:true
define view I_CrdtAcctInformationType
  as select from ukm_infotyp

  association [0..*] to I_CrdtAcctInformationTypeText as _Text                 on  $projection.CrdtAcctInformationCategory = _Text.CrdtAcctInformationCategory
                                                                               and $projection.CrdtAcctInformationType     = _Text.CrdtAcctInformationType
  association [0..1] to I_CrdtAcctInfoCategory        as _CrdtAcctInfoCategory on  $projection.CrdtAcctInformationCategory = _CrdtAcctInfoCategory.CrdtAcctInformationCategory
{
      @ObjectModel.foreignKey.association: '_CrdtAcctInfoCategory'
  key infocategory as CrdtAcctInformationCategory,

      @ObjectModel.text.association: '_Text'
  key infotype     as CrdtAcctInformationType,

      //Exposed associations
      _Text,
      _CrdtAcctInfoCategory
}
```
