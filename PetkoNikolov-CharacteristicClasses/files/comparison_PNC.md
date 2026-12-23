# Comparison of the blueprint PNC with the Lean code

Petko Nikolov Lectures: Characteristic Classes.

Every item of the blueprint was read beside the printed types of the Lean declarations which its “Lean” line names, and beside the bodies of the definitions: 264 items, 1174 declarations. The comparison was made by the same program which wrote the formalization; it is not a translation back into mathematical language by an independent reader. Declarations are cited without the namespace `PersonalBasicMath.PNC`.

## Result

1. **Agreement.** The definitions and the statements about the cohomology of de Rham and the charges α, β (§§1–3), the complexes and the cohomology of a covering (§§4–8), the singular homology and cohomology with their products (§§9–18), the manifolds of Grassmann and the universal bundles (§§19, 20), the axioms of the classes of Chern (§§21–23), the homomorphism of Chern–Weil and the form of Chern–Simons (§§24–27), the character of Chern, the classes of Pontryagin and Todd, the L-genus, the multiplicative sequences and the numbers of Bernoulli (§§28–32) have the meaning of the text, with the conventions given at the beginning.
2. **Lean says less than the text.** The chain of divisors and the uniqueness in the structure theorem of the abelian groups (Theorem 11.2); the incidence coefficients as degrees (Definition 15.6); the intersection numbers as numbers of intersection points and the forms of the surfaces (Definition 16.10, Example 16.11); the classes of f*(ξ) over another manifold, where only the curvature is treated (Proposition 25.5); the transgression formula for an arbitrary invariant polynomial, which is proved for tr (Fᵐ) (Lemma 26.6, Corollary 26.7); the existence of a connection which preserves a Hermitian metric, and of one with tr F^∇=0 for the structure group SU(n) (Propositions 27.2 and 27.3); the additive bases of the symmetric polynomials (Definitions 31.2 and 31.3).
3. **Lean uses another form.** The groups of de Rham of all degrees are considered together (Definition 2.3). The structure theorem of the abelian groups is given with cyclic groups of prime power order. The classes of Chern–Weil are defined through the traces of the powers of the curvature and the identities of Newton, and lie in the even cohomology of the complex-valued forms. The isomorphism ξ̄≅ξ* is used in the proof of Theorem 27.7.
4. **Hypotheses which Lean makes explicit.** The cell spaces have a finite number of cells in every dimension (Lemma 15.2, Theorem 15.5). The rings of ℂ Pⁿ and ℝ Pⁿ are treated for finite n (Theorems 16.1 and 16.2). The fundamental class is treated for smooth σ-compact manifolds, an orientation being an atlas with positive Jacobians (Theorem 14.9). The classes of Chern–Weil are treated over a compact base.
5. **Added to the code after the comparison.** The universality of γₙ over a base which is not compact (Theorem 20.4) and the homotopy classification of the vector bundles (Theorem 20.5), for which the lectures give the idea of the proof; hence the classes f*(uᵢ) do not depend on the choice of f (Definitions 20.9 and 20.10). The space H⁰(M) and the number of the components of M (Proposition 2.4). The relative homology of the skeletons of a cell space (Lemma 15.2), by the scheme of the lectures, and hence the basic result Hₙ(𝓔)≅ Hₙ(M) for the cell spaces (Theorem 15.5). The normal form of Jordan (Theorem 24.2). The cohomology with values in a fine sheaf is the same for all open coverings, and the statement about the contractible coverings (Lemma 6.10). Proofs of the theorems which the lectures accept or cite without a proof: the independence of Hᵖ(M,𝓕) of the contractible covering for the sheaves of locally constant functions (Lemma 6.10); the fundamental class (Theorem 14.9); the rings of ℂ Pⁿ, ℝ Pⁿ and U(n) (Theorems 16.1, 16.2, 16.3); the duality of Poincaré (Theorem 16.8); the theorems of Künneth and Hurewicz (Theorems 18.5 and 18.6), and hence the statements about closed simply connected four-dimensional manifolds without further hypotheses (Example 18.8); the classification of the indefinite unimodular forms, the divisibility of the signature of an even form by 8, the finite number of classes of definite forms of every rank (Theorem 18.12) and the uniqueness of E₈ (Proposition 18.14); the cohomology rings of ℂ Gₙ∞ and ℝ Gₙ∞ (Theorem 20.7, Definition 20.10); the splitting principle over an arbitrary base, and hence the natural classes without a further hypothesis (Theorems 22.4 and 28.3); the existence of the classes of Chern in H*(M,ℤ) (Theorem 22.5).
6. **Theorems which are stated but not proved here.** The lectures cite them without a proof: the theorem of Freedman (Theorem 18.10); the numbers of the even positively definite forms in ℤ²⁴ and in ℤ⁴⁰ (Theorem 18.12); that S²× S², ℂ P² and the surface of Kummer realize their forms (Example 18.13); the integrality of the classes of Chern–Weil (Theorem 25.4); the theorem of Hirzebruch (Theorem 30.6). Where another item uses one of them, it stands there as an explicit hypothesis.

## Items

“Agrees” means that the Lean statements have the content of the item and are proved. In the other cases the status of the item is repeated; the content of the Lean statements agrees with the text to the extent which is given there.

### 1. Topological spaces and the approach of algebraic topology

| Item | Lean | Result |
|---|---|---|
| Definition 1.1 | `open_axioms` | agrees |
| Example 1.2 | `extreme_domain`, `extreme_target` | agrees |
| Definition 1.3 | `ioiHomeo`, `iioHomeo`, `iooHomeo`, `intervals_homeo`, `convex_boundaries` | definition; proved: the intervals and the convex figures; the classification of the surfaces is not touched |
| Definition 1.4 | — | definition; the concrete invariants are constructed in the next articles |
| Example 1.5 | `lineInt`, `lineInt_reparam`, `lineInt_exact` | agrees |
| Example 1.6 | `alpha_exact`, `alpha_beta_closed`, `dz_over_z`, `winding_integer`, `hole`, `hole_all` | agrees |

### 2. The cohomology of de Rham

| Item | Lean | Result |
|---|---|---|
| Definition 2.1 | `Coch`, `IsForm`, `atx`, `forms_equiv`, `local_frame`, `Frm`, `Frm.d` | agrees |
| Proposition 2.2 | `dn`, `d_zero`, `dn_ofC`, `d_main`, `dn_wed`, `koszul`, `koszul_comm` | agrees |
| Definition 2.3 | `d_d`, `exact_closed`, `Zr`, `Br`, `HdR`, `clR`, `clR_eq_iff` | agrees |
| Proposition 2.4 | `df_zero_iff`, `df_zero_const`, `zeroth_closed`, `ZeroClosed`, `zerothComponents`, `finrank_zeroClosed` | proved; the finite dimensionality of Hᵏ(M) for closed M is only mentioned in the lectures |
| Lemma 2.5 | `homot`, `homotopy_formula`, `poincare` | definitions; proved for the forms of Mathlib with its exterior derivative |
| Definition 2.6 | `HdR`, `clR_mul` | agrees |
| Proposition 2.7 | `closed_mul_exact`, `exact_mul_closed`, `clR_mul`, `clR_comm` | agrees |
| Example 2.8 | — | remark; not formalized |
| Proposition 2.9 | `pb`, `pb_d`, `pbR`, `pbR_d`, `cohMap`, `cohMap_cl`, `cohMap_comp`, `cohMap_id`, `cohEquiv` | agrees |
| Theorem 2.10 | `drum` | agrees |
| Remark 2.11 | `drum` | proved: the theorem is formalized for continuous maps |
| Remark 2.12 | — | remark |

### 3. Elements of the cohomology groups generated by vector bundles

| Item | Lean | Result |
|---|---|---|
| Definition 3.1 | `BAtlas`, `BAtlas.tr`, `SecC`, `FrmA` | agrees |
| Proposition 3.2 | `Conn`, `exists_connection`, `Conn.affine`, `Conn.nab_coord`, `gauge_law`, `gauge_law'`, `curvature_coord`, `curvature_XY` | agrees |
| Theorem 3.3 | `DualSys`, `DualSys.tr`, `trace_closed`, `trace_transgression`, `c_one`, `intH`, `ChernIntegrality` | proved: (1) and (2); the integrality (3) is only stated |
| Remark 3.4 | `DGA.c_trivial`, `ne_zero_of_intH`, `intF_d` | agrees |
| Theorem 3.5 | `trace_closed`, `trace_transgression`, `trace_FF_components`, `S_by_c`, `ChernIntegrality` | proved: (1) and (2) and the components; the integrality (3) is only stated |
| Remark 3.6 | — | remark; the answer for line bundles is in Article 10 |

### 4. The general algebraic scheme. Complexes and (co)homology groups

| Item | Lean | Result |
|---|---|---|
| Definition 4.1 | `Cx`, `Cx.up`, `Cx.down`, `Cx.ExactAt` | agrees |
| Definition 4.2 | `Cx.Z`, `Cx.B`, `Cx.B_le_Z`, `Cx.H`, `Cx.cl`, `Cx.cl_add_d`, `Cx.exactAt_iff`, `Cx.HZero` | agrees |
| Definition 4.3 | `Mor`, `Mor.id`, `Mor.zero`, `Mor.comp` | agrees |
| Proposition 4.4 | `Mor.map_Z`, `Mor.map_B`, `Mor.H`, `Mor.H_cl`, `Mor.H_comp`, `Mor.H_id`, `Mor.Hequiv` | agrees |
| Definition 4.5 | `HomotUp`, `HomotDown` | agrees |
| Lemma 4.6 | `Mor.H_eq`, `HomotUp.H_eq`, `HomotDown.H_eq`, `HomotDown.equiv` | agrees |
| Example 4.7 | `HomotUp.vanish`, `homotopy_formula` | agrees |

### 5. The connecting morphism and the long exact sequence

| Item | Lean | Result |
|---|---|---|
| Definition 5.1 | `ShortEx`, `IsBock`, `ShortEx.exists_bock`, `ShortEx.bock_Z`, `ShortEx.ΔZ`, `ShortEx.Δ`, `ShortEx.Δ_cl` | agrees |
| Proposition 5.2 | `ShortEx.bock_unique`, `Δ_natural` | agrees |
| Theorem 5.3 | `ShortEx.exact_E`, `ShortEx.exact_F`, `ShortEx.exact_C`, `ShortEx.inj_left`, `ShortEx.ΔEquiv`, `five_lemma` | agrees |
| Definition 5.4 | `Cx.down`, `ShortEx.exact_E`, `ShortEx.exact_F`, `ShortEx.exact_C`, `ShortEx.surj_right` | agrees |

### 6. Presheaves, sheaves and the complex of a covering

| Item | Lean | Result |
|---|---|---|
| Definition 6.1 | `PreSh` | agrees |
| Example 6.2 | `LocCond`, `locSh`, `globalOnly`, `boundedAnalytic` | agrees |
| Definition 6.3 | `PreMor`, `PreSh.sub`, `PreSh.quot` | agrees |
| Definition 6.4 | `PreSh.IsSheaf` | agrees |
| Example 6.5 | `locSh_ext`, `locSh_isSheaf`, `globalOnly_not_sheaf`, `boundedAnalytic_top`, `boundedAnalytic_not_glue` | agrees |
| Definition 6.6 | `capU`, `CC`, `cechD`, `cechD_apply`, `cechD_zero`, `cechD_one` | agrees |
| Proposition 6.7 | `face_sum_zero`, `cechD_cechD`, `cech` | agrees |
| Definition 6.8 | `refMor`, `refMor_apply` | agrees |
| Lemma 6.9 | `prism_sum`, `refHom`, `refHom_identity`, `refHomot`, `refine_indep` | agrees |
| Lemma 6.10 | `GoodCover`, `constSh`, `fine_any_cover`, `GoodCoverThm`, `goodCover` | proved: for the fine sheaves for arbitrary open coverings, and for the sheaves of locally constant functions for the contractible coverings |

### 7. Fine sheaves and the exact sequence of sheaves

| Item | Lean | Result |
|---|---|---|
| Definition 7.1 | `PreMor.supp`, `FinePart`, `PreSh.IsFine` | agrees |
| Theorem 7.2 | `FinePart.exists_small`, `FinePart.exists_K`, `FinePart.Kop`, `FinePart.Kop_identity`, `FinePart.vanish`, `fine_vanish`, `smooth_isFine`, `sections_isFine`, `locSh_isFine` | agrees |
| Theorem 7.3 | `cechMor`, `cech_shortEx`, `ShortEx.exact_E`, `ShortEx.exact_F`, `ShortEx.exact_C` | agrees |

### 8. The classification of the line bundles

| Item | Lean | Result |
|---|---|---|
| Example 8.1 | `starSh`, `star_d0`, `star_d1`, `cechD_val` | agrees |
| Proposition 8.2 | `toCech`, `cocycle_zero_iff`, `cechHZero` | agrees |
| Proposition 8.3 | `star_d0`, `star_d1` | agrees |
| Theorem 8.4 | `BAtlas.CLin`, `lineVal`, `lineVal_comp`, `lineCoch`, `lineCoch_cocycle`, `lineCl`, `line_iso_iff`, `line_surj`, `line_tensor` | agrees |
| Theorem 8.5 | `reconstruction_unique`, `iso_criterion`, `iso_of_local`, `Cocycle.bundle` | agrees |
| Proposition 8.6 | `iMap`, `eMap`, `exp_sequence`, `intSh`, `cplxSh`, `starSh`, `iSh`, `eSh`, `iSh_injective`, `iSh_exact`, `HasLog`, `log_smooth`, `hasLog_of_simplyConnected`, `exp_shortEx`, `hasLog_goodCover` | agrees |
| Theorem 8.7 | `cplx_isFine`, `lineClass` | agrees |

### 9. Singular homology

| Item | Lean | Result |
|---|---|---|
| Definition 9.1 | `Smp` | agrees |
| Definition 9.2 | `Smp.vtx`, `Smp.smap`, `Smp.smap_comp`, `Smp.face`, `Smp.face_apply`, `Smp.range_face`, `Smp.face_face` | agrees |
| Definition 9.3 | `SC` | agrees |
| Definition 9.4 | `bd`, `bd_single` | agrees |
| Lemma 9.5 | `bd_bd` | agrees |
| Definition 9.6 | `singCx`, `Hs` | agrees |
| Example 9.7 | `bd_one`, `bd_two` | agrees |
| Proposition 9.8 | `pt`, `curve`, `joined_ends`, `pc`, `comp0`, `range_bd_zero`, `H0Equiv`, `H0Equiv_pt`, `H0Path` | agrees |
| Example 9.9 | `hole_not_boundary`, `punct3_H1` | agrees |

### 10. Singular cohomology and the natural maps

| Item | Lean | Result |
|---|---|---|
| Definition 10.1 | `cosing`, `kap`, `kap_cl` | agrees |
| Definition 10.2 | `dualD`, `dualD_apply`, `cosing_d` | agrees |
| Lemma 10.3 | `dualD_dualD` | agrees |
| Definition 10.4 | `dualCx`, `cosing`, `HsUp`, `cocycle_B`, `coboundary_Z` | agrees |
| Definition 10.5 | `pushC`, `pushC_single` | agrees |
| Lemma 10.6 | `bd_push`, `push_id`, `pushH` | agrees |
| Lemma 10.7 | `pushC_comp`, `push_comp`, `pushH_comp`, `pushH_id`, `homeoH` | agrees |
| Definition 10.8 | `pull`, `pull_apply` | agrees |
| Lemma 10.9 | `dualMor`, `pull`, `pullH`, `kronecker_push` | agrees |
| Lemma 10.10 | `pull_comp`, `pullH_comp`, `pullH_id`, `homeoHUp` | agrees |

### 11. The Kronecker index. Relative homology

| Item | Lean | Result |
|---|---|---|
| Definition 11.1 | `fg_abelian` | agrees |
| Theorem 11.2 | `fg_abelian`, `z2_z3`, `z2_z2_z4` | proved in the equivalent form with cyclic groups of prime power order; the divisibility chain and the uniqueness of the numbers are not formalized |
| Proposition 11.3 | `hom_zmod_int`, `kap_bijective_of_projective`, `uct_space_co` | agrees |
| Definition 11.4 | `kap_cl`, `kap_natural`, `kronecker_push`, `cocycle_B`, `coboundary_Z` | agrees |
| Theorem 11.5 | `kap`, `kap_bijective_of_projective`, `uct_space_co` | agrees |
| Definition 11.6 | `Cx.coker`, `incl`, `retr`, `incl_injective`, `relCx`, `Hrel`, `relBasis`, `HrelUp`, `coRel` | agrees |
| Theorem 11.7 | `pair_shortEx`, `ΔPair`, `ΔPair_cl`, `pair_exact`, `ΔPair_natural`, `pushRel` | agrees |
| Theorem 11.8 | `dual_shortEx`, `copair_shortEx`, `ΔCopair`, `copair_exact` | agrees |

### 12. Homotopy invariance

| Item | Lean | Result |
|---|---|---|
| Theorem 12.1 | `homeoH`, `homeoHUp` | agrees |
| Theorem 12.2 | `exists_homot`, `pushH_homotopic`, `pullH_homotopic`, `pushRel_homotopic` | agrees |
| Lemma 12.3 | `pmap`, `prismD`, `prismD_apply`, `bd_prismD`, `prismD_bd`, `prismHomot` | agrees |
| Corollary 12.4 | `hequivH`, `hequivHUp`, `pushH_const`, `contractibleH`, `contractible_vanish` | agrees |

### 13. The multiplication “∪” in the cohomology

| Item | Lean | Result |
|---|---|---|
| Definition 13.1 | `fr`, `bk`, `front_apply`, `back_apply` | agrees |
| Definition 13.2 | `cup`, `cup_apply` | agrees |
| Lemma 13.3 | `cup_leibniz` | agrees |
| Lemma 13.4 | `cup_assoc`, `cup_add_left`, `cup_add_right`, `unitC`, `cup_one`, `one_cup`, `cupH_comm` | agrees |
| Theorem 13.5 | `cup_Z`, `cup_B_left`, `cup_B_right`, `cupH`, `cupH_cl`, `cupH_assoc`, `unitH`, `cupH_one`, `one_cupH` | agrees |
| Theorem 13.6 | `eps`, `rev_sum`, `revP`, `rho`, `rhoHomot`, `rho_cup`, `cupH_comm` | agrees |
| Proposition 13.7 | `pull_cup`, `pullH_cup` | agrees |

### 14. Reduced homology, the pair of Borsuk and the homology of the spheres

| Item | Lean | Result |
|---|---|---|
| Definition 14.1 | `augC`, `augC_bd`, `augH`, `Hred0`, `mem_Hred0`, `H0_split`, `augH_push` | agrees |
| Definition 14.2 | `IsBorsuk`, `Col`, `colq`, `colq_embedding` | agrees |
| Theorem 14.3 | `SdL`, `TL`, `dL_TL`, `SdL_near`, `SdS`, `TS`, `sd`, `sdHomot`, `exists_iter`, `IsBorsuk.deform`, `Defo`, `Defo.Phi_small`, `Defo.d_Phi`, `borsuk`, `borsuk_abs`, `borsuk_one`, `borsuk_zero` | agrees |
| Proposition 14.4 | `Hred0_path`, `relPoint`, `relPoint1`, `relPoint0` | agrees |
| Example 14.5 | `ball_borsuk`, `psiB`, `psiB_eq`, `psiB_surj`, `collapse` | agrees |
| Proposition 14.6 | `bd_discrete`, `point_vanish`, `pointH0`, `discrete_vanish` | agrees |
| Proposition 14.7 | `twoPointsH0`, `twoPoints_vanish`, `twoPoints_aug`, `twoPoints_red`, `s0_bool`, `s0_homology` | agrees |
| Theorem 14.8 | `sphere_step`, `sphere_step_one`, `sn_step`, `sn_step_one`, `sn_path`, `sphere_homology`, `sphere_H0`, `sphereTop` | agrees |
| Theorem 14.9 | `FundClass`, `fundClass` | proved for smooth σ-compact manifolds; an orientation is an atlas with positive Jacobians |
| Definition 14.10 | `deg`, `deg_spec`, `deg_comp`, `deg_homotopic`, `deg_indep`, `deg_id`, `exists_angle`, `wnd`, `WndH`, `loopH_ne`, `circleH1`, `deg_pow` | agrees |

### 15. The homology of cell complexes

| Item | Lean | Result |
|---|---|---|
| Definition 15.1 | `CellSpace`, `CellSpace.skel` | agrees |
| Lemma 15.2 | `CellRel`, `rel_homeo`, `borsuk_glue`, `addRel`, `ball_rel`, `cell_rel` | agrees |
| Definition 15.3 | `HrelJ`, `cellE`, `cellΔ`, `cellJ`, `cellD`, `cellCx`, `empty_vanish` | agrees |
| Proposition 15.4 | `cellD_cellD` | agrees |
| Theorem 15.5 | `skel_vanish`, `skel_iso`, `cellJ_injective`, `mem_cell_Z`, `cellMain`, `cellMain_skel`, `H_equiv`, `compact_in_skel`, `cellularCx`, `cell_chain`, `skel_total`, `cell_homology` | proved for every Hausdorff cell space with a finite number of cells in every dimension; the first part of the argument holds for every sequence of spaces ∅=X₀⊂ X₁⊂⋯ with Hₖ(Xₙ₊₁,Xₙ)=0 for k≠ n |
| Definition 15.6 | `cellN`, `matD`, `matCx`, `matH0`, `matH1`, `matH2`, `matH3` | definitions: the complexes with integral boundary matrices and their homology; the description of the coefficients by degrees is not formalized |
| Example 15.7 | `s2_cells`, `s2_cells'`, `dS2`, `s2_euler` | agrees |
| Example 15.8 | `dRP`, `rp2_cells` | agrees |
| Example 15.9 | `dAn1`, `dAn2`, `annulus_cells` | agrees |
| Example 15.10 | `torus_cells` | agrees |

### 16. Cohomology rings and the multiplication “∩”

| Item | Lean | Result |
|---|---|---|
| Theorem 16.1 | `CPn`, `powH`, `TruncPoly`, `CPnRing`, `cpnRing` | proved; in Lean n is finite |
| Theorem 16.2 | `RPnHomology`, `RPnRing`, `rpnHomology`, `rpnRing` | proved; in Lean n is finite |
| Theorem 16.3 | `prodH`, `UnRing`, `unRing` | agrees |
| Definition 16.4 | `cap`, `cap_single`, `cap_adj`, `cap_unique`, `chain_ext` | agrees |
| Lemma 16.5 | `cap_assoc` | agrees |
| Lemma 16.6 | `cap_leibniz` | agrees |
| Theorem 16.7 | `cap_Z`, `cap_B_left`, `cap_B_right`, `capH`, `capH_assoc`, `augH_cap` | agrees |
| Theorem 16.8 | `IsFund`, `IsClosedMan`, `IsOrientable`, `PoincareDuality`, `pdE`, `poincareDuality` | agrees |
| Definition 16.9 | `homProd`, `homProd_D` | definitions; proved for every class [M] for which D is an isomorphism |
| Definition 16.10 | `interForm`, `interForm_eq`, `interForm_symm` | definitions; proved: the formula, bilinearity and symmetry. The description by intersection points is not formalized |
| Example 16.11 | `torusForm`, `genus2Form`, `surface_forms` | proved: the matrices are antisymmetric with determinant 1; that they are the intersection forms of the surfaces is not formalized |

### 17. The products “⊗”, “tor” and “ext” of Abelian groups

| Item | Lean | Result |
|---|---|---|
| Definition 17.1 | `tensor_rules`, `zTensor` | agrees |
| Example 17.2 | `zz_coprime`, `zz_mul`, `gcd_smul_one`, `zzTo`, `zzEquiv`, `zz_ne`, `zz_prod` | agrees |
| Lemma 17.3 | `triangular_li`, `Upto`, `leadI`, `free_sub_finsupp`, `free_submodule`, `freeTo`, `freeRel`, `freeRel_eq`, `freeQuot`, `zmod_not_free` | agrees |
| Lemma 17.4 | `tenCx`, `tenCoef`, `coefSum`, `coefSum_space` | agrees |
| Lemma 17.5 | `zeta`, `mu`, `mkQ_rT_surj`, `mkQ_rT_d`, `mu_bijective_flat`, `coefFree_space`, `chainsB` | agrees |
| Definition 17.6 | `IsRes`, `TorM`, `Fr`, `stdP`, `stdI`, `Tor'` | agrees |
| Proposition 17.7 | `IsRes.lift`, `res_compare`, `tor_indep` | agrees |
| Proposition 17.8 | `tensorQuot` | agrees |
| Proposition 17.9 | `torM_symm`, `tor_symm`, `tor_flat_left`, `tor_flat_right`, `tor_real`, `zmodRes`, `tors`, `tor_zmod`, `tors_zmod`, `tor_zmod_zmod` | proved; the third property is proved for cyclic groups and in the form tor(A,ℤₙ)={a∈ A| na=0} |
| Remark 17.10 | `tensor_res_exact` | agrees |
| Definition 17.11 | `resL`, `ExtM`, `Ext'`, `hom_res_exact` | agrees |
| Proposition 17.12 | `ext_indep` | agrees |
| Proposition 17.13 | `ext_free`, `ext_zmod`, `ext_zmod_int`, `zmod_quot`, `ext_zmod_zmod`, `ext_divisible`, `ext_real` | agrees |

### 18. The formula of the universal coefficients. Four-dimensional manifolds

| Item | Lean | Result |
|---|---|---|
| Theorem 18.1 | `coef_shortEx`, `coef_exact` | agrees |
| Lemma 18.2 | `five_short` | agrees |
| Theorem 18.3 | `exists_retr`, `Z_rT_inj`, `inclB`, `homRes`, `exists_rho`, `exists_Phi`, `uct`, `uct_end`, `HsB`, `uct_space`, `rp2_mod2` | agrees |
| Theorem 18.4 | `mem_dual_Z`, `mem_dual_B`, `kap_section`, `exists_Psi`, `uct_co`, `uct_coco`, `kap_zero_bijective`, `kap_bijective_of_projective`, `uct_space_co` | agrees |
| Theorem 18.5 | `KunA`, `KunT`, `KunnethThm`, `kunneth` | agrees |
| Theorem 18.6 | `HurewiczThm`, `hurewicz` | agrees |
| Corollary 18.7 | `uct_field` | proved: the formula for a field; the first formula is the case B=ℤ of the previous theorem; the splitting into the free part and the torsion is not formalized separately |
| Example 18.8 | `omega4`, `omega4_cap`, `omega4_symm`, `four_manifold`, `four_top`, `four_free`, `det_of_perfect`, `H1_vanish`, `four_manifold_sc` | proved; the hypotheses H₁(M,ℤ)=0 and that D is an isomorphism are given by the theorems of Hurewicz and Poincaré |
| Proposition 18.9 | `IsUni`, `unimodular_iff` | agrees |
| Theorem 18.10 | `Realizes`, `FreedmanThm` | stated, not proved here (cited in the lectures) |
| Definition 18.11 | `qf`, `IsEvenForm`, `even_iff`, `HasSig`, `EquivForm`, `EquivForm.even`, `Hyp`, `hyp_real`, `hyp_not_equiv` | agrees |
| Theorem 18.12 | `IsPosForm`, `Dg`, `hyp_sig`, `hyp_not_equiv`, `IndefiniteClassification`, `EvenSignature`, `DefiniteForms`, `indefiniteClassification`, `evenSignature`, `definiteFinite` | proved: the classification of the indefinite forms, the divisibility of the signature of an even form by 8, and the finite number of classes of definite forms of every rank; the numbers of the even forms in ℤ²⁴ and ℤ⁴⁰ are stated, not proved here |
| Example 18.13 | `s4_H2`, `uni_rank_one`, `E8`, `K3form`, `K3_uni`, `Kummer`, `FourExamples` | proved: the algebraic statements for S⁴, for the forms of rank 1 and for the matrix of the surface of Kummer; that the three manifolds realize the forms is stated, not proved here |
| Proposition 18.14 | `E8L`, `E8_pos`, `E8_uni`, `E8Unique`, `e8Unique` | agrees |

### 19. Grassmann manifolds and the tautological bundles

| Item | Lean | Result |
|---|---|---|
| Definition 19.1 | `Gr`, `rowSp`, `exists_rowSp` | agrees |
| Proposition 19.2 | `rowSp_eq_iff`, `Gr.mk` | agrees |
| Proposition 19.3 | `mn`, `li_of_mn`, `exists_mn`, `frameA`, `frameA_indep`, `normal_unique`, `Gr.dom`, `Gr.mem_dom`, `grIns`, `grIns_eq`, `grChart`, `grChart_mk`, `cd_inv`, `gr_transition`, `gr_dim` | agrees |
| Definition 19.4 | `tautPull` | definitions; the total space is formalized over a smooth map f: M→ℝ Gₙᵐ, as the bundle whose fibre over x is the subspace f(x) |
| Proposition 19.5 | `frame_change`, `tautφ`, `tautφ_indep`, `tautφ_self`, `tautφ_comp`, `taut_coord` | agrees |
| Example 19.6 | `tautφ_CP` | agrees |
| Definition 19.7 | `KInf`, `KInf.co`, `embK`, `embK_of`, `KInf.exists_bound`, `KInf.isOpen_iff`, `KInf.tendsto_iff` | agrees |
| Definition 19.8 | `GrInf`, `embGr`, `GrInf.exists_stage`, `GrInf.isOpen_iff`, `extM`, `taut_restrict` | agrees |
| Proposition 19.9 | `Lam`, `cmp`, `wedgeV`, `cmp_wedgeV`, `wedgeV_ne_zero`, `wedgeV_mul`, `frameA_cramer`, `plucker_iff` | agrees |
| Theorem 19.10 | `IsDec`, `PluckerEq`, `cramer_rel`, `plucker_of_dec`, `cmp_move`, `plucker_equation`, `cmp_two_symm`, `klein_quadric` | agrees |
| Exercise 19.11 | `maxwell_dec` | agrees |

### 20. The universal vector bundles

| Item | Lean | Result |
|---|---|---|
| Lemma 20.1 | `BAtlas.pull`, `fibre_iso` | agrees |
| Lemma 20.2 | `SmoothGr`, `prA`, `prInv`, `prA_bijective`, `tautPull`, `tautPull_tr`, `smoothGr_iff_charts`, `SmoothGr.continuous`, `sm_frameA`, `SmoothGr.isOpen_dom`, `classify` | agrees |
| Theorem 20.3 | `classify_compact` | agrees |
| Theorem 20.4 | `universal_compact`, `GrInf.continuousAt_of_frame`, `UniversalNoncompact`, `universal_noncompact` | agrees |
| Theorem 20.5 | `TautIso`, `prG`, `continuous_prG`, `stage_local`, `local_basis`, `shiftGr`, `id_homotopic_shift`, `homotopic_of_tautIso`, `tautIso_of_operator`, `tautIso_of_homotopic`, `HomotopyClassification`, `homotopy_classification` | agrees |
| Remark 20.6 | `universal_noncompact`, `homotopy_classification`, `charCl_homotopic` | proved: every bundle is f*(γₙ), f is unique up to a homotopy, and the classes f*(uᵢ) depend only on the homotopy class of f |
| Theorem 20.7 | `mlist`, `IsPolyRing`, `HCGn`, `hCGn` | agrees |
| Proposition 20.8 | `pullH_prodH`, `ring_map_determined`, `not_homotopic_of_ne` | agrees |
| Definition 20.9 | `charCl`, `charCl_natural`, `chern_well_defined`, `chern_unique_of_iso` | definitions; proved: the naturality, and the independence of the choice of f |
| Definition 20.10 | `HRGn`, `sw_unique_of_iso`, `hRGn` | definition; proved: the independence of the choice of f, and the cohomology ring |

### 21. The characteristic classes of Chern: axioms and corollaries

| Item | Lean | Result |
|---|---|---|
| Definition 21.1 | `H2`, `Hev`, `evOf`, `evMap`, `sig_cup`, `CBun`, `CIso`, `CBun.pull`, `CBun.sum`, `GrInf.mk`, `cA`, `co_embK_vecMul`, `cA_bijective`, `tautM`, `tautM_mk`, `isOpen_cA`, `continuousOn_tautM`, `tautB`, `Chern` | agrees |
| Proposition 21.2 | `CBun.triv`, `CBun.IsTriv`, `CBun.pull_sum`, `Chern.c_iso`, `Chern.c_pull`, `point_co_vanish`, `Chern.c_triv`, `Chern.not_triv`, `Chern.c_add_triv` | agrees |
| Proposition 21.3 | `CMono`, `CMono.continuousOn_inv`, `CMono.exists_left_inverse`, `CMono.exists_compl`, `CMono.split`, `CSec`, `left_inv_of_li`, `CSec.mono`, `CSec.split`, `Chern.obstruction`, `Chern.sections`, `Chern.top_section`, `CIso.sum_comm` | agrees |
| Definition 21.4 | `Stable` | agrees |
| Proposition 21.5 | `Chern.c_stable` | agrees |
| Example 21.6 | `sphere_split` | proved: the splitting at every point; the fact that T(S²) is not trivial is cited |
| Proposition 21.7 | `Chern.c_inverse`, `Chern.complement`, `InvSys`, `InvSys.low`, `InvSys.unique`, `ev_mul_component`, `Chern.invSys` | agrees |
| Example 21.8 | `invSys_42` | agrees |

### 22. The uniqueness and the existence of the classes of Chern

| Item | Lean | Result |
|---|---|---|
| Proposition 22.1 | `Chern.c_line`, `Chern.c1`, `Chern.c_line_unique` | agrees |
| Proposition 22.2 | `LI`, `CBun.sumL`, `Chern.c_sumL`, `Chern.c_sumL_esymm`, `Chern.prod_mem_deg`, `Chern.c_sumL_component` | agrees |
| Definition 22.3 | `sg`, `sg_gen`, `sg_perm`, `sg_smul`, `vieta` | agrees |
| Theorem 22.4 | `SplitData`, `chern_unique`, `SplittingPrinciple`, `chern_unique_manifold`, `evMap_injective`, `splittingPrinciple`, `splitData_all`, `chern_unique_all` | proved; in Lean the base can be an arbitrary topological space |
| Theorem 22.5 | `ChernExistence`, `chernExistence` | agrees |

### 23. Symmetric polynomials

| Item | Lean | Result |
|---|---|---|
| Definition 23.1 | `sg_aeval`, `sg_perm` | agrees |
| Theorem 23.2 | `symmetric_fundamental`, `symmetric_value` | agrees |
| Example 23.3 | `ps`, `ps_two`, `ps_perm` | agrees |
| Theorem 23.4 | `ak`, `root_eq`, `newton`, `newton_high` | agrees |
| Proposition 23.5 | `newton_solution`, `newton_det` | agrees |

### 24. Invariant polynomials of complex matrices

| Item | Lean | Result |
|---|---|---|
| Definition 24.1 | `IsInv`, `orbS`, `invEquiv` | agrees |
| Theorem 24.2 | `exists_first_col`, `exists_triangular`, `IsJordan`, `JordanThm`, `jVec`, `jBasis`, `jordan` | agrees |
| Example 24.3 | `jordan_two`, `triangular_limit` | agrees |
| Theorem 24.4 | `EigL`, `charpoly_conj`, `perm_of_multiset`, `eigL_perm`, `diag_perm`, `inv_eigen`, `symm_gives_inv`, `inv_ext` | agrees |
| Proposition 24.5 | `SymML`, `HomPoly`, `symz`, `alt_sum`, `polar_identity`, `polar_unique`, `polar_inv` | agrees |
| Definition 24.6 | `dP`, `Phi`, `Phi_gen`, `dP_map`, `Phi_conj`, `Phi_smul`, `Phi_isInv`, `Phi_poly` | agrees |
| Theorem 24.7 | `Phi_triangular`, `pow_triangular`, `Phi_eigen` | agrees |
| Theorem 24.8 | `newtN`, `newton_matrix`, `Phi_mem`, `invariant_polynomials` | agrees |

### 25. The classes of Chern by means of the curvature

| Item | Lean | Result |
|---|---|---|
| Proposition 25.1 | `inv_glue`, `polyn_smooth`, `inv_glue_smooth`, `DGA.gauge` | agrees |
| Definition 25.2 | `DGA`, `Eu`, `entM`, `Pf`, `Tm`, `Pf_dec`, `Pf_sum` | agrees |
| Proposition 25.3 | `euler_wed`, `two_wed`, `erase_ofFn`, `sum_ofFn`, `permOf`, `perm_sum`, `prodVal`, `prod_two_forms`, `P_components` | agrees |
| Theorem 25.4 | `CinfC`, `SecC`, `derC_exists_unique`, `DualSys.cx`, `exists_dualSysC`, `sysC`, `zpi`, `chernK`, `chernK_eq`, `chernK_iso`, `tr_one_rank`, `chernK_above`, `matR`, `conA`, `matR_F`, `trace_matR`, `c_frame`, `cwG`, `c_eq_cwG`, `cwG_point`, `c_above_points`, `DGA.cwF`, `DGA.cwF_gen`, `DGA.cwF_newton`, `DGA.c_eq_cwF`, `ChernIntegrality` | proved for smooth complex bundles over a compact base: the classes are correctly defined, do not depend on the connection, and the axioms 0–2 hold; for axiom 3 see Proposition 25.7. That the classes are integral is stated, not proved here |
| Proposition 25.5 | `DGA.Hom`, `DGA.Hom.z`, `DGA.Hom.H`, `DGA.Hom.ev`, `DGA.Hom.cwF`, `DGA.Hom.c_nat` | proved in a common trivialization: the curvature of f*A is f*F(A); the classes of the bundle f*(ξ) over another manifold are not formalized separately |
| Proposition 25.6 | `DGA.cwF_blocks`, `F_sum`, `S_sum`, `c_sum`, `chernK_sum` | agrees |
| Proposition 25.7 | `DGA.odd_sq`, `DGA.fubini_study` | proved: the formula for the curvature of the connection generated by the Hermitian metric; that the class is a generator of H²(ℂ Pⁿ,ℤ) is verified for n=1 by the integral in Example 25.8 |
| Example 25.8 | `DGA.dw_dwbar`, `DGA.fs_cp1`, `radial_integral`, `fs_integral`, `cp1_charge` | agrees |

### 26. The correctness of the realization. The form of Chern–Simons

| Item | Lean | Result |
|---|---|---|
| Lemma 26.1 | `PInv`, `linP`, `linP_coeff`, `ad_inv` | agrees |
| Lemma 26.2 | `prod_move`, `ad_inv_forms` | agrees |
| Theorem 26.3 | `CurvedAlg`, `TraceOn`, `CurvedAlg.δ_pow`, `CurvedAlg.closed_pow`, `formDGA`, `adL`, `curv_til`, `curvedOf`, `trMul`, `traceOf`, `trace_closed`, `P_closed`, `DGA.cwF_closed` | agrees |
| Lemma 26.4 | `d_prod`, `barBefore`, `d_Pf` | agrees |
| Theorem 26.5 | `newtE`, `newtE_unique`, `newtE_add`, `newtE_scale`, `newtE_map`, `Phi_newtE`, `DGA.Zev`, `DGA.Bev`, `DGA.H`, `DGA.cls`, `TraceOn.S`, `TraceOn.c`, `TraceOn.ch`, `TraceOn.S_indep`, `TraceOn.c_indep`, `S_conn_indep`, `c_conn_indep`, `S_sys_indep`, `DGA.c_mat_indep`, `polyP`, `Pf_poly`, `inv_poly_general`, `P_class` | agrees |
| Lemma 26.6 | `CurvedAlg.cwA`, `CurvedAlg.cw`, `CurvedAlg.brX`, `CurvedAlg.dt`, `CurvedAlg.Ft`, `CurvedAlg.dt_Ft`, `CurvedAlg.derivative_Ft`, `CurvedAlg.trace_dt`, `CurvedAlg.trace_even`, `CurvedAlg.trace_derivative_pow`, `CurvedAlg.transgression_coeff` | proved for the polynomials tr (Fᵐ), coefficient by coefficient in t; for an arbitrary P the formula itself is not formalized (every invariant polynomial is a polynomial of them) |
| Corollary 26.7 | `CurvedAlg.ev1P`, `CurvedAlg.transgression`, `trace_transgression` | proved for the polynomials tr (Fᵐ); for an arbitrary P the formula itself is not formalized |
| Proposition 26.8 | `DGA.matFlat`, `DGA.matTr`, `DGA.matAlg`, `DGA.matT`, `DGA.Fm`, `DGA.c_trivial` | agrees |
| Theorem 26.9 | `chern_simons`, `DGA.chern_simons_mat` | agrees |

### 27. The classes c₁ and c₂. The complex conjugate bundle

| Item | Lean | Result |
|---|---|---|
| Theorem 27.1 | `c_one` | agrees |
| Proposition 27.2 | `Phi_star`, `conj_antiherm`, `Phi_real` | proved for a curvature with anti-Hermitian values; the existence of a connection which preserves a Hermitian metric is a hypothesis and is not formalized |
| Proposition 27.3 | `su_n` | proved in part: the consequence of tr F^∇=0; that SU(n) gives such a connection is not formalized |
| Theorem 27.4 | `newtE_two`, `newtE_three`, `newtE_four`, `power_by_newtE`, `Phi_two`, `c_two` | agrees |
| Example 27.5 | `trace_FF_components`, `intF`, `intF_d`, `intH`, `intH_cls`, `ne_zero_of_intH` | proved: the formula for the density, and that the integral depends only on the class; that the charge is an integer is a case of the statement of integrality in Theorem 25.4, which is not proved here; the one-instanton solution is cited |
| Definition 27.6 | `CjM`, `toCj`, `Cj`, `BAtlas.cj` | agrees |
| Theorem 27.7 | `DualSys.P`, `DualSys.G`, `DualSys.psi`, `DualSys.psi_bijective`, `DualSys.hermIso`, `isUnit_of_ne`, `gram_det_ne`, `cjSec`, `dualCj`, `chernK_cj`, `chernK_odd`, `F_dual`, `S_dual`, `c_dual`, `chernK_dual`, `Phi_conj_bundle`, `c_conj`, `c_odd_zero`, `not_self_conj` | agrees |

### 28. The character of Chern

| Item | Lean | Result |
|---|---|---|
| Definition 28.1 | `chK`, `ch_roots` | definitions by the curvature, Chₖ(ξ)=1/(k!)[tr ((i)/(2π)F^∇)ᵏ]; the formula with the roots is proved |
| Proposition 28.2 | `cau`, `pw`, `pw_unique`, `pw_cau`, `lin`, `pw_lin`, `pw_sg`, `newtE_pw`, `pw_newtE`, `S_eq_pw`, `S_by_c`, `ch_by_c`, `ch_low` | agrees |
| Theorem 28.3 | `natural_principle`, `cEv`, `natural_class`, `natural_class_all`, `splitData_all` | agrees |
| Theorem 28.4 | `ch_sum`, `S_zero`, `chK_sum` | agrees |
| Theorem 28.5 | `DualSys.tens`, `tl`, `tau_tens`, `comm_tens`, `S_tens`, `ch_tens`, `chK_tens` | agrees |
| Proposition 28.6 | `F_tens`, `c1_tens` | agrees |

### 29. The classes of Pontryagin

| Item | Lean | Result |
|---|---|---|
| Remark 29.1 | — | remark; not formalized |
| Definition 29.2 | `Cp`, `BAtlas.cp` | agrees |
| Lemma 29.3 | `cpConj` | agrees |
| Corollary 29.4 | `chernK_cp_odd` | agrees |
| Definition 29.5 | `pontK` | agrees |
| Definition 29.6 | `pontK_zero` | agrees |
| Lemma 29.7 | `cpSplit`, `realify_split` | agrees |
| Theorem 29.8 | `chernK_real`, `pontK_list` | agrees |
| Proposition 29.9 | `coeff_prod_poly`, `pont_roots`, `pont_one` | agrees |
| Proposition 29.10 | `tschirnhaus` | agrees |

### 30. The classes of Todd and the L-genus

| Item | Lean | Result |
|---|---|---|
| Definition 30.1 | `lamT`, `toddS`, `todd_roots`, `toddK` | definitions by the multiplicative sequence of t/(1-e⁻ᵗ) applied to the classes of Chern; the formula with the roots is proved |
| Proposition 30.2 | `newtE_five`, `pw_five`, `pwT_val`, `lamT_val`, `todd_list`, `toddK_list` | agrees |
| Proposition 30.3 | `mseq_odd`, `mseq_even`, `serT_even`, `chernK_cp_even`, `todd_real_odd`, `todd_real_even` | agrees |
| Definition 30.4 | `lamL`, `LS`, `L_roots`, `lK` | definitions by the multiplicative sequence of √t/th √t applied to the classes of Pontryagin; the formula with the roots is proved |
| Proposition 30.5 | `pwL_val`, `lamL_val`, `L_list`, `lK_list` | agrees |
| Theorem 30.6 | `IsSignature`, `signature_independent`, `tangentL`, `HirzebruchThm`, `hirzebruch_integer` | stated, not proved here (cited in the lectures); proved: the corollary that the integral is an integer |

### 31. Multiplicative sequences

| Item | Lean | Result |
|---|---|---|
| Definition 31.1 | `symmetric_fundamental` | agrees |
| Definition 31.2 | `tpI`, `expI` | definition; that the orbit sums form an additive basis is not formalized separately |
| Definition 31.3 | — | remark; not formalized separately (it follows from 𝒮=ℤ[σ₁,…,σₙ]) |
| Definition 31.4 | `SI` | agrees |
| Example 31.5 | `partitions_four`, `mseq_four`, `lam4`, `SI_four` | agrees |
| Lemma 31.6 | `SI_union` | agrees |
| Definition 31.7 | `cau`, `cau_zero` | agrees |
| Definition 31.8 | `evK`, `IsMultSeq` | agrees |
| Lemma 31.9 | `DetBy`, `vars_of_homog`, `mult_on_esymm`, `multSeq_unique`, `ones`, `Z0`, `uP`, `uQ`, `KZ`, `KZ_sg`, `W0`, `from_rat`, `KZ_cau`, `KZ_lin`, `KZ_scale`, `homog_of_scale`, `seqOf`, `seqOf_mult`, `multSeq_exists_unique` | agrees |
| Example 31.10 | `seqOf_one`, `mseq_id` | agrees |
| Proposition 31.11 | `lamI`, `prod_series`, `mseq_partition`, `cf_prod`, `coeff_prod_lin`, `mseq`, `mseq_cau`, `mseq_lin`, `mseq_sg`, `mseq_scale`, `KZ_eq_mseq`, `seqOf_partition` | agrees |
| Proposition 31.12 | `mseq_c`, `todd_cau`, `L_cau` | agrees |

### 32. The numbers of Bernoulli and the characteristic classes td(ξ), l(ξ)

| Item | Lean | Result |
|---|---|---|
| Definition 32.1 | `Sm'`, `Sm_first` | agrees |
| Theorem 32.2 | `Sm_gen`, `Sm_gen_mul`, `Sm_formula` | agrees |
| Definition 32.3 | `serB`, `serB_mul` | agrees |
| Proposition 32.4 | `bernoulli_rec`, `bernoulli_first`, `bernoulli_unique` | agrees |
| Proposition 32.5 | `serE`, `serE_mul`, `serE_coeff`, `bernoulli_odd` | agrees |
| Theorem 32.6 | `cot_expansion`, `cot_exp_form`, `euler_zeta`, `zeta_two_four`, `bernoulli_sign` | agrees |
| Example 32.7 | `tabB`, `bernoulli_table` | agrees |
| Theorem 32.8 | `serT`, `serT_mul`, `serT_coeff`, `serL`, `serL_mul`, `serL_coeff`, `serL_even`, `pont_series` | agrees |
