---
name: I_BR_NFITEM
description: "BR Nfitem"
semantic_vi: "View BR Nfitem CDS hiển thị dữ liệu hàng hóa hóa đơn, bao gồm tình trạng thuế và xác định cơ sở, cho sử dụng trong các ứng dụng tài chính và logistics."
keywords:
  - "invoice item"
  - "hàng hóa hóa đơn"
  - "tax situation"
  - "tình trạng thuế"
  - "base determination"
  - "xác định cơ sở"
  - "financial"
  - "tài chính"
  - "logistics"
  - "fi"
  - "fi-loc"
semantic_en: "The BR Nfitem CDS view exposes invoice item data, including tax situations and base determinations, for use in financial and logistics applications."
app_component: FI-LOC-LO-BR
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: yes
extensible_dev_ext: no
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FI
  - FI-LOC
  - FI-LOC-LO
  - interface-view
  - item-level
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_NFITEM

**BR Nfitem**

| Property | Value |
|---|---|
| App Component | `FI-LOC-LO-BR` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | Yes — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `BR_NotaFiscal` | ✓ | |  | `docnum` | `NUMC(10)` | Document Number |
| `BR_NotaFiscalItem` | ✓ | |  | `itmnum` | `NUMC(6)` | Document Item Number |
| `BR_ICMSTaxSituation` |  | |  | `cast(case NFItem.taxsit when 'A' then '41' when 'B' then '51' else concat(NFItem.taxsit, '0') end as logbr_taxsit preserving type)` | `CHAR(2)` | ICMS Tax Situation |
| `BR_IPITaxSituation` |  | |  | `cast(NFItem.taxsi2 as logbr_taxsi2 preserving type)` | `NUMC(5)` | IPI Tax Situation |
| `BR_ISSTaxSituation` |  | |  | `cast(NFItem.taxsi3 as logbr_isstaxsituation)` | `CHAR(80)` | ISS Tax Situation |
| `BR_COFINSTaxSituation` |  | |  | `cast(NFItem.taxsi4 as logbr_taxsi4 preserving type)` | `CHAR(2)` | COFINS Tax Situation |
| `BR_PISTaxSituation` |  | |  | `cast(NFItem.taxsi5 as logbr_taxsi5 preserving type)` | `CHAR(2)` | PIS Tax Situation |
| `BR_ICMSBaseDetn` |  | |  | `cast(NFItem.modbc as logbr_icms_base_det preserving type)` | `CHAR(1)` | ICMS Base Determination |
| `BR_ICMSSTBaseDetermination` |  | |  | `cast(NFItem.modbcst as logbr_icst_base_det preserving type)` | `CHAR(1)` | ICMS ST Base Determination |
| `BR_ICMSSTLegalClassfctn` |  | |  | `cast(NFItem.cest as logbr_cest preserving type)` | `CHAR(9)` | ICMS ST Legal Classification Code |
| `BR_SubstituteICMSAmount` |  | |  | `cast(NFItem.vicmssubstituto as logbr_vicmssubstituto preserving type)` | `DEC(15)` | Substitute ICMS Amount Charged in Previous Transaction |
| `BR_ICMSExemptionReason` |  | |  | `cast(NFItem.motdesicms as logbr_icmsexemptionreason preserving type)` | `CHAR(2)` | Exemption Reason |
| `BR_ICMSDefermentAmount` |  | |  | `cast(NFItem.vicmsdif as logbr_nfe_rfc_vicmsdif preserving type)` | `DEC(15)` | Deferment Amount |
| `BR_ICMSDeferralTaxRate` |  | |  | `cast(NFItem.picmsdef as logbr_picmsdef preserving type)` | `DEC(7)` | Tax Rate for ICMS Deferral |
| `BR_WithholdingICMSSTBaseAmount` |  | |  | `cast(NFItem.vbcstret as logbr_nfe_rfc_icmsstretbase preserving type)` | `CURR(15)` | Withholding ICMS ST Base |
| `BR_WithholdingICMSSTAmount` |  | |  | `cast(NFItem.vicmsstret as logbr_nfe_rfc_icmsstrettaxval preserving type)` | `CURR(15)` | Withholding ICMS ST Amount |
| `BR_IPILegalClassification` |  | |  | `cast(NFItem.cenq as logbr_ipi_legal_class_code preserving type)` | `CHAR(3)` | IPI Classification Code |
| `BR_TobaccoBeverageIPIClassfctn` |  | |  | `cast(NFItem.clenq as logbr_ipi_class_tbc_bev preserving type)` | `CHAR(5)` | IPI Tobacco/Beverage |
| `BR_IPIControlSealCode` |  | |  | `cast(NFItem.cselo as logbr_ipi_contr_seal_code preserving type)` | `CHAR(10)` | IPI Control Seal Code |
| `BR_IPIControlSealQuantityValue` |  | |  | `cast(NFItem.qselo as logbr_ipi_contr_seal_quan preserving type)` | `DEC(12)` | IPI Control Seal Quantity |
| `CostCenter` |  | |  | `kostl` | `CHAR(10)` | Cost Center |
| `ProfitCenter` |  | |  | `prctr` | `CHAR(10)` | Profit Centers |
| `InternalOrder` |  | |  | `aufnr` | `CHAR(12)` | Order Number |
| `ProjectNetwork` |  | |  | `nplnr` | `CHAR(12)` | Network Number for Account Assignment |
| `WBSElementInternalID` |  | |  | `ps_psp_pnr` | `NUMC(8)` | Work Breakdown Structure Element (WBS Element) |
| `CostObject` |  | |  | `kstrg` | `CHAR(12)` | Cost Objects |
| `Segment` |  | |  | `segment` | `CHAR(10)` | Segment for Segmental Reporting |
| `BR_NFNetFreightAmount` |  | |  | `netfre` | `CURR(15)` | Net freight value in document currency |
| `BR_NFNetInsuranceAmount` |  | |  | `netins` | `CURR(15)` | Net insurance value in document currency |
| `BR_NFNetOtherExpensesAmount` |  | |  | `netoth` | `CURR(15)` | Net expenses in document currency |
| `NetPriceAmount` |  | |  | `cast(NFItem.netpr as j_1bnfpri preserving type)` | `DEC(16)` | Net Price Including Tax |
| `NetValueAmount` |  | |  | `cast(NFItem.netwr as logbr_netamount preserving type)` | `CURR(15)` | Net Amount |
| `BR_NFItemType` |  | |  | `cast(NFItem.itmtyp as logbr_itmtyp preserving type)` | `CHAR(2)` | NF Item Type |
| `BR_ICMSOrISSIsIncludedInPrice` |  | |  | `incltx` | `CHAR(1)` | Value and price including ICMS/ISS |
| `BR_NFItemIsStatistical` |  | |  | `cast(NFItem.statit as logbr_statit preserving type)` | `CHAR(1)` | Statistical Item |
| `BR_NFIsServiceItem` |  | |  | `tmiss` | `CHAR(1)` | Service tax - no ICMS/IPI calculation |
| `Material` |  | |  | `matnr` | `CHAR(40)` | Material Number |
| `MaterialName` |  | |  | `maktx` | `CHAR(40)` | Material Description |
| `ValuationArea` |  | |  | `bwkey` | `CHAR(4)` | Valuation Area |
| `ValuationType` |  | |  | `cast(NFItem.bwtar as logbr_bwtar_d preserving type)` | `CHAR(10)` | Valuation Type |
| `MaterialGroup` |  | |  | `cast(NFItem.matkl as logbr_matkl preserving type)` | `CHAR(9)` | Material Group |
| `BR_CFOPCategory` |  | |  | `indus3` | `CHAR(2)` | Material CFOP Category |
| `QuantityInBaseUnit` |  | |  | `menge` | `QUAN(13)` | Quantity |
| `BaseUnit` |  | |  | `meins` | `UNIT(3)` | Base unit of measure |
| `Plant` |  | |  | `werks` | `CHAR(4)` | Plant |
| `Batch` |  | |  | `charg` | `CHAR(10)` | Batch Number |
| `BR_NFSourceDocumentType` |  | |  | `reftyp` | `CHAR(2)` | Reference type |
| `BR_NFSourceDocumentNumber` |  | |  | `cast(NFItem.refkey as logbr_refkey preserving type)` | `CHAR(35)` | Source Document Key |
| `BR_NFSourceDocumentItem` |  | |  | `refitm` | `NUMC(6)` | Reference item to source document |
| `BR_ReferenceNFNumber` |  | |  | `cast(NFItem.docref as logbr_docref preserving type)` | `NUMC(10)` | Reference NF |
| `BR_ReferenceNFItem` |  | |  | `cast(NFItem.itmref as logbr_itmref preserving type)` | `NUMC(6)` | NF Reference Item |
| `BR_NFPercentReturned` |  | |  | `cast(NFItem.pipidevol as logbr_nfe_pret preserving type)` | `DEC(5)` | Quantity Returned |
| `BR_NFNetDiscountAmount` |  | |  | `cast(NFItem.netdis as logbr_nfnetdiscountamount)` | `DEC(15)` | Net Discount Amount |
| `BR_ExemptedICMSAmount` |  | |  | `cast(NFItem.vicmsdeson as logbr_nfe_vicmsdeson preserving type)` | `DEC(15)` | ICMS Exemption Amount |
| `BR_ICMSStatisticalExemptionAmt` |  | |  | `cast(NFItem.ststcl_vicmsdeson as logbr_ststcl_vicmsdeson preserving type)` | `DEC(15)` | Statistical Exemption Value of ICMS |
| `BR_ICMSSTMarginAddedPercent` |  | |  | `cast(NFItem.p_mvast as logbr_pmvast preserving type)` | `DEC(7)` | Margin percentage of value Added from ICMS ST |
| `BR_CPRBIsRelevant` |  | |  | `cprb` | `CHAR(1)` | CPRB Relevance |
| `BR_NFTotalAmount` |  | |  | `netwrt` | `CURR(15)` | Net value/Freight/Insurance/Expenses/Discount |
| `BR_CFOPCode` |  | |  | `cast(NFItem.cfop as logbr_cfopcode preserving type)` | `CHAR(10)` | CFOP Code and Extension |
| `BR_MaterialOrigin` |  | |  | `cast(NFItem.matorg as logbr_matorg preserving type)` | `CHAR(1)` | Material Origin |
| `BR_MaterialUsage` |  | |  | `cast(NFItem.matuse as logbr_matuse preserving type)` | `CHAR(1)` | Material Usage |
| `IsProducedInhouse` |  | |  | `cast(NFItem.ownpro as logbr_ownpro preserving type)` | `CHAR(1)` | Produced in-House |
| `NCMCode` |  | |  | `cast(NFItem.nbm as logbr_steuc preserving type)` | `CHAR(16)` | Control Code |
| `BR_NBSCode` |  | |  | `cast(NFItem.nbs as logbr_nbs preserving type)` | `CHAR(20)` | NBS Code |
| `BR_EFDREINFServiceCode` |  | |  | `reinf_service_code` | `CHAR(9)` | EFD-REINF Service Type Code |
| `BR_LC116ServiceCode` |  | |  | `lc116_service_code` | `CHAR(5)` | LC 116 Service Type Code |
| `BR_ISSBenefitCode` |  | |  | `cbenef_iss` | `CHAR(10)` | Benefit Code for ISS Tax |
| `BR_CSTISSCode` |  | |  | `municipal_iss_taxsit` | `CHAR(3)` | CST for ISS Defined by Municipality |
| `BR_NFApproximateTotalTaxAmount` |  | |  | `cast(NFItem.vtottrib as logbr_nf_vtottrib)` | `DEC(15)` | Approximate Tax |
| `BR_FCINumber` |  | |  | `cast(NFItem.nfci as logbr_nfe_nfci preserving type)` | `CHAR(36)` | FCI Number |
| `BR_ICMSTaxLaw` |  | |  | `cast(NFItem.taxlw1 as logbr_taxlw1 preserving type)` | `CHAR(3)` | Tax Law ICMS |
| `BR_IPITaxLaw` |  | |  | `cast(NFItem.taxlw2 as logbr_taxlw2 preserving type)` | `CHAR(3)` | Tax Law IPI |
| `BR_ISSTaxLaw` |  | |  | `taxlw3` | `CHAR(3)` | ISS Tax Law |
| `BR_COFINSTaxLaw` |  | |  | `taxlw4` | `CHAR(3)` | COFINS Tax Law |
| `BR_PISTaxLaw` |  | |  | `cast(NFItem.taxlw5 as logbr_taxlw5 preserving type)` | `CHAR(3)` | Tax Law PIS |
| `GLAccount` |  | |  | `cast(NFItem.cod_cta as logbr_gl_account preserving type)` | `CHAR(10)` | G/L Account Number |
| `PurchaseOrder` |  | |  | `xped` | `CHAR(15)` | Purchase Order Number |
| `PurchaseOrderItem` |  | |  | `cast(NFItem.nitemped as logbr_purch_ord_item_ext preserving type)` | `CHAR(6)` | Purchase Order Item |
| `InternationalArticleNumber` |  | |  | `cast(NFItem.cean as logbr_article_number preserving type)` | `CHAR(18)` | European Article Number |
| `BR_NFExternalItemNumber` |  | |  | `cast(NFItem.num_item as logbr_ext_item_num preserving type)` | `NUMC(3)` | External Item Number |
| `BR_RECOPINumber` |  | |  | `cast(NFItem.nrecopi as logbr_recopi preserving type)` | `CHAR(20)` | Registro e Controle das Operações com o Papel Imune |
| `BR_ISSSuspensionProcess` |  | |  | `cast(NFItem.nprocesso as logbr_nfe_nprocesso preserving type)` | `CHAR(30)` | Process Number |
| `BR_NFTributaryQuantity` |  | |  | `cast(NFItem.menge_trib as logbr_qtdtrb preserving type)` | `DEC(15)` | Tributary Quantity |
| `BR_NFTributaryUnit` |  | |  | `cast(NFItem.meins_trib as logbr_unttrb preserving type)` | `UNIT(3)` | Tributary Unit of Measure |
| `BR_NFIsPhysicalMvtOfMaterial` |  | |  | `cast(NFItem.ind_mov as logbr_phys_move_mat preserving type)` | `CHAR(1)` | Material Movement |
| `BR_NFItemHasTaxIncentive` |  | |  | `indincentivo` | `NUMC(1)` | Tax Incentive |
| `BR_NFPriceAmountWithTaxes` |  | |  | `cast(NFItem.nfpri as j_1bnfpri preserving type)` | `DEC(16)` | Net Price Including Tax |
| `BR_NFValueAmountWithTaxes` |  | |  | `nfnet` | `CURR(15)` | Net Value including taxes |
| `BR_NFDiscountAmountWithTaxes` |  | |  | `nfdis` | `CURR(15)` | Discount value including taxes |
| `BR_NFFreightAmountWithTaxes` |  | |  | `nffre` | `CURR(15)` | Freight value including taxes |
| `BR_NFInsuranceAmountWithTaxes` |  | |  | `nfins` | `CURR(15)` | Insurance value including taxes |
| `BR_NFExpensesAmountWithTaxes` |  | |  | `nfoth` | `CURR(15)` | Expenses including taxes |
| `BR_NFExemptedICMSWithTaxes` |  | |  | `nficmsdeson` | `DEC(15)` | Exemption Value of ICMS Including Taxes |
| `BR_NFTotalAmountWithTaxes` |  | |  | `nfnett` | `CURR(15)` | Net value/Freight/Insurance/Expenses/Discount |
| `BR_TaxCode` |  | |  | `mwskz` | `CHAR(2)` | Tax on Sales/Purchases Code |
| `ActivityNumber` |  | |  | `srvnr` | `CHAR(18)` | Activity Number |
| `CreditCalculationBaseCode` |  | |  | `nat_bc_cred` | `CHAR(2)` | Credit Basis |
| `BR_ReducnPctEffctvCalcBasis` |  | |  | `cast(NFItem.predbcefet as logbr_predbcefet preserving type)` | `DEC(7)` | Reduction Percentage of Effective Calculation Basis |
| `BR_EffctvCalcBasisAmount` |  | |  | `cast(NFItem.vbcefet as logbr_vbcefet preserving type)` | `CURR(15)` | Effective Calculation Basis Amount |
| `BR_EffectiveICMSRate` |  | |  | `picmsefet` | `DEC(7)` | Effective ICMS Rate |
| `BR_EffectiveICMSAmount` |  | |  | `cast(NFItem.vicmsefet as logbr_vicmsefet preserving type)` | `CURR(15)` | Effective ICMS Amount |
| `ProductionIsInRelevantScale` |  | |  | `cast(NFItem.indescala as logbr_indescala preserving type)` | `CHAR(1)` | Scale Production Indicator |
| `BR_ManufacturerCNPJ` |  | |  | `cast(case when NFItem.cnpjfab > '99999999999999' then '00000000000000' else NFItem.cnpjfab end as logbr_cnpj_numc)` | `NUMC(14)` | [DEPRECATED] CNPJ Numeric |
| `BR_ManufacturerCNPJ_2` |  | |  | `cast(NFItem.cnpjfab as logbr_cnpjfab preserving type)` | `CHAR(14)` | CNPJ of the Manufacturer |
| `TaxIncentiveCode` |  | |  | `cast(NFItem.cbenef as logbr_cbenef preserving type)` | `CHAR(10)` | State Tax Incentive Code |
| `BR_ICMSSTDestTaxBaseAmount` |  | |  | `cast(NFItem.vbcstdest as logbr_vbcstdest preserving type)` | `CURR(15)` | ICMS ST Basis Destination State |
| `BR_ICMSSTDestTaxAmount` |  | |  | `cast(NFItem.vicmsstdest as logbr_vicmsstdest preserving type)` | `CURR(15)` | ICMS ST for Destination State |
| `BR_FCPOnICMSSTWithheldBaseAmt` |  | |  | `cast(NFItem.vbcfcpstret as logbr_vbcfcpstret preserving type)` | `CURR(15)` | Withheld FCP Calculation Basis |
| `BR_FCPonICMSSTWithheldRate` |  | |  | `cast(NFItem.pfcpstret as logbr_pfcpstret preserving type)` | `DEC(7)` | Withheld FCP ST |
| `CustomsChargesAmount` |  | |  | `cast(NFItem.vdespadu as logbr_vdespadu preserving type)` | `DEC(15)` | Customs Expense Amount |
| `BR_FCPOnICMSSTWithheldAmount` |  | |  | `cast(NFItem.vfcpstret as logbr_vfcpstret preserving type)` | `DEC(15)` | Withheld FCP ST Amount |
| `BR_IOFTaxAmount` |  | |  | `cast(NFItem.viof as logbr_viof preserving type)` | `DEC(15)` | IOF Amount |
| `BR_ICMSSTRateIncludingFCP` |  | |  | `pst` | `DEC(7)` | Final Consumer Rate |
| `BR_NFeStatisticalAmount` |  | |  | `voutro` | `DEC(15)` | Statistical Amount |
| `SalesDocumentCurrency` |  | | `_BR_NFDocumentCurrency` | `SalesDocumentCurrency` | `CUKY(5)` | SD Document Currency |
| `BR_NFPartnerCNAE` |  | |  | `item_cnae_partner` | `CHAR(7)` | CNAE Code for Partner |
| `BR_BusinessPlaceCNAE` |  | |  | `item_cnae_bupla` | `CHAR(7)` | CNAE Business Place Code |
| `BR_NFFreightNature` |  | |  | `ind_nat_frt` | `CHAR(1)` | Freight Nature Indicator |
| `BR_InternalBarcode` |  | |  | `cast(NFItem.cbarra as logbr_cbarra preserving type)` | `CHAR(30)` | Internal Barcode |
| `BR_InternalTributaryBarcode` |  | |  | `cast(NFItem.cbarra_trib as logbr_cbarra_trib preserving type)` | `CHAR(30)` | Internal Tributary Barcode |
| `BR_NFIsPISSTInTotalAmount` |  | |  | `cast(NFItem.indsomapisst as logbr_indsomapisst preserving type)` | `CHAR(1)` | Indicator of PIS ST in the Nota Fiscal Total |
| `BR_PISSTInNFTotal` |  | |  | `cast(NFItem.indsomapisst as logbr_indsomapisst preserving type)` | `CHAR(1)` | Indicator of PIS ST in the Nota Fiscal Total |
| `BR_PISSTTaxAmount` |  | |  | `cast(NFItem.pisst as logbr_pisst preserving type)` | `CURR(15)` | PIS ST Value |
| `BR_PISSTTaxIncludedTaxAmount` |  | |  | `cast(NFItem.nfpisst as logbr_nfpisst preserving type)` | `CURR(15)` | PIS ST Value Including Taxes |
| `BR_NFIsCOFINSSTInTotalAmount` |  | |  | `cast(NFItem.indsomacofinsst as logbr_indsomacofinsst preserving type)` | `CHAR(1)` | Indicator of COFINS ST in the Nota Fiscal Total |
| `BR_COFINSSTInNFTotal` |  | |  | `cast(NFItem.indsomacofinsst as logbr_indsomacofinsst preserving type)` | `CHAR(1)` | Indicator of COFINS ST in the Nota Fiscal Total |
| `BR_COFINSSTTaxAmount` |  | |  | `cast(NFItem.cofinsst as logbr_cofinsst preserving type)` | `CURR(15)` | COFINS ST Value |
| `BR_COFINSSTTxIncludedTaxAmount` |  | |  | `cast(NFItem.nfcofinsst as logbr_nfcofinsst preserving type)` | `CURR(15)` | COFINS ST Value Including Taxes |
| `BR_ExclICMSAmtFromPISAndCOFINS` |  | |  | `cast(NFItem.excluded_icms_from_piscofins as logbr_exc_icms_piscof preserving type)` | `DEC(15)` | ICMS Value Excluded from PIS/COFINS Calculation Base |
| `BR_ICMSDefermentPercent` |  | |  | `cast(NFItem.pdif as logbr_pdif preserving type)` | `DEC(7)` | ICMS Deferral Percentage |
| `BR_FCPOnICMSDefermentAmount` |  | |  | `cast(NFItem.vfcpdif as logbr_vfcpdif preserving type)` | `DEC(15)` | Deferred FCP Amount |
| `BR_FCPOnICMSDeferralTaxRate` |  | |  | `cast(NFItem.pfcpdef as logbr_pfcpdef preserving type)` | `DEC(7)` | Tax Rate for FCP Deferral |
| `BR_FCPOnICMSDefermentPercent` |  | |  | `cast(NFItem.pfcpdif as logbr_pfcpdif preserving type)` | `DEC(7)` | FCP Deferral Percentage |
| `BR_ExemptedICMSSTAmount` |  | |  | `cast(NFItem.vicmsstdeson as logbr_vicmsstdeson preserving type)` | `DEC(15)` | Exemption Amount of ICMS ST |
| `BR_ICMSSTExemptionReason` |  | |  | `cast(NFItem.motdesicmsst as logbr_motdesicmsst preserving type)` | `CHAR(2)` | ICMS ST Exemption Reason |
| `BR_NFMonoICMSDeferredAmount` |  | |  | `cast(NFItem.vicmsmonodif as logbr_vicmsmonodif preserving type)` | `DEC(15)` | ICMS deferred amount |
| `BR_NFAdRemICMSRetainedTaxRate` |  | |  | `cast(NFItem.adremicmsret as logbr_adremicmsret preserving type)` | `DEC(7)` | Ad rem tax rate of ICMS retained established for the product |
| `BR_NFMonoICMSRetainedAmount` |  | |  | `cast(NFItem.vicmsmonoret as logbr_vicmsmonoret preserving type)` | `DEC(15)` | ICMS retained amount |
| `BR_NFMonoRetainedTaxedQuantity` |  | |  | `cast(NFItem.qbcmonoret as logbr_qbcmonoret preserving type)` | `DEC(15)` | Retained taxed quantity |
| `BR_NFAdRemICMSReductionReason` |  | |  | `cast(NFItem.motredadrem as logbr_motredadrem preserving type)` | `CHAR(1)` | Reason for ad rem reduction |
| `BR_NFAdRemICMSReductionRate` |  | |  | `cast(NFItem.predadrem as logbr_predadrem preserving type)` | `DEC(5)` | ICMS ad rem percentage of reduction |
| `BR_NFMonoICMSOperationAmount` |  | |  | `cast(NFItem.vicmsmonoop as logbr_vicmsmonoop preserving type)` | `DEC(15)` | ICMS operation amount |
| `BR_NFAdRemICMSDeferralPercent` |  | |  | `cast(NFItem.adremicmspdif as logbr_adremicmspdif preserving type )` | `DEC(7)` | ICMS ad rem deferral percentage |
| `BR_FsclBnftCodeTxBaseReduction` |  | |  | `cast(NFItem.cbenef_rbc as logbr_rbcfiscalbenefitcode preserving type)` | `CHAR(10)` | State Fiscal Benefit Code ICMS Deferral with Base Reduction |
| `BR_IsICMSDdctdNFTotal` |  | |  | `cast(NFItem.inddeduzdeson as logbr_inddeduzdeson preserving type)` | `CHAR(1)` | Exempted ICMS value deduction from the nota fiscal total |
| `BR_IBSAndCBSIntTaxSitnCode` |  | |  | `cast(NFItem.taxsituation as logbr_tax_situation preserving type)` | `CHAR(3)` | Internal Tax Situation for CBS and IBS |
| `BR_IBSAndCBSTaxSituationCode` |  | |  | `cast(NFItem.cst as logbr_cbs_ibs_cst preserving type)` | `CHAR(3)` | Tax Situation Code for CBS and IBS |
| `BR_IBSAndCBSTaxClfnCode` |  | |  | `cast(NFItem.cclasstrib as logbr_cbs_ibs_cclasstrib preserving type )` | `CHAR(6)` | Tax Classification Code for CBS and IBS |
| `BR_StateIBSRate` |  | |  | `pibsuf` | `DEC(7)` | State IBS Rate |
| `BR_StateIBSDeferralPercent` |  | |  | `pdifibsuf` | `DEC(7)` | State IBS Deferral Percentage |
| `BR_StateIBSDeferralAmount` |  | |  | `vdifibsuf` | `DEC(15)` | State IBS Deferral Amount |
| `BR_StateIBSTaxRefundAmount` |  | |  | `vdevtribibsuf` | `DEC(15)` | State IBS Refund Amount |
| `BR_StateIBSRateReducnPercent` |  | |  | `predaliqibsuf` | `DEC(7)` | Percentage of Rate Reduction for State IBS |
| `BR_MunicipalIBSRate` |  | |  | `pibsmun` | `DEC(7)` | Municipal IBS Rate |
| `BR_MncplIBSDeferralPercent` |  | |  | `pdifibsmun` | `DEC(7)` | Municipal IBS Deferral Percentage |
| `BR_MncplIBSDeferralAmount` |  | |  | `vdifibsmun` | `DEC(15)` | Municipal IBS Deferral Amount |
| `BR_MncplIBSTaxRefundAmount` |  | |  | `vdevtribibsmun` | `DEC(15)` | Municipal IBS Refund Amount |
| `BR_MncplIBSRateReducnPercent` |  | |  | `predaliqibsmun` | `DEC(7)` | Percentage of Rate Reduction for Municipal IBS |
| `BR_CBSRate` |  | |  | `cast(NFItem.pcbs as logbr_pcbs preserving type )` | `DEC(7)` | CBS Rate |
| `BR_CBSDeferralPercent` |  | |  | `pdifcbs` | `DEC(7)` | CBS Deferral Percentage |
| `BR_CBSDeferralAmount` |  | |  | `vdifcbs` | `DEC(15)` | CBS Deferral Amount |
| `BR_CBSTaxRefundAmount` |  | |  | `vdevtribcbs` | `DEC(15)` | CBS Tax Refund Amount |
| `BR_CBSRateReducnPercent` |  | |  | `cast(NFItem.predaliqcbs as logbr_cbs_rate_reduction preserving type )` | `DEC(7)` | Percentage of Rate Reduction for CBS |
| `BR_IBSAndCBSRegularIntSitnCode` |  | |  | `cast(NFItem.taxsituationreg as logbr_tax_situation preserving type)` | `CHAR(3)` | Internal Tax Situation for CBS and IBS |
| `BR_IBSAndCBSRegularTaxSitnCode` |  | |  | `cstreg` | `CHAR(3)` | IBS and CBS Tax Situation Code for Regular Taxation |
| `BR_IBSAndCBSRegularTaxClfnCode` |  | |  | `cclasstribreg` | `CHAR(6)` | Tax Classification Code for Regular Taxation |
| `BR_StateIBSEffectiveRate` |  | |  | `paliqefetregibsuf` | `DEC(7)` | State IBS Effective Rate |
| `BR_StateIBSAmount` |  | |  | `vtribregibsuf` | `DEC(15)` | IBS Amount for the State |
| `BR_MunicipalIBSEffectiveRate` |  | |  | `paliqefetregibsmun` | `DEC(7)` | Municipal IBS Effective Rate |
| `BR_MunicipalIBSAmount` |  | |  | `vtribregibsmun` | `DEC(15)` | Municipal IBS Amount |
| `BR_CBSEffectiveRate` |  | |  | `paliqefetregcbs` | `DEC(7)` | CBS Effective Rate |
| `BR_CBSAmount` |  | |  | `vtribregcbs` | `DEC(15)` | CBS Amount |
| `BR_IBSPresumedCreditClfnCode` |  | |  | `ccredpresibs` | `CHAR(2)` | OBSOLETE: IBS Presumed Credit Classification Code |
| `BR_IBSPresumedCreditPercent` |  | |  | `pcredpresibs` | `DEC(7)` | IBS Presumed Credit Percentage |
| `BR_IBSPresumedCreditAmount` |  | |  | `vcredpresibs` | `DEC(15)` | IBS Presumed Credit Amount |
| `BR_IBSPrsmdCrdtSuspCndnAmount` |  | |  | `vcredprescondsusibs` | `DEC(15)` | IBS Presumed Credit Amount in Suspended Condition |
| `BR_CBSPresumedCrdtClfnCode` |  | |  | `ccredprescbs` | `CHAR(2)` | OBSOLETE: CBS Presumed Credit Classification Code |
| `BR_CBSPresumedCreditPercent` |  | |  | `pcredprescbs` | `DEC(7)` | CBS Presumed Credit Percentage |
| `BR_CBSPresumedCreditAmount` |  | |  | `vcredprescbs` | `DEC(15)` | CBS Presumed Credit Amount |
| `BR_CBSPrsmdCrdtSuspCndnAmount` |  | |  | `vcredprescondsuscbs` | `DEC(15)` | CBS Presumed Credit Amount in Suspended Condition |
| `BR_ReferencedDFeAccessKey` |  | |  | `chavedeacessodfe` | `CHAR(44)` | Referenced DF-e Access Key |
| `BR_ReferencedDFeItemNumber` |  | |  | `nitemdfe` | `NUMC(6)` | Referenced DF-e Item Number |
| `BR_UsedMovableAsset` |  | |  | `indbemmovelusado` | `CHAR(1)` | Used Movable Asset Supply Indicator |
| `BR_GvmntProcmtStateIBSRate` |  | |  | `pibsufgovpur` | `DEC(7)` | State IBS Rate Informed for Government Procurement |
| `BR_GvmntProcmtStateIBSFullAmt` |  | |  | `vibsufgovpur` | `DEC(15)` | State IBS Amount without Government Reductions |
| `BR_GvmntProcmtMncplIBSRate` |  | |  | `pibsmungovpur` | `DEC(7)` | Municipal IBS Rate Informed for Government Procurement |
| `BR_GvmntProcmtMncplIBSFullAmt` |  | |  | `vibsmungovpur` | `DEC(15)` | Municipal IBS Amount without Government Reductions |
| `BR_GvmntProcmtCBSRate` |  | |  | `pcbsgovpur` | `DEC(7)` | CBS Rate Informed for Government Procurement |
| `BR_GvmntProcmtCBSFullAmount` |  | |  | `vcbsgovpur` | `DEC(15)` | CBS Amount Without Government Reductions |
| `BR_CreditTransferIBSAmount` |  | |  | `vibstransfcred` | `DEC(15)` | IBS Transfer Amount |
| `BR_CreditTransferCBSAmount` |  | |  | `vcbstransfcred` | `DEC(15)` | CBS Transfer Amount |
| `BR_FreeTxZoneIBSPrsmdCrdtClfn` |  | |  | `tpcredpresibszfm` | `CHAR(2)` | IBS Presumed Credit Classification in ZFM |
| `BR_FreeTxZoneIBSPrsmdCrdtAmt` |  | |  | `vcredpresibszfm` | `DEC(15)` | Presumed Credit Amount Calculated on the Debit Balance |
| `BR_FreeTxZoneIBSSbcalcClfnCode` |  | |  | `tpcredpresibszfmprod` | `CHAR(2)` | Classification for IBS Subcalculation in ZFM |
| `BR_NatureOfDonationOperation` |  | |  | `inddoacao` | `CHAR(1)` | Nature of Donation Operation |
| `BR_ValidationAdjustmentPeriod` |  | |  | `competapurajustecompet` | `CHAR(7)` | Reference Assessment Period Date |
| `BR_IBSValdtnAdjustmentAmount` |  | |  | `vibsajustecompet` | `DEC(15)` | IBS Amount for Validation Adjustment |
| `BR_CBSValdtnAdjustmentAmount` |  | |  | `vcbsajustecompet` | `DEC(15)` | CBS Amount for Validation Adjustment |
| `BR_IBSReversalAmount` |  | |  | `vibsestcred` | `DEC(15)` | IBS Amount for Reversal |
| `BR_CBSReversalAmount` |  | |  | `vcbsestcred` | `DEC(15)` | CBS Amount for Reversal |
| `BR_PresumedCreditBaseAmount` |  | |  | `vbccredpres` | `DEC(15)` | Presumed Credit Base Amount Operation |
| `BR_PresumedCreditClfnCode` |  | |  | `ccredpres` | `CHAR(2)` | Presumed Credit Classification Code |
| `BR_FreeTxZoneIBSValdtnPerd` |  | |  | `competapurcredpresibszfm` | `CHAR(7)` | IBS Prsmd Crdt Calculation Period on Debit Validation in ZFM |
| `_BaseUnit` | | ✓ | | | | |
| `_NFTributaryUnit` | | ✓ | | | | |
| `_SalesDocumentCurrency` | | ✓ | | | | |
| `_BR_NotaFiscal` | | ✓ | | | | |
| `_BR_ICMSBaseDetn` | | ✓ | | | | |
| `_BR_ICMSExemptionReason` | | ✓ | | | | |
| `_BR_ICMSSTBaseDetn` | | ✓ | | | | |
| `_BR_ICMSTaxSituation` | | ✓ | | | | |
| `_MaterialOrigin` | | ✓ | | | | |
| `_MaterialUsage` | | ✓ | | | | |
| `_BR_CNAEPartner` | | ✓ | | | | |
| `_BR_CNAEBusinessPlace` | | ✓ | | | | |
| `_BR_NFFreightNature` | | ✓ | | | | |
| `_BR_ICMSSTExemptionReason` | | ✓ | | | | |
| `_BR_NFAdRemICMSReducnReason` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BaseUnit` | `I_UnitOfMeasure` | [0..1] |
| `_NFTributaryUnit` | `I_UnitOfMeasure` | [0..1] |
| `_SalesDocumentCurrency` | `I_Currency` | [1..1] |
| `_BR_NFDocumentCurrency` | `I_BR_NFDocumentCurrency` | [1..1] |
| `_BR_NotaFiscal` | `I_BR_NFDocument` | [1..1] |
| `_BR_ICMSBaseDetn` | `I_BR_ICMSBaseDetn` | [0..1] |
| `_BR_ICMSExemptionReason` | `I_BR_ICMSExemptionReason` | [0..1] |
| `_BR_ICMSSTBaseDetn` | `I_BR_ICMSSTBaseDetn` | [0..1] |
| `_BR_ICMSTaxSituation` | `I_BR_ICMSTaxSituation` | [0..1] |
| `_MaterialOrigin` | `I_BR_MaterialOrigin` | [0..1] |
| `_MaterialUsage` | `I_BR_MaterialUsage` | [0..1] |
| `_BR_CNAEPartner` | `I_BR_CNAE` | [0..1] |
| `_BR_CNAEBusinessPlace` | `I_BR_CNAE` | [0..1] |
| `_BR_NFFreightNature` | `I_BR_NFFreightNature` | [0..1] |
| `_BR_ICMSSTExemptionReason` | `I_BR_ICMSSTExemptionReason` | [0..1] |
| `_BR_NFAdRemICMSReducnReason` | `I_BR_NFAdRemICMSReducnReason` | [0..1] |
| `_ExtensionItem` | `E_BR_NotaFiscalItem` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRNFITEM'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'Brazil Nota Fiscal Item'
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@ObjectModel.usageType.dataClass: #MIXED
@ObjectModel.usageType.serviceQuality: #C
@ObjectModel.usageType.sizeCategory: #XL
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@AccessControl.personalData.blocking: #NOT_REQUIRED
@ObjectModel.modelingPattern: #NONE

define view I_BR_NFItem
  as select from j_1bnflin as NFItem
  association [0..1] to I_UnitOfMeasure            as _BaseUnit                 on $projection.BaseUnit = _BaseUnit.UnitOfMeasure
  association [0..1] to I_UnitOfMeasure            as _NFTributaryUnit          on $projection.BR_NFTributaryUnit = _NFTributaryUnit.UnitOfMeasure

  association [1..1] to I_Currency                 as _SalesDocumentCurrency    on $projection.SalesDocumentCurrency = _SalesDocumentCurrency.Currency
  association [1..1] to I_BR_NFDocumentCurrency    as _BR_NFDocumentCurrency    on $projection.BR_NotaFiscal = _BR_NFDocumentCurrency.BR_NotaFiscal
  association [1..1] to I_BR_NFDocument            as _BR_NotaFiscal            on $projection.BR_NotaFiscal = _BR_NotaFiscal.BR_NotaFiscal

  association [0..1] to I_BR_ICMSBaseDetn          as _BR_ICMSBaseDetn          on _BR_ICMSBaseDetn.BR_ICMSBaseDetn = $projection.BR_ICMSBaseDetn
  association [0..1] to I_BR_ICMSExemptionReason   as _BR_ICMSExemptionReason   on _BR_ICMSExemptionReason.BR_ICMSExemptionReason = $projection.BR_ICMSExemptionReason
  association [0..1] to I_BR_ICMSSTBaseDetn        as _BR_ICMSSTBaseDetn        on _BR_ICMSSTBaseDetn.BR_ICMSSTBaseDetermination = $projection.BR_ICMSSTBaseDetermination
  association [0..1] to I_BR_ICMSTaxSituation      as _BR_ICMSTaxSituation      on _BR_ICMSTaxSituation.BR_ICMSTaxSituation = $projection.BR_ICMSTaxSituation
  association [0..1] to I_BR_MaterialOrigin        as _MaterialOrigin           on _MaterialOrigin.BR_MaterialOrigin = $projection.BR_MaterialOrigin
  association [0..1] to I_BR_MaterialUsage         as _MaterialUsage            on _MaterialUsage.BR_MaterialUsage = $projection.BR_MaterialUsage
  association [0..1] to I_BR_CNAE                  as _BR_CNAEPartner           on _BR_CNAEPartner.BR_CNAE = $projection.BR_NFPartnerCNAE
  association [0..1] to I_BR_CNAE                  as _BR_CNAEBusinessPlace     on _BR_CNAEBusinessPlace.BR_CNAE = $projection.BR_BusinessPlaceCNAE
  association [0..1] to I_BR_NFFreightNature       as _BR_NFFreightNature       on _BR_NFFreightNature.BR_NFFreightNature = $projection.BR_NFFreightNature

  association [0..1] to I_BR_ICMSSTExemptionReason as _BR_ICMSSTExemptionReason on _BR_ICMSSTExemptionReason.BR_ICMSSTExemptionReason = $projection.BR_ICMSSTExemptionReason

  association [0..1] to I_BR_NFAdRemICMSReducnReason as _BR_NFAdRemICMSReducnReason on _BR_NFAdRemICMSReducnReason.BR_NFAdRemICMSReductionReason = $projection.BR_NFAdRemICMSReductionReason

  //Extension Association
  association [0..1] to E_BR_NotaFiscalItem        as _ExtensionItem            on  $projection.BR_NotaFiscal = _ExtensionItem.BR_NotaFiscal
                                                                                    and _ExtensionItem.BR_NotaFiscalItem = $projection.BR_NotaFiscalItem

{
  key NFItem.docnum                                                             as BR_NotaFiscal,
  key NFItem.itmnum                                                             as BR_NotaFiscalItem,

      @ObjectModel.foreignKey.association: '_BR_ICMSTaxSituation'
      cast(case NFItem.taxsit
      when 'A' then '41'
      when 'B' then '51'
      else concat(NFItem.taxsit, '0')
      end as logbr_taxsit preserving type)                                      as BR_ICMSTaxSituation,
      cast(NFItem.taxsi2 as logbr_taxsi2 preserving type)                       as BR_IPITaxSituation,
      cast(NFItem.taxsi3 as logbr_isstaxsituation)                              as BR_ISSTaxSituation,
      cast(NFItem.taxsi4 as logbr_taxsi4 preserving type)                       as BR_COFINSTaxSituation,
      cast(NFItem.taxsi5 as logbr_taxsi5 preserving type)                       as BR_PISTaxSituation,
      @ObjectModel.foreignKey.association: '_BR_ICMSBaseDetn'
      cast(NFItem.modbc as logbr_icms_base_det preserving type)                 as BR_ICMSBaseDetn,
      @ObjectModel.foreignKey.association: '_BR_ICMSSTBaseDetn'
      cast(NFItem.modbcst as logbr_icst_base_det preserving type)               as BR_ICMSSTBaseDetermination,
      cast(NFItem.cest as logbr_cest preserving type)                           as BR_ICMSSTLegalClassfctn,

      @Aggregation.default:#SUM
      cast(NFItem.vicmssubstituto as logbr_vicmssubstituto preserving type)     as BR_SubstituteICMSAmount,

      @ObjectModel.foreignKey.association: '_BR_ICMSExemptionReason'
      cast(NFItem.motdesicms as logbr_icmsexemptionreason preserving type)      as BR_ICMSExemptionReason,

      @Aggregation.default:#SUM
      cast(NFItem.vicmsdif as logbr_nfe_rfc_vicmsdif preserving type)           as BR_ICMSDefermentAmount,

      cast(NFItem.picmsdef as logbr_picmsdef preserving type)                   as BR_ICMSDeferralTaxRate,

      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      cast(NFItem.vbcstret as logbr_nfe_rfc_icmsstretbase preserving type)      as BR_WithholdingICMSSTBaseAmount,

      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      cast(NFItem.vicmsstret as logbr_nfe_rfc_icmsstrettaxval preserving type)  as BR_WithholdingICMSSTAmount,
      cast(NFItem.cenq as logbr_ipi_legal_class_code preserving type)           as BR_IPILegalClassification,
      cast(NFItem.clenq as logbr_ipi_class_tbc_bev preserving type)             as BR_TobaccoBeverageIPIClassfctn,
      cast(NFItem.cselo as logbr_ipi_contr_seal_code preserving type)           as BR_IPIControlSealCode,
      cast(NFItem.qselo as logbr_ipi_contr_seal_quan preserving type)           as BR_IPIControlSealQuantityValue,
      NFItem.kostl                                                              as CostCenter,
      NFItem.prctr                                                              as ProfitCenter,
      NFItem.aufnr                                                              as InternalOrder,
      NFItem.nplnr                                                              as ProjectNetwork,
      NFItem.ps_psp_pnr                                                         as WBSElementInternalID,
      NFItem.kstrg                                                              as CostObject,
      NFItem.segment                                                            as Segment,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.netfre                                                             as BR_NFNetFreightAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.netins                                                             as BR_NFNetInsuranceAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.netoth                                                             as BR_NFNetOtherExpensesAmount,
      @Aggregation.default:#SUM
      cast(NFItem.netpr as j_1bnfpri preserving type)                           as NetPriceAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      cast(NFItem.netwr as logbr_netamount preserving type)                     as NetValueAmount,
      cast(NFItem.itmtyp as logbr_itmtyp preserving type)                       as BR_NFItemType,
      NFItem.incltx                                                             as BR_ICMSOrISSIsIncludedInPrice,
      cast(NFItem.statit as logbr_statit preserving type)                       as BR_NFItemIsStatistical,
      NFItem.tmiss                                                              as BR_NFIsServiceItem,
      NFItem.matnr                                                              as Material,
      NFItem.maktx                                                              as MaterialName,
      NFItem.bwkey                                                              as ValuationArea,
      cast(NFItem.bwtar as logbr_bwtar_d preserving type)                       as ValuationType,
      cast(NFItem.matkl as logbr_matkl preserving type)                         as MaterialGroup,
      NFItem.indus3                                                             as BR_CFOPCategory, // DO NOT CHANGE
      @Semantics.quantity.unitOfMeasure:'BaseUnit'
      @Aggregation.default:#SUM
      NFItem.menge                                                              as QuantityInBaseUnit,
      @Semantics.unitOfMeasure:true
      NFItem.meins                                                              as BaseUnit,
      NFItem.werks                                                              as Plant,
      NFItem.charg                                                              as Batch,
      NFItem.reftyp                                                             as BR_NFSourceDocumentType,
      cast(NFItem.refkey as logbr_refkey preserving type)                       as BR_NFSourceDocumentNumber,
      NFItem.refitm                                                             as BR_NFSourceDocumentItem,
      cast(NFItem.docref as logbr_docref preserving type)                       as BR_ReferenceNFNumber,
      cast(NFItem.itmref as logbr_itmref preserving type)                       as BR_ReferenceNFItem,
      cast(NFItem.pipidevol as logbr_nfe_pret preserving type)                  as BR_NFPercentReturned,
      @Aggregation.default:#SUM
      cast(NFItem.netdis as logbr_nfnetdiscountamount)                          as BR_NFNetDiscountAmount,
      @Aggregation.default:#SUM
      cast(NFItem.vicmsdeson as logbr_nfe_vicmsdeson preserving type)           as BR_ExemptedICMSAmount,
      cast(NFItem.ststcl_vicmsdeson as logbr_ststcl_vicmsdeson preserving type) as BR_ICMSStatisticalExemptionAmt,
      cast(NFItem.p_mvast as logbr_pmvast preserving type)                      as BR_ICMSSTMarginAddedPercent,
      @Semantics.booleanIndicator: true
      NFItem.cprb                                                               as BR_CPRBIsRelevant,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.netwrt                                                             as BR_NFTotalAmount,
      cast(NFItem.cfop as logbr_cfopcode preserving type)                       as BR_CFOPCode,
      @ObjectModel.foreignKey.association: '_MaterialOrigin'
      cast(NFItem.matorg as logbr_matorg preserving type)                       as BR_MaterialOrigin,
      @ObjectModel.foreignKey.association: '_MaterialUsage'
      cast(NFItem.matuse as logbr_matuse preserving type)                       as BR_MaterialUsage,
      cast(NFItem.ownpro as logbr_ownpro preserving type)                       as IsProducedInhouse, // DO NOT CHANGE
      cast(NFItem.nbm as logbr_steuc preserving type)                           as NCMCode,           // DO NOT CHANGE

      cast(NFItem.nbs as logbr_nbs preserving type)                             as BR_NBSCode,
      NFItem.reinf_service_code                                                 as BR_EFDREINFServiceCode,
      NFItem.lc116_service_code                                                 as BR_LC116ServiceCode,
      NFItem.cbenef_iss                                                         as BR_ISSBenefitCode,
      NFItem.municipal_iss_taxsit                                               as BR_CSTISSCode,

      @Aggregation.default:#SUM
      cast(NFItem.vtottrib as logbr_nf_vtottrib)                                as BR_NFApproximateTotalTaxAmount,
      cast(NFItem.nfci as logbr_nfe_nfci preserving type)                       as BR_FCINumber,
      cast(NFItem.taxlw1 as logbr_taxlw1 preserving type)                       as BR_ICMSTaxLaw,
      cast(NFItem.taxlw2 as logbr_taxlw2 preserving type)                       as BR_IPITaxLaw,
      NFItem.taxlw3                                                             as BR_ISSTaxLaw,
      NFItem.taxlw4                                                             as BR_COFINSTaxLaw,
      cast(NFItem.taxlw5 as logbr_taxlw5 preserving type)                       as BR_PISTaxLaw,
      cast(NFItem.cod_cta as logbr_gl_account preserving type)                  as GLAccount,
      NFItem.xped                                                               as PurchaseOrder,
      cast(NFItem.nitemped as logbr_purch_ord_item_ext preserving type)         as PurchaseOrderItem,
      cast(NFItem.cean as logbr_article_number preserving type)                 as InternationalArticleNumber,
      cast(NFItem.num_item as logbr_ext_item_num preserving type)               as BR_NFExternalItemNumber,
      cast(NFItem.nrecopi as logbr_recopi  preserving type)                     as BR_RECOPINumber,
      cast(NFItem.nprocesso as logbr_nfe_nprocesso preserving type)             as BR_ISSSuspensionProcess,

      @Semantics.quantity.unitOfMeasure:'BR_NFTributaryUnit'
      @Aggregation.default:#SUM
      cast(NFItem.menge_trib as logbr_qtdtrb preserving type)                   as BR_NFTributaryQuantity,
      @Semantics.unitOfMeasure:true
      cast(NFItem.meins_trib as logbr_unttrb preserving type)                   as BR_NFTributaryUnit,
      @Semantics.booleanIndicator: true
      cast(NFItem.ind_mov as logbr_phys_move_mat preserving type)               as BR_NFIsPhysicalMvtOfMaterial,
      NFItem.indincentivo                                                       as BR_NFItemHasTaxIncentive,
      @Aggregation.default:#SUM
      cast(NFItem.nfpri as j_1bnfpri preserving type)                           as BR_NFPriceAmountWithTaxes,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.nfnet                                                              as BR_NFValueAmountWithTaxes,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.nfdis                                                              as BR_NFDiscountAmountWithTaxes,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.nffre                                                              as BR_NFFreightAmountWithTaxes,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.nfins                                                              as BR_NFInsuranceAmountWithTaxes,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.nfoth                                                              as BR_NFExpensesAmountWithTaxes,

      @Aggregation.default:#SUM
      NFItem.nficmsdeson                                                        as BR_NFExemptedICMSWithTaxes,

      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFItem.nfnett                                                             as BR_NFTotalAmountWithTaxes,
      NFItem.mwskz                                                              as BR_TaxCode,
      NFItem.srvnr                                                              as ActivityNumber,
      NFItem.nat_bc_cred                                                        as CreditCalculationBaseCode,
      cast(NFItem.predbcefet as logbr_predbcefet preserving type)               as BR_ReducnPctEffctvCalcBasis,

      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      cast(NFItem.vbcefet as logbr_vbcefet preserving type)                     as BR_EffctvCalcBasisAmount,
      NFItem.picmsefet                                                          as BR_EffectiveICMSRate,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      cast(NFItem.vicmsefet as logbr_vicmsefet preserving type)                 as BR_EffectiveICMSAmount,
      //Scale Production Indicator
      @Semantics.booleanIndicator: true
      cast(NFItem.indescala as logbr_indescala preserving type)                 as ProductionIsInRelevantScale,
      //Manufacturer CNPJ
      @API.element.releaseState: #DEPRECATED
      @API.element.successor: 'BR_ManufacturerCNPJ_2'
      @API.element.decommissioningPlannedForYearMonth: '2026-07'
      cast(case 
        when NFItem.cnpjfab > '99999999999999' 
          then '00000000000000' 
        else NFItem.cnpjfab end as logbr_cnpj_numc)                             as BR_ManufacturerCNPJ,
      cast(NFItem.cnpjfab as logbr_cnpjfab preserving type)                     as BR_ManufacturerCNPJ_2,
      //State Tax Incentive Code
      cast(NFItem.cbenef as logbr_cbenef preserving type)                       as TaxIncentiveCode,

      //ICMS ST Calculation Basis for Destination State
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      cast(NFItem.vbcstdest as logbr_vbcstdest preserving type)                 as BR_ICMSSTDestTaxBaseAmount,

      //ICMS ST for Destination State
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      cast(NFItem.vicmsstdest as logbr_vicmsstdest preserving type)             as BR_ICMSSTDestTaxAmount,

      //Withheld FCP Calculation Basis
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      cast(NFItem.vbcfcpstret as logbr_vbcfcpstret preserving type)             as BR_FCPOnICMSSTWithheldBaseAmt,

      //Percentage of Withheld FCP ST
      cast(NFItem.pfcpstret as logbr_pfcpstret preserving type)                 as BR_FCPonICMSSTWithheldRate,

      //Customs Expense Amount
      @Aggregation.default:#SUM
      cast(NFItem.vdespadu as logbr_vdespadu preserving type)                   as CustomsChargesAmount,

      //Withheld FCP ST Amount
      @Aggregation.default:#SUM
      cast(NFItem.vfcpstret as logbr_vfcpstret preserving type)                 as BR_FCPOnICMSSTWithheldAmount,

      //IOF Amount
      @Aggregation.default:#SUM
      cast(NFItem.viof as logbr_viof preserving type)                           as BR_IOFTaxAmount,
      //Final Consumer Rate
      NFItem.pst                                                                as BR_ICMSSTRateIncludingFCP,

      //Statistical Amount
      @Aggregation.default:#SUM
      NFItem.voutro                                                             as BR_NFeStatisticalAmount,

      @Semantics.currencyCode:true
      _BR_NFDocumentCurrency.SalesDocumentCurrency                                      as SalesDocumentCurrency,

      @ObjectModel.foreignKey.association:'_BR_CNAEPartner'
      NFItem.item_cnae_partner                                                  as BR_NFPartnerCNAE,

      @ObjectModel.foreignKey.association:'_BR_CNAEBusinessPlace'
      NFItem.item_cnae_bupla                                                    as BR_BusinessPlaceCNAE,

      @ObjectModel.foreignKey.association:'_BR_NFFreightNature'
      NFItem.ind_nat_frt                                                        as BR_NFFreightNature,

      cast(NFItem.cbarra as logbr_cbarra preserving type)                       as BR_InternalBarcode,
      cast(NFItem.cbarra_trib as logbr_cbarra_trib preserving type)             as BR_InternalTributaryBarcode,

      @VDM.lifecycle.status: #DEPRECATED
      @VDM.lifecycle.successor: 'BR_PISSTInNFTotal'
      @Semantics.booleanIndicator: true
      cast(NFItem.indsomapisst as logbr_indsomapisst preserving type)           as BR_NFIsPISSTInTotalAmount,
      cast(NFItem.indsomapisst as logbr_indsomapisst preserving type)           as BR_PISSTInNFTotal,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      cast(NFItem.pisst as logbr_pisst preserving type)                         as BR_PISSTTaxAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      cast(NFItem.nfpisst as logbr_nfpisst preserving type)                     as BR_PISSTTaxIncludedTaxAmount,
      @VDM.lifecycle.status: #DEPRECATED
      @VDM.lifecycle.successor: 'BR_COFINSSTInNFTotal'
      @Semantics.booleanIndicator: true
      cast(NFItem.indsomacofinsst as logbr_indsomacofinsst preserving type)     as BR_NFIsCOFINSSTInTotalAmount,
      cast(NFItem.indsomacofinsst as logbr_indsomacofinsst preserving type)     as BR_COFINSSTInNFTotal,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      cast(NFItem.cofinsst as logbr_cofinsst preserving type)                   as BR_COFINSSTTaxAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      cast(NFItem.nfcofinsst as logbr_nfcofinsst preserving type)               as BR_COFINSSTTxIncludedTaxAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @OData.v2.amount.noDecimalShift:true
      cast(NFItem.excluded_icms_from_piscofins
                            as logbr_exc_icms_piscof preserving type)           as BR_ExclICMSAmtFromPISAndCOFINS,
      cast(NFItem.pdif as logbr_pdif preserving type)                           as BR_ICMSDefermentPercent,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @OData.v2.amount.noDecimalShift:true
      cast(NFItem.vfcpdif as logbr_vfcpdif preserving type)                     as BR_FCPOnICMSDefermentAmount,
      cast(NFItem.pfcpdef as logbr_pfcpdef preserving type)                     as BR_FCPOnICMSDeferralTaxRate,
      cast(NFItem.pfcpdif as logbr_pfcpdif preserving type)                     as BR_FCPOnICMSDefermentPercent,
      cast(NFItem.vicmsstdeson as logbr_vicmsstdeson preserving type)           as BR_ExemptedICMSSTAmount,
      @ObjectModel.foreignKey.association: '_BR_ICMSSTExemptionReason'
      cast(NFItem.motdesicmsst as logbr_motdesicmsst preserving type)           as BR_ICMSSTExemptionReason,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @OData.v2.amount.noDecimalShift:true
      cast(NFItem.vicmsmonodif as logbr_vicmsmonodif preserving type)           as BR_NFMonoICMSDeferredAmount,
      cast(NFItem.adremicmsret as logbr_adremicmsret preserving type)           as BR_NFAdRemICMSRetainedTaxRate,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @OData.v2.amount.noDecimalShift:true
      cast(NFItem.vicmsmonoret as logbr_vicmsmonoret preserving type)           as BR_NFMonoICMSRetainedAmount,
      @Semantics.quantity.unitOfMeasure:'BaseUnit'
      cast(NFItem.qbcmonoret as logbr_qbcmonoret preserving type)               as BR_NFMonoRetainedTaxedQuantity,
      @ObjectModel.foreignKey.association: '_BR_NFAdRemICMSReducnReason'
      cast(NFItem.motredadrem as logbr_motredadrem preserving type)             as BR_NFAdRemICMSReductionReason,
      cast(NFItem.predadrem as logbr_predadrem preserving type)                 as BR_NFAdRemICMSReductionRate,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @OData.v2.amount.noDecimalShift:true
      cast(NFItem.vicmsmonoop as logbr_vicmsmonoop preserving type)             as BR_NFMonoICMSOperationAmount,
      cast(NFItem.adremicmspdif as logbr_adremicmspdif preserving type )        as BR_NFAdRemICMSDeferralPercent,
      cast(NFItem.cbenef_rbc as logbr_rbcfiscalbenefitcode preserving type)     as BR_FsclBnftCodeTxBaseReduction,

      cast(NFItem.inddeduzdeson as logbr_inddeduzdeson preserving type)         as BR_IsICMSDdctdNFTotal,

      ----- TAX REFORM -----
      cast(NFItem.taxsituation as logbr_tax_situation preserving type)          as BR_IBSAndCBSIntTaxSitnCode,
      cast(NFItem.cst as logbr_cbs_ibs_cst preserving type)                     as BR_IBSAndCBSTaxSituationCode,
      cast(NFItem.cclasstrib as logbr_cbs_ibs_cclasstrib preserving type )      as BR_IBSAndCBSTaxClfnCode,
      NFItem.pibsuf                                                             as BR_StateIBSRate,
      NFItem.pdifibsuf                                                          as BR_StateIBSDeferralPercent,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vdifibsuf                                                          as BR_StateIBSDeferralAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vdevtribibsuf                                                      as BR_StateIBSTaxRefundAmount,
      NFItem.predaliqibsuf                                                      as BR_StateIBSRateReducnPercent,
      NFItem.pibsmun                                                            as BR_MunicipalIBSRate,
      NFItem.pdifibsmun                                                         as BR_MncplIBSDeferralPercent,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vdifibsmun                                                         as BR_MncplIBSDeferralAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vdevtribibsmun                                                     as BR_MncplIBSTaxRefundAmount,
      NFItem.predaliqibsmun                                                     as BR_MncplIBSRateReducnPercent,
      cast(NFItem.pcbs as logbr_pcbs preserving type )                          as BR_CBSRate,
      NFItem.pdifcbs                                                            as BR_CBSDeferralPercent,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vdifcbs                                                            as BR_CBSDeferralAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vdevtribcbs                                                        as BR_CBSTaxRefundAmount,
      cast(NFItem.predaliqcbs as logbr_cbs_rate_reduction preserving type )     as BR_CBSRateReducnPercent,
      cast(NFItem.taxsituationreg as logbr_tax_situation preserving type)       as BR_IBSAndCBSRegularIntSitnCode,
      NFItem.cstreg                                                             as BR_IBSAndCBSRegularTaxSitnCode,
      NFItem.cclasstribreg                                                      as BR_IBSAndCBSRegularTaxClfnCode,
      NFItem.paliqefetregibsuf                                                  as BR_StateIBSEffectiveRate,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vtribregibsuf                                                      as BR_StateIBSAmount,
      NFItem.paliqefetregibsmun                                                 as BR_MunicipalIBSEffectiveRate,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vtribregibsmun                                                     as BR_MunicipalIBSAmount,
      NFItem.paliqefetregcbs                                                    as BR_CBSEffectiveRate,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vtribregcbs                                                        as BR_CBSAmount,
      NFItem.ccredpresibs                                                       as BR_IBSPresumedCreditClfnCode,
      NFItem.pcredpresibs                                                       as BR_IBSPresumedCreditPercent,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vcredpresibs                                                       as BR_IBSPresumedCreditAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vcredprescondsusibs                                                as BR_IBSPrsmdCrdtSuspCndnAmount,
      NFItem.ccredprescbs                                                       as BR_CBSPresumedCrdtClfnCode,
      NFItem.pcredprescbs                                                       as BR_CBSPresumedCreditPercent,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vcredprescbs                                                       as BR_CBSPresumedCreditAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vcredprescondsuscbs                                                as BR_CBSPrsmdCrdtSuspCndnAmount,
      NFItem.chavedeacessodfe                                                   as BR_ReferencedDFeAccessKey,
      NFItem.nitemdfe                                                           as BR_ReferencedDFeItemNumber,
      NFItem.indbemmovelusado                                                   as BR_UsedMovableAsset,
      NFItem.pibsufgovpur                                                       as BR_GvmntProcmtStateIBSRate,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vibsufgovpur                                                       as BR_GvmntProcmtStateIBSFullAmt,
      NFItem.pibsmungovpur                                                      as BR_GvmntProcmtMncplIBSRate,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vibsmungovpur                                                      as BR_GvmntProcmtMncplIBSFullAmt,
      NFItem.pcbsgovpur                                                         as BR_GvmntProcmtCBSRate,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vcbsgovpur                                                         as BR_GvmntProcmtCBSFullAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vibstransfcred                                                     as BR_CreditTransferIBSAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vcbstransfcred                                                     as BR_CreditTransferCBSAmount,
      NFItem.tpcredpresibszfm                                                   as BR_FreeTxZoneIBSPrsmdCrdtClfn,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vcredpresibszfm                                                    as BR_FreeTxZoneIBSPrsmdCrdtAmt,
      NFItem.tpcredpresibszfmprod                                               as BR_FreeTxZoneIBSSbcalcClfnCode,
      NFItem.inddoacao                                                          as BR_NatureOfDonationOperation,
      NFItem.competapurajustecompet                                             as BR_ValidationAdjustmentPeriod,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vibsajustecompet                                                   as BR_IBSValdtnAdjustmentAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vcbsajustecompet                                                   as BR_CBSValdtnAdjustmentAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vibsestcred                                                        as BR_IBSReversalAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vcbsestcred                                                        as BR_CBSReversalAmount,
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      NFItem.vbccredpres                                                        as BR_PresumedCreditBaseAmount,
      NFItem.ccredpres                                                          as BR_PresumedCreditClfnCode,
      NFItem.competapurcredpresibszfm                                           as BR_FreeTxZoneIBSValdtnPerd,

      _BR_NotaFiscal,
      _SalesDocumentCurrency,
      _BaseUnit,
      _NFTributaryUnit,
      _BR_ICMSBaseDetn,
      _BR_ICMSExemptionReason,
      _BR_ICMSSTBaseDetn,
      _BR_ICMSTaxSituation,
      _MaterialOrigin,
      _MaterialUsage,
      _BR_CNAEPartner,
      _BR_CNAEBusinessPlace,
      _BR_NFFreightNature,
      _BR_ICMSSTExemptionReason,
      _BR_NFAdRemICMSReducnReason

}
```
