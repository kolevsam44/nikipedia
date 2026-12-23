# Comparison of the blueprint PNG with the Lean code

Petko Nikolov Lectures: Gauge Field Theory.

Every item of the blueprint was read beside the printed types of the Lean declarations which its “Lean” line names, and beside the bodies of the definitions: 371 items, 1490 declarations. The comparison was made by the same program which wrote the formalization; it is not a translation back into mathematical language by an independent reader. Declarations are cited without the namespace `PersonalBasicMath.PNG`.

## Result

1. **Agreement.** The definitions and the statements of linear and multilinear algebra (§§1–12), of the theory of smooth manifolds and vector bundles (§§13–21), of flows, integration, Lie derivatives and symplectic geometry (§§22–25), and of the connections, their curvature, the metrics, the gauge group and the action of Yang–Mills–Higgs (§§26–32) have the meaning of the text, with the conventions given at the beginning.
2. **Lean says less than the text.** The dimension l+m-1 of the set of the decomposable elements (Proposition 3.5); the Young diagrams (Proposition 5.14); the conclusion that 𝓕 is a differential operator of the first order (Example 18.4); the gluing of two intervals to a circle (Example 14.13); the classification of the invariant differential operators (Definition 21.9); the finite dimensionality of Hᵏ(M) for a compact M, which the lectures only mention (Proposition 21.10).
3. **Lean uses another form.** The homogeneous polynomials of degree k correspond in Lean to the symmetric multilinear maps, not to the elements of Sᵏ(L*)⊗ M (Theorem 5.16). The lemma of Poincaré is proved for the differential forms of Mathlib on an open star-shaped set (Theorem 21.6). The criterion with the ideal Σ is proved over a domain with a basis of vector fields adapted to σ (Proposition 22.14). In the theorem of Stokes N is a compact domain with a smooth boundary in an oriented manifold of the same dimension, mapped smoothly into M (Theorem 23.4). The parallel transport is constructed in a local trivialization (Definition 27.1). The canonical transformations and the form of Liouville are treated in a coordinate neighbourhood (Definition 25.14, Propositions 25.15 and 25.16).
4. **Hypotheses which Lean makes explicit.** The absence of a natural isomorphism L→ L* needs an element c≠0 of the field with c²≠1 (Definition 2.1). The commuting flows and the derivative along a flow are proved for global flows (Lemma 22.7, Theorem 22.8). The Yang–Mills–Higgs equations are derived for dim (M)≥2 (Theorem 32.3).
5. **Added to the code after the comparison.** The functions Ψₓ of an antisymmetric Ψ are antisymmetric (Proposition 18.5); the group of the smooth automorphisms of a bundle and its normal subgroup of the vertical ones (Example 16.6); the fields X and gX have the same paths (Proposition 22.3); for every field X there is a positive function g for which gX is complete (Theorem 22.2, only quoted in the lectures); the Lie derivative of Y₁⊗⋯⊗ Yₖ (Proposition 24.6); a manifold with a form of the highest degree without zeros is orientable (Theorem 25.17); the second half of the statement about foliations (Theorem 22.16). Proofs of three theorems which the lectures give without a proof: the linear independence in the theorem of Poincaré–Birkhoff–Witt (Theorem 10.3), the sufficiency in the theorem of Frobenius (Theorem 22.13), and the theorem about the invariant tori, for a compact connected manifold with commuting independent fields (Definition 25.13).
6. **Theorems which are stated but not proved here.** The lectures give them without a proof: the isomorphism of the proper orthochronous Lorentz group with SO(3,ℂ) (Theorem 9.14); the theorem of Whitney for manifolds which are not compact (Example 14.13); the non-triviality of T(S²) (Example 17.11); the theorem about foliations (Theorem 22.16); the lemma of Darboux (Theorem 25.2). No other item uses them.

## Items

“Agrees” means that the Lean statements have the content of the item and are proved. In the other cases the status of the item is repeated; the content of the Lean statements agrees with the text to the extent which is given there.

### 1. Vector spaces, morphisms and bases

| Item | Lean | Result |
|---|---|---|
| Definition 1.1 | `isoSet`, `mem_isoSet_iff_bijective`, `mem_isoSet_iff_equiv`, `finrank_hom` | agrees |
| Proposition 1.2 | `categ`, `Aff2`, `Aff2.equivProd`, `Aff2.lie_basis`, `finrank_aff2`, `aff2_not_abelian` | agrees |
| Exercise 1.3 | `isoSet_not_subspace`, `isoSetTop`, `isoSetTop_eq_range`, `isoSet_isOpen`, `finite_not_iso`, `isoSet_dense` | agrees |
| Remark 1.4 | `realizations`, `proportional_example`, `proportional_iff`, `even_not_invariant` | agrees |
| Proposition 1.5 | `basisEquiv`, `basisEquiv_sum`, `basisEquiv_apply_self`, `basisEquiv_symm_apply` | agrees |
| Lemma 1.6 | `IsUniversalFamily`, `IsBasisFamily`, `extends_of_linearIndependent`, `extends_iff_linearIndependent`, `unique_iff_span`, `basis_iff_universal`, `isBasisFamily_iff` | agrees |
| Remark 1.7 | `autEquivGL`, `autEquivGL_apply`, `IsGroupBasis`, `isFreeGroup_of_basis`, `no_torsion_of_basis`, `su2_no_basis`, `exists_basis`, `uncountable_basis` | agrees |
| Definition 1.8 | `freeSpace`, `fw`, `fw_apply`, `freeSpace_eq_sum`, `fw_isBasis` | agrees |

### 2. Dual spaces, direct sums and quotient spaces

| Item | Lean | Result |
|---|---|---|
| Definition 2.1 | `finrank_dual`, `dual_iso`, `no_natural_dual`, `no_natural_dual_real` | agrees |
| Lemma 2.2 | `pairingMatrix`, `pairingMatrix_det_ne_zero`, `psi_determined`, `e_determined`, `exists_psi` | agrees |
| Lemma 2.3 | `dualBasis_apply`, `dualBasis_unique`, `sum_dualBasis_apply`, `sum_apply_dualBasis` | agrees |
| Lemma 2.4 | `chi`, `chi_apply`, `eq_zero_of_forall_dual`, `chi_natural` | agrees |
| Definition 2.5 | `prod_isDirectSum`, `prod_isDirectProduct`, `finrank_sum`, `prod_sum_formula` | agrees |
| Definition 2.6 | `IsDirectSum` | agrees |
| Proposition 2.7 | `IsDirectSum.unique`, `IsDirectSum.equivProd`, `isDirectSum_of_bijective`, `IsDirectProduct.unique` | agrees |
| Lemma 2.8 | `IsDirectSum.decomp`, `IsDirectSum.isCompl`, `IsDirectSum.finrank_eq` | agrees |
| Definition 2.9 | `IsDirectProduct` | agrees |
| Lemma 2.10 | `IsDirectProduct.isCompl`, `IsDirectProduct.bijective`, `IsDirectProduct.bijective_restrict`, `IsDirectProduct.exists_sum` | agrees |
| Lemma 2.11 | `IsDirectSum.exists_product`, `fields_no_sum` | agrees |
| Example 2.12 | `sets_product`, `sets_sum`, `sets_no_embedding`, `sets_sum_ne` | agrees |
| Definition 2.13 | `quot_eq_iff`, `ker_proj`, `finrank_quot`, `lineL`, `lineL_equiv` | agrees |
| Remark 2.14 | `quot_sum_iso`, `quotEquivCompl`, `no_natural_complement`, `lineL_isCompl` | agrees |
| Exercise 2.15 | `PassesThrough`, `passesThrough_iff`, `passesThrough_iff'`, `passesThrough_unique` | agrees |
| Exercise 2.16 | `imEquivQuot`, `imEquivQuot_apply`, `imEquivQuot_preimage` | agrees |

### 3. Tensor products

| Item | Lean | Result |
|---|---|---|
| Definition 3.1 | `TensorBasisProp`, `theta_expand`, `tensorBasisProp_indep`, `IsTensorProd.finrank_eq`, `exists_theta` | agrees |
| Theorem 3.2 | `isTensorProd_of_basis`, `bilinEquiv` | agrees |
| Definition 3.3 | `IsTensorProd`, `IsTensorProd.unique`, `IsTensorProd.basis`, `mathlib_isTensorProd` | agrees |
| Theorem 3.4 | `eN`, `tensRel`, `TensQuot`, `cl`, `thetaQ`, `cl_left`, `cl_right`, `thetaQ_isTensorProd`, `thetaQ_basis`, `cl_expand` | agrees |
| Proposition 3.5 | `IsDecomposable`, `isDecomposable_iff`, `decomposable_minor`, `sum_not_decomposable`, `decomposable_not_subspace`, `one_not_decomposable`, `tmul_eq_zero_iff`, `tmul_eq_tmul_iff` | definitions; proved; the dimension l+m-1 is not formalized, it is read from the last equivalence |
| Proposition 3.6 | `coordT`, `coordT_apply`, `coordT_tmul`, `coordT_sum`, `coordT_change` | agrees |
| Proposition 3.7 | `multi_universal`, `multi_basis`, `multi_coord`, `multi_sum` | agrees |
| Proposition 3.8 | `assoc_unique`, `trilinear_left`, `trilinear_right` | agrees |

### 4. Natural maps and isomorphisms

| Item | Lean | Result |
|---|---|---|
| Definition 4.1 | `conj`, `conj_apply`, `conj_conj` | agrees |
| Proposition 4.2 | `coef`, `coef_sum`, `coef_eq`, `coef_conj`, `coef_change` | agrees |
| Proposition 4.3 | `fredholm_surj`, `fredholm_inj` | agrees |
| Proposition 4.4 | `mulVec_inj_iff`, `fredholm_systems` | agrees |
| Proposition 4.5 | `conj_comp` | agrees |
| Proposition 4.6 | `swap_unique`, `fsigDep`, `fsigDep_tprod`, `fsig`, `fsig_tprod`, `fsig_one`, `fsig_mul`, `fsigRep` | agrees |
| Theorem 4.7 | `homTensor`, `homTensor'`, `homTensor_tmul`, `homTensor_symm_eq` | agrees |
| Theorem 4.8 | `dualTensor`, `dualTensor_tprod` | agrees |
| Theorem 4.9 | `homHom_unique` | agrees |
| Theorem 4.10 | `multilinHom`, `multilinTensor`, `multilinTensor_tprod` | agrees |
| Definition 4.11 | `trT`, `trT_tmul`, `trT_eq_sum`, `trace_indep`, `trT_eq_trace` | agrees |
| Theorem 4.12 | `distribEquiv`, `distribEquiv_tmul`, `IsDirectSum.tensor` | agrees |
| Exercise 4.13 | `homTensorHom`, `homTensorHom_tmul` | agrees |
| Exercise 4.14 | `binomial_iso`, `binomial_choices`, `finrank_tensorPower` | agrees |

### 5. Tensor, symmetric and exterior algebras

| Item | Lean | Result |
|---|---|---|
| Definition 5.1 | `tensorAlgEquiv`, `tensorAlgEquiv_symm_tprod`, `tensor_mul_tprod` | agrees |
| Theorem 5.2 | `tensorAlg_universal`, `tensorAlg_theta_injective` | agrees |
| Definition 5.3 | `chr`, `chr_one`, `chr_mul`, `chr_mul_self`, `chr_inv`, `proj`, `proj_apply`, `symT`, `altT`, `symT_apply`, `altT_apply`, `symT_two`, `altT_two`, `PowA`, `Sn`, `Ln` | agrees |
| Lemma 5.4 | `fsig_proj`, `proj_fsig`, `proj_eq_self`, `proj_proj`, `mem_PowA_iff`, `mem_PowA_iff_proj`, `proj_mem`, `projection_on_image` | agrees |
| Proposition 5.5 | `comp`, `comp_tprod`, `comp_fsig`, `mem_PowA_iff_comp` | agrees |
| Definition 5.6 | `tm`, `tm_eq`, `tm_tprod`, `prodA`, `prodA_apply`, `prodA_eq_sum`, `prodA_mem`, `symMul` | agrees |
| Proposition 5.7 | `symMul_comm`, `prodA_assoc`, `proj_tm_left`, `proj_tm_right`, `proj_tm_proj`, `bswap`, `fsig_bswap`, `prodA_comm` | agrees |
| Proposition 5.8 | `vprod`, `vprod_eq_proj`, `vprod_eq_sum`, `vprod_perm`, `Idx`, `PowA_ext`, `vprod_basis`, `card_Idx_false`, `finrank_Sn`, `generating_series` | agrees |
| Definition 5.9 | `AlgA`, `gMulA`, `gMulA_coe`, `gRingA`, `AlgA_mul`, `symAlg_comm`, `not_subalgebra` | agrees |
| Definition 5.10 | `wedgeMul`, `prodA_eq_sum` | agrees |
| Proposition 5.11 | `wedgeMul_comm`, `sign_bswap`, `bswap_eq_pow`, `prodA_assoc` | agrees |
| Proposition 5.12 | `vprod_eq_zero`, `vprod_basis`, `card_Idx_true`, `finrank_Ln`, `finrank_Ln_symm`, `finrank_Ln_top`, `Ln_eq_bot` | agrees |
| Definition 5.13 | `AlgA`, `AlgA_mul`, `finrank_exterior_total`, `not_subalgebra` | agrees |
| Proposition 5.14 | `sym_two`, `wedge_two`, `wedge_three`, `wedge_components`, `all_components`, `sym_add_alt`, `sq_eq_sym_oplus_alt`, `cube_ne_sym_sup_alt` | proved; the decomposition of L^(⊗ p), p>2, by the Young diagrams is only mentioned and is not formalized |
| Proposition 5.15 | `ev`, `ev_apply`, `ev_tprod`, `ev_fsig`, `mem_PowA_iff_ev`, `ev_alternating`, `ev_altT`, `ev_wedge` | agrees |
| Theorem 5.16 | `IsSymm`, `IsHomPoly`, `homPoly_coord`, `isHomPoly_of_coord`, `symmetrize`, `symmetrize_isSymm`, `polar_two`, `polar_deriv`, `polarization`, `polarEquiv`, `multilinear_continuous` | definitions; proved; in Lean the correspondence is with the symmetric multilinear maps Lᵏ→ M, which stand for the elements of Sᵏ(L*)⊗ M |

### 6. Metrics, symplectic forms and complex structures

| Item | Lean | Result |
|---|---|---|
| Definition 6.1 | `IsSymmB`, `IsAntisymmB`, `NonDeg`, `IsMetric`, `gram`, `gram_expand`, `nonDeg_iff_det` | agrees |
| Proposition 6.2 | `gram_change` | agrees |
| Theorem 6.3 | `IsCanon`, `nPlus`, `nMinus`, `qf`, `exists_scale`, `exists_canon`, `canon_equiv`, `inertia`, `canon_nonDeg`, `metric_type_sum`, `exists_metric_type` | agrees |
| Definition 6.4 | `actB`, `actB_apply`, `actB_mul`, `invGroup`, `mem_invGroup`, `actB_eq_iff`, `mem_invGroup_iff_coord` | agrees |
| Theorem 6.5 | `Equivalent2`, `nPlus_actB`, `orbits_iff` | agrees |
| Exercise 6.6 | `kerB`, `mem_kerB`, `quotient_form`, `quotient_metric` | agrees |
| Exercise 6.7 | `binary_counts`, `binary_type`, `binary_orbits` | agrees |
| Exercise 6.8 | `cev`, `CubEq`, `cubic_root`, `exists_c3_zero`, `rep0`, `cubic_classification`, `rep_invariants`, `cubic_reps_distinct` | agrees |
| Definition 6.9 | `IsSympl`, `IsSympl.antisymm`, `isSympl_iff`, `gram`, `nonDeg_iff_det` | agrees |
| Theorem 6.10 | `IsCanonS`, `IsCanonS.linearIndependent`, `sympl_step`, `sympl_extend`, `exists_canonS`, `sympl_even`, `canonS_with`, `canonS_gram` | agrees |
| Exercise 6.11 | `quotient_sympl` | agrees |
| Definition 6.12 | `invGroup`, `mem_Sp_iff`, `sympl_equivalent` | agrees |
| Definition 6.13 | `IsCplx`, `IsCplx.apply`, `IsCplx.equiv`, `cmod`, `cmod_I_smul` | agrees |
| Theorem 6.14 | `exists_canonJ`, `cplx_even` | agrees |
| Definition 6.15 | `actJ`, `actJ_isCplx`, `actJ_eq_iff`, `commJ`, `mem_commJ_iff`, `J0`, `comm_J0_iff`, `realForm`, `realForm_injective`, `range_realForm`, `complex_mul_matrix` | agrees |
| Definition 6.16 | `Preserves` | agrees |
| Theorem 6.17 | `gJ_to_omega`, `omegaJ_to_g`, `gomega_to_J` | agrees |
| Corollary 6.18 | `Un_intersections`, `Un_matrix`, `unitary_iff_orthogonal` | agrees |

### 7. Generation of natural morphisms, structures and maps

| Item | Lean | Result |
|---|---|---|
| Definition 7.1 | `SB`, `SB_apply` | agrees |
| Proposition 7.2 | `SB_basis`, `lower_index`, `gram_isUnit`, `gram_mul_inv`, `SB_symm_dualBasis`, `raise_index`, `tildeB`, `tildeB_apply`, `tildeB_eq`, `tildeB_dualBasis`, `tilde_metric` | agrees |
| Definition 7.3 | `SB`, `SB_apply` | agrees |
| Proposition 7.4 | `lower_index`, `SB_symm_dualBasis`, `raise_index`, `tilde_sympl`, `tilde_sympl_coord`, `canonS_inverse`, `tilde_canonS`, `hamilton_equations` | agrees |
| Definition 7.5 | `gsum`, `gsum_apply`, `gsum_metric`, `gtens`, `gtens_tmul`, `gtens_metric`, `gk`, `gk_tprod`, `gk_metric` | agrees |
| Proposition 7.6 | `gk_wedge`, `gk_wedge_basis` | agrees |
| Definition 7.7 | `sum_map`, `tens_map` | agrees |
| Exercise 7.8 | `tens_aut` | agrees |
| Corollary 7.9 | `powMap`, `powMap_tprod`, `tensorAlgMap`, `tensorAlgMap_ι`, `powMap_mem`, `powMap_fsig`, `powMap_proj`, `powMap_prodA`, `pull`, `pull_mem` | agrees |
| Proposition 7.10 | `ev_pull`, `pull_wedge` | agrees |

### 8. Tensor products of algebras and algebra-valued forms

| Item | Lean | Result |
|---|---|---|
| Definition 8.1 | `tensMul`, `tensMul_tmul` | agrees |
| Proposition 8.2 | `tensMul_unique`, `IsAssocMul`, `IsLieMul`, `tensMul_assoc`, `tensMul_self`, `tens_assoc_lie`, `aff2_not_assoc`, `tens_lie_lie` | agrees |
| Definition 8.3 | `commMul`, `commMul_apply`, `commMul_isLie`, `supComm`, `supComm_tmul` | agrees |
| Theorem 8.4 | `FormsB`, `formsB_mul`, `homog`, `extDeg`, `extAlg_comm`, `supComm_eq`, `supercommutator`, `lie_ne` | agrees |
| Exercise 8.5 | `repSum`, `repSum_tmul`, `repSum_comm`, `repSum_not_mul` | agrees |

### 9. Volume forms and the Hodge operator

| Item | Lean | Result |
|---|---|---|
| Definition 9.1 | `volB`, `volB_mem`, `volB_ne_zero`, `ev_vprod`, `ev_volB`, `ev_volB_self`, `top_form_eq`, `finrank_top`, `SameOr`, `sameOr_refl`, `sameOr_symm`, `sameOr_trans`, `two_orientations` | agrees |
| Proposition 9.2 | `IsOrtho`, `det_ortho`, `volG_indep`, `volG_apply`, `exists_metric_basis`, `every_volume_form` | agrees |
| Exercise 9.3 | `pull_top`, `det_eq_coef` | agrees |
| Proposition 9.4 | `volB_change`, `gram_det_eq`, `det_sq_eq`, `volG_frame` | agrees |
| Definition 9.5 | `IsDuality`, `IsDuality.toDual`, `IsDuality.toDual_apply`, `IsDuality.finrank_eq` | agrees |
| Proposition 9.6 | `eps`, `vprod_comp`, `wedge_vprod`, `wedge_basis`, `range_eq_compl`, `compl_unique`, `exists_compl`, `wedge_comp`, `comp_sum_basis`, `top_eq`, `wedge_nonDeg` | agrees |
| Theorem 9.7 | `abstract_hodge` | agrees |
| Definition 9.8 | `normg`, `normg_vprod`, `IsHodge`, `hodge_exists_unique`, `hodge_surjective` | agrees |
| Theorem 9.9 | `hodge_orthonormal`, `hodge_basis` | agrees |
| Theorem 9.10 | `raised`, `raised_eq`, `eps_sum`, `hodge_components` | agrees |
| Proposition 9.11 | `hodge_prop1`, `hodge_prop2`, `hodge_prop3`, `hodge_prop4`, `prod_eps_eq` | agrees |
| Theorem 9.12 | `etaM`, `w`, `star_w`, `star_table`, `fE`, `fB`, `star_f`, `normg_w`, `f_orthonormal`, `Fld`, `star_Fld`, `star_star_Fld`, `normg_Fld` | agrees |
| Theorem 9.13 | `extMap`, `hodge_natural`, `F_sq`, `F_wedge_F` | agrees |
| Theorem 9.14 | `complex_form`, `Fld_bijective`, `ActsBy`, `lorentz_orthogonal`, `orth_iff`, `orth_block`, `LorentzIso` | proved in part: that A(Λ) is a complex orthogonal matrix is proved; the isomorphism of the groups (stated in the lectures without a proof) is only stated |
| Exercise 9.15 | `e3`, `dot3`, `vec1`, `wedge2`, `star2_comp`, `cross_eq_star`, `star_star_cross` | agrees |

### 10. Universal enveloping algebras and Clifford algebras

| Item | Lean | Result |
|---|---|---|
| Proposition 10.1 | `structC`, `structC_sum`, `structC_antisymm`, `structC_lie`, `structC_jacobi` | agrees |
| Definition 10.2 | `AlgQuot`, `qmk`, `qmk_eq_zero`, `qmk_surjective`, `relU`, `Ug`, `Ug_equiv_mathlib` | agrees |
| Theorem 10.3 | `mon`, `mon_perm`, `ordered_span`, `pbw_span`, `PBW`, `rho`, `rh_rec`, `rR`, `rR_comm`, `pbw` | agrees |
| Proposition 10.4 | `thU`, `thU_apply`, `thU_lie` | agrees |
| Theorem 10.5 | `qmk_universal`, `Ug_universal`, `Ug_rep` | agrees |
| Definition 10.6 | `relCl`, `Cl`, `qK`, `Cl_equiv_mathlib`, `Cl_zero` | agrees |
| Proposition 10.7 | `relCl'`, `relCl_span` | agrees |
| Theorem 10.8 | `strict_span`, `cliff_span`, `cliff_basis` | agrees |
| Corollary 10.9 | `finrank_Cl` | agrees |
| Proposition 10.10 | `thCl`, `thCl_apply`, `thCl_anticomm`, `gamma_relations` | agrees |
| Theorem 10.11 | `qmk_universal`, `Cl_universal` | agrees |

### 11. Exact sequences and splittings. The interior product

| Item | Lean | Result |
|---|---|---|
| Definition 11.1 | `IsComplex`, `isComplex_iff`, `ExactAt`, `isComplex_of_exact`, `exact_two` | agrees |
| Proposition 11.2 | `ShortExact`, `ShortExact.ji`, `ShortExact.finrank`, `ShortExact.quot`, `ShortExact.iso_sum`, `ShortExact.no_natural_split` | agrees |
| Definition 11.3 | `IsSplitS`, `isSplitS_iff`, `IsSplitS.injective`, `ShortExact.exists_split`, `ShortExact.isCompl_S`, `ShortExact.decomp`, `ShortExact.directSum`, `ShortExact.S_of_compl` | agrees |
| Proposition 11.4 | `IsSplitF`, `isSplitF_iff`, `ShortExact.isCompl_F`, `ShortExact.finrank_ker_F`, `ShortExact.F_of_compl`, `ShortExact.compat_iff`, `ShortExact.resolution` | agrees |
| Theorem 11.5 | `ShortExact.affine_S`, `ShortExact.affine_S'`, `ShortExact.affine_F`, `ShortExact.affine_F_indep`, `ShortExact.affine_F'` | agrees |
| Lemma 11.6 | `ShortExact.compat_shift` | agrees |
| Definition 11.7 | `inn`, `ev_inn`, `inn_tprod`, `inn_mem` | agrees |
| Proposition 11.8 | `inn_coord` | agrees |
| Proposition 11.9 | `inn_linear`, `inn_anticomm`, `inn_sq`, `inn_vprod`, `Ln_span`, `inn_wedge` | agrees |

### 12. Exercises in multilinear algebra

| Item | Lean | Result |
|---|---|---|
| Exercise 12.1 | `gen_cross_orthogonal`, `cross_eq_star` | agrees |
| Exercise 12.2 | `exists_basis_completion` | agrees |
| Exercise 12.3 | `vprodAlt`, `vprodAlt_apply`, `linearIndependent_iff_vprod` | agrees |
| Exercise 12.4 | `finrank_perp`, `perp_quotient` | agrees |
| Exercise 12.5 | `hyperplane_iff` | agrees |
| Exercise 12.6 | `refl2`, `refl2_props` | agrees |
| Exercise 12.7 | `taylor_poly`, `taylor_basis` | agrees |
| Exercise 12.8 | `kerF`, `mem_kerF`, `annF`, `rg`, `rg_codim`, `rg_one`, `ev_eq_zero_of_ker`, `ev_congr_ker`, `annF_span`, `LamW`, `mem_LamW_annF`, `mem_LamW_iff` | agrees |
| Exercise 12.9 | `IsDec`, `vprod_top`, `le_rg`, `rg_eq_iff` | agrees |
| Exercise 12.10 | `form2`, `ev_form2`, `kerF_form2`, `rg_sympl` | agrees |
| Exercise 12.11 | `inn_volume_inj`, `inn_volume_basis`, `inn_volume_surj`, `isDec_codim_one` | agrees |
| Exercise 12.12 | `klein_identity`, `klein_quadric`, `F_wedge_F` | agrees |
| Exercise 12.13 | `canonS_expand`, `omExt`, `sum_pow_nil`, `liouville` | agrees |
| Exercise 12.14 | `polarization_unique`, `symPow`, `polyOf`, `homSym_poly` | agrees |
| Exercise 12.15 | `ccMap`, `ccMap_tmul`, `cc_iso` | agrees |
| Exercise 12.16 | `hodge_rescale`, `hodge_conformal`, `hodge_conformal_mid`, `volume_rescale` | agrees |
| Exercise 12.17 | `rotOp`, `rotOp_apply`, `rotOp_skew`, `rotOp_comm`, `rotT`, `rotT_gk`, `rotT_wedge`, `rotT_bijective` | agrees |
| Exercise 12.18 | `gDiag`, `Cl_iso_of_surj`, `Cl_one_zero`, `Cl_zero_one`, `Cl_two_zero`, `Cl_mat`, `Cl_one_one`, `Cl_zero_two`, `quaternion_not_matrix` | agrees |
| Exercise 12.19 | `gProd`, `gProd_apply`, `Cl_sum` | agrees |
| Exercise 12.20 | `comm_decomposable` | agrees |

### 13. Topological manifolds. Differentiable functions

| Item | Lean | Result |
|---|---|---|
| Definition 13.1 | `RR`, `IsTopMan` | agrees |
| Proposition 13.2 | `IsTopMan'`, `isTopMan_iff` | agrees |
| Definition 13.3 | `IsAtlas`, `isTopMan_iff_atlas`, `maximal_atlas` | agrees |
| Example 13.4 | `idGluing_not_T2`, `nonhausdorff_line` | agrees |
| Example 13.5 | `no_countable_base` | agrees |
| Definition 13.6 | `Vab`, `Vab_open`, `transF`, `transF_apply`, `transF_source`, `transF_target` | agrees |
| Proposition 13.7 | `cocycle_self`, `cocycle_symm`, `cocycle_comp`, `cocycle_dom` | agrees |
| Definition 13.8 | `IsDeriv`, `isDeriv_iff`, `IsDeriv.unique`, `deriv_partial` | agrees |
| Example 13.9 | `pathF`, `pathF_partial`, `differentiable_of_partial` | agrees |
| Definition 13.10 | `polyMap`, `IsJet`, `isJet_iff`, `tendsto_smul_iff`, `coeff_eq_zero`, `poly_eq_zero`, `IsJet.unique`, `isJet_one` | agrees |
| Example 13.11 | `ratQuartic`, `ratQuartic_jet`, `secondDeriv_iso` | agrees |
| Exercise 13.12 | `isDeriv_linear`, `deriv_quadratic` | agrees |
| Definition 13.13 | `Diffeo`, `Diffeo.deriv_bijective` | agrees |

### 14. Smooth manifolds

| Item | Lean | Result |
|---|---|---|
| Definition 14.1 | — | definition; in Lean the smooth structure is the class IsManifold of Mathlib |
| Definition 14.2 | `IsSmoothIn`, `smooth_change`, `smooth_iff_chart`, `smooth_mathlib` | agrees |
| Definition 14.3 | — | definition; in Lean the notion of Mathlib is used |
| Theorem 14.4 | `implicit_graph`, `implicit_dim` | agrees |
| Example 14.5 | `circle_charts`, `circle_param` | agrees |
| Example 14.6 | `torusMap`, `torusMap_apply`, `torus_iso` | agrees |
| Example 14.7 | `rp_points`, `rp_dim` | agrees |
| Example 14.8 | `line_meets`, `lines_equiv`, `lines_dim` | agrees |
| Theorem 14.9 | `Gluing`, `Gluing.Pre`, `Gluing.Rel`, `Gluing.rel_equiv`, `Gluing.Glued`, `Gluing.cls`, `Gluing.cls_open`, `Gluing.chart`, `Gluing.chart_cls`, `Gluing.chart_symm`, `Gluing.chart_cover`, `Gluing.chart_transition`, `gluing_theorem` | agrees |
| Example 14.10 | `stN`, `stNinv`, `st_inverse`, `st_transition`, `sphereGluing` | agrees |
| Example 14.11 | `rpChart`, `rpChart_smul`, `rpIns`, `rpIns_chart`, `rpChart_ins`, `rpIns_contDiff`, `rp_cover`, `rp_transition`, `rp1_transition`, `rpGluing`, `rp_points` | agrees |
| Example 14.12 | `rowSp`, `rowSp_eq_iff`, `exists_rowSp`, `grass_chart`, `grass_chart_indep`, `grass_dim`, `grass_cover` | agrees |
| Example 14.13 | `idGluing`, `nonhausdorff_intervals`, `sphere_not_open`, `compact_not_open`, `whitney_compact`, `Whitney` | definitions; proved in part: that the gluing of two intervals with reversed ends gives S¹ is not formalized, and the theorem of Whitney is proved for compact manifolds and only stated in the general case |

### 15. Vector bundles

| Item | Lean | Result |
|---|---|---|
| Definition 15.1 | `trivialAtlas`, `coord_fibre` | agrees |
| Definition 15.2 | `BAtlas`, `BAtlas.triv`, `iUnion_cover` | agrees |
| Definition 15.3 | `BAtlas.tr`, `BAtlas.tr_apply`, `BAtlas.tr_self`, `BAtlas.tr_symm`, `BAtlas.tr_comp`, `Cocycle`, `BAtlas.cocycle` | agrees |
| Proposition 15.4 | `BAtlas.coord_change` | agrees |
| Theorem 15.5 | `Cocycle.Rel`, `Cocycle.rel_equiv`, `Cocycle.Fib`, `Cocycle.bundle`, `Cocycle.bundle_tr`, `Cocycle.class_eq_iff`, `Cocycle.total_equiv`, `Cocycle.smooth_total`, `reconstruction_unique` | agrees |

### 16. Sections and morphisms of vector bundles

| Item | Lean | Result |
|---|---|---|
| Definition 16.1 | `Cinf`, `IsSec`, `Sec`, `mem_Sec` | agrees |
| Proposition 16.2 | `exists_bump`, `Sm.extend`, `isSec_extend`, `exists_section`, `sections_fg`, `trivial_module_basis` | proved; in Lean for compact M, as in the text |
| Proposition 16.3 | `section_transform`, `section_of_local`, `smooth_other_chart` | agrees |
| Proposition 16.4 | `triv_of_basis`, `basis_of_triv` | agrees |
| Definition 16.5 | `morLoc`, `IsMor`, `fibrewise_base`, `VMor`, `VMor.id`, `VMor.comp`, `VMor.sec`, `VIso`, `VIso.symm`, `AutTot`, `AutV`, `isMor_comp`, `IsSmTot`, `AutSm` | agrees |
| Exercise 16.6 | `AutV`, `autV_normal`, `autSm_vertical_normal` | agrees |
| Proposition 16.7 | `morLoc_spec`, `morLoc_transform`, `morphism_of_local` | agrees |
| Proposition 16.8 | `vertical_transform`, `vmor_iff` | agrees |
| Theorem 16.9 | `BIso`, `BIso.symm`, `iso_criterion` | agrees |
| Corollary 16.10 | `IsTrivial`, `trivial_criterion` | agrees |

### 17. Operations with vector bundles. The tangent bundle

| Item | Lean | Result |
|---|---|---|
| Definition 17.1 | `BAtlas.refine`, `BAtlas.refine_iso`, `BAtlas.sum`, `sum_tr`, `sum_inclusions` | agrees |
| Definition 17.2 | `BAtlas.tens`, `tens_tr` | agrees |
| Definition 17.3 | `BAtlas.dual`, `dual_tr` | agrees |
| Proposition 17.4 | `metric_iso_dual`, `metric_iso_dual'`, `self_dual` | proved for real bundles |
| Definition 17.5 | `BAtlas.pullback`, `pullback_tr`, `pullback_realization` | agrees |
| Lemma 17.6 | `pullback_morphism`, `pullback_diffeo`, `pullback_trivial` | agrees |
| Lemma 17.7 | `pullback_universal` | agrees |
| Lemma 17.8 | `pullback_sum`, `pullback_tens`, `pullback_comp` | agrees |
| Definition 17.9 | `SmRep`, `Cocycle.bijective`, `Cocycle.assoc`, `detRep`, `tensRep` | agrees |
| Definition 17.10 | `hullAtlas`, `hull_subbundle`, `pullback_trivial` | agrees |
| Example 17.11 | `sphere_sum`, `HairyBall` | proved: the decomposition; the non-triviality of T(S²) (cited in the lectures) is only stated |
| Example 17.12 | `taut_transition`, `taut_cocycle` | agrees |
| Proposition 17.13 | `HomFun`, `SecFam`, `homFun_sections`, `homFun_has_zero` | agrees |
| Definition 17.14 | `transF_contDiffOn`, `tangentCocycle`, `tangent_inverse` | agrees |
| Definition 17.15 | `detCocycle`, `detCocycle_apply`, `volume_bundle` | agrees |
| Proposition 17.16 | `lineCoef`, `Orientation`, `LineTrivial`, `sign_smooth`, `orientable_iff_trivial`, `manifold_orientable_iff` | agrees |

### 18. Tensor fields, metrics and the structure group

| Item | Lean | Result |
|---|---|---|
| Proposition 18.1 | `sum_comm_iso`, `BAtlas.hom`, `vmor_iff_section`, `dualTens_iso_hom`, `vmor_real_iff` | agrees |
| Proposition 18.2 | `VMor.op` | agrees |
| Proposition 18.3 | `vanishing_decomp`, `tensorial_zero`, `tensorial_congr`, `tensorial` | agrees |
| Exercise 18.4 | `first_order_zero` | proved in part: the algebraic step is proved; the conclusion that 𝓕 is a differential operator of the first order is not formalized |
| Proposition 18.5 | `multi_congr`, `multi_tensorial`, `tensorial_fun_zero`, `isSec_real`, `multi_alternating` | agrees |
| Definition 18.6 | `SmForm`, `BMet`, `SmForm.apply` | agrees |
| Proposition 18.7 | `locMet`, `locMet_spec`, `locMet_transform`, `locMet_components`, `metric_of_local`, `exists_metric_bundle` | definitions; proved; in the converse Lean gives the unique field g, whose smoothness is that of the given gα |
| Definition 18.8 | `metric_of_structure_group`, `complex_of_structure_group` | agrees |
| Proposition 18.9 | `bilinear_sections` | agrees |

### 19. The tangent map and vector fields as derivations

| Item | Lean | Result |
|---|---|---|
| Proposition 19.1 | `velLoc`, `velLoc_change`, `vel`, `vel_chart`, `Touch`, `touch_indep`, `touch_equivalence`, `exists_curve` | agrees |
| Definition 19.2 | `fTloc`, `fTloc_apply`, `fTloc_transform`, `fTloc_smooth`, `fTloc_comp`, `fTloc_id`, `fT`, `fT_chart`, `fT_isMor`, `fT_comp`, `fT_id` | agrees |
| Definition 19.3 | `vel`, `vel_chart`, `velLoc_map`, `df_vel` | agrees |
| Definition 19.4 | `dloc`, `dloc_apply`, `dloc_smooth`, `df`, `df_chart`, `df_fT`, `dloc_coord` | agrees |
| Proposition 19.5 | `dloc_change` | agrees |
| Proposition 19.6 | `dloc_const`, `dloc_linear`, `dloc_mul` | agrees |
| Definition 19.7 | `VF`, `vf_app_smooth`, `vfDer`, `vfDer_apply`, `vfDer_chart` | agrees |
| Theorem 19.8 | `hadamard`, `der_local`, `exists_coordFn`, `der_formula`, `vfDer_injective`, `vfDer_surjective`, `derEquiv`, `derEquiv_apply` | agrees |
| Proposition 19.9 | `dirac` | proved; the question about C∞(M)⊗θ(n) is only asked in the lectures |
| Proposition 19.10 | `holonomic`, `exists_coordFn`, `dloc_coord` | agrees |

### 20. The commutator of vector fields. Differential forms

| Item | Lean | Result |
|---|---|---|
| Lemma 20.1 | `DF`, `comm_apply`, `comm_leibniz` | agrees |
| Proposition 20.2 | `comm_coord` | agrees |
| Proposition 20.3 | `comm_antisymm`, `comm_linear`, `comm_smul_left`, `comm_smul_right`, `comm_smul_smul`, `comm_jacobi` | agrees |
| Proposition 20.4 | `comm_basis` | agrees |
| Definition 20.5 | `Coch`, `IsForm`, `Homog`, `atx`, `atx_apply`, `atx_form`, `form_val_congr`, `forms_equiv` | agrees |
| Proposition 20.6 | `local_frame`, `form_expand`, `form_components`, `atx_dgs` | agrees |
| Proposition 20.7 | `wed`, `atx_wed`, `wed_formula`, `cE_wedge`, `wed_assoc`, `wed_comm`, `wed_add_left`, `wed_add_right`, `IsForm.wed_form`, `Homog.wed` | agrees |
| Proposition 20.8 | `pb_form_smooth`, `pbF`, `pbF_apply`, `pbF_form`, `atx_pbF`, `pbF_wed`, `pbF_comp`, `pb`, `pb_apply`, `pb_dg`, `pb_smul`, `pb_wed`, `pb_comp`, `pb_id` | agrees |
| Proposition 20.9 | `push`, `push_apply`, `push_field`, `push_trans` | agrees |
| Lemma 20.10 | `pbC`, `pbC_apply`, `HRel`, `fib_ext`, `hrel_iff`, `hrel_comm` | agrees |
| Theorem 20.11 | `push_hrel`, `push_comm` | agrees |

### 21. The exterior differential and the de Rham cohomology

| Item | Lean | Result |
|---|---|---|
| Definition 21.1 | `dn`, `dD`, `IsForm.move_front`, `koszul`, `IsForm.dn_form`, `Homog.Lx` | agrees |
| Proposition 21.2 | `koszul_comm`, `d_zero`, `d_one`, `d_two_coord` | agrees |
| Lemma 21.3 | `dg`, `dgs`, `d_dg`, `d_dgs`, `d_main` | agrees |
| Lemma 21.4 | `dn_wed`, `dn_smul`, `Compat`, `triv_compat` | agrees |
| Lemma 21.5 | `d_d` | agrees |
| Theorem 21.6 | `homot`, `homot_smooth`, `homotopy_formula`, `poincare` | definitions; proved for the forms of Mathlib with its exterior derivative |
| Definition 21.7 | `Frm`, `Frm.d`, `Frm.d_d`, `Zr`, `Br`, `HdR`, `clR`, `clR_eq_iff`, `exact_closed` | agrees |
| Theorem 21.8 | `pb_d`, `pb_d'` | agrees |
| Definition 21.9 | `d_invariant` | proved: the invariance of d; the classification of the invariant differential operators, mentioned in the lectures, is not formalized |
| Proposition 21.10 | `closed_mul_exact`, `exact_mul_closed`, `clR_mul`, `clR_comm` | proved; the finite dimensionality of Hᵏ(M) for compact M is mentioned in the lectures and is not formalized |
| Proposition 21.11 | `pbR`, `pbR_d`, `cohMap`, `cohMap_cl`, `cohMap_comp`, `cohMap_id`, `cohEquiv` | agrees |
| Theorem 21.12 | `drum` | agrees |
| Exercise 21.13 | `d_rot`, `d_div`, `d_cyclic` | proved in the coordinates; the last sentence is the lemma of Poincaré |
| Exercise 21.14 | `maxwell` | agrees |
| Exercise 21.15 | `d_two_coord`, `d_cyclic` | agrees |

### 22. Flows and differential systems

| Item | Lean | Result |
|---|---|---|
| Definition 22.1 | `IsIC`, `ic_chart`, `ic_iff_ml` | agrees |
| Theorem 22.2 | `ic_unique`, `ic_unique_on`, `ic_exists`, `IsCompl`, `complete_of_compact`, `exists_complete_multiple` | definitions; proved, the last (quoted) statement for a manifold with a countable base |
| Proposition 22.3 | `reparametrize`, `same_paths` | proved for complete fields; g is a function without zeros |
| Proposition 22.4 | `Flw.flow_property`, `Flw`, `Flw.diffeo`, `Flw.gen`, `Flw.gen_apply`, `Flw.gen_ic`, `complete_flow`, `Flw.flow_unique` | agrees |
| Definition 22.5 | `LocFlw`, `Jm`, `Fl`, `Fl_ic`, `Fl_add`, `Fl_smooth` | definitions; proved; in Lean the last equality is required where both sides are defined (for the flow of a field the left-hand side is defined whenever the right-hand side is) |
| Theorem 22.6 | `flow_vector_space`, `local_flow`, `LocFlw.GenBy`, `flowOf`, `field_determines_flow`, `LocFlw.dAt`, `LocFlw.gen`, `LocFlw.determines_field`, `flowOf_injective` | agrees |
| Lemma 22.7 | `Flw.deriv_flow` | proved; in Lean for (global) flows |
| Theorem 22.8 | `Flw.pullV`, `Flw.pullV_apply`, `Flw.deriv_pullV`, `Flw.flows_commute` | proved; in Lean for (global) flows |
| Definition 22.9 | `Distr`, `Distr.Mem`, `Distr.Invol` | agrees |
| Definition 22.10 | `Distr.IsIntSub` | agrees |
| Example 22.11 | `winding`, `winding_injective`, `winding_dense` | agrees |
| Example 22.12 | `Distr.Integrable`, `contact_not_invol` | agrees |
| Theorem 22.13 | `Distr.exists_restrict`, `Distr.frobenius_necessary`, `Distr.Frobenius`, `one_dim_invol`, `frobenius_analytic`, `normalized_frame`, `Distr.frobenius_sufficient`, `Distr.frobenius` | agrees |
| Proposition 22.14 | `invol_iff_d`, `InSig`, `wed_vanish`, `inSig_iff`, `ideal_closed_iff` | definitions; proved over a domain with a basis of vector fields adapted to σ |
| Definition 22.15 | `IsFoliation`, `product_foliation` | agrees |
| Theorem 22.16 | `FoliationThm` | stated, not proved here (stated in the lectures without a proof); in Lean M has a countable base |

### 23. Integration of forms. The Stokes theorem

| Item | Lean | Result |
|---|---|---|
| Definition 23.1 | `OrCh`, `cmp`, `intC`, `IsPart`, `exists_part_nonneg`, `exists_part`, `intP`, `integ`, `integ_chart`, `integ_add`, `integ_smul`, `integ_nonneg` | agrees |
| Theorem 23.2 | `top_det`, `cmp_change`, `intC_indep`, `intP_indep`, `integ_eq` | agrees |
| Definition 23.3 | `integSub` | agrees |
| Theorem 23.4 | `halfspace`, `cmp_d`, `IsDom`, `boundary_orientation`, `binteg`, `binteg_eq`, `stokes_local`, `stokes_part`, `stokes`, `stokes_compact`, `stokes_closed`, `stokes_submanifold` | definitions; proved; in Lean N is a compact domain with a smooth boundary in an oriented n-dimensional manifold which is mapped smoothly into M |
| Corollary 23.5 | `stokes_compact`, `stokes_interval` | agrees |

### 24. The Lie derivative

| Item | Lean | Result |
|---|---|---|
| Example 24.1 | `flow_translation`, `flow_linear`, `flow_dilatation`, `invE`, `confFlow`, `confFlow_deriv`, `confFlow_eq`, `invE_conformal`, `invE_deriv` | agrees |
| Definition 24.2 | `Flw.gen_apply`, `Flw.deriv_flow` | agrees |
| Lemma 24.3 | `lie_fun_inv`, `lie_zero_iff` | agrees |
| Lemma 24.4 | `Flw.pullV`, `Flw.lie_field`, `Flw.deriv_pullV` | agrees |
| Proposition 24.5 | `comm_smul_left`, `comm_smul_right`, `lie_frame`, `lie_frame'` | agrees |
| Proposition 24.6 | `lieContra`, `lie_contra_coord`, `prodT`, `lieContra_prod` | agrees |
| Lemma 24.7 | `lieOne`, `lie_form`, `lie_cov_coord` | agrees |
| Proposition 24.8 | `IsTens`, `IsTens.Lx_tens`, `lie_tensor`, `lie_tensor_at`, `lie_cov_coord`, `lie_explicit` | agrees |
| Lemma 24.9 | `Lx_wed`, `Lx_smul` | agrees |
| Theorem 24.10 | `ins_dn`, `lie_form` | agrees |
| Proposition 24.11 | `lie_mixed_coord` | agrees |
| Exercise 24.12 | `lieA`, `Lx`, `Lx_smul_left`, `Lx_bracket`, `ins_Lx`, `lie_zero_iff` | agrees |
| Definition 24.13 | `lie_zero_iff`, `killing_coord` | agrees |
| Proposition 24.14 | `killing_eq` | agrees |
| Proposition 24.15 | `autflow_iff` | agrees |
| Proposition 24.16 | `lie_section` | agrees |
| Exercise 24.17 | `Lx_d` | agrees |
| Exercise 24.18 | `lie_volume` | agrees |

### 25. Elements of symplectic geometry and Hamiltonian dynamical systems

| Item | Lean | Result |
|---|---|---|
| Definition 25.1 | `IsSymplF`, `SymplM`, `atB`, `atB_val`, `SymplM.even`, `symplM_iff` | agrees |
| Theorem 25.2 | `Darboux` | stated, not proved here (cited in the lectures without a proof) |
| Proposition 25.3 | `Som`, `Som_apply`, `IsSymplF.iso`, `smooth_solution`, `SymplM.smooth_solution` | agrees |
| Definition 25.4 | — | definition; used in the statements below |
| Definition 25.5 | `IsSymplF.Xh`, `IsSymplF.Xh_apply`, `IsSymplF.eq_Xh_iff`, `IsSymplF.ins_Xh` | agrees |
| Proposition 25.6 | `IsSymplF.Xh_coord`, `IsSymplF.Xh_canonical`, `hamilton_motion`, `hamilton_equations_flow` | agrees |
| Lemma 25.7 | `IsSymplF.Lx_Xh`, `IsSymplF.Xh_self`, `IsSymplF.Lx_zero_iff`, `H1zero`, `IsSymplF.exists_hamiltonian`, `flow_hamiltonian`, `flow_is_hamiltonian` | agrees |
| Definition 25.8 | `IsSymplF.pois`, `IsSymplF.pois_eq`, `IsSymplF.pois_canonical` | agrees |
| Proposition 25.9 | `IsSymplF.pois_antisymm`, `IsSymplF.pois_add_left`, `IsSymplF.pois_smul_left`, `IsSymplF.pois_leibniz`, `IsSymplF.pois_eq`, `IsSymplF.pois_jacobi`, `IsSymplF.pois_lie`, `IsSymplF.comm_Xh` | agrees |
| Theorem 25.10 | `IsSymplF.noether`, `IsSymplF.noether_converse`, `IsSymplF.integrals_closed` | agrees |
| Definition 25.11 | — | definition; the components of a pullback, not used further |
| Proposition 25.12 | `tangent_to_level`, `constraint_kernel`, `reduced_form`, `IsSymplF.involution_comm` | agrees |
| Definition 25.13 | `LiouvilleArnold`, `actA`, `stabA`, `liouville_arnold` | definition; proved for every compact connected n-dimensional N with n commuting, everywhere linearly independent vector fields; on the common level these are the fields X_(f_1),…,X_(f_n) |
| Definition 25.14 | `thL`, `thL_apply`, `dthL`, `dthL_nondeg` | definition; proved in a coordinate neighbourhood |
| Proposition 25.15 | `thL_pullback`, `thL_unique` | proved in a coordinate neighbourhood |
| Proposition 25.16 | `ptT`, `ptT_theta`, `not_point` | definition; proved in a coordinate neighbourhood |
| Theorem 25.17 | `wpow`, `wpow_eval`, `ins_wpow`, `IsSymplF.Lx_wpow`, `symplectic_volume`, `volume_form_orientable` | agrees |

### 26. Linear connections

| Item | Lean | Result |
|---|---|---|
| Definition 26.1 | `Coch`, `IsForm` | agrees |
| Definition 26.2 | `Conn`, `Conn.nabla`, `Conn.nabla_apply`, `Conn.nabla_form`, `Conn.nabla_rules`, `Conn.equiv_def` | agrees |
| Proposition 26.3 | `Conn.coef`, `Conn.nab_basis`, `Conn.coef_linear`, `Conn.nab_coord`, `Conn.ofMatrix`, `Conn.ofMatrix_basis`, `Conn.ext_basis`, `Conn.exists_unique` | agrees |
| Proposition 26.4 | `Conn`, `Conn.nabla_apply`, `Conn.const_smul`, `conn_local`, `conn_tensorial` | agrees |
| Proposition 26.5 | `Conn.addForm`, `Conn.addForm_nab`, `Conn.diff`, `Conn.affine` | agrees |
| Lemma 26.6 | `Conn.comb`, `Conn.not_half` | agrees |
| Theorem 26.7 | `exists_cut`, `isSec_of_local`, `exists_connection` | proved; in Lean for a Hausdorff manifold which is a countable union of compact sets |

### 27. Parallel transport and generation of new connections

| Item | Lean | Result |
|---|---|---|
| Definition 27.1 | `picJ`, `picJ_bound`, `evo`, `evo_deriv`, `evo_inverse`, `evo_unique`, `trB`, `ptr`, `ptr_spec`, `ptr_bijective`, `ptr_gauge` | definitions; proved in a local trivialization; the transport along a general path is a composition of such transports |
| Proposition 27.2 | `ptr_reparam`, `ptr_reverse`, `PW`, `PW.append`, `PW.tr`, `PW.tr_append`, `PW.reverse`, `PW.tr_reverse` | agrees |
| Definition 27.3 | `Hol`, `hol_conj` | agrees |
| Definition 27.4 | `Conn.sum`, `Conn.sum_coef`, `ptr_sum` | agrees |
| Definition 27.5 | `Conn.tens`, `Conn.tens_tmul`, `Conn.tens_unique`, `Conn.tens_coef`, `Conn.tens_coord`, `ptr_bilinear` | agrees |
| Definition 27.6 | `Conn.dual`, `Conn.dual_apply`, `Conn.dual_leibniz`, `Conn.dual_unique`, `ptr_dual`, `Conn.hom`, `Conn.hom_apply`, `Conn.hom_compat`, `Conn.dual_tens_hom` | agrees |
| Proposition 27.7 | `Conn.dual_coef`, `Conn.dual_coord` | agrees |
| Definition 27.8 | `pb1`, `pb1_d`, `pbSec`, `nabComp`, `pullback_connection`, `ptr_pullback` | agrees |
| Definition 27.9 | `Conn.Const`, `Conn.const_iff`, `ptr_const_section` | agrees |
| Example 27.10 | `Conn.metric_nab`, `Conn.metric_const_iff` | agrees |

### 28. The covariant differential and the curvature of a connection

| Item | Lean | Result |
|---|---|---|
| Definition 28.1 | `dn`, `dnabla_decomp` | agrees |
| Lemma 28.2 | `dnabla_X` | agrees |
| Proposition 28.3 | `dnabla_coord` | agrees |
| Lemma 28.4 | `dnabla_leibniz` | agrees |
| Lemma 28.5 | `dd_linear`, `dd_smul` | agrees |
| Definition 28.6 | `curvForm`, `curvL`, `curvForm_form`, `dn_dn` | agrees |
| Lemma 28.7 | `Conn.curv`, `Conn.curv_apply`, `curvature_XY` | agrees |
| Proposition 28.8 | `curvature_coord`, `two_form` | agrees |
| Lemma 28.9 | `mulE`, `wed_one`, `wed_one_one`, `AA_apply` | agrees |
| Proposition 28.10 | `brk`, `brk_self`, `flat`, `flat_basis`, `flat_curv`, `Conn.mat`, `Conn.mat_basis`, `Conn.eq_flat_add`, `dm`, `structure_eq` | agrees |
| Proposition 28.11 | `gauge_law`, `gauge_law'`, `curv_gauge` | agrees |
| Definition 28.12 | `wed`, `ev'`, `evE`, `ev_ofC` | agrees |

### 29. Deformations of the connection and of the curvature. The Bianchi identity

| Item | Lean | Result |
|---|---|---|
| Definition 29.1 | `Conn.addForm`, `Conn.til`, `til_apply`, `til_mul` | agrees |
| Lemma 29.2 | `Conn.dual_tens_hom`, `Conn.hom_compat`, `til_apply` | agrees |
| Lemma 29.3 | `dnabla_pair`, `til_compat` | agrees |
| Theorem 29.4 | `bianchi` | agrees |
| Proposition 29.5 | `bianchi_coord` | agrees |
| Lemma 29.6 | `dnabla_addForm` | agrees |
| Lemma 29.7 | `curv_addForm` | agrees |
| Lemma 29.8 | `dual_addForm` | agrees |
| Lemma 29.9 | `tilForm`, `til_addForm`, `tilForm_tensor` | agrees |
| Lemma 29.10 | `tilForm_apply` | agrees |

### 30. Connections in the tangent bundle

| Item | Lean | Result |
|---|---|---|
| Definition 30.1 | `nhat`, `hatw`, `hatw_explicit`, `hatw_ofC` | agrees |
| Definition 30.2 | `IsSymConn`, `symConn_of`, `symConn_iff`, `symConn_coord` | agrees |
| Lemma 30.3 | `nb_wed`, `hatw_wed` | agrees |
| Lemma 30.4 | `hatw_eq_d` | agrees |
| Theorem 30.5 | `kosz`, `kosz_rules`, `LC`, `LC_apply`, `levi_civita`, `levi_civita_manifold`, `christoffel` | agrees |
| Definition 30.6 | `nhat`, `hatw`, `hatw_explicit` | agrees |
| Lemma 30.7 | `hatw_wed`, `hatw_tensor`, `hatw_ofC` | agrees |
| Lemma 30.8 | `hatw_eq_d` | agrees |
| Exercise 30.9 | `Tor`, `Tor_apply`, `hatw_torsion`, `symConn_coord` | agrees |

### 31. The adjoint operators. Complex bundles with a Hermitian metric

| Item | Lean | Result |
|---|---|---|
| Definition 31.1 | `RMet`, `MetD`, `star`, `prm`, `star_form`, `star_star`, `wed_star`, `top_zero`, `intM`, `scal` | agrees |
| Proposition 31.2 | `delN`, `adjoint_dnabla`, `adjoint_on_manifold`, `ssg_orthonormal` | agrees |
| Lemma 31.3 | `cdiv`, `casimir`, `vol_parallel`, `nhat_star`, `delta_div`, `adjoint_on_manifold` | agrees |
| Definition 31.4 | `uLie`, `uLie_conj`, `unitary_iff`, `Preserves'` | agrees |
| Theorem 31.5 | `hermitian_connections` | agrees |
| Definition 31.6 | `scal`, `prm`, `wed_star` | agrees |
| Lemma 31.7 | `delN`, `adjoint_dnabla`, `adjoint_on_manifold` | agrees |
| Theorem 31.8 | `delta_div`, `nhat_star`, `adjoint_on_manifold` | agrees |

### 32. The Yang–Mills–Higgs action

| Item | Lean | Result |
|---|---|---|
| Definition 32.1 | `YMH`, `scalPM`, `scal_eq`, `MetE.kap`, `MetE.uE`, `MetE.uE_til`, `MetE.uE_curv`, `trace_real` | agrees |
| Proposition 32.2 | `curv_eps`, `til_eps`, `variation_connection`, `variation_field`, `part_curv`, `part_field`, `part_bracket` | agrees |
| Theorem 32.3 | `Stationary`, `YMHEq`, `scal_nondeg_one`, `scal_nondeg_zero`, `YMH_equations`, `ymh_module`, `yang_mills_higgs` | definitions; proved; in Lean for dim (M)≥2 |
| Proposition 32.4 | `yang_mills` | agrees |
| Proposition 32.5 | `maxwell_case` | agrees |
| Remark 32.6 | — | remark; not formalized |
| Lemma 32.7 | `trace_identity`, `trace_hermitian`, `uLie_bracket`, `trace_nondeg`, `MetE.kap_bracket` | agrees |
