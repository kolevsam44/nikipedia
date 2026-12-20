# Back-translation audit of `PersonalBasicMath.DeRham` (294 declarations)

## Provenance

This translation was produced **only** from the following three files, each read in full:

1. `/home/claude/bt_badr/names_bt.txt`: the list of 294 declaration names.
2. `/home/claude/bt_badr/checks_raw.txt`: the output of `#check @name` for each name, in the same order. I verified mechanically that the 294 headers in this file match `names_bt.txt` line by line.
3. `/home/claude/bt_badr/bodies.lean.txt`: the comment-free bodies of the definitions, structures and instances of the namespace, together with the dependency bodies (`Algebras`, `DiffAlg`, `Poly`, `AdvLinAlg.Duplicates`).

No other file, directory or web resource was opened. I ran no Lean. Shell tools (`wc`, `grep`, `awk`, `diff`) were applied only to these three files, for three purposes:

* checking that the name order matches;
* finding binders that `#check` prints without a name, which marks an instance binder not referenced in the statement;
* searching for `type_of%`. It does not occur in any input.

I also ran a coverage `grep` on this output file. General knowledge of Lean 4 and Mathlib was used only to read standard notions: `MultilinearMap`, `curryLeft`/`uncurryLeft`, `DirectSum`, `Submodule`, quotients, `LinearMap.mk₂`, `⨆`/`⨅`, and `ZMod 2`.

Proofs are not visible. "True"/"plausible" below means "mathematically correct as I read the statement", not "checked by Lean".

---

## Notation

### General

* **K** is a field. **G** is an arbitrary additive commutative group (the grading group in the abstract parts). **Γ** is an additive commutative group with decidable equality (the "internal" grading group). The total grading group is **Γ × ℤ/2**, written with pairs (γ, η).
* **Alg K 𝒜** (dependency): a K-bilinear multiplication `mul` on a K-vector space 𝒜, with no other axioms. `IsAssoc`: associativity. `Alg.ofBilin f`: the multiplication given by a bilinear map f. `zeroAlg`: the zero multiplication. `Alg.Hom m₁ m₂`: a linear map preserving `mul`.
* **IsGraded Ag** (dependency), for a family Ag : G → Submodule: the canonical map ⨁_g A_g → 𝒜 is bijective, i.e. 𝒜 is the *internal* direct sum of the A_g. I write A_g for `Ag g`.
* **IsGradedAlg m Ag**: `IsGraded Ag`, and A_g·A_{g'} ⊆ A_{g+g'}.
* **sgn par g g'** := (−1)^{val(par g)·val(par g')} ∈ ℤ, for par : G →+ ℤ/2. `IsGradedCommAlg m Ag par`: graded with ab = sgn(g,g')·ba. `IsGradedAnticommAlg` (Poly namespace): ab = −sgn(g,g')·ba. `IsGradedLieAlg m Ag par` (DiffAlg): graded, with
  * ab = −sgn(α,β)·ba;
  * sgn(α,γ)·a(bc) + sgn(β,α)·b(ca) + sgn(γ,β)·c(ab) = 0.
* **homDeg Vg Wg γ**: the linear maps X with X(V_{γ'}) ⊆ W_{γ+γ'} for all γ'.
  * `homGr` := ⨆_γ homDeg (finite sums of homogeneous maps).
  * `endDeg Vg α`: the degree-α part of `homGr Vg Vg`.
  * `endAlg Vg`: composition on `homGr Vg Vg`.
  * `grLie (endAlg Vg) _ p`: the graded commutator. From its body, [A,B] = AB − B·A_even − (B_even − B_odd)·A_odd, i.e. AB − (−1)^{|A||B|}BA on homogeneous A, B, with parity given by p.
* **derDeg m Ag par γ**: endomorphisms X ∈ homDeg Ag Ag γ with X(a a') = X(a)a' + sgn(γ,γ')·a X(a') for a ∈ A_{γ'}. These are the graded derivations of degree γ.

### CE data (standing notation)

* 𝔤 and V are K-vector spaces. 𝔤_α := `𝔤g α`, V_γ := `Vg γ`, and `hg : IsGraded 𝔤g`.
* The bracket is [x,y] := `m𝔤.mul x y`, the product on V is a·b := `mV.mul a b`, and ρ : 𝔤 →ₗ End(V).
* p : Γ →+ ℤ/2 is the parity, and ε : (Γ×ℤ/2) → (Γ×ℤ/2) → K is the sign factor.
* For x ∈ 𝔤_α: **x̂ := (α,0)** and **x̃ := (α,1)**, the "shifted" degree of x as an argument of a cochain. **σ := (0,1)** is the degree of d.
* **Coch^n** := `Coch K 𝔤 V n` = `MultilinearMap K (Fin n → 𝔤) V`: all n-linear maps 𝔤ⁿ → V, with no symmetry condition.
* **ι_x F** := `ι1 F x` = F(x, –) (x is inserted in the **first** slot).
  * ι^s_x f := `ιs n f x`, which is ι_x f for n ≥ 1 and 0 for n = 0.
  * ⟨v⟩ := `const0 v` (the constant 0-cochain); f() := `ev0 f`.
* **L^n_{α,x}** := `Lop hg m𝔤 ρ ε n α x` and **d_n** := `dop hg m𝔤 ρ ε n`.
* **f ∪^M_φ g** := `cupN hg mV ε M n n' φ f g`, for f ∈ Coch^n and g ∈ Coch^{n'}. Here M is the target degree and φ ∈ Γ×ℤ/2 is a *declared* degree of f.
* `lof i` is the canonical injection into a direct sum.
* The **ordinary case** is Γ = 0, p = 0, ε((0,η),(0,η')) = (−1)^{ηη'}. I use it to sanity-check conventions.

---

## A. Signs and signed (ε-) notions (file B01, plus sign helpers from B04)

* **`zsign`** (n : ℤ/2) : K := 1 if n = 0, else −1.
  * **`zsign_zero`**: zsign 0 = 1.
  * **`zsign_one`**: zsign 1 = −1.
  * **`zsign_add`**: zsign(a+b) = zsign a · zsign b.
  * **`zsign_mul_self`**: zsign a · zsign a = 1.
  * None of these has hypotheses.
* **`sgnK`** p g g' : K is the image in K of the integer sgn p g g' = (−1)^{val(p g)·val(p g')}.
  * **`sgnK_comm`**: sgnK p g g' = sgnK p g' g.
  * **`sgnK_eq_zsign`**: sgnK p g g' = zsign(p g · p g').
  * No hypotheses.
* **`IsEpsDer`** m Ag ε g₀ X (G is an additive comm. group, X ∈ End 𝒜) holds when both of the following hold:
  * X ∈ homDeg Ag Ag g₀;
  * for all g, a ∈ A_g and arbitrary b: X(ab) = X(a)b + ε(g₀,g)·a X(b).
  * This is "X is an ε-derivation of degree g₀". ε is an arbitrary function, and Ag need not be a grading.
* **`IsEpsCommAlg`** m Ag ε (structure, needs `DecidableEq G`):
  * field **`IsEpsCommAlg.toIsGradedAlg`** : IsGradedAlg m Ag;
  * field **`IsEpsCommAlg.comm`**: a ∈ A_g, b ∈ A_{g'} ⇒ ab = ε(g,g')·ba.
* **`IsEpsAnticommAlg`** m Ag ε:
  * field **`IsEpsAnticommAlg.toIsGradedAlg`**;
  * field **`IsEpsAnticommAlg.anticomm`**: ab = −(ε(g,g')·ba).
* **`IsEpsLieAlg`** m Ag ε:
  * field **`IsEpsLieAlg.toIsGradedAlg`**;
  * field **`IsEpsLieAlg.antisymm`**: ab = −(ε(g,g')·ba);
  * field **`IsEpsLieAlg.jacobi`**: for a ∈ A_g, b ∈ A_{g'}, c ∈ A_{g''}: ε(g'',g)·a(bc) + ε(g,g')·b(ca) + ε(g',g'')·c(ab) = 0. This is the usual color-Lie (Scheunert) form.
* **`isEpsDer_sgn_iff`** (m, Ag, p, g₀, X; no other hypotheses): IsEpsDer m Ag (sgnK p) g₀ X ↔ X ∈ derDeg m Ag p g₀.
* **`isEpsCommAlg_sgn_iff`**: IsEpsCommAlg m Ag (sgnK p) ↔ IsGradedCommAlg m Ag p.
* **`isEpsAnticommAlg_sgn_iff`**: IsEpsAnticommAlg m Ag (sgnK p) ↔ IsGradedAnticommAlg m Ag p.
* **`isEpsLieAlg_sgn_iff`**: IsEpsLieAlg m Ag (sgnK p) ↔ IsGradedLieAlg m Ag p.
  * The Jacobi orderings differ: ε(g'',g) vs sgn(α,γ). They agree because sgn is symmetric, so this is correct.
* **`mul_self_eq_zero`**: if IsEpsCommAlg m Ag ε, 2 ≠ 0 in K, ε g g = −1 and a ∈ A_g, then a·a = 0.

NOTE: `IsEpsCommAlg`/`IsEpsAnticommAlg`/`IsEpsLieAlg`/`IsEpsDer` do not require ε to be a commutation factor. That hypothesis is added separately where it is needed. This is harmless. `IsEpsLieAlg.antisymm` is literally the same condition as `IsEpsAnticommAlg.anticomm`.

---

## B. Graded complexes and their cohomology (file B02)

Context: C is a K-vector space, Cg : G → Submodule K C, gd ∈ G, and d ∈ End(C). Write C_g := Cg g.

### Definitions

* **`IsGrComplex`** Cg gd d (structure) has three fields:
  * **`IsGrComplex.isGraded`**: C = ⨁_g C_g internally;
  * **`IsGrComplex.d_mem`**: d ∈ homDeg Cg Cg gd, i.e. d(C_g) ⊆ C_{gd+g};
  * **`IsGrComplex.d_sq`**: d∘d = 0.

  This is exactly a G-graded complex with a homogeneous differential of degree gd.
* **`IsGammaComplex`** Cg γd d, for Cg : Γ×ℤ/2 → Submodule: IsGrComplex Cg (γd, 1) d. So d has internal degree γd and is odd.
* **`cocycles`** g := C_g ∩ ker d. No group structure on G is needed.
* **`coboundaries`** g := d(C_{g−gd}).
* **`H`** g := cocycles g ⧸ (coboundaries g ∩ cocycles g). Formally, the quotient of the subtype `cocycles g` by the pullback of `coboundaries g`.
* **`Htot`** := ⨁_{g∈G} H g (external direct sum).
* **`Bd`** d := {x ∈ ker d : x ∈ range d}, a submodule of ker d.
* **`Q`** d := ker d ⧸ Bd d. This is ker d / range d when d² = 0.
* **`iota`** g : cocycles g → Q d sends a cocycle to its class.
* **`Qg`** g := range(iota g) ⊆ Q d: the classes represented by homogeneous cocycles of degree g.
* **`projK`** hC g : ker d → ker d is the restriction to ker d of the g-th projection of the grading. It is well defined by `proj_mem_ker`.
* **`projQ`** hC g : Q d → Q d is the induced map on the quotient. It is well defined via `proj_d`.
* **`Heq`** hC g : H g ≃ₗ Qg g is H g = cocycles/ker(iota g) ≅ range(iota g), using `ker_iota`.
* **`Φ`** hC : Htot ≃ₗ Q d is ⨁_g H g ≃ ⨁_g Qg g ≃ Q d, using `isGraded_Qg`.

NOTE: `H` quotients by (coboundaries ∩ cocycles) and `Q` by (range d ∩ ker d). Both are therefore defined even without d² = 0. Under `IsGrComplex` they are the usual groups (`coboundaries_le`, `range_le_ker`). This is harmless.

### Theorems (G has decidable equality where a grading is involved)

* **`coboundaries_le`** (hC : IsGrComplex Cg gd d): for all g, coboundaries g ≤ cocycles g.
* **`cocycles_mem_C`** (no hypotheses): a ∈ cocycles g ⇒ a ∈ C_g. This is definitional.
* **`cocycles_mem_ker`** (no hypotheses): a ∈ cocycles g ⇒ a ∈ ker d. This is definitional.
* **`range_le_ker`** (hC): range d ≤ ker d.
* **`mem_Bd`** (no hypotheses): x ∈ Bd d ↔ x ∈ range d. This is an unfolding.
* **`d_comp_proj`** (hC, g): d ∘ π_g = π_{gd+g} ∘ d, where π_g is the g-th projection of the grading `hC.isGraded` (the `⋯` in the check).
* **`proj_d`** (hC, g, y): π_g(d y) = d(π_{g−gd} y).
* **`proj_mem_ker`** (hC, g, x ∈ ker d): π_g x ∈ ker d.
* **`proj_mem_cocycles`** (hC, g, x ∈ ker d): π_g x ∈ cocycles g.
* **`iota_apply`**: iota g a is the class of a. Definitional.
* **`ker_iota`** (hC, g): ker(iota g) = coboundaries g, pulled back to cocycles g. In words: a degree-g cocycle that is d of *something* is d of something of degree g − gd.
* **`isGraded_Qg`** (hC): IsGraded (Qg Cg d), i.e. Q d = ⨁_g Qg g internally.
* **`Heq_mk`** (hC, g, a ∈ cocycles g): Heq hC g [a] = iota g a (as elements of Q d).
* **`Φ_lof`** (hC, g, x ∈ H g): Φ(lof g x) = Heq g x.
* **`Φ_lof_mk`** (hC, g, a): Φ(lof g [a]) = iota g a.
* **`projQ_iota_same`** (hC, g, a ∈ cocycles g): projQ g (iota g a) = iota g a.
* **`projQ_iota_ne`** (hC, j ≠ g, a ∈ cocycles j): projQ g (iota j a) = 0.

All are standard and correctly stated.

---

## C. The cohomology algebra (file B03)

Context: as in B, plus m : Alg K C, ε : G → G → K, and:
* hC : IsGrComplex Cg gd d;
* hd : IsEpsDer m Cg ε gd d (d is an ε-derivation of degree gd);
* hε : ∀ g, ε gd g ≠ 0.

### Definitions

* **`mulK`** m ε hC hd: the bilinear map ker d × ker d → ker d, (x,y) ↦ xy. It is well defined by `mul_mem_ker`.
* **`mulQ`** m ε hC hd hε: the induced bilinear map on Q d. Well-definedness comes from:
  * `d_mul_mem_range` for the left argument;
  * `mul_d_mem_range` for the right argument, which is where hε is used.
* **`algQ`** := Alg.ofBilin mulQ, the algebra structure on Q d.
* **`algH`** m ε hC hd hε: the algebra structure on Htot transported through Φ, x·y := Φ⁻¹(Φx · Φy).
* **`Hg`** g := range(lof g) ⊆ Htot: the g-th summand, used as the grading of Htot.

### Theorems

* **`mul_mem_ker`** (m, ε, hC, hd): x, y ∈ ker d ⇒ xy ∈ ker d.
  * Correct: the homogeneous components of a cocycle are cocycles, and the Leibniz rule is applied to each component.
* **`d_mul_mem_range`** (m, ε, hC, hd): for all c and all y ∈ ker d, (dc)·y ∈ range d.
* **`mul_d_mem_range`** (m, ε, hC, hd, hε): for x ∈ ker d and all c, x·(dc) ∈ range d.
* **`mul_mem_cocycles`** (m, ε, hC, IsGradedAlg m Cg, hd): a ∈ cocycles g, b ∈ cocycles g' ⇒ ab ∈ cocycles (g+g').
* **`algQ_mk`** (m ε hC hd hε; x, y ∈ ker d): [x]·[y] = [xy] in Q d.
* **`algQ_iota`** (m ε hC, hA : IsGradedAlg m Cg, hd, hε; a ∈ cocycles g, b ∈ cocycles g'): iota_g a · iota_{g'} b = iota_{g+g'}(ab).
* **`algH_mul_eq`** (m ε hC hd hε, x, y): algH.mul x y = Φ⁻¹(algQ.mul (Φx)(Φy)). Definitional.
* **`Φ_algH`**: Φ(x·y) = Φx·Φy, i.e. Φ is an algebra isomorphism.
* **`algH_lof_mk`** (m ε hC hA hd hε; a ∈ cocycles g, b ∈ cocycles g'): lof_g[a] · lof_{g'}[b] = lof_{g+g'}[ab]. So the product on Htot is the product of representatives.
* **`Hg_eq_map`** (hC, g): Hg g = Φ⁻¹(Qg g).
* **`mem_Hg_iff`** (hC): x ∈ Hg g ↔ Φx ∈ Qg g.
* **`algQ_isAssoc`** / **`algH_isAssoc`** (m ε hC hd hε): m associative ⇒ algQ (resp. algH) associative.
* **`algQ_isGradedAlg`** / **`algH_isGradedAlg`** (m ε hC): IsGradedAlg m Cg ⇒ for all hd, hε, IsGradedAlg algQ Qg (resp. algH Hg).
* **`algQ_isEpsCommAlg`** / **`algH_isEpsCommAlg`**: IsEpsCommAlg m Cg ε ⇒ IsEpsCommAlg algQ Qg ε (resp. algH Hg ε).
* **`algQ_isEpsAnticommAlg`** / **`algH_isEpsAnticommAlg`**: the same for ε-anticommutativity.
* **`algQ_isEpsLieAlg`** / **`algH_isEpsLieAlg`**: IsEpsLieAlg m Cg ε ⇒ IsEpsLieAlg of algQ/Qg (resp. algH/Hg).

These give "Theorem 1": the cohomology of a dg-algebra whose differential is an ε-derivation is an algebra of the same type (associative / ε-commutative / ε-anticommutative / ε-Lie). The statements are correct and non-vacuous.

NOTE: `algQ`/`algH`/`mulQ` take hε : ∀ g, ε gd g ≠ 0 as a separate hypothesis, although it is automatic for a commutation factor (`e_ne_zero`). Where `algH` is instantiated (`ceH`), it is discharged by `e_ne_zero`. This is harmless.

---

## D. Commutation factors on Γ × ℤ/2 and their classification (file B04)

### Definitions

* **`IsCommFactor`** ε (G any additive comm. group, ε : G → G → K) (structure) has three fields:
  * **`IsCommFactor.mul_left`**: ε(a+a',b) = ε(a,b)ε(a',b);
  * **`IsCommFactor.mul_right`**: ε(a,b+b') = ε(a,b)ε(a,b');
  * **`IsCommFactor.skew`**: ε(a,b)ε(b,a) = 1.

  This is the standard (Scheunert) commutation factor, i.e. a skew-symmetric bicharacter.
* **`IsCommFactor.left_zero`**: ε(0,a) = 1. **`IsCommFactor.right_zero`**: ε(a,0) = 1. Both follow from the axioms.
* **`ReqOrdinary`** ε: ε((0,1),(0,1)) = −1 (requirement "И1": purely-cohomological odd elements anticommute).
* **`ReqParity`** par ε: for all γ, γ', ε((γ,0),(γ',0)) = sgnK par γ γ' (requirement "И2": on cochain-degree 0, ε is the parity sign).
* **`ReqDiagonal`** par ε: for all γ, γ', ε((γ,par γ),(γ',par γ')) = sgnK par γ γ' (requirement "И3").
* **`epsC`** par c x y := zsign(par(x₁)par(y₁) + c(x₁)y₂ + x₂c(y₁) + x₂y₂), for par, c : Γ →+ ℤ/2.
* **`chi`** ε γ := ε((γ,0),(0,1)).
* **`cOf`** h2 h (h2 : 2 ≠ 0, h : IsCommFactor ε) : Γ →+ ℤ/2 sends γ to 0 if chi ε γ = 1 and to 1 otherwise (classical choice). Additivity uses h2.

### Elementary lemmas (all assume IsCommFactor ε on Γ×ℤ/2 unless stated otherwise)

* **`e_ne_zero`**: ε a b ≠ 0.
* **`e_skew`**: ε a b · ε b a = 1.
* **`eps_zero_left`**: ε((0,0),y) = 1.
* **`e_one_l`**: ε((α,1),b) = ε((α,0),b)·ε((0,1),b). **`e_one_r`**: ε(b,(α,1)) = ε(b,(α,0))·ε(b,(0,1)).
* **`e_sum_l`**: ε((α+δ,η),b) = ε((α,0),b)·ε((δ,η),b). **`e_sum_r`**: the mirror statement.
* **`e_s_sq`**: ε(a,(0,1))² = 1. **`e_s_sq_l`**: ε((0,1),a)² = 1.
* **`e_s_hat`**: ε((0,1),(α,0)) = ε((α,0),(0,1)).
* **`eps_expand`**: ε((γ,η),(γ',η')) = ε((γ,0),(γ',0))·ε((γ,0),(0,η'))·ε((0,η),(γ',0))·ε((0,η),(0,η')).
* **`chi_zero`**: chi ε 0 = 1. **`chi_add`**: chi(γ+γ') = chi γ · chi γ'. **`chi_sq`**: chi γ · chi γ = 1. **`chi_cases`**: chi γ = 1 ∨ chi γ = −1. **`skew_chi`**: ε((0,1),(γ,0)) = chi ε γ.
* **`neg_one_ne_one`** (2 ≠ 0 in K): −1 ≠ 1.
* **`chi_eq_zsign`** (h2, h, γ): chi ε γ = zsign(cOf h2 h γ).

### Classification

* **`classification`** (h2 : 2 ≠ 0, h : IsCommFactor ε, ReqOrdinary ε, ReqParity par ε): for all x, y, ε x y = epsC par (cOf h2 h) x y.
  * Correct: expand with `eps_expand`. The (γ,0)-(γ',0) factor is sgn by ReqParity, the mixed factors are chi = zsign∘c, and the (0,1)-(0,1) factor is −1.
  * Together with `epsC_admissible` this says: the admissible ε are exactly the epsC par c, with c : Γ →+ ℤ/2. The fact that c is determined by ε (c = cOf) is implicit, not stated.
* **`epsC_isCommFactor`** (par, c; no other hypotheses): IsCommFactor (epsC par c).
* **`epsC_reqOrdinary`**: ReqOrdinary (epsC par c).
* **`epsC_reqParity`**: ReqParity par (epsC par c).
* **`epsC_admissible`**: the conjunction of the three. No 2 ≠ 0 is needed.
* **`epsC_zero`**: epsC par 0 x y = zsign(par x₁·par y₁ + x₂y₂).
* **`eps_diag_odd`** (IsCommFactor, ReqOrdinary, ReqParity par, par γ = 1): ε((γ,1),(γ,1)) = 1.
* Arithmetic in Γ×ℤ/2 (no hypotheses):
  * **`pair_sum`**: φ + (α+β,1) = φ + (α,0) + (β,1);
  * **`shift_shift`**: φ + (0,1) + (α,1) = φ + (α,0);
  * **`shift_shift'`**: φ + (α,1) + (0,1) = φ + (α,0);
  * **`par_succ_add_one`**: ∀ m : ℕ, ↑(m+1) + 1 = ↑m.

NOTE: In `par_succ_add_one` the `#check` elides the target type of the casts. The statement is true in ℤ/2 (and false in ℕ or ℤ), so the target must be `ZMod 2` or a type of characteristic 2. I could not confirm which from the inputs.

NOTE: `cOf` is defined using classical decidability of `chi ε γ = 1`, so it is noncomputable. This is harmless.

---

## E. Alternatives for the sign factor (file B04, file B07 for epsA/epsB)

* **`parTot`** par : Γ×ℤ/2 →+ ℤ/2 sends (γ,η) to par γ + η (total parity). **`parTot_apply`**: parTot par x = par x₁ + x₂.
* **`parEta`** : Γ×ℤ/2 →+ ℤ/2 sends (γ,η) to η (cochain parity only). **`parEta_apply`**: parEta x = x₂.
* **`epsA`** p := epsC p p. **`epsA_eq`**: epsA p x y = sgnK (parTot p) x y. This is the "total-parity" sign (Bernstein-type convention).
* **`sgnK_parTot`**: sgnK (parTot par) x y = epsC par par x y.
* **`epsB`** p := epsC p 0. By `epsC_zero`, this is zsign(p p' + ηη') (Deligne-type: internal and cohomological signs kept separate).
* **`parEta_gd`**: parEta(γd,1) = 1.
* **`parTot_gd`**: par γd = 1 ⇒ parTot par (γd,1) = 0.
* **`parEta_reqOrdinary`**: ReqOrdinary (sgnK parEta).
* **`parEta_reqDiagonal`** (any par): ReqDiagonal par (sgnK parEta).
* **`parEta_reqParity_iff`** (2 ≠ 0): ReqParity par (sgnK parEta) ↔ ∀ γ, par γ = 0.
* **`parTot_not_reqDiagonal`** (2 ≠ 0, par γ = 1 for some γ): ¬ ReqDiagonal par (sgnK (parTot par)).
* **`no_commFactor_all_three`** (2 ≠ 0, par γ = 1 for some γ, IsCommFactor ε, ReqOrdinary ε, ReqParity par ε): ¬ ReqDiagonal par ε. So no commutation factor satisfies И1, И2 and И3 once the parity is non-trivial.
  * Correct: by `eps_diag_odd`, ε((γ,1),(γ,1)) = 1, while sgnK par γ γ = −1.
* **`par_decomp`** (p : Γ×ℤ/2 →+ ℤ/2, x): p x = p(x₁,0) + x₂·p(0,1).
* **`par_gd_of_diagonal`**: suppose
  * d ∈ homDeg Cg Cg (γd,1),
  * Cg(γ,η) = ⊥ whenever η ≠ par γ ("diagonal" complex), and
  * x ∈ Cg(γ, par γ) with d x ≠ 0.

  Then par γd = 1. No grading or field-characteristic hypothesis is needed.
* **`super_sign_iff`** (2 ≠ 0, p : ℤ/2 →+ ℤ/2): (∀ a b, sgnK p a b = zsign(ab)) ↔ p = id.
* **`zmod2_par_cases`**: every p : ℤ/2 →+ ℤ/2 is 0 or id.
* **`eps_odd_line`** (no hypotheses; Γ = ℤ/2, par = id, element (1,1)), three equalities:
  * sgnK(parTot id)((1,1),(1,1)) = 1;
  * epsC id 0 ((1,1),(1,1)) = 1;
  * sgnK parEta ((1,1),(1,1)) = −1.

  This is a concrete comparison of the three conventions.

All statements are correct as I read them. In characteristic 2, `eps_odd_line` holds trivially.

---

## F. Graded representations (file B05)

* **`GrRep`** m𝔤 𝔤g p Vg hV (structure; hV : IsGraded Vg) has two fields:
  * **`GrRep.hom`** : Alg.Hom m𝔤 (grLie (endAlg Vg) (endDeg_isGraded hV) p). This is a linear map π : 𝔤 → End^•(V) = homGr Vg Vg (finite sums of homogeneous endomorphisms) with π[x,y] = [πx, πy]_gr, the graded commutator with parity from p.
  * **`GrRep.deg`**: x ∈ 𝔤_α ⇒ π x ∈ endDeg Vg α.
* **`GrRep.ρ`** π : 𝔤 →ₗ End(V) is π followed by the inclusion homGr ↪ End(V).
* **`GrRep.ctorIdx`**: auto-generated constructor index (constant 0). Trivial.
* **`IsRepLin`** m𝔤 𝔤g p Vg ρ (structure) has two fields:
  * **`IsRepLin.mem`**: x ∈ 𝔤_α ⇒ ρx ∈ homDeg Vg Vg α;
  * **`IsRepLin.bracket`**: x ∈ 𝔤_α, y ∈ 𝔤_β ⇒ ρ[x,y] = ρx∘ρy − sgnK p α β · ρy∘ρx.
* **`GrRep.isRepLin`** (π : GrRep …): IsRepLin m𝔤 𝔤g p Vg π.ρ.

NOTE: `GrRep` does not include that 𝔤 is a graded Lie algebra. That is a separate hypothesis h𝔤 throughout. The operator theorems use only the weaker `IsRepLin`. This is harmless.

---

## G. Chevalley–Eilenberg cochains and the operators ι, L, d (file B05; `DI` from B06)

### Definitions

* **`Coch`** K 𝔤 V n := all n-multilinear maps 𝔤ⁿ → V (`MultilinearMap K (Fin n → 𝔤) V`).
* **`ι1`** : Coch^{n+1} →ₗ (𝔤 →ₗ Coch^n) is `multilinearCurryLeftEquiv` used as a linear map, i.e. currying in the **first** variable. **`ι1_apply`**: ι1 F x v = F(Fin.cons x v) = F(x, v₁, …, vₙ).
* **`ιs`** n : Coch^n →ₗ 𝔤 →ₗ Coch^{n−1} has ιs 0 = 0 and ιs (n+1) = ι1.
  * **`ιs_zero`**: ιs 0 f x = 0.
  * **`ιs_succ`**: ιs (n+1) = ι1.
* **`unc`** φ := `LinearMap.uncurryLeft` φ ∈ Coch^{n+1}, for φ : 𝔤 →ₗ Coch^n.
  * **`ι1_unc`**: ι1 (unc φ) = φ.
  * **`unc_ι1`**: unc (ι1 F) = F.
* **`ev0`** f := f(∅) ∈ V (value of a 0-cochain). **`const0`** v := ⟨v⟩ (constant 0-cochain).
  * **`const0_ev0`**: ⟨f()⟩ = f.
  * **`ev0_const0`**: ⟨v⟩() = v.
  * **`coch0_ext`**: f() = g() ⇒ f = g.
* **`mkH`** hg Φ (Φ : Γ → (𝔤 →ₗ W)) is the linear map 𝔤 → W with x ↦ Σ_α Φ_α(x_α), where x_α is the α-component of x. It glues a family that is only meaningful on homogeneous pieces.
  * **`mkH_of_mem`** (hg, Φ, x ∈ 𝔤_α): mkH hg Φ x = Φ_α x. Unused instance binder: `[AddCommGroup Γ]`.
* **`Lop`** hg m𝔤 ρ ε n α : 𝔤 →ₗ Coch^n →ₗ Coch^n, defined by recursion on n:
  * L⁰_{α,x} f := ⟨ρ(x)(f())⟩ (α is ignored);
  * L^{n+1}_{α,x} F := unc(mkH over β of y ↦ ε((β,1),(α,0)) · (L^n_{α,x}(ι_y F) − ι_{[x,y]} F)). The first argument y is decomposed into homogeneous components y_β, and each gets the sign ε((β,1),(α,0)).

  Equivalently (**`ι1_Lop`**, below): ι_y L_{α,x} F = ε((β,1),(α,0))·(L_{α,x} ι_y F − ι_{[x,y]} F), i.e. [L_x, ι_y]_ε = ι_{[x,y]}. In the ordinary case:

  (L_x F)(y, z₁, …) = ρ(x)F(y,z₁,…) − F([x,y],z₁,…) − Σ_i F(y,…,[x,z_i],…).

  This is the standard coadjoint ⊗ ρ action, the "Lie derivative".
* **`dop`** hg m𝔤 ρ ε n : Coch^n →ₗ Coch^{n+1}, defined by recursion on n:
  * (d₀ f)(x) := ρ(x)(f()) (no grading used);
  * d_{n+1} F := unc(x ↦ mkH over α of (L^{n+1}_{α,x} F + ε((α,1),(0,1))·d_n(ι_x F))).

  So ι_x d F = L_x F + ε(x̃,σ)·d ι_x F, i.e. the graded **Cartan formula** [ι_x, d]_ε = L_x.
* **`homC`** 𝔤g Vg n γ ⊆ Coch^n is defined by recursion:
  * homC 0 γ := {f : f() ∈ V_γ};
  * homC (n+1) γ := ⋂_{α, x∈𝔤_α} {F : ι_x F ∈ homC n (γ+α)}.

  So F ∈ homC n γ ⇔ F(x₁,…,xₙ) ∈ V_{γ+α₁+…+αₙ} for all homogeneous xᵢ ∈ 𝔤_{αᵢ}. This **correctly** captures "homogeneous of internal degree γ".
* **`swapC`** 𝔤g ε n ⊆ Coch^{n+1}: the F with ιs_x(ι_y F) = ε((α,1),(β,1))·ιs_y(ι_x F) for x ∈ 𝔤_α, y ∈ 𝔤_β. In evaluation form, for n ≥ 1: F(y,x,…) = ε(x̃,ỹ)·F(x,y,…). For n = 0 it is everything, since ιs 0 = 0.
* **`altC`** 𝔤g ε n ⊆ Coch^n:
  * altC 0 := ⊤;
  * altC (n+1) := (⋂_{x∈𝔤} {F : ι_x F ∈ altC n}) ∩ swapC n.

  So F ∈ altC n ⇔ for every pair of *adjacent* slots i, i+1 and homogeneous arguments there, swapping them multiplies F by ε(x̃_i, x̃_{i+1}). This is ε-antisymmetry with respect to the shifted degrees (α,1). Since adjacent transpositions generate Sₙ, this is the full ε-alternation rule. altC 1 = ⊤.
* **`CE`** 𝔤g Vg ε n γ := homC n γ ∩ altC n. These are the homogeneous ε-alternating n-cochains of internal degree γ.
* **`DI`** hg m𝔤 ρ ε M : Coch^M →ₗ 𝔤 →ₗ Coch^M has DI 0 := 0 and DI (M+1) F x := d_M(ι_x F). So DI F x = "d ι_x F".
  * **`DI_zero`**: DI 0 F x = 0.
  * **`DI_succ`** (hg; F ∈ Coch^{M+1}, x): DI (M+1) F x = d_M(ι_x F).

### Basic lemmas

* **`coch_ext`** (hg): F, G ∈ Coch^{n+1} with ι_x F = ι_x G for all homogeneous x ⇒ F = G. Unused instance binder: `[AddCommGroup Γ]`.
* **`forall_of_hom`** (hg; S a submodule of Coch^n): if ι_x F ∈ S for all homogeneous x, then ι_x F ∈ S for all x. Unused instance binder: `[AddCommGroup Γ]`.
* **`mem_homC_zero`**: f ∈ homC 0 γ ↔ f() ∈ V_γ.
* **`mem_homC_succ`**: F ∈ homC (n+1) γ ↔ ∀α, ∀x∈𝔤_α, ι_x F ∈ homC n (γ+α).
* **`mem_altC_succ`**: F ∈ altC (n+1) ↔ both of the following:
  * ∀x, ι_x F ∈ altC n;
  * ∀ α β x y, x∈𝔤_α → y∈𝔤_β → ιs_x(ι_y F) = ε((α,1),(β,1))·ιs_y(ι_x F).
* **`mem_CE`**: F ∈ CE n γ ↔ F ∈ homC n γ ∧ F ∈ altC n.
* **`ιs_mem_homC`** (no hypotheses): f ∈ homC n γ, x ∈ 𝔤_α ⇒ ιs_x f ∈ homC (n−1) (γ+α).
* **`ιs_mem_altC`**: f ∈ altC n ⇒ for all x, ιs_x f ∈ altC (n−1). Unused instance binder: `[AddCommGroup Γ]`.
* **`ιs_ιs_swap`**: f ∈ altC n, x ∈ 𝔤_α, y ∈ 𝔤_β ⇒ ιs(ιs_y f)_x = ε((α,1),(β,1))·ιs(ιs_x f)_y. Unused instance binder: `[AddCommGroup Γ]`.
* **`Lop_zero`** (hg m𝔤 ρ ε α x f): L⁰_{α,x} f = ⟨ρ(x)(f())⟩.
* **`ι1_Lop`** (hg m𝔤 ρ ε; α, x arbitrary; F ∈ Coch^{n+1}; y ∈ 𝔤_β): ι_y(L^{n+1}_{α,x} F) = ε((β,1),(α,0))·(L^n_{α,x}(ι_y F) − ι_{[x,y]} F).
* **`ιs_Lop`**: the same at the level of ιs, with L^{n−1}. For n = 0 both sides are 0.
* **`ι1_dop`** (hg m𝔤 ρ ε; F ∈ Coch^{n+1}; x ∈ 𝔤_α): ι_x(d_{n+1}F) = L^{n+1}_{α,x}F + ε((α,1),(0,1))·d_n(ι_x F).
* **`ι1_dop'`** (hg; F ∈ Coch^M; x ∈ 𝔤_α): ι_x(d_M F) = L^M_{α,x}F + ε((α,1),(0,1))·DI_M F x.
* **`ι1_dop_zero`** (hg m𝔤 ρ ε; f ∈ Coch⁰; any x): ι_x(d₀ f) = ⟨ρ(x)(f())⟩.

NOTE: `Lop n α x` is defined for every pair (α, x), but it is the Lie derivative only when x ∈ 𝔤_α. α enters only through signs. `ι1_Lop`/`ιs_Lop` hold for arbitrary (α, x) by definition. `dop` uses `Lop` only on matching pairs (via `mkH`), so this is harmless.

### Operator theorems

The hypotheses are listed in full for each. Every one also has the implicit data K, Γ (with `DecidableEq`), 𝔤, V, 𝔤g, m𝔤, p, ρ, ε, plus `hg : IsGraded 𝔤g`.

* **`Lop_comm`**: hypotheses IsRepLin m𝔤 𝔤g p Vg ρ; IsGradedLieAlg m𝔤 𝔤g p; IsCommFactor ε; ReqParity p ε. Then for all n, f ∈ Coch^n, x ∈ 𝔤_α, y ∈ 𝔤_β:

  L_{α,x}L_{β,y} f − ε((α,0),(β,0))·L_{β,y}L_{α,x} f = L_{α+β,[x,y]} f.

  So [L_x, L_y]_ε = L_{[x,y]}, on all multilinear maps.
* **`Lop_dop`**: hypotheses as for `Lop_comm`. For all n, f, x ∈ 𝔤_α: L^{n+1}_{α,x}(d_n f) = ε((α,0),(0,1))·d_n(L^n_{α,x} f). So [L_x, d]_ε = 0.
* **`Lop_mem_homC`**: hypotheses IsRepLin (with Vg); IsGradedLieAlg. ε is arbitrary. f ∈ homC n γ, x ∈ 𝔤_α ⇒ L_{α,x} f ∈ homC n (γ+α).
* **`Lop_mem_altC`**: hypotheses IsGradedLieAlg; IsCommFactor. ρ is arbitrary. f ∈ altC n, x ∈ 𝔤_α ⇒ L_{α,x} f ∈ altC n.
* **`Lop_swap`**: hypotheses IsGradedLieAlg; IsCommFactor. For F ∈ altC (k+2), x ∈ 𝔤_α, y ∈ 𝔤_β, z ∈ 𝔤_δ:

  ι_y ι_z (L_{α,x} F) = ε((β,1),(δ,1))·ι_z ι_y (L_{α,x} F),

  i.e. (L_xF)(z,y,…) = ε(ỹ,z̃)·(L_xF)(y,z,…). This is the swapC part of `Lop_mem_altC`.
* **`dop_dop`**: hypotheses IsRepLin m𝔤 𝔤g p Vg ρ; IsGradedLieAlg m𝔤 𝔤g p; IsCommFactor ε; ReqOrdinary ε; ReqParity p ε. Conclusion: **for all n and every f ∈ Coch^n (every multilinear map, not necessarily ε-alternating or homogeneous), d_{n+1}(d_n f) = 0.**
* **`dop_mem_homC`**: hypotheses IsRepLin; IsGradedLieAlg. ε is arbitrary. f ∈ homC n γ ⇒ d_n f ∈ homC (n+1) γ.
* **`dop_mem_altC`**: hypotheses IsGradedLieAlg; IsCommFactor; ReqOrdinary; ReqParity. ρ is arbitrary (no representation property). f ∈ altC n ⇒ d_n f ∈ altC (n+1).
* **`dop_swap`**: hypotheses as for `dop_mem_altC`. For F ∈ altC (k+1), x ∈ 𝔤_α, y ∈ 𝔤_β: ι_x ι_y (d F) = ε((α,1),(β,1))·ι_y ι_x (d F), i.e. (dF)(y,x,…) = ε(x̃,ỹ)(dF)(x,y,…).
* **`dop_mem_CE`**: hypotheses h𝔤 : IsGradedLieAlg m𝔤 𝔤g p; π : GrRep m𝔤 𝔤g p Vg hV; IsCommFactor ε; ReqOrdinary ε; ReqParity p ε. With hg := h𝔤.isGraded and ρ := π.ρ: for all n, γ and f ∈ CE n γ, d_n f ∈ CE (n+1) γ.

### Is `dop` the Chevalley–Eilenberg differential?

On ε-alternating cochains, yes.

* In degrees 0 and 1 this is confirmed by `dop_zero_explicit` and `dop_one_explicit` (section K). In the ordinary case they give (d v)(x) = ρ(x)v and (d f)(x,y) = ρ(x)f(y) − ρ(y)f(x) − f([x,y]).
* In general, d is the unique operator with the graded Cartan formula ι_x d − ε(x̃,σ) d ι_x = L_x, where L_x is the standard action. The Cartan formula determines the CE differential on alternating forms.
* I also checked by hand the swap-compatibility of (d f)(x,y) for general ε. It needs exactly ReqOrdinary, ReqParity, the antisymmetry of the bracket and IsCommFactor, which matches the hypotheses of `dop_mem_altC`/`dop_swap`.

NOTE: `dop` is defined on **all** multilinear maps, not only on ε-alternating ones. On non-alternating cochains it is *not* the textbook CE formula. In the ordinary case, for bilinear F the recursion gives:

(dF)(x,y,z) = ρ(x)F(y,z) − ρ(y)F(x,z) + ρ(z)F(x,y) − F([x,y],z) − F(y,[x,z]) + F(x,[y,z]).

This agrees with Σ(−1)^{i+j}F([x_i,x_j],…) only when F is alternating. It is a Leibniz/Loday-type extension.

NOTE: `dop_dop` asserts d² = 0 on **all** multilinear maps. This is stronger than the textbook statement (d² = 0 on alternating cochains), but it is consistent with the recursive definition. From ι_x d² = [L_x,d]_ε + (sign)·d² ι_x, together with `Lop_dop` and `Lop_comm` (both valid on all multilinear maps), d² = 0 follows by induction on n. ReqOrdinary is exactly what makes the two middle terms cancel. I consider the statement correct. The `IsRepLin.mem` part of the hypothesis does not seem needed for d² = 0 (only `bracket` is), but this is harmless.

NOTE (sign convention): the new argument is inserted in the **first** slot (ι1 = curryLeft), and d is characterized by ι_x d = L_x + ε((α,1),(0,1))·d ι_x. In the ordinary case this is Cartan's formula L_x = ι_x d + d ι_x. This is a legitimate convention.

NOTE (alternation convention): `swapC`/`altC` impose F(y,x,…) = ε((α,1),(β,1))·F(x,y,…), i.e. Koszul signs with respect to the shifted degrees (α,1). Which classical notion this gives depends on ε:
* For ε = epsB (Deligne-type), ε(x̃,ỹ) = −(−1)^{|x||y|}: the standard super-antisymmetry.
* For ε = epsA (= sgn of the total parity), ε(x̃,ỹ) = (−1)^{(|x|+1)(|y|+1)}. For x even and y odd this gives F(y,x) = +F(x,y), which differs from the textbook super-antisymmetry.

Both are known conventions, and ε is a parameter, so this is not an error. But "ε-alternating" must be read relative to the chosen ε.

NOTE (characteristic 2): `altC` encodes only ε-*antisymmetry* under transpositions. When ε(x̃,x̃) = −1 and 2 = 0 in K, it does not force F(…,x,x,…) = 0, so in characteristic 2 it is not "alternating". None of the CE theorems assumes 2 ≠ 0. (In characteristic 2, ReqOrdinary reads ε((0,1),(0,1)) = 1, so the theory degenerates to ε-symmetric cochains.) This only matters if K may have characteristic 2.

---

## H. The cup product (file B06)

### Definitions

* **`ev`** n f := f(0,…,0) ∈ V. For n = 0 this is f(). For n ≥ 1 it is **0**, since multilinear maps vanish at 0. **`ev_zero_eq`**: ev 0 f = f().
* **`cupN`** hg mV ε M n n' φ : Coch^n →ₗ Coch^{n'} →ₗ Coch^M, defined by recursion on the target degree M:
  * M = 0: f ∪⁰_φ g := ⟨ev n f · ev n' g⟩. This is ⟨f()·g()⟩ if n = n' = 0, and 0 otherwise.
  * M+1: f ∪^{M+1}_φ g := unc(x ↦ mkH over α of [ (ιs_x f) ∪^M_{φ+(α,1)} g + ε((α,1),φ)·f ∪^M_φ (ιs_x g) ]).

  Equivalently (**`ι1_cupN`**), for x ∈ 𝔤_α: ι_x(f ∪_φ g) = (ι_x f) ∪_{φ+x̃} g + ε(x̃,φ)·f ∪_φ (ι_x g). So ι_x is an ε-derivation of degree x̃ = (α,1). Here φ plays the role of the degree of f: ι_x f gets declared degree φ + (α,1), which is its actual degree when φ is f's actual degree.

  Together with the base case, this characterizes the (unnormalized) **shuffle product** with ε-Koszul signs. In the ordinary case (f ∪ g)(x,y) = f(x)g(y) − f(y)g(x) for 1-cochains (see `cup_one_one_explicit`). So it is the usual wedge/cup product on Λ𝔤* ⊗ V, without factorials.

NOTE: φ is a *declared* degree and is not tied to f by the definition. In addition, `cupN M n n'` with n + n' ≠ M is junk (typically 0, e.g. through `ev n = 0` for n ≥ 1 or `ιs 0 = 0`).

I checked every theorem whose truth depends on φ being the actual degree:
* `Lop_cup`, `dop_cup` and `dop_cup_of` assume f ∈ homC n φ.1 and φ.2 = n;
* `cup_comm` assumes this for both factors (φ, ψ);
* `cup_jacobi` assumes it for all three factors (φ, ψ, χ);
* `cupCE` uses φ = degG i = (γ, n mod 2), which is exactly the degree of f ∈ CE(n,γ).

The theorems with arbitrary φ (`cup_assoc`, `cup_mem_altC`, `cup_mem_homC`, `cup_mem_CE`, the `ι1_cupN*` unfoldings, the explicit formulas) are true for arbitrary φ:
* membership in altC/homC does not depend on φ;
* associativity is a formal identity provided the composite gets declared degree φ+ψ, which is how it is stated.

So **the declared degree matches the actual degree everywhere it matters.**

### Unfolding lemmas (hypotheses: only hg, mV and ε, all arbitrary, plus x ∈ 𝔤_α)

* **`ev0_cupN`**: (f ∪⁰_φ g)() = ev n f · ev n' g.
* **`ι1_cupN`**: ι_x(f ∪^{M+1}_φ g) = (ιs_x f) ∪^M_{φ+(α,1)} g + ε((α,1),φ)·f ∪^M_φ (ιs_x g), with degrees (n−1, n') and (n, n'−1).
* **`ι1_cupN_l`** (f ∈ Coch^{n+1}, g ∈ Coch^{n'}): ι_x(f∪g) = (ι_x f) ∪_{φ+(α,1)} g + ε((α,1),φ)·f ∪ (ιs_x g).
* **`ι1_cupN_r`** (f ∈ Coch^n, g ∈ Coch^{n'+1}): ι_x(f∪g) = (ιs_x f) ∪_{φ+(α,1)} g + ε((α,1),φ)·f ∪ (ι_x g).
* **`ι1_cupN_lr`** (both factors of positive degree): ι_x(f∪g) = (ι_x f)∪_{φ+(α,1)}g + ε((α,1),φ)·f∪(ι_x g).
* **`ι1_cupN_0l`** (f ∈ Coch⁰, g ∈ Coch^{n'+1}): ι_x(f∪g) = ε((α,1),φ)·f ∪^M_φ (ι_x g).
* **`ι1_cupN_0r`** (f ∈ Coch^{n+1}, g ∈ Coch⁰): ι_x(f∪g) = (ι_x f) ∪^M_{φ+(α,1)} g.
* **`ιs_cupN`** (n + n' = N): ιs_x(f ∪^N_φ g) = (ιs_x f) ∪^{N−1}_{φ+(α,1)} g + ε((α,1),φ)·f ∪^{N−1}_φ (ιs_x g).
* **`cupN_heq`** (h𝔤 : IsGradedLieAlg m𝔤 𝔤g p, used only to supply hg; M₁ = M₂; φ₁ = φ₂): f ∪^{M₁}_{φ₁} g ≍ f ∪^{M₂}_{φ₂} g. This is a trivial transport (heterogeneous equality).

### Structural theorems

* **`cup_mem_homC`**: hypotheses hg, IsGradedAlg mV Vg. ε and φ are arbitrary. n + n' = M, f ∈ homC n γ, g ∈ homC n' γ' ⇒ f ∪^M_φ g ∈ homC M (γ+γ').
* **`cup_mem_altC`**: hypotheses hg, IsCommFactor ε. φ is arbitrary. n + n' = M, f ∈ altC n, g ∈ altC n' ⇒ f ∪^M_φ g ∈ altC M.
  * True for arbitrary φ: φ contributes the factor ε(Σ_{j∈J} x̃_j, φ), which is symmetric in the arguments sent to g.
* **`cup_mem_CE`**: hypotheses h𝔤 : IsGradedLieAlg m𝔤 𝔤g p (only to supply hg), IsGradedAlg mV Vg, IsCommFactor ε. M with n + n' = M, φ arbitrary, f ∈ CE n γ, g ∈ CE n' γ' ⇒ f ∪^M_φ g ∈ CE M (γ+γ').
* **`cup_assoc`**: hypotheses hg, IsCommFactor ε, mV associative. For all M, n, n', n'', N₁, N₂, φ, ψ and f, g, k with n+n' = N₁, n'+n'' = N₂ and N₁+n'' = M:

  (f ∪^{N₁}_φ g) ∪^M_{φ+ψ} k = f ∪^M_φ (g ∪^{N₂}_ψ k).

  No homogeneity or alternation is required. This is a formal identity in the declared degrees, so it is correct.
* **`cup_comm`**: hypotheses hg; IsCommFactor ε; a scalar c ∈ K with a·b = c·ε((γ,0),(γ',0))·b·a for all a ∈ V_γ, b ∈ V_{γ'}. For n + n' = M, f ∈ homC n φ.1 with φ.2 = n, and g ∈ homC n' ψ.1 with ψ.2 = n':

  f ∪^M_φ g = c·ε(φ,ψ)·g ∪^M_ψ f.

  Alternation is not needed (the shuffle product is graded-commutative on all multilinear maps). I checked degree (1,1) by hand for general ε.
* **`cup_jacobi`**: hypotheses hg; IsCommFactor ε; the ε-Jacobi identity in V,

  ε((γ'',0),(γ,0))·a(bk) + ε((γ,0),(γ',0))·b(ka) + ε((γ',0),(γ'',0))·k(ab) = 0

  for a ∈ V_γ, b ∈ V_{γ'}, k ∈ V_{γ''}. Further: N₁ = n'+n'', N₂ = n''+n, N₃ = n+n', M = n+N₁, and f, g, k homogeneous with matching declared degrees φ, ψ, χ (φ.2 = n etc.). Then:

  ε(χ,φ)·f∪(g∪k) + ε(φ,ψ)·g∪(k∪f) + ε(ψ,χ)·k∪(f∪g) = 0,

  with the indicated cupN indices. No antisymmetry of mV is needed (each shuffle term reduces to the V-Jacobi identity). This is correct.
* **`Lop_cup`**: hypotheses hg; IsGradedLieAlg m𝔤 𝔤g p; IsCommFactor ε; ReqParity p ε; hder: ∀ α x, x ∈ 𝔤_α → ρ x ∈ derDeg mV Vg p α (ρ acts by graded derivations of mV). For n+n' = M, f ∈ homC n φ.1, φ.2 = n, x ∈ 𝔤_α:

  L^M_{α,x}(f ∪^M_φ g) = (L_{α,x} f) ∪^M_{φ+(α,0)} g + ε((α,0),φ)·f ∪^M_φ (L_{α,x} g).
* **`dop_cup`**: hypotheses as for `Lop_cup`. For n+n' = M, f ∈ homC n φ.1, φ.2 = n:

  d_M(f ∪^M_φ g) = (d_n f) ∪^{M+1}_{φ+(0,1)} g + ε((0,1),φ)·f ∪^{M+1}_φ (d_{n'} g).

  This is the graded Leibniz rule, with indices (n+1, n') and (n, n'+1). No ReqOrdinary or representation property is needed, which is plausible.
* **`dop_cup_of`**: hypotheses as for `dop_cup`, plus n+n' = M, f ∈ homC n φ.1, φ.2 = n, plus the following assumption H for all α and x ∈ 𝔤_α:

  DI_M(f∪_φ g) x = (DI_n f x) ∪_{φ+(α,1)+(0,1)} g + ε((0,1),φ+(α,1))·(ιs_x f) ∪_{φ+(α,1)} (d g) + ε((α,1),φ)·[ (d f) ∪_{φ+(0,1)} (ιs_x g) + ε((0,1),φ)·f ∪_φ (DI_{n'} g x) ].

  Conclusion: the Leibniz formula of `dop_cup`. This is the inductive step: H is the Leibniz rule for d(ι_x(f∪g)) after expanding ι_x(f∪g) by `ι1_cupN`. The lemma is technical and not vacuous.

---

## I. The total complex: direct sum, grading, differential, algebra (file B07)

### Definitions

* **`fiberSub`** K M deg g ⊆ ⨁_i M_i (deg : ι → G): the elements x with x_i = 0 whenever deg i ≠ g (support in deg⁻¹(g)).
* **`CEtot`** 𝔤g Vg ε := ⨁_{(n,γ)∈ℕ×Γ} CE n γ (external direct sum).
* **`CEtot.instIsRightCancelAdd`**: the instance IsRightCancelAdd (CEtot …). Trivial: any additive group is cancellative.
* **`degG`** (n,γ) := (γ, n mod 2) ∈ Γ×ℤ/2, the total degree of a summand.
* **`CEg`** 𝔤g Vg ε g := fiberSub degG g. So CEg(γ,η) = ⨁_{n ≡ η (mod 2)} CE n γ.
* **`dCE`** h𝔤 π hε h1 h2 i : CE(i₁,i₂) → CE(i₁+1,i₂) is the restriction of d (via `dop_mem_CE`). Hypotheses: h𝔤 : IsGradedLieAlg, π : GrRep, hε : IsCommFactor, h1 : ReqOrdinary, h2 : ReqParity.
* **`dTot`** h𝔤 π hε h1 h2 ∈ End(CEtot) is defined on summands by lof_i v ↦ lof_{(i₁+1,i₂)}(dCE i v).
* **`cupCE`** h𝔤 hA hε i j : CE i × CE j → CE(i₁+j₁, i₂+j₂) is (f,g) ↦ f ∪^{i₁+j₁}_{degG i} g (via `cup_mem_CE`). Hypotheses: h𝔤 : IsGradedLieAlg (only for hg), hA : IsGradedAlg mV Vg, hε : IsCommFactor.
* **`cupL`** h𝔤 hA hε i f : CEtot → CEtot sends lof_j g to lof_{i+j}(cupCE i j f g).
* **`mTot`**: the bilinear map on CEtot with lof_i f · lof_j g = lof_{i+j}(f ∪ g).
* **`algCE`** h𝔤 hA hε := Alg.ofBilin mTot (the cochain algebra).

### Theorems

* **`isGraded_fiberSub`** (deg): IsGraded (fiberSub K M deg). Unused instance binders: `[DecidableEq ι]`, `[AddCommGroup G]`.
* **`lof_mem_fiberSub`** (deg, i, v): lof_i v ∈ fiberSub deg (deg i). Unused instance binders: `[AddCommGroup G]`, `[DecidableEq G]`.
* **`fiberSub_induction`** (deg; predicate P): suppose
  * P 0,
  * P is closed under +, and
  * P(lof_i v) holds whenever deg i = g.

  Then P x for every x ∈ fiberSub deg g. Unused instance binder: `[DecidableEq G]`.
* **`degG_add`**: degG(i₁+j₁, i₂+j₂) = degG i + degG j. **`degG_succ`**: degG(i₁+1, i₂) = (0,1) + degG i.
* **`CEg_isGraded`** (no hypotheses beyond `DecidableEq Γ`): IsGraded (CEg 𝔤g Vg ε).
* **`lof_mem_CEg`** (i, v): lof_i v ∈ CEg (degG i).
* **`lof_val_congr`**: ↑a = ↑b ⇒ lof_i a = lof_i b. Trivial.
* **`lof_congr₃`**: M₁ = M₂, γ₁ = γ₂, a ≍ b (heterogeneous equality of the underlying cochains) ⇒ lof_{(M₁,γ₁)} a = lof_{(M₂,γ₂)} b. Transport.
* **`lof_cupN_congr`** (h𝔤; M₁ = M₂; γ; φ; f; g; membership proofs h₁, h₂): lof_{(M₁,γ)}⟨f∪^{M₁}_φ g, h₁⟩ = lof_{(M₂,γ)}⟨f∪^{M₂}_φ g, h₂⟩. Transport.
* **`dTot_lof`** (h𝔤 π hε h1 h2, i, v): dTot(lof_i v) = lof_{(i₁+1,i₂)}(dCE i v).
* **`ce_isGammaComplex`** (h𝔤 π hε h1 h2): IsGammaComplex (CEg 𝔤g Vg ε) 0 dTot. That is:
  * CEtot is graded by CEg;
  * dTot has degree (0,1);
  * dTot² = 0.
* **`cupCE_val`**: ↑(cupCE i j f g) = f ∪^{i₁+j₁}_{degG i} g.
* **`algCE_lof`** (h𝔤 hA hε i j f g): lof_i f · lof_j g = lof_{(i₁+j₁, i₂+j₂)}(cupCE i j f g).
* **`algCE_induction₂`** (no hypotheses; predicate P on CEtot²): suppose
  * P(0,y) and P(x,0),
  * P is additive in each variable, and
  * P(lof_i f, lof_j g) holds for all generators.

  Then P holds everywhere. Scalar closure is not needed because generators are closed under scalars. This is correct.
* **`algCE_isGradedAlg`** (h𝔤 hA hε): IsGradedAlg algCE CEg.
* **`algCE_assoc_lof`** (h𝔤 hA hε; mV associative; i j k f g h): (lof f·lof g)·lof h = lof f·(lof g·lof h).
* **`algCE_isAssoc`** (h𝔤 hA hε): mV associative ⇒ algCE associative.
* **`algCE_comm_lof`** (h𝔤 hA hε, c ∈ K, with a·b = c·ε((γ,0),(γ',0))·b·a on homogeneous elements of V): lof_i f · lof_j g = c·ε(degG i, degG j)·lof_j g · lof_i f.
* **`algCE_comm_gen`** (h𝔤 hA hε; ReqParity p ε; c; the same V-hypothesis): x ∈ CEg g, y ∈ CEg g' ⇒ x·y = c·ε(g,g')·y·x.
* **`algCE_isEpsCommAlg`** (h𝔤 hA hε; ReqParity p ε; IsGradedCommAlg mV Vg p): IsEpsCommAlg algCE CEg ε.
* **`algCE_isEpsAnticommAlg`** (h𝔤 hA hε; ReqParity; IsGradedAnticommAlg mV Vg p): IsEpsAnticommAlg algCE CEg ε.
* **`algCE_jacobi_lof`** (h𝔤 hA hε; ReqParity; IsGradedLieAlg mV Vg p; i j k f g h):

  ε(deg k, deg i)·F(GH) + ε(deg i, deg j)·G(HF) + ε(deg j, deg k)·H(FG) = 0,

  where F = lof_i f, G = lof_j g, H = lof_k h and deg = degG.
* **`algCE_isEpsLieAlg`** (h𝔤 hA hε; ReqParity; IsGradedLieAlg mV Vg p): IsEpsLieAlg algCE CEg ε.
* **`dTot_algCE_lof`** (h𝔤 π hA hε h1 h2; hder; i j f g):

  dTot(lof f·lof g) = dTot(lof f)·lof g + ε((0,1), degG i)·lof f·dTot(lof g).
* **`ce_isEpsDer`** (h𝔤 π hA hε h1 h2; hder): IsEpsDer algCE CEg ε (0,1) dTot. So dTot is an ε-derivation of degree (0,1) of the cochain algebra.

NOTE: `algCE_comm_gen` assumes `ReqParity p ε`, but the generator version `algCE_comm_lof` proves the same identity without it. Passing from generators to arbitrary elements of CEg only uses bilinearity and `fiberSub_induction`. The ReqParity hypothesis therefore appears superfluous (harmless, but over-strong).

NOTE: `CEtot` is the external direct sum of the *homogeneous* ε-alternating cochain spaces. It equals the space of "graded" cochains (finite sums of homogeneous ones), not all ε-alternating multilinear maps, when 𝔤 or V has infinitely many degrees. Also, `CEg` collapses the cochain degree n to n mod 2. The cohomology `Htot` of `ce_isGammaComplex`/`ceH` is therefore graded only by Γ×ℤ/2: H^{(γ,0)} lumps together the cochain degrees 0, 2, 4, …. Nothing is wrong, but no statement exposes the ℕ-graded cohomology H^n_γ. These are deliberate design choices; mention them if "H^{(γ,η)}" is presented as the classical H^n.

NOTE: `CEtot.instIsRightCancelAdd` is a trivial instance (any additive group is right-cancellative). It is presumably a tactic aid.

---

## J. The Chevalley–Eilenberg cohomology algebra (file B07)

* **`ceH`** h𝔤 π hA hε h1 h2 hder (abbrev) := algH (algCE h𝔤 hA hε) ε (ce_isGammaComplex …) (ce_isEpsDer … hder) (fun _ => e_ne_zero hε _ _). It is an algebra structure on Htot(CEg, (0,1), dTot), the CE cohomology.

  Hypotheses:
  * h𝔤 : IsGradedLieAlg m𝔤 𝔤g p;
  * π : GrRep m𝔤 𝔤g p Vg hV;
  * hA : IsGradedAlg mV Vg;
  * hε : IsCommFactor ε;
  * h1 : ReqOrdinary ε;
  * h2 : ReqParity p ε;
  * hder : ∀ α x, x ∈ 𝔤_α → π.ρ x ∈ derDeg mV Vg p α (𝔤 acts on V by graded derivations).
* **`ceH_isGradedAlg`** (all hypotheses above): IsGradedAlg ceH Hg. The `#check` shows `algH (algCE …) ε ⋯ ⋯ ⋯`, the unfolded `ceH`.
* **`ceH_isAssoc`** (all of the above; mV associative): ceH is associative.
* **`ceH_isEpsCommAlg`** (all of the above; IsGradedCommAlg mV Vg p): IsEpsCommAlg ceH Hg ε.
* **`ceH_isEpsAnticommAlg`** (all of the above; IsGradedAnticommAlg mV Vg p): IsEpsAnticommAlg ceH Hg ε.
* **`ceH_isEpsLieAlg`** (all of the above; IsGradedLieAlg mV Vg p): IsEpsLieAlg ceH Hg ε.

These follow from section C applied to `algCE`, `ce_isGammaComplex` and `ce_isEpsDer`. They are correct and non-vacuous: for example, ε = epsC p c satisfies all the requirements by `epsC_admissible`.

---

## K. Explicit low-degree formulas (files B05/B06)

All of these hold for **arbitrary** ε (no IsCommFactor), arbitrary ρ and m𝔤, and (for the cup formulas) arbitrary φ and mV. They are unfoldings of the recursions, and they confirm the conventions.

* **`dop_zero_explicit`** (hg m𝔤 ρ ε, v ∈ Coch⁰, any x): (d₀ v)(x) = ρ(x)(v()).
* **`dop_one_explicit`** (hg m𝔤 ρ ε, f ∈ Coch¹, x ∈ 𝔤_α, y ∈ 𝔤_β):

  (d₁ f)(x,y) = ε((β,1),(α,0))·(ρ(x)f(y) − f([x,y])) + ε((α,1),(0,1))·ρ(y)f(x).

  In the ordinary case this is ρ(x)f(y) − ρ(y)f(x) − f([x,y]), the standard formula.
* **`cup_one_zero_explicit`** (f ∈ Coch¹, w ∈ Coch⁰, x ∈ 𝔤_α): (f ∪¹_φ w)(x) = f(x)·w().
* **`cup_zero_one_explicit`** (v ∈ Coch⁰, g ∈ Coch¹, x ∈ 𝔤_α): (v ∪¹_φ g)(x) = ε((α,1),φ)·v()·g(x).
* **`cup_one_one_explicit`** (f, g ∈ Coch¹, x ∈ 𝔤_α, y ∈ 𝔤_β):

  (f ∪²_φ g)(x,y) = ε((β,1), φ+(α,1))·f(x)·g(y) + ε((α,1),φ)·f(y)·g(x).

  In the ordinary case with φ = (0,1) this is f(x)g(y) − f(y)g(x), the unnormalized wedge product.

---

## L. The "basic algebraic de Rham complex" (file B07)

* **`BasicDeRham`** 𝔤g Vg ε [FiniteDimensional K 𝔤] (_hab : ∀ x y, [x,y] = 0) := CEtot 𝔤g Vg ε.
* **`basicDeRhamD`** h𝔤 π hε h1 h2 [FiniteDimensional K 𝔤] hab := dTot h𝔤 π hε h1 h2.
* **`basicDeRham_isGammaComplex`** (h𝔤, π, hε, h1, h2, [FiniteDimensional K 𝔤], hab): IsGammaComplex (CEg 𝔤g Vg ε) 0 (basicDeRhamD … hab).
* **`isGradedLieAlg_zeroAlg`** (hg : IsGraded 𝔤g, any p): IsGradedLieAlg (zeroAlg K 𝔤) 𝔤g p. The zero bracket is a graded Lie algebra. This is trivially true.

NOTE: `FiniteDimensional K 𝔤` and the abelianness hypothesis `hab` are **unused**:
* `BasicDeRham` is definitionally `CEtot`, and `basicDeRhamD` is definitionally `dTot`. Both hypotheses occur only as dead parameters (the `#check` of `BasicDeRham` prints them as unnamed binders).
* `basicDeRham_isGammaComplex` is therefore just `ce_isGammaComplex` restated, with two extra unused hypotheses.
* h𝔤 : IsGradedLieAlg is still required separately, even though `hab` would make it automatic (compare `isGradedLieAlg_zeroAlg`).
* Nothing ties V or ρ to functions and derivations (e.g. V = K[x₁,…,x_N], ρ(∂ᵢ) = ∂/∂xᵢ).

So the name promises more ("de Rham") than the content: a CE complex for an abelian finite-dimensional 𝔤 with arbitrary coefficients, where even abelian/finite-dimensional is not used.

---

## M. The duplicates registry (DeRham.Duplicates)

* **`Duplicates.registry`** : List Entry (Entry and Relation from `AdvLinAlg.Duplicates`). It has 10 entries, all with relation `ownNotCompared`:
  1. "т. 1": Γ-graded complex ((Γ×ℤ₂)-graded C, d ∈ End^{(γ_d,1)}(C), d² = 0).
     * Own: `IsGrComplex`, `IsGammaComplex`. Mathlib: `HomologicalComplex`, `CochainComplex`.
     * Note: Mathlib complexes are indexed by `ComplexShape`, with no Γ×ℤ₂-grading; not compared.
  2. "т. 1": cohomology H^{(γ,η)}(C), H^•(C) = ⊕ H^{(γ,η)}(C).
     * Own: `H`, `Htot`, `cocycles`, `coboundaries`. Mathlib: `HomologicalComplex.homology`.
     * Comparison field: `Heq`, `Φ`.
  3. "т. 1, Theorem": the cohomology algebra; "the type is preserved".
     * Own: `algH`. Mathlib: `HomologicalComplex.homology`.
     * Comparison field: `algH_isGradedAlg`, `algH_isAssoc`, `algH_isEpsCommAlg`, `algH_isEpsLieAlg`.
  4. "т. 1": commutation factor ε on Γ×ℤ₂; (И1), (И2), (И3); ε_c.
     * Own: `IsCommFactor`, `ReqOrdinary`, `ReqParity`, `ReqDiagonal`, `epsC`. Mathlib: `AddMonoidHom.toMultiplicative`.
     * Comparison field: `classification`, `no_commFactor_all_three`.
     * Note: Mathlib has no commutation factors (generalized Lie algebras).
  5. "т. 2": Γ-graded representation π : 𝔤 → GrLie(End^•(V)).
     * Own: `GrRep`. Mathlib: `LieModule`, `LieRingModule`.
     * Comparison field: `GrRep.isRepLin`.
     * Note: Mathlib Lie modules are not graded; not compared.
  6. "т. 2": CE cochains (n-linear, ε-alternating, homogeneous).
     * Own: `Coch`, `homC`, `altC`, `CE`, `CEtot`, `CEg`. Mathlib: `MultilinearMap`, `AlternatingMap`, `LieModule.Cohomology.twoCochain`.
     * Note: AlternatingMap has no ε-signs; Mathlib has only cochains of degree ≤ 2; not compared.
  7. "т. 2": CE differential; L_x; Cartan formulas.
     * Own: `Lop`, `dop`, `dTot`. Mathlib: `LieModule.Cohomology.d₁₂`, `d₂₃`.
     * Comparison field: `Lop_comm`, `Lop_dop`, `dop_dop`.
  8. "т. 2": the product ∪ of cochains; the cochain algebra.
     * Own: `cupN`, `cupCE`, `algCE`. Mathlib: none.
     * Comparison field: `dop_cup`, `cup_assoc`, `cup_comm`, `cup_jacobi`.
  9. "т. 2": CE cohomology algebra; type preserved.
     * Own: `ceH`. Mathlib: none.
     * Comparison field: `ceH_isGradedAlg`, `ceH_isAssoc`, `ceH_isEpsCommAlg`, `ceH_isEpsAnticommAlg`, `ceH_isEpsLieAlg`.
  10. "т. 2": basic algebraic de Rham complex (finite-dimensional abelian 𝔤).
      * Own: `BasicDeRham`, `basicDeRhamD`. Mathlib: `IsLieAbelian`.
      * Comparison field: `basicDeRham_isGammaComplex`.
* **`Duplicates.countBy`** r := the number of registry entries with relation r. Inside namespace `PersonalBasicMath.DeRham.Duplicates`, `registry` resolves to the DeRham registry. Hence countBy ownNotCompared = 10 and countBy r = 0 for every other relation.

NOTE (registry): For these `ownNotCompared` entries the `comparison` field lists the main *theorems about the own notion*, not comparison results with Mathlib. This is a mild misuse of the field.
* Entry 3 omits `algH_isEpsAnticommAlg`, which exists.
* Entry 4 lists `AddMonoidHom.toMultiplicative` as the Mathlib counterpart of a commutation factor, which it is not.
* The claims about Mathlib's contents (e.g. "only cochains of degree ≤ 2") cannot be verified from the inputs.

---

## N. Auto-generated congruence lemmas

Each `X.congr_simp` is the congruence lemma automatically generated for `simp`. It says that X applied to equal arguments gives equal results. Proof arguments and instance arguments are transported, so some sides contain `⋯` and an extra `{inst : DecidableEq Γ}`. They carry no mathematical content.

* **`DI.congr_simp`**, **`Lop.congr_simp`**, **`dop.congr_simp`**: from 𝔤g = 𝔤g₁, m𝔤 = m𝔤₁, ρ = ρ₁, ε = ε₁ (and α = α₁ for Lop), conclude equality of DI / Lop / dop.
* **`cupN.congr_simp`**: from 𝔤g, mV, ε, φ equal, conclude equality of cupN.
* **`mkH.congr_simp`**: from 𝔤g = 𝔤g₁ and Φ = Φ₁, conclude mkH hg Φ = mkH ⋯ Φ₁.
* **`mulK.congr_simp`**, **`mulQ.congr_simp`**, **`algQ.congr_simp`**, **`algH.congr_simp`**: from Cg, gd, m, ε equal (as applicable), conclude equality.
* **`cOf.congr_simp`**: ε = ε₁ ⇒ cOf h2 h = cOf h2 ⋯.
* **`cupCE.congr_simp`**, **`algCE.congr_simp`**: from m𝔤, p, mV equal, conclude equality.
* **`dTot.congr_simp`**: π = π₁ ⇒ dTot … π … = dTot … π₁ ….
* **`Heq.congr_simp`**: literally Heq hC g = Heq hC g.
* **`Φ.congr_simp`**: literally Φ hC = Φ hC.

NOTE: `Heq.congr_simp` and `Φ.congr_simp` are literally reflexive (`a = a`). All 15 `congr_simp` declarations, plus `GrRep.ctorIdx`, are compiler artifacts and should not be counted as results.

---

## O. Remarks on `type_of%`, `⋯` and vacuity

* `type_of%` does not occur in any of the three inputs. The `#check` output shows fully elaborated types, so if some statements were written with `type_of% (…)` in the source, they elaborated to the meaningful statements translated above. Apart from the auto-generated `congr_simp` lemmas, none of the statements is degenerate (`True`, `a = a`, or an implication with a contradictory hypothesis).
* The `⋯` in `#check` output are elided proof arguments. I identified each from the bodies:
  * `hC.isGraded` in `d_comp_proj`, `proj_d`, `proj_mem_*`;
  * `h𝔤.isGraded` in `cup_mem_CE`, `cupN_heq`, `lof_cupN_congr`, `cupCE_val`, `dop_mem_CE`;
  * the proofs `ce_isGammaComplex`, `ce_isEpsDer … hder`, `e_ne_zero` in the `ceH_*` theorems;
  * membership proofs in `algH_lof_mk`, `algQ_iota`, `algQ_mk`, `iota_apply`;
  * `endDeg_isGraded hV` in `GrRep.hom`.
* Inconsistent hypotheses: the only incompatible combination is IsCommFactor + ReqOrdinary + ReqParity + ReqDiagonal with non-trivial parity and 2 ≠ 0. This is the *content* of `no_commFactor_all_three`, and no other theorem assumes it. The standing combination IsCommFactor ∧ ReqOrdinary ∧ ReqParity is satisfiable (`epsC_admissible`), so the main theorems are not vacuous.
NOTE: The theorems with unused instance binders are:
* `coch_ext`, `forall_of_hom`, `mkH_of_mem`, `ιs_mem_altC`, `ιs_ιs_swap`, each with `[AddCommGroup Γ]`;
* `fiberSub_induction`, with `[DecidableEq G]`;
* `isGraded_fiberSub`, with `[DecidableEq ι]` and `[AddCommGroup G]`;
* `lof_mem_fiberSub`, with `[AddCommGroup G]` and `[DecidableEq G]`.

`#check` prints each of these binders without a name, i.e. it is not referenced in the statement. This is harmless (they come from `variable` blocks).

NOTE: `cup_mem_CE`, `cupN_heq`, `lof_cupN_congr`, `cupCE`, `cupL`, `mTot` and `algCE` take h𝔤 : IsGradedLieAlg m𝔤 𝔤g p but use it only to obtain the grading `h𝔤.isGraded`. They are stronger than needed, which is harmless.

NOTE: `type_of%` does not occur in the inputs. Every elaborated statement is meaningful. The only literally reflexive statements are the auto-generated `Heq.congr_simp` and `Φ.congr_simp`.

* Trivially true or definitional (correct but contentless):
  * `cocycles_mem_C`, `cocycles_mem_ker`, `mem_Bd`, `mem_CE`, `mem_homC_zero`, `mem_homC_succ`, `mem_altC_succ`;
  * `iota_apply`, `ι1_apply`, `ι1_unc`, `unc_ι1`, `ιs_succ`, `ιs_zero`, `ev_zero_eq`, `DI_zero`, `DI_succ`, `Lop_zero`, `algH_mul_eq`;
  * `lof_val_congr`, `cupN_heq`, `isGradedLieAlg_zeroAlg`, `basicDeRham_isGammaComplex` (a restatement of `ce_isGammaComplex`);
  * the arithmetic lemmas (`pair_sum`, `shift_shift`, `shift_shift'`, `par_succ_add_one`, `degG_add`, `degG_succ`);
  * the auto-generated lemmas of section N.

---

## Summary of NOTE lines

1. **ε-notions without commutation-factor axioms**: `IsEpsCommAlg`, `IsEpsAnticommAlg`, `IsEpsLieAlg` and `IsEpsDer` accept an arbitrary ε. `IsEpsLieAlg.antisymm` duplicates `IsEpsAnticommAlg.anticomm`. Harmless.
2. **`H` and `Q`** are defined as quotients by (coboundaries ∩ cocycles) and (range ∩ ker), so they exist without d² = 0. Under `IsGrComplex` they are the usual groups. Harmless.
3. **`algQ`/`algH`/`mulQ`** take hε : ε gd g ≠ 0 separately, although it is automatic for commutation factors. Harmless.
4. **`par_succ_add_one`**: the cast target type is elided in `#check`. The statement is true only in characteristic 2 (ZMod 2); this cannot be confirmed from the inputs.
5. **`cOf`** uses classical choice and is noncomputable. Harmless.
6. **`GrRep`** does not contain the Lie-algebra axioms of 𝔤 (these are a separate h𝔤). The operator theorems use the weaker `IsRepLin`. Harmless.
7. **`Lop n α x`** is defined for all pairs (α, x) but meaningful only for x ∈ 𝔤_α. It is used correctly via `mkH`.
8. **`dop` on non-alternating cochains is not the textbook CE formula.** It is a Leibniz/Loday-type extension, e.g. (dF)(x,y,z) contains −F(y,[x,z]) + F(x,[y,z]). On ε-alternating cochains it is the CE differential (checked in degrees 0 and 1, and in general via the Cartan formula).
9. **`dop_dop` asserts d² = 0 for ALL multilinear maps** (no alternation or homogeneity assumed). This is stronger than the textbook statement but correct for this recursive d. The `IsRepLin.mem` part of the hypothesis appears unnecessary.
10. **Convention**: arguments are inserted in the first slot, and ι_x d − ε(x̃,σ) d ι_x = L_x (graded Cartan formula). Legitimate.
11. **Alternation convention depends on ε**: F(y,x,…) = ε(x̃,ỹ)F(x,y,…). With epsB this is the standard super-antisymmetry. With epsA (total parity) an even and an odd argument *commute* (F(y,x) = F(x,y)). This is a convention, not an error.
12. **Characteristic 2**: `altC` is ε-antisymmetry, not "vanishing on repeated arguments". No CE theorem assumes 2 ≠ 0.
13. **`cupN`'s φ is a declared degree.** Every theorem whose truth needs φ to be the actual degree (`Lop_cup`, `dop_cup`, `dop_cup_of`, `cup_comm`, `cup_jacobi`, and `cupCE` via degG) has the matching hypotheses. `cup_assoc` and the `cup_mem_*` lemmas are true for arbitrary φ. cupN with n + n' ≠ M is junk, and `ev n` ≡ 0 for n ≥ 1.
14. **`algCE_comm_gen`** assumes `ReqParity p ε`, which appears superfluous (`algCE_comm_lof` does without it).
15. **`CEtot`** is the direct sum of *homogeneous* alternating cochains (the "graded" cochains). `CEg` collapses the cochain degree n to n mod 2, so `Htot`/`ceH` see only the (Γ×ℤ/2)-grading (H^{(γ,0)} lumps n = 0, 2, 4, …). No statement exposes H^n.
16. **`CEtot.instIsRightCancelAdd`** is a trivial, redundant instance.
17. **`BasicDeRham`/`basicDeRhamD`/`basicDeRham_isGammaComplex`**: `FiniteDimensional K 𝔤` and `hab` (𝔤 abelian) are unused. The objects are definitionally `CEtot`/`dTot`, and the theorem is `ce_isGammaComplex` restated. No de-Rham-specific structure (V and ρ arbitrary). The name over-promises.
18. **Registry**: the `comparison` field lists own theorems rather than comparisons. Entry 3 omits `algH_isEpsAnticommAlg`. `AddMonoidHom.toMultiplicative` is not a counterpart of a commutation factor. Claims about Mathlib are unverifiable here.
19. **`Heq.congr_simp` and `Φ.congr_simp`** are literally `a = a`. All `congr_simp` lemmas and `GrRep.ctorIdx` are compiler artifacts.
20. **Unused instance binders in theorems** (harmless; from `variable` blocks):
    * `[AddCommGroup Γ]` in `coch_ext`, `forall_of_hom`, `mkH_of_mem`, `ιs_mem_altC`, `ιs_ιs_swap`;
    * `[DecidableEq G]` in `fiberSub_induction`;
    * `[DecidableEq ι]` and `[AddCommGroup G]` in `isGraded_fiberSub`;
    * `[AddCommGroup G]` and `[DecidableEq G]` in `lof_mem_fiberSub`.

    In definitions, `[FiniteDimensional K 𝔤]` and `hab` in `BasicDeRham`/`basicDeRhamD` are unused in the body (see 17).
21. **Over-strong but used-only-for-`hg` hypotheses**: `cup_mem_CE`, `cupN_heq`, `lof_cupN_congr` and `cupCE` require h𝔤 : IsGradedLieAlg only to obtain the grading `h𝔤.isGraded`. Harmless.
22. **`type_of%`** does not appear in the inputs. All elaborated statements are meaningful. The `⋯` are elided proofs, identified in section O.

(Of these 22 summary items, the substantive ones are 8, 9, 11, 13, 15, 17. None is an outright mathematical error. The most consequential are 17, a misleadingly named and vacuously parameterized "de Rham" part, and 8/9, where d is defined and proved nilpotent on all multilinear maps, extending the CE differential non-standardly off the alternating subspace.)

---

## Coverage

All 294 names of `names_bt.txt` are covered above. Each appears in backticks under its short name, i.e. without the prefix `PersonalBasicMath.DeRham.`. Membership by section:

* A: `zsign`, `zsign_zero`, `zsign_one`, `zsign_add`, `zsign_mul_self`, `sgnK`, `sgnK_comm`, `sgnK_eq_zsign`, `IsEpsDer`, `IsEpsCommAlg`, `IsEpsCommAlg.comm`, `IsEpsCommAlg.toIsGradedAlg`, `IsEpsAnticommAlg`, `IsEpsAnticommAlg.anticomm`, `IsEpsAnticommAlg.toIsGradedAlg`, `IsEpsLieAlg`, `IsEpsLieAlg.antisymm`, `IsEpsLieAlg.jacobi`, `IsEpsLieAlg.toIsGradedAlg`, `isEpsDer_sgn_iff`, `isEpsCommAlg_sgn_iff`, `isEpsAnticommAlg_sgn_iff`, `isEpsLieAlg_sgn_iff`, `mul_self_eq_zero`.
* B: `IsGrComplex`, `IsGrComplex.isGraded`, `IsGrComplex.d_mem`, `IsGrComplex.d_sq`, `IsGammaComplex`, `cocycles`, `coboundaries`, `H`, `Htot`, `Bd`, `Q`, `iota`, `Qg`, `projK`, `projQ`, `Heq`, `Φ`, `coboundaries_le`, `cocycles_mem_C`, `cocycles_mem_ker`, `range_le_ker`, `mem_Bd`, `d_comp_proj`, `proj_d`, `proj_mem_ker`, `proj_mem_cocycles`, `iota_apply`, `ker_iota`, `isGraded_Qg`, `Heq_mk`, `Φ_lof`, `Φ_lof_mk`, `projQ_iota_same`, `projQ_iota_ne`.
* C: `mulK`, `mulQ`, `algQ`, `algH`, `Hg`, `mul_mem_ker`, `d_mul_mem_range`, `mul_d_mem_range`, `mul_mem_cocycles`, `algQ_mk`, `algQ_iota`, `algH_mul_eq`, `Φ_algH`, `algH_lof_mk`, `Hg_eq_map`, `mem_Hg_iff`, `algQ_isAssoc`, `algH_isAssoc`, `algQ_isGradedAlg`, `algH_isGradedAlg`, `algQ_isEpsCommAlg`, `algH_isEpsCommAlg`, `algQ_isEpsAnticommAlg`, `algH_isEpsAnticommAlg`, `algQ_isEpsLieAlg`, `algH_isEpsLieAlg`.
* D: `IsCommFactor`, `IsCommFactor.mul_left`, `IsCommFactor.mul_right`, `IsCommFactor.skew`, `IsCommFactor.left_zero`, `IsCommFactor.right_zero`, `ReqOrdinary`, `ReqParity`, `ReqDiagonal`, `epsC`, `chi`, `cOf`, `e_ne_zero`, `e_skew`, `eps_zero_left`, `e_one_l`, `e_one_r`, `e_sum_l`, `e_sum_r`, `e_s_sq`, `e_s_sq_l`, `e_s_hat`, `eps_expand`, `chi_zero`, `chi_add`, `chi_sq`, `chi_cases`, `skew_chi`, `neg_one_ne_one`, `chi_eq_zsign`, `classification`, `epsC_isCommFactor`, `epsC_reqOrdinary`, `epsC_reqParity`, `epsC_admissible`, `epsC_zero`, `eps_diag_odd`, `pair_sum`, `shift_shift`, `shift_shift'`, `par_succ_add_one`.
* E: `parTot`, `parTot_apply`, `parEta`, `parEta_apply`, `epsA`, `epsA_eq`, `sgnK_parTot`, `epsB`, `parEta_gd`, `parTot_gd`, `parEta_reqOrdinary`, `parEta_reqDiagonal`, `parEta_reqParity_iff`, `parTot_not_reqDiagonal`, `no_commFactor_all_three`, `par_decomp`, `par_gd_of_diagonal`, `super_sign_iff`, `zmod2_par_cases`, `eps_odd_line`.
* F: `GrRep`, `GrRep.hom`, `GrRep.deg`, `GrRep.ρ`, `GrRep.ctorIdx`, `IsRepLin`, `IsRepLin.mem`, `IsRepLin.bracket`, `GrRep.isRepLin`.
* G: `Coch`, `ι1`, `ι1_apply`, `ιs`, `ιs_zero`, `ιs_succ`, `unc`, `ι1_unc`, `unc_ι1`, `ev0`, `const0`, `const0_ev0`, `ev0_const0`, `coch0_ext`, `mkH`, `mkH_of_mem`, `Lop`, `dop`, `homC`, `swapC`, `altC`, `CE`, `DI`, `DI_zero`, `DI_succ`, `coch_ext`, `forall_of_hom`, `mem_homC_zero`, `mem_homC_succ`, `mem_altC_succ`, `mem_CE`, `ιs_mem_homC`, `ιs_mem_altC`, `ιs_ιs_swap`, `Lop_zero`, `ι1_Lop`, `ιs_Lop`, `ι1_dop`, `ι1_dop'`, `ι1_dop_zero`, `Lop_comm`, `Lop_dop`, `Lop_mem_homC`, `Lop_mem_altC`, `Lop_swap`, `dop_dop`, `dop_mem_homC`, `dop_mem_altC`, `dop_swap`, `dop_mem_CE`.
* H: `ev`, `ev_zero_eq`, `cupN`, `ev0_cupN`, `ι1_cupN`, `ι1_cupN_l`, `ι1_cupN_r`, `ι1_cupN_lr`, `ι1_cupN_0l`, `ι1_cupN_0r`, `ιs_cupN`, `cupN_heq`, `cup_mem_homC`, `cup_mem_altC`, `cup_mem_CE`, `cup_assoc`, `cup_comm`, `cup_jacobi`, `Lop_cup`, `dop_cup`, `dop_cup_of`.
* I: `fiberSub`, `CEtot`, `CEtot.instIsRightCancelAdd`, `degG`, `CEg`, `dCE`, `dTot`, `cupCE`, `cupL`, `mTot`, `algCE`, `isGraded_fiberSub`, `lof_mem_fiberSub`, `fiberSub_induction`, `degG_add`, `degG_succ`, `CEg_isGraded`, `lof_mem_CEg`, `lof_val_congr`, `lof_congr₃`, `lof_cupN_congr`, `dTot_lof`, `ce_isGammaComplex`, `cupCE_val`, `algCE_lof`, `algCE_induction₂`, `algCE_isGradedAlg`, `algCE_assoc_lof`, `algCE_isAssoc`, `algCE_comm_lof`, `algCE_comm_gen`, `algCE_isEpsCommAlg`, `algCE_isEpsAnticommAlg`, `algCE_jacobi_lof`, `algCE_isEpsLieAlg`, `dTot_algCE_lof`, `ce_isEpsDer`.
* J: `ceH`, `ceH_isGradedAlg`, `ceH_isAssoc`, `ceH_isEpsCommAlg`, `ceH_isEpsAnticommAlg`, `ceH_isEpsLieAlg`.
* K: `dop_zero_explicit`, `dop_one_explicit`, `cup_one_zero_explicit`, `cup_zero_one_explicit`, `cup_one_one_explicit`.
* L: `BasicDeRham`, `basicDeRhamD`, `basicDeRham_isGammaComplex`, `isGradedLieAlg_zeroAlg`.
* M: `Duplicates.registry`, `Duplicates.countBy`.
* N: `DI.congr_simp`, `Lop.congr_simp`, `dop.congr_simp`, `cupN.congr_simp`, `mkH.congr_simp`, `mulK.congr_simp`, `mulQ.congr_simp`, `algQ.congr_simp`, `algH.congr_simp`, `cOf.congr_simp`, `cupCE.congr_simp`, `algCE.congr_simp`, `dTot.congr_simp`, `Heq.congr_simp`, `Φ.congr_simp`.

Names not covered: **none**.

Mechanical check: for each of the 294 lines of `names_bt.txt`, I stripped the prefix `PersonalBasicMath.DeRham.` and searched this file (`grep -F`) for the short name enclosed in backticks. Result: 294/294 found, 0 missing. The body contains 22 lines beginning with "NOTE", which correspond to the 22 summary items above.
