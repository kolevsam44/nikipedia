# Back-translation audit of `PersonalBasicMath.PolyLoc` and `PersonalBasicMath.Expansions` (461 declarations)

## Provenance

**Files read, completely**

1. `/home/claude/bt_n0041/names_bt.txt`: 461 declaration names, one per line. 405 are in `PersonalBasicMath.PolyLoc` and 56 in `PersonalBasicMath.Expansions`; both counts include the `Duplicates` registries.
2. `/home/claude/bt_n0041/checks_raw.txt`: 2903 lines, one `#check @name` output per name, in the same order. Five names print without `@` because they have only explicit arguments.
3. `/home/claude/bt_n0041/bodies.lean.txt`: 1146 lines of comment-free bodies of definitions, structures and instances. It covers:
   * the dependencies: Algebras N01/N02/N04/N05, DiffAlg D01–D03, Poly P01/P02/P04, PowSer Q01–Q03, AdvLinAlg.Duplicates;
   * the files `PolynomialLocalizations/L01…L10`, `PolynomialLocalizations/Duplicates.lean`, `Expansions/E01_Expansions.lean` and `Expansions/Duplicates.lean`.

**Checks performed**

* **Name check.** I took the head symbol of every non-indented line of `checks_raw.txt`, stripped a leading `@`, and ran `diff` against `names_bt.txt`. The two lists are identical, in the same order, with no duplicates.
* **Instance binders printed without a name.** In `#check` output, an instance binder without a name means the binder does not occur in the rest of the type. I grepped `checks_raw.txt` for them and found:
  * `[CharZero K]` on the 7 definitions `expE1`, `expE1Ser`, `expE1PolyFun`, `expE1Poly`, `expE1Gr`, `expE1SerGr`, `expPerpE1`;
  * `[CharZero K]` in the theorems `expDiv_eq_single`, `expDiv_eq_sum`, `expDiv_leib`, `yOp_iterate_cst_eq_zero`, `yOp_iterate_cst_self`, `hasseLoc_eq`;
  * `[Module K V]` in `VPolyLoc`, `VPowLoc` and `hasseP`;
  * `[AddCommGroup Γ]` in `vPolyLoc_isGraded`, `vPowGrLoc_isGraded`, `vPowLoc_iSupIndep` and `vPowLoc_isGraded_of_finite`.

  Each finding is assessed in the NOTEs.

**Limits**

* No other file or directory was opened (other files in the folder were left unread). The web was not used and Lean was not run.
* Proofs of theorems are not visible; only definition bodies are. So "true", "plausible" or "correct" below means *mathematically correct as I read the statement*, not checked.
* The bodies file shows file boundaries only for definitions. Each theorem was assigned to a source file by its name prefix and content, which is my judgement.
* The handwritten manuscript was not available. The NOTEs compare against standard mathematics and flag points to check against it.

**Conventions**

* The common prefix `PersonalBasicMath.` is omitted; names are written `PolyLoc.…` and `Expansions.…`.
* Throughout, `K` is a field and every space is a `K`-vector space. "Linear" means `K`-linear.
* `N`, `M`, `L` are numbers of variables.

## Notation

**Multi-indices**

* ℕ^N := `Fin N →₀ ℕ`. The order α ≤ β is componentwise, and e_j := `single j 1`.
* |β| := `mdeg β` = Σ_j β_j.
* β! := `mfact β` = ∏_j β_j!.
* C(a,b) := `mchoose a b` = ∏_j C(a_j, b_j).
* x^α denotes a monomial.

**Algebras and modules** (Algebras, DiffAlg)

* `Alg K 𝒜`: a K-bilinear product `m.mul` on 𝒜. Associativity, a unit and commutativity are not assumed.
  * `toBilin` and `ofBilin` convert between an `Alg` and a bilinear map.
  * `ofMul R` is the product of a ring R; `fieldAlg K` is the product of K.
  * `IsComm`, `IsAssoc` and `IsUnitElem e` (e is a two-sided unit) are properties of an `Alg`.
* `IsGraded Vg`: the canonical map ⊕_γ Vg γ → V is bijective. This is an internal direct sum and needs `DecidableEq Γ`.
  * `IsGradedAlg m Ag`: `IsGraded`, and Ag γ · Ag γ' ⊆ Ag(γ+γ').
  * `sgn par γ γ'` = (−1)^{par γ · par γ'}.
  * `IsGradedCommAlg`: AB = sgn·BA for homogeneous A, B.
  * `IsGradedAnticommAlg` (from Poly): AB = −sgn·BA.
  * `IsGradedLieAlg` (from DiffAlg): AB = −sgn·BA, plus the graded Jacobi identity sgn(α,γ)a(bc) + sgn(β,α)b(ca) + sgn(γ,β)c(ab) = 0.
* `AlgModule m e M`: a bilinear `act : 𝒜 → End M` with act(AA') = act A ∘ act A' and act e = id.
* `IsGradedAlgModule m Ag e μ Mg` requires all of:
  * `IsGradedAlg m Ag`;
  * m associative and e a unit;
  * `IsGraded Mg`;
  * act(Ag γ, Mg δ) ⊆ Mg(γ+δ).
* `derDeg m Ag par γ` ⊆ End 𝒜: the operators X that
  * map Ag γ' into Ag(γ+γ') for every γ' (this is `homDeg`), and
  * satisfy X(ab) = X(a)b + sgn(γ,γ')·aX(b) for a ∈ Ag γ'.

**Polynomials** (Poly)

* `PolyAlg K N` = K[x_1,…,x_N]. It is built as a quotient of the free algebra, with `instCommRing`.
  * `X j` = x_j; `mono α` = x^α; `lift` is the universal property.
  * `coeffEquiv : PolyAlg ≃ₗ (ℕ^N →₀ K)` gives coefficients.
  * `polyAlgDer j` = ∂/∂x_j.
* `PolyV V N` = ℕ^N →₀ V = V[x]. `polyDeg Vg γ` = Vγ[x].
* `polyBilin f`: the Cauchy product V[x] × W[x] → Z[x] induced by a bilinear f.
* `polyAlgX m` = 𝒜[x]. `polyModule μ`: the action 𝒜[x] ↷ M[x].
* `polyDer j`: ∂_j on V[x], x^α v ↦ α_j x^{α−e_j} v.

**Power series** (PowSer)

* `PowV V N` = ℕ^N → V = V[[x]]. `ofPoly : V[x] ↪ V[[x]]`.
* `powDeg Vg γ` = Vγ[[x]], the series whose coefficients all lie in Vγ.
* `powGr Vg` = ⨆_γ Vγ[[x]] =: V[[x]]^gr. Its elements are the finite sums of series with homogeneous coefficients. The pieces are `powGrDeg Vg γ`.
* `powBilin f`: the Cauchy product, (P·_f Q)_γ = Σ_{α+β=γ} f(P_α, Q_β).
* `powAlgX m` = 𝒜[[x]].
* `powGrAlgX h` = 𝒜[[x]]^gr; it needs `IsGradedAlg`.
* `powModule μ`: the action 𝒜[[x]] ↷ M[[x]], with unit `ofPoly(single 0 e)`.
* `powGrModule h`: the graded version of `powModule`; it needs `IsGradedAlgModule`.
* `polyToPow : K[x] → K[[x]]` is the inclusion.
* `powDer j`: (∂_j P)_α = (α_j+1) P_{α+e_j}. `powGrDer` is its restriction to V[[x]]^gr.

**Notions introduced in PolyLoc and Expansions** (summary; details below)

* **Localization.** `Loc T` = M_T = {m/T^n}; `mk m n` = m/T^n; `ofM m` = m/1.
* **Multiplication by r.** `mulR r`, `mulPV V r` and `mulPS V r` are multiplication by r ∈ K[x] on K[x], V[x] and V[[x]].
* **Localized spaces.**
  * `KLoc r` = K[x]_r; `VPolyLoc V r` = V[x]_r; `VPowLoc V r` = V[[x]]_r; `VPowGrLoc Vg r` = (V[[x]]^gr)_r.
  * `locFam` gives their graded pieces.
* **Algebras and modules on localizations.** `aPolyLocAlg`, `aPowLocAlg` and `aPowGrLocAlg` are 𝒜[x]_r, 𝒜[[x]]_r and (𝒜[[x]]^gr)_r (built with `locAlg` and `Compat`). `vPolyLocModule` and its relatives are the localized actions (`locModule`).
* **Derivatives.** `LeibData` and `locDer` extend an operator to fractions. `vPolyDer`, `vPowDer` and `vPowGrDer` are ∂_j on fractions.
* **E1: divided-power exponential.**
  * `cst`: the constant series.
  * `coefMap` and `coefLin`: coefficientwise application of a map.
  * `yMul j`: multiplication by y_j. `yOp D` = y·D.
  * `derPow β` = D^β.
  * `expDiv` = Σ_β y^β D^β/β!. `expE1` is `expDiv` with D = ∂ on fractions.
* **E2: Hasse version.**
  * `taylor P` = P(x+y) = Σ_β y^β D^{(β)}P. `hasseP` and `taylorPoly` are the polynomial versions.
  * `spow`, `geomS` and `sinv` invert a series by the geometric series.
  * `rTaylor` = r(x+y) and `rTaylorInv` = r(x+y)^{−1}.
  * `serAct` and `expGen` are auxiliary. `expE2` sends P/r^n to P(x+y)·r(x+y)^{−n}. `hasseLoc` gives the Hasse derivatives.
* **Splitting variables.**
  * `join`, `serSplit` and `polySplit` give V[[x,y]] ≅ V[[x]][[y]] and V[x,y] ≅ V[x][y]. Here x is the first M coordinates (`Fin.castAdd`) and y the last L (`Fin.natAdd`).
  * `embX`, `embY` and `embXY` embed r(x), s(y) and fractions.
  * `taylorK`, `taylorHom`, `substXY` and `substV` realize p ↦ p(x+y).
* **Expansions.** The variables split as x = (x∥, x⊥): the first M and the last L.
  * `rPar` = r∥ = r(x∥,0). `restr` and `evPar` set x⊥ = 0 on series and on fractions.
  * `iota0`, `iotaR` = ι(r), `iotaRInv` = ι(r)^{−1}, and `iota` = ι.
  * `serA` and `parAct` are the actions needed to build ι.
  * `expPerpE1/2` are the x⊥-part of e^{y·∂}.

**Product notation.** Products in a fraction algebra (`…LocAlg … .mul`) are written a·b. Products in A[[y]] (`powAlgX`) are written F·G. Actions (`….act`) are written a·X.

## Back-translation

### `PolynomialLocalizations/L01_LocT.lean`: localization at an operator

Setting: M is a K-vector space and T ∈ End_K(M).

**The quotient**

* `PolyLoc.LocRel` (def): on M×ℕ, (m,n) ~ (m',n') :⟺ ∃k, T^{k+n'} m = T^{k+n} m'.
* `PolyLoc.locRel_equivalence`: `LocRel T` is an equivalence relation.
* `PolyLoc.locSetoid` (def): the corresponding setoid.
* `PolyLoc.Loc` (def): Loc T := (M×ℕ)/~. These are the "fractions m/T^n", i.e. the localization M_T of the K[T]-module M at {T^n}.
  * The bodies define instances that are not in the name list: `Zero` (0 := mk 0 0), `Add` (via `addFun`), `Neg` (mk m n ↦ mk(−m) n), `SMul K`, `AddCommGroup` and `Module K`.
* `PolyLoc.mk` (def): mk T m n is the class of (m,n), i.e. m/T^n.
* `PolyLoc.Loc.ind`: a predicate that holds for every `mk m n` holds for every element of Loc T.
* `PolyLoc.Loc.exists_mk`: every element of Loc T equals mk m n for some m, n.
* `PolyLoc.lift` (def): given F : M → ℕ → α with F(Tm, n+1) = F(m, n), lift is the induced function Loc T → α. The well-definedness proof is visible and correct.
* `PolyLoc.lift_mk`: lift F hF (mk m n) = F m n.
* `PolyLoc.addFun` (def): addition on Loc T, mk m n + mk m' n' := mk(T^{n'}m + T^n m', n+n').

**Arithmetic of fractions**

* `PolyLoc.zero_def`: 0 = mk 0 0.
* `PolyLoc.mk_add_mk`: mk m n + mk m' n' = mk(T^{n'}m + T^n m', n+n').
* `PolyLoc.mk_add_mk_same`: mk m n + mk m' n = mk(m+m', n).
* `PolyLoc.mk_sub_mk_same`: mk m n − mk m' n = mk(m−m', n).
* `PolyLoc.neg_mk`: −mk m n = mk(−m, n).
* `PolyLoc.smul_mk`: c·mk m n = mk(cm, n).
* `PolyLoc.mk_zero`: mk 0 n = 0.
* `PolyLoc.mk_T`: mk(Tm, n+1) = mk(m, n).
* `PolyLoc.mk_pow`: mk(T^j m, n+j) = mk(m, n).
* `PolyLoc.mk_pow'`: mk(T^j m, j+n) = mk(m, n).
* `PolyLoc.mk_eq_shift`: mk(m, n) = mk(T^j m, n+j). This is `mk_pow` read in reverse.
* `PolyLoc.mk_eq_mk_iff`: mk(m,n) = mk(m',n') ⟺ ∃k, T^{k+n'}m = T^{k+n}m'.
* `PolyLoc.mk_eq_zero_iff`: mk(m,n) = 0 ⟺ ∃k, T^k m = 0.

**Canonical maps**

* `PolyLoc.mkL` (def): for fixed n, the linear map m ↦ mk m n.
* `PolyLoc.mkL_apply`: mkL n m = mk m n.
* `PolyLoc.ofM` (def): ofM := mkL 0, the canonical map M → M_T, m ↦ m/1.
* `PolyLoc.ofM_injective_of_injective`: T injective ⇒ ofM injective.

**Powers of T**

* `PolyLoc.pow_apply_T`: T^a(Tm) = T(T^a m).
* `PolyLoc.pow_apply_add`: T^{a+b}m = T^a(T^b m).
* `PolyLoc.pow_comm_apply`: T^a T^b m = T^b T^a m.
* `PolyLoc.pow_succ_apply`: T^{a+1}m = T^a(Tm).
* `PolyLoc.pow_succ_apply'`: T^{a+1}m = T(T^a m).

### `PolynomialLocalizations/L02_LocStructures.lean`: induced maps, bilinear maps, gradings, algebras, modules

**T becomes invertible**

* `PolyLoc.Tloc` (def): the operator mk m n ↦ mk(Tm) n.
* `PolyLoc.Tinv` (def): the operator mk m n ↦ mk m (n+1).
* `PolyLoc.Tloc_mk`, `PolyLoc.Tinv_mk`: these two formulas.
* `PolyLoc.Tloc_ofM`: Tloc(ofM m) = ofM(Tm).
* `PolyLoc.Tloc_Tinv`: Tloc ∘ Tinv = id.
* `PolyLoc.Tinv_Tloc`: Tinv ∘ Tloc = id. So T becomes invertible on M_T.

**Induced maps**

* `PolyLoc.locMap` (def): for g : M → M' linear with g∘T = T'∘g, the induced map M_T → M'_{T'}, mk m n ↦ mk(g m) n.
* `PolyLoc.locMap_mk`: that formula.

**Bilinear maps on fractions**

* `PolyLoc.Compat` (structure, Prop): for f : U×W → Z bilinear and operators TU, TW, TZ:
  * `left`: f(TU u, w) = TZ f(u,w);
  * `right`: f(u, TW w) = TZ f(u,w).
* `PolyLoc.Compat.mk`: the constructor (the two identities give `Compat`).
* `PolyLoc.Compat.left_pow`: `Compat` ⇒ f(TU^j u, w) = TZ^j f(u,w).
* `PolyLoc.locBilinFun` (def): given `Compat`, the function (u/TU^n, w/TW^{n'}) ↦ f(u,w)/TZ^{n+n'}, from U_{TU} × W_{TW} to Z_{TZ}.
* `PolyLoc.locBilinFun_mk`: that formula.
* `PolyLoc.locBilin` (def): the same map as a bilinear map (`LinearMap.mk₂`).
* `PolyLoc.locBilin_mk`: the formula for `locBilin`.

**Graded pieces of a localization**

* `PolyLoc.locFam` (def): locFam T Mg γ := span{ mk m n : m ∈ Mg γ, n ∈ ℕ } ⊆ M_T.
* `PolyLoc.Preserves` (def): T(Mg γ) ⊆ Mg γ for all γ.
* `PolyLoc.Preserves.pow`: if T preserves Mg, then so does T^j.
* `PolyLoc.mk_mem_locFam`: m ∈ Mg γ ⇒ mk m n ∈ locFam γ.
* `PolyLoc.mem_locFam`: if T preserves Mg, then x ∈ locFam γ ⟺ x = mk m n for some m ∈ Mg γ and some n.
* `PolyLoc.locFam_iSupIndep`: Preserves T Mg and Mg independent ⇒ locFam T Mg independent. True, by passing to a common denominator.
* `PolyLoc.locFam_isGraded`: Preserves T Mg and IsGraded Mg ⇒ IsGraded(locFam T Mg). Only `DecidableEq Γ` is needed.

**Algebras of fractions**

* `PolyLoc.locAlg` (def): given an `Alg` m on 𝒜 and Compat m.toBilin S S S, the `Alg` on 𝒜_S induced by `locBilin`.
* `PolyLoc.locAlg_mul`: (a/S^n)(b/S^{n'}) = ab/S^{n+n'}.
* `PolyLoc.locAlg_isAssoc`: m associative ⇒ locAlg associative.
* `PolyLoc.locAlg_isComm`: m commutative ⇒ locAlg commutative.
* `PolyLoc.locAlg_isUnitElem`: e a unit of m ⇒ mk e 0 is a unit of locAlg.
* `PolyLoc.locAlg_mul_mem_of`: assume Γ is an additive group, Preserves S Ag, and Ag γ·Ag γ' ⊆ Ag(γ+γ'). Then locFam γ · locFam γ' ⊆ locFam(γ+γ').
* `PolyLoc.locAlg_comm_of`: assume Preserves S Ag and, for an arbitrary c : Γ→Γ→K, ab = c(γ,γ')·ba for a ∈ Ag γ, b ∈ Ag γ'. Then the same identity holds on locFam.
* `PolyLoc.locAlg_anticomm_of`: the same with ab = −c(γ,γ')·ba.
* `PolyLoc.locAlg_jacobi_of`: the same for the c-twisted Jacobi identity c(α,γ)a(bd) + c(β,α)b(da) + c(γ,β)d(ab) = 0.
* `PolyLoc.locAlg_isGradedAlg`: Preserves S Ag and IsGradedAlg m Ag ⇒ IsGradedAlg(locAlg m hc)(locFam S Ag).
* `PolyLoc.locAlg_isGradedCommAlg`, `PolyLoc.locAlg_isGradedAnticommAlg`, `PolyLoc.locAlg_isGradedLieAlg`: the same transfer for the three sign-twisted structures, given Preserves S Ag.

**Modules of fractions**

* `PolyLoc.locModule` (def): the inputs are
  * Compat m.toBilin S S S;
  * an `AlgModule` μ of (m,e) on V;
  * R ∈ End V with Compat μ.act S R R.

  Output: an `AlgModule` of `locAlg` on V_R with unit mk e 0, (a/S^n)·(v/R^{n'}) = (a·v)/R^{n+n'}.
* `PolyLoc.locModule_act`: that formula.
* `PolyLoc.locModule_isGraded`: Preserves S Ag, Preserves R Vg and IsGradedAlgModule m Ag e μ Vg ⇒ IsGradedAlgModule (locAlg) (locFam S Ag) (mk e 0) (locModule) (locFam R Vg).

### `PolynomialLocalizations/L03_PolyLoc.lean`: K[x]_r, V[x]_r, V[[x]]_r, (V[[x]]^gr)_r

**K[x]_r**

* `PolyLoc.mulR` (def): left multiplication by r on K[x].
* `PolyLoc.mulR_apply`: mulR r p = rp.
* `PolyLoc.mulR_injective`: r ≠ 0 ⇒ mulR r is injective.
* `PolyLoc.KLoc` (abbrev): KLoc r := Loc(mulR r) = K[x]_r.
* `PolyLoc.kAlg` (def): the `Alg` of K[x].
* `PolyLoc.kAlg_compat`: Compat kAlg.toBilin (mulR r) (mulR r) (mulR r).
* `PolyLoc.kLocAlg` (def): the product on K[x]_r.
* `PolyLoc.kLocAlg_mul`: (p/r^n)(q/r^m) = pq/r^{n+m}.
* `PolyLoc.kLocAlg_isAssoc`, `PolyLoc.kLocAlg_isComm`: K[x]_r is associative and commutative.
* `PolyLoc.kLocAlg_isUnitElem`: 1/r^0 is the unit.
* `PolyLoc.ofM_mul`: ofM(pq) = ofM(p)·ofM(q).
* `PolyLoc.r_mul_inv`: (r/1)·(1/r) = 1/1.
* `PolyLoc.kLoc_ofM_injective`: r ≠ 0 ⇒ K[x] → K[x]_r is injective.
* `PolyLoc.kLoc_eq_zero_of_r_zero`: every element of KLoc 0 is zero.

**Multiplication by r on V[x] and V[[x]]**

* `PolyLoc.mulPV` (def): multiplication by r on V[x].
* `PolyLoc.mulPV_apply`: (r·p)_γ = Σ_{α+β=γ} r_α p_β.
* `PolyLoc.mulPV_comm`: t·(s·p) = s·(t·p).
* `PolyLoc.mulPV_injective`: r ≠ 0 ⇒ injective.
* `PolyLoc.mulPV_preserves`: mulPV r preserves each Vγ[x].
* `PolyLoc.mulPS` (def): multiplication by r on V[[x]].
* `PolyLoc.mulPS_apply`: (r·P)_γ = Σ_{α+β=γ} r_α P_β.
* `PolyLoc.mulPS_comm`: t·(s·P) = s·(t·P).
* `PolyLoc.mulPS_injective`: r ≠ 0 ⇒ injective. True (consider the lowest monomial of r in a graded order).
* `PolyLoc.mulPS_pow_injective`: r ≠ 0 ⇒ every power (mulPS r)^k is injective.
* `PolyLoc.mulPS_preserves`: mulPS r preserves each Vγ[[x]].
* `PolyLoc.mulPS_mem_powGr`: mulPS r preserves V[[x]]^gr.
* `PolyLoc.mulPS_K`: for V = K, mulPS K r P = r·P (product of K[[x]]).
* `PolyLoc.ofPoly_mulPV`: ofPoly(r·p) = r·ofPoly(p).
* `PolyLoc.polyToPow_ne_zero`: r ≠ 0 ⇒ polyToPow r ≠ 0.
* `PolyLoc.asMv` (def): the identity cast `PowV K N` → `MvPowerSeries (Fin N) K`.
* `PolyLoc.mulPS_field_eq`: asMv(mulPS K r P) = asMv(r)·asMv(P), with Mathlib's product on the right.

**The localized spaces and their gradings**

* `PolyLoc.VPolyLoc` (abbrev): V[x]_r.
* `PolyLoc.VPowLoc` (abbrev): V[[x]]_r.
* `PolyLoc.mulPSgr` (def): mulPS restricted to V[[x]]^gr.
* `PolyLoc.mulPSgr_preserves`: mulPSgr preserves the pieces `powGrDeg`.
* `PolyLoc.VPowGrLoc` (abbrev): (V[[x]]^gr)_r.
* `PolyLoc.vPolyLoc_isGraded`: IsGraded Vg ⇒ V[x]_r = ⊕_γ Vγ[x]_r (pieces given by locFam). The statement carries an unused `[AddCommGroup Γ]`.
* `PolyLoc.vPowLoc_iSupIndep`: IsGraded Vg ⇒ the pieces Vγ[[x]]_r are independent in V[[x]]_r.
* `PolyLoc.vPowLoc_isGraded_of_finite`: IsGraded Vg and {γ | Vg γ ≠ ⊥} finite ⇒ V[[x]]_r = ⊕_γ Vγ[[x]]_r.
* `PolyLoc.vPowGrLoc_isGraded`: IsGraded Vg ⇒ (V[[x]]^gr)_r is the direct sum of its pieces, with no finiteness hypothesis.
* `PolyLoc.lsmul_mem_powDeg`: a ∈ K[[x]] and P ∈ Vγ[[x]] ⇒ a·P ∈ Vγ[[x]].
* `PolyLoc.lsmul_mem_powGr`: the same for V[[x]]^gr.
* `PolyLoc.polyBilin_single_zero_apply`: (c·(v x^0))_γ = c_γ v for c ∈ K[x] (stated with N' variables).

### `PolynomialLocalizations/L04_LocAlgebras.lean`: 𝒜[x]_r, 𝒜[[x]]_r, (𝒜[[x]]^gr)_r and actions

**Compatibility with multiplication by r**

* `PolyLoc.polyCompat`: (rP)·_f Q = r(P·_f Q) = P·_f(rQ) in the polynomial setting.
* `PolyLoc.powCompat`: the same for series.
* `PolyLoc.polyBilin_lsmul_left`, `PolyLoc.polyBilin_lsmul_right`: for c ∈ K[x], (cP)·_f Q = c(P·_f Q) and P·_f(cQ) = c(P·_f Q).
* `PolyLoc.powBilin_lsmul_left`, `PolyLoc.powBilin_lsmul_right`: the same for C ∈ K[[x]].
* `PolyLoc.polyAlgX_compat`, `PolyLoc.powAlgX_compat`, `PolyLoc.powGrAlgX_compat`: the products of 𝒜[x], 𝒜[[x]] and 𝒜[[x]]^gr are `Compat` with multiplication by r. The last needs IsGradedAlg.
* `PolyLoc.polyModule_compat`, `PolyLoc.powModule_compat`, `PolyLoc.powGrModule_compat`: the same for the actions on M[x], M[[x]] and M[[x]]^gr. The last needs IsGradedAlgModule.
* `PolyLoc.fieldAlg_toBilin`: (fieldAlg K).toBilin = lsmul K K.

**The localized algebras and actions**

* `PolyLoc.aPolyLocAlg` (def): 𝒜[x]_r.
* `PolyLoc.aPowLocAlg` (def): 𝒜[[x]]_r.
* `PolyLoc.aPowGrLocAlg` (def): (𝒜[[x]]^gr)_r; requires IsGradedAlg m Ag.
* `PolyLoc.vPolyLocModule` (def): 𝒜[x]_r ↷ M[x]_r, with unit (e x^0)/1.
* `PolyLoc.vPowLocModule` (def): 𝒜[[x]]_r ↷ M[[x]]_r.
* `PolyLoc.vPowGrLocModule` (def): (𝒜[[x]]^gr)_r ↷ (M[[x]]^gr)_r; requires IsGradedAlgModule.

**Properties of 𝒜[x]_r**

* `PolyLoc.aPolyLoc_isAssoc`: m associative ⇒ 𝒜[x]_r associative.
* `PolyLoc.aPolyLoc_isUnitElem`: e a unit ⇒ (e x^0)/1 is a unit.
* `PolyLoc.aPolyLoc_isGradedAlg`, `PolyLoc.aPolyLoc_isGradedCommAlg`, `PolyLoc.aPolyLoc_isGradedAnticommAlg`, `PolyLoc.aPolyLoc_isGradedLieAlg`: each property of (m, Ag, par) transfers to (aPolyLocAlg m r, locFam(polyDeg Ag), par).

**Properties of 𝒜[[x]]_r**

* `PolyLoc.aPowLoc_isAssoc`: m associative ⇒ 𝒜[[x]]_r associative.
* `PolyLoc.aPowLoc_isUnitElem`: e a unit ⇒ ofPoly(e x^0)/1 is a unit.
* `PolyLoc.aPowLoc_mul_mem`: IsGradedAlg ⇒ locFam γ · locFam δ ⊆ locFam(γ+δ), for the pieces Aγ[[x]]_r.
* `PolyLoc.aPowLoc_comm`: IsGradedCommAlg ⇒ xy = sgn·yx on these pieces.
* `PolyLoc.aPowLoc_anticomm`: IsGradedAnticommAlg ⇒ xy = −sgn·yx.
* `PolyLoc.aPowLoc_antisymm`: IsGradedLieAlg ⇒ xy = −sgn·yx (the same conclusion as `aPowLoc_anticomm`).
* `PolyLoc.aPowLoc_jacobi`: IsGradedLieAlg ⇒ graded Jacobi on the pieces.
* `PolyLoc.aPowLoc_isGradedAlg_of_finite`, `PolyLoc.aPowLoc_isGradedCommAlg_of_finite`, `PolyLoc.aPowLoc_isGradedAnticommAlg_of_finite`, `PolyLoc.aPowLoc_isGradedLieAlg_of_finite`: the four structures transfer to 𝒜[[x]]_r, provided {γ | Ag γ ≠ ⊥} is finite.

**Properties of (𝒜[[x]]^gr)_r**

* `PolyLoc.aPowGrLoc_isAssoc`, `PolyLoc.aPowGrLoc_isUnitElem`, `PolyLoc.aPowGrLoc_isGradedAlg`, `PolyLoc.aPowGrLoc_isGradedCommAlg`, `PolyLoc.aPowGrLoc_isGradedAnticommAlg`, `PolyLoc.aPowGrLoc_isGradedLieAlg`: the same six transfers for (𝒜[[x]]^gr)_r, with no finiteness hypothesis.

**Graded actions and K[[x]]_r**

* `PolyLoc.vPolyLocModule_isGraded`: IsGradedAlgModule ⇒ IsGradedAlgModule for 𝒜[x]_r ↷ M[x]_r.
* `PolyLoc.vPowLocModule_act_mem`: IsGradedAlgModule ⇒ act(locFam γ, locFam δ) ⊆ locFam(γ+δ) for 𝒜[[x]]_r ↷ M[[x]]_r.
* `PolyLoc.vPowLocModule_isGraded_of_finite`: IsGradedAlgModule, with both Ag and Mg finitely supported ⇒ IsGradedAlgModule for 𝒜[[x]]_r ↷ M[[x]]_r.
* `PolyLoc.vPowGrLocModule_isGraded`: IsGradedAlgModule h ⇒ IsGradedAlgModule for the graded-series version.
* `PolyLoc.kPow_isAssoc`, `PolyLoc.kPow_isComm`, `PolyLoc.kPow_isUnitElem`: K[[x]]_r = aPowLocAlg(fieldAlg K) r is associative and commutative, with unit 1/1.

### `PolynomialLocalizations/L05_LocDer.lean`: derivations on fractions

**Linear lift and Leibniz data**

* `PolyLoc.liftL` (def): given linear F_n : M → X with F_{n+1}(Tm) = F_n(m), the linear map M_T → X, mk m n ↦ F_n m.
* `PolyLoc.liftL_mk`: that formula.
* `PolyLoc.LeibData` (structure, Prop):
  * `leib`: D(Tm) = Em + T(Dm), so E plays the role of [D,T];
  * `comm`: E(Tm) = T(Em).
* `PolyLoc.LeibData.mk`: the constructor.

**The induced derivation**

* `PolyLoc.locDer` (def): mk m n ↦ mk(T(Dm) − n·Em, n+1). In words, D(m/T^n) = Dm/T^n − n·Em/T^{n+1}. The well-definedness proof is visible and correct.
* `PolyLoc.locDer_mk`: that formula.
* `PolyLoc.locDer_ofM`: locDer(m/1) = (Dm)/1.
* `PolyLoc.locDer_mem`: T, D and E preserve Mg ⇒ locDer preserves each locFam γ.
* `PolyLoc.locDer_comm`: take LeibData T Dj Ej and LeibData T Dk Ek, and assume:
  * EkEj = EjEk;
  * DjEk = F + EkDj and DkEj = F + EjDk, with the same F;
  * DkDj = DjDk.

  Then the two induced operators commute.
* `PolyLoc.locDer_locBilin`: assume Compat f for (TU,TW,TZ) and for (EU,EW,EZ), LeibData on U, W and Z, and DZ f(u,w) = f(DU u, w) + f(u, DW w). Then the induced operators satisfy the Leibniz rule for `locBilin`.
* `PolyLoc.locDer_mem_derDeg`: assume
  * Compat m S S S and Compat m E E E;
  * LeibData S D E;
  * D is a derivation of m;
  * S, D and E preserve Ag.

  Then locDer ∈ derDeg(locAlg)(locFam S Ag) par 0 for every par.

**∂_j and multiplication by r**

* `PolyLoc.polyDer_mulPV`: ∂_j(sp) = (∂_j s)p + s∂_j p in V[x].
* `PolyLoc.powDer_mulPS`: the same in V[[x]].
* `PolyLoc.polyLeib`: LeibData (mulPV r) (∂_j) (mulPV(∂_j r)).
* `PolyLoc.powLeib`, `PolyLoc.powGrLeib`: the same on V[[x]] and on V[[x]]^gr.
* `PolyLoc.powGrDer_preserves`: ∂_j preserves the pieces `powGrDeg`.

**∂_j on V[x]_r**

* `PolyLoc.vPolyDer` (def): ∂_j on V[x]_r.
* `PolyLoc.vPolyDer_mk`: ∂_j(p/r^n) = (r∂_j p − n(∂_j r)p)/r^{n+1}.
* `PolyLoc.vPolyDer_ofM`: ∂_j(p/1) = (∂_j p)/1.
* `PolyLoc.vPolyDer_comm`: ∂_j∂_k = ∂_k∂_j.
* `PolyLoc.vPolyDer_mem`: ∂_j preserves Vγ[x]_r.
* `PolyLoc.vPolyDer_act`: Leibniz rule for 𝒜[x]_r ↷ M[x]_r.

**∂_j on V[[x]]_r**

* `PolyLoc.vPowDer` (def): ∂_j on V[[x]]_r.
* `PolyLoc.vPowDer_mk`, `PolyLoc.vPowDer_ofM`, `PolyLoc.vPowDer_comm`, `PolyLoc.vPowDer_mem`, `PolyLoc.vPowDer_act`: the analogues of the five V[x]_r statements.
* `PolyLoc.vPowDer_mul`: for any m, ∂_j(ab) = (∂_j a)b + a∂_j b in 𝒜[[x]]_r.

**∂_j on (V[[x]]^gr)_r**

* `PolyLoc.vPowGrDer` (def): ∂_j on (V[[x]]^gr)_r.
* `PolyLoc.vPowGrDer_ofM`, `PolyLoc.vPowGrDer_comm`, `PolyLoc.vPowGrDer_mem`: analogues.
* `PolyLoc.vPowGrDer_act`: Leibniz rule for the action; needs IsGradedAlgModule.
* `PolyLoc.vPowGrDer_mul`: Leibniz rule for the product; needs IsGradedAlg.
* `PolyLoc.vPowGrDer_scalar`: ∂_j(a·X) = (∂_j a)·X + a·∂_j X for a ∈ K[[x]]_r acting on (V[[x]]^gr)_r.

**∂_j as a graded derivation**

* `PolyLoc.aPolyDer_mem_derDeg`: for any m, Ag and par, ∂_j ∈ derDeg(aPolyLocAlg m r)(locFam(polyDeg Ag)) par 0.
* `PolyLoc.aPowDer_mem_derDeg`: the same for 𝒜[[x]]_r.
* `PolyLoc.aPowGrDer_mem_derDeg`: the same for (𝒜[[x]]^gr)_r; needs IsGradedAlg.

### `PolynomialLocalizations/L06_ExpE1.lean`: e^{y·∂} = Σ_β y^β ∂^β/β!

**Multi-indices**

* `PolyLoc.mdeg` (def): |β|.
* `PolyLoc.mdeg_zero`: |0| = 0.
* `PolyLoc.mdeg_add`: |β+γ| = |β|+|γ|.
* `PolyLoc.mdeg_single`: |k·e_j| = k.
* `PolyLoc.mdeg_eq_zero`: |β| = 0 ⟺ β = 0.
* `PolyLoc.mdeg_sub_single`: β_j ≥ 1 ⇒ |β−e_j|+1 = |β|.
* `PolyLoc.le_mdeg`: β_j ≤ |β|.
* `PolyLoc.finite_mdeg_le`: {β : |β| ≤ d} is finite.
* `PolyLoc.mfact` (def): β!.
* `PolyLoc.mfact_zero`: 0! = 1.
* `PolyLoc.mfact_pos`: β! > 0.
* `PolyLoc.mfact_eq`: β_j ≥ 1 ⇒ β! = β_j·(β−e_j)!.
* `PolyLoc.mi_induction`: induction on ℕ^N from P(0) and P(β) ⇒ P(β+e_j).
* `PolyLoc.add_eq_single`: α+β = e_j ⇒ (α = e_j and β = 0) or (α = 0 and β = e_j).

**Iterated operators D^β**

* `PolyLoc.derPow` (def): D^β := ∏_j D_j^{β_j}, for pairwise commuting D_1, …, D_N.
* `PolyLoc.derPow_comm_aux`: the factors D_j^{β_j} commute pairwise (side condition).
* `PolyLoc.derPow_zero`: D^0 = 1.
* `PolyLoc.derPow_add_single`: D^{β+e_j} = D_j∘D^β.
* `PolyLoc.derPow_add_single_apply`: the same, applied to an element.
* `PolyLoc.derPow_comp`: φ∘D_j = D'_j∘φ ⇒ φ∘D^β = D'^β∘φ.
* `PolyLoc.derPow_mem`: the D_j preserve S ⇒ D^β preserves S.

**Operators on X[[y]]**

* `PolyLoc.coefMap` (def): applies D to every coefficient of a series in X[[y]].
* `PolyLoc.coefMap_apply`: (coefMap D F)_β = D(F_β).
* `PolyLoc.coefMap_leib`: if the D's satisfy the Leibniz rule for f, then so do their coefficientwise versions for ·_f.
* `PolyLoc.yMul` (def): multiplication by y_j.
* `PolyLoc.yMul_apply`: (y_j F)_β = F_{β−e_j} if β_j ≥ 1, else 0.
* `PolyLoc.yMul_coefMap`: yMul commutes with coefMap.
* `PolyLoc.yMul_compat`: Compat (powBilin f) yMul yMul yMul.
* `PolyLoc.yOp` (def): y·D := Σ_j y_j·coefMap(D_j).
* `PolyLoc.yOp_apply`: (y·D F)_β = Σ_j [β_j ≥ 1]·D_j(F_{β−e_j}).
* `PolyLoc.yOp_leib`: under the Leibniz hypothesis, y·D is a derivation for ·_f.
* `PolyLoc.yOp_iterate_leib`: (y·D)^k(F·_f G) = Σ_{i+j=k} C(k,i)·(y·D)^i F ·_f (y·D)^j G.

**Constant series**

* `PolyLoc.cst` (def): the constant series x·y^0.
* `PolyLoc.cst_apply`: (cst x)_β = x if β = 0, else 0.
* `PolyLoc.cst_bilin`: cst f(u,w) = cst u ·_f cst w.
* `PolyLoc.powBilin_cst_left`: (cst c ·_f G)_β = f(c, G_β).
* `PolyLoc.powBilin_cst_right`: (F ·_f cst w)_β = f(F_β, w).

**(y·D)^k applied to a constant**

* `PolyLoc.yOp_iterate_cst`: for commuting D, β!·((y·D)^k cst x)_β = k!·D^β x if |β| = k, else 0. Valid in every characteristic.
* `PolyLoc.yOp_iterate_cst_eq_zero` (commuting D, CharZero): |β| ≠ k ⇒ ((y·D)^k cst x)_β = 0.
* `PolyLoc.yOp_iterate_cst_self` (commuting D, CharZero): ((y·D)^{|β|} cst x)_β = (β!)⁻¹·|β|!·D^β x.

**The divided-power exponential**

* `PolyLoc.expDiv` (def): expDiv x := (β ↦ (β!)⁻¹ D^β x), i.e. e^{y·D}x = Σ_β y^β D^β x/β!. No characteristic hypothesis.
* `PolyLoc.expDiv_apply`: that formula.
* `PolyLoc.expDiv_comp`: expDiv commutes with intertwiners.
* `PolyLoc.expDiv_mem`: the D_j preserve S and x ∈ S ⇒ every coefficient of expDiv x lies in S.
* `PolyLoc.expDiv_eq_single` (CharZero): (expDiv x)_β = (|β|!)⁻¹((y·D)^{|β|} cst x)_β.
* `PolyLoc.expDiv_eq_sum` (CharZero): (expDiv x)_β = Σ_{k≤|β|} (k!)⁻¹((y·D)^k cst x)_β, i.e. e^{y·D} = Σ_k (y·D)^k/k!.
* `PolyLoc.expDiv_leib` (CharZero; commuting families; Leibniz): expDiv f(u,w) = expDiv u ·_f expDiv w.

**The ∂_j commute**

* `PolyLoc.polyDer_commute`, `PolyLoc.powDer_commute`, `PolyLoc.powGrDer_commute`, `PolyLoc.vPowDer_commute`, `PolyLoc.vPowGrDer_commute`: in each setting, ∂_i and ∂_j commute.

**e^{y·∂} on series and polynomials**

* `PolyLoc.expE1` (def; carries a CharZero binder): expDiv with D = vPowDer on V[[x]]_r, X ↦ Σ_β y^β ∂^β X/β!.
* `PolyLoc.expE1Ser` (def; CharZero binder): the same on V[[x]].
* `PolyLoc.expE1PolyFun` (def; CharZero binder): the same on V[x], valued in V[x][[y]].
* `PolyLoc.DegLE` (def): p_α ≠ 0 ⇒ |α| ≤ d.
* `PolyLoc.degLE_sup`: DegLE(max_{α ∈ supp p}|α|) p.
* `PolyLoc.polyDer_degLE`: DegLE(d+1) p ⇒ DegLE d (∂_j p).
* `PolyLoc.polyDer_eq_zero_of_degLE`: DegLE 0 p ⇒ ∂_j p = 0.
* `PolyLoc.derPow_polyDer_eq_zero`: DegLE d p and d < |β| ⇒ ∂^β p = 0.
* `PolyLoc.expE1PolyFun_finite` (CharZero): β ↦ (expE1PolyFun p)_β has finite support.
* `PolyLoc.expE1Poly` (def; CharZero binder): the same, valued in V[x][y].
* `PolyLoc.expE1Poly_apply`: (expE1Poly p)_β = (expE1PolyFun p)_β.
* `PolyLoc.derPow_powDer_apply`: α!·(∂^β P)_α = (α+β)!·P_{α+β}. Valid in every characteristic.
* `PolyLoc.expE1Ser_ofPoly` (CharZero): expE1Ser agrees with expE1PolyFun on polynomials.

**e^{y·∂} on fractions**

* `PolyLoc.expE1_ofM` (CharZero): (expE1(P/1))_β = (expE1Ser P)_β/1.
* `PolyLoc.expE1_ofPoly` (CharZero): (expE1(ofPoly p/1))_β = ofPoly((expE1Poly p)_β)/1.
* `PolyLoc.expE1_mem` (CharZero): expE1 preserves the pieces of locFam(powDeg Vg) coefficientwise.
* `PolyLoc.expE1_mul` (CharZero; any m): expE1(ab) = expE1(a)·expE1(b) in (𝒜[[x]]_r)[[y]].
* `PolyLoc.expE1_act` (CharZero; any μ): expE1(a·X) = expE1(a)·expE1(X).

**Graded versions**

* `PolyLoc.expE1Gr` (def; CharZero binder): expE1 on (V[[x]]^gr)_r.
* `PolyLoc.expE1SerGr` (def; CharZero binder): expE1Ser on V[[x]]^gr.
* `PolyLoc.expE1Gr_ofM`: (expE1Gr(P/1))_β = (expE1SerGr P)_β/1.
* `PolyLoc.expE1Gr_mem`: preserves the graded pieces.
* `PolyLoc.expE1Gr_mul`: multiplicative; needs IsGradedAlg.
* `PolyLoc.expE1Gr_act`: compatible with the action; needs IsGradedAlgModule.

### `PolynomialLocalizations/L07_Hasse.lean`: binomials, Taylor map, Hasse derivatives, inversion

**Scalar module and binomials**

* `PolyLoc.scalarModule` (def): V as an `AlgModule` over fieldAlg K (unit 1).
* `PolyLoc.mchoose` (def): C(a,b).
* `PolyLoc.mchoose_zero_right`: C(a,0) = 1.
* `PolyLoc.mchoose_single_zero`: C(e_j,0) = 1.
* `PolyLoc.mchoose_single_self`: C(e_j,e_j) = 1.
* `PolyLoc.mchoose_eq_zero`: ¬(b ≤ a) ⇒ C(a,b) = 0.
* `PolyLoc.le_of_mchoose_ne_zero`: C(a,b) ≠ 0 ⇒ b ≤ a.
* `PolyLoc.mchoose_mul_mfact`: C(a+b,b)·a!·b! = (a+b)!.
* `PolyLoc.mchoose_vandermonde`: Σ_{x₁+x₂=β} C(a,x₁)C(b,x₂) = C(a+b,β).

**The Taylor map on series**

* `PolyLoc.taylor` (def): taylor P := (β ↦ (α ↦ C(α+β,β)·P_{α+β})) ∈ V[[x]][[y]]. The outer index is the y-exponent. In words, P(x+y) = Σ_β y^β D^{(β)}P.
* `PolyLoc.taylor_apply`: that formula.
* `PolyLoc.taylor_zero`: (taylor P)_0 = P.
* `PolyLoc.taylor_powBilin`: taylor is multiplicative for ·_f.
* `PolyLoc.taylor_act`: taylor(a·P) = taylor(a)·taylor(P), for K[[x]] acting on V[[x]].
* `PolyLoc.taylor_ofPoly`: taylor agrees with taylorPoly on polynomials.
* `PolyLoc.taylor_mem_powGr`: taylor preserves V[[x]]^gr coefficientwise.

**Hasse derivatives of polynomials**

* `PolyLoc.hasseFun_finite`: α ↦ C(α+β,β)p_{α+β} has finite support.
* `PolyLoc.hasseP` (def): the Hasse derivative D^{(β)}p.
* `PolyLoc.hasseP_apply`: (D^{(β)}p)_α = C(α+β,β)p_{α+β}.
* `PolyLoc.hasseP_finite`: β ↦ D^{(β)}p has finite support.
* `PolyLoc.taylorPoly` (def): p ↦ Σ_β y^β D^{(β)}p ∈ V[x][y].
* `PolyLoc.taylorPoly_apply`: that formula.
* `PolyLoc.expE1Ser_eq_taylor` (CharZero): expE1Ser = taylor (Taylor's formula).

**Products in A[[y]] and multiplication by r**

* `PolyLoc.powAlgX_mul_apply`: (F·G)_β = Σ_{α+γ=β} F_α G_γ.
* `PolyLoc.powAlgX_mul_apply_zero`: (F·G)_0 = F_0 G_0.
* `PolyLoc.powAlgX_isComm`: A commutative ⇒ A[[y]] commutative.
* `PolyLoc.mulPS_eq_act`: mulPS V r is the action of r through powModule(scalarModule).

**Inversion by geometric series**

* `PolyLoc.spow` (def): left-nested powers, U^0 = e·y^0 and U^{k+1} = U^k·U.
* `PolyLoc.spow_eq_zero`: U_0 = 0 and |β| < k ⇒ (U^k)_β = 0.
* `PolyLoc.geomS` (def): (geomS U)_β := Σ_{k≤|β|} (U^k)_β.
* `PolyLoc.geomS_mul`: e a unit and U_0 = 0 ⇒ geomS(U)·(1−U) = 1. No associativity is assumed.
* `PolyLoc.sinv` (def): sinv(e,c,T) := geomS(1 − cst(c)·T)·cst(c).
* `PolyLoc.sinv_mul`: A associative, e a unit and c·T_0 = e ⇒ sinv·T = 1 (a left inverse).

### `PolynomialLocalizations/L08_ExpE2.lean`: e^{y·∂} on fractions, in every characteristic

**Coefficientwise maps, r(x+y) and its inverse**

* `PolyLoc.coefLin` (def): applies φ to every coefficient.
* `PolyLoc.coefLin_apply`: (coefLin φ F)_β = φ(F_β).
* `PolyLoc.rTaylor` (def): r(x+y) ∈ (K[[x]]_r)[[y]].
* `PolyLoc.rInv` (def): 1/r.
* `PolyLoc.rInv_mul`: (1/r)·(rTaylor)_0 = 1.
* `PolyLoc.rTaylorInv` (def): r(x+y)^{−1} := sinv(1, 1/r, rTaylor).
* `PolyLoc.rTaylorInv_mul`, `PolyLoc.mul_rTaylorInv`: rTaylorInv is a two-sided inverse of rTaylor.

**Generic data for the next entries**

* ν is a K[[x]]-module structure on Y (an `AlgModule` over powAlgX(fieldAlg) with unit 1).
* TY is an operator on Y with Compat ν.act (mulPS K r) TY TY.
* Where stated: hT says TY = ν(r)·, and hτ says τY(a·y) = taylor(a)·τY(y).

**Actions on Y_{TY} and its series**

* `PolyLoc.locAct` (def): the action K[[x]]_r ↷ Y_{TY}.
* `PolyLoc.locAct_ofM_mk`: (F/1)·(y/TY^n) = (F·y)/TY^n.
* `PolyLoc.serAct` (abbrev): the action (K[[x]]_r)[[y]] ↷ (Y_{TY})[[y]].
* `PolyLoc.serAct_comm`: the actions of two series commute.
* `PolyLoc.serAct_inv`, `PolyLoc.serAct_inv'`: rTaylorInv and rTaylor act as mutually inverse operators.
* `PolyLoc.coefLin_powBilin`: coefLin(ofM)(S·_ν R) = serAct(coefLin(ofM)S)(coefLin(ofM)R).
* `PolyLoc.coefLin_taylor_T`: under hT and hτ, τY(TY y)/1 = rTaylor·(τY(y)/1).

**The generic exponential `expGen`**

* `PolyLoc.e2Fam` (def): e2Fam n := serAct(rTaylorInv)^n ∘ coefLin(ofM) ∘ τY.
* `PolyLoc.e2Fam_T`: under hT and hτ, e2Fam(n+1)(TY y) = e2Fam n y.
* `PolyLoc.expGen` (def): y/TY^n ↦ rTaylor^{−n}·(τY(y)/1).
* `PolyLoc.expGen_mk`: that formula.
* `PolyLoc.expGen_ofM`: y/1 ↦ τY(y)/1.
* `PolyLoc.expGen_act_ofM`: expGen((F/1)·X) = (taylor F/1)·expGen(X), for F ∈ K[[x]] only.
* `PolyLoc.expGen_unique`: any function Φ (not necessarily linear) with Φ(y/1) = τY(y)/1 and Φ((r/1)·X) = rTaylor·Φ(X) equals expGen.

**e^{y·∂} and Hasse derivatives on V[[x]]_r**

* `PolyLoc.expE2` (def): expGen with Y = V[[x]], TY = mulPS r and τY = taylor. In words, e^{y·∂}(P/r^n) := P(x+y)·r(x+y)^{−n}, in every characteristic.
* `PolyLoc.expE2_ofM`: (expE2(P/1))_β = (taylor P)_β/1.
* `PolyLoc.expE2_ofPoly`: (expE2(ofPoly p/1))_β = ofPoly((taylorPoly p)_β)/1.
* `PolyLoc.expE2_act_ofM`: expE2((F/1)·X) = (taylor F/1)·expE2(X).
* `PolyLoc.expE1_eq_expE2` (CharZero): expE1 = expE2.
* `PolyLoc.hasseLoc` (def): hasseLoc r β X := (expE2 X)_β.
* `PolyLoc.hasseLoc_eq` (CharZero): hasseLoc r β X = (β!)⁻¹∂^β X.

**Graded versions**

* `PolyLoc.scalarGr` (def): the action K[[x]] ↷ V[[x]]^gr.
* `PolyLoc.scalarGr_compat`: the corresponding `Compat`.
* `PolyLoc.mulPSgr_eq_act`: mulPSgr r is the action of r.
* `PolyLoc.taylorGr` (def): taylor restricted to V[[x]]^gr.
* `PolyLoc.taylorGr_act`: taylorGr(a·y) = taylor(a)·taylorGr(y).
* `PolyLoc.expE2Gr` (def): expGen with Y = V[[x]]^gr.
* `PolyLoc.expE2Gr_ofM`: (expE2Gr(P/1))_β = (taylorGr P)_β/1.
* `PolyLoc.expE1Gr_eq_expE2Gr` (CharZero): expE1Gr = expE2Gr.
* `PolyLoc.expE1SerGr_eq` (CharZero): expE1SerGr = taylorGr.

### `PolynomialLocalizations/L09_Split.lean`: two groups of variables

**Joining multi-indices**

* `PolyLoc.joinIdx` (def): the additive equivalence ℕ^M × ℕ^L ≃ ℕ^{M+L} (first block via `castAdd`, second via `natAdd`).
* `PolyLoc.join` (def): join α β := joinIdx(α,β).
* `PolyLoc.join_castAdd`: (join α β)_{castAdd i} = α_i.
* `PolyLoc.join_natAdd`: (join α β)_{natAdd j} = β_j.
* `PolyLoc.join_add`: join is additive.
* `PolyLoc.join_zero`: join 0 0 = 0.
* `PolyLoc.join_single_left`: join e_j 0 = e_{castAdd j}.
* `PolyLoc.join_single_right`: join 0 e_j = e_{natAdd j}.
* `PolyLoc.join_injective`: join α β = join α' β' ⇒ α = α' and β = β'.
* `PolyLoc.join_left_injective`: a ↦ join a 0 is injective.
* `PolyLoc.join_right_injective`: b ↦ join 0 b is injective.
* `PolyLoc.join_split`, `PolyLoc.split_join`: join and joinIdx⁻¹ are mutually inverse.
* `PolyLoc.sum_antidiagonal_join`: summing over the antidiagonal of join α β is the double sum over the antidiagonals of α and β.

**V[[x,y]] ≅ V[[x]][[y]] and V[x,y] ≅ V[x][y]**

* `PolyLoc.serSplit` (def): the linear equivalence V[[x,y]] ≃ V[[x]][[y]], P ↦ (β ↦ (α ↦ P_{join α β})).
* `PolyLoc.serSplit_apply`: that formula.
* `PolyLoc.serSplit_symm_apply`: (serSplit⁻¹ Q)_{join α β} = (Q_β)_α.
* `PolyLoc.serSplit_powBilin`: serSplit is multiplicative.
* `PolyLoc.serSplit_ofPoly`: serSplit agrees with polySplit on polynomials.
* `PolyLoc.swapIdx` (def): ℕ^{M+L} ≃ ℕ^L × ℕ^M.
* `PolyLoc.polySplit` (def): the linear equivalence V[x,y] ≃ V[x][y].
* `PolyLoc.polySplit_apply`: ((polySplit p)_β)_α = p_{join α β}.
* `PolyLoc.polySplit_symm_apply`: (polySplit⁻¹ q)_{join α β} = (q_β)_α.

**r(x) and s(y) inside K[x,y]**

* `PolyLoc.embX` (def): r ↦ r(x).
* `PolyLoc.embY` (def): s ↦ s(y).
* `PolyLoc.polyToPow_embX`: (r(x))_{join a b} = r_a if b = 0, else 0.
* `PolyLoc.polyToPow_embY`: (s(y))_{join a b} = s_b if a = 0, else 0.
* `PolyLoc.serSplit_embX`: serSplit(r(x)) = cst(r).
* `PolyLoc.serSplit_embY`: (serSplit(s(y)))_β = s_β·1.
* `PolyLoc.serSplit_prodXY`: (serSplit(r(x)s(y)))_β = s_β·r.

### `PolynomialLocalizations/L10_TwoVar.lean`: x,y with N+N variables, embedding of fractions, p(x+y)

**Abbreviations and the embedding of fractions**

* `PolyLoc.serXY` (abbrev): serSplit with M = L = N.
* `PolyLoc.polyXY` (abbrev): polySplit with M = L = N.
* `PolyLoc.embFam` (def): P ↦ ((P_β/r^n)_β)/s^n, a map V[[x,y]] → (V[[x]]_r)[[y]]_s.
* `PolyLoc.coefLin_mk_prodXY`: coefficientwise, (r(x)s(y)P)_β/r^{n+1} = s·(P_β/r^n).
* `PolyLoc.embXY` (def): V[[x,y]]_{r(x)s(y)} → (V[[x]]_r)[[y]]_s, P/(rs)^n ↦ ((P_β/r^n)_β)/s^n.
* `PolyLoc.embXY_mk`: that formula.
* `PolyLoc.embXY_injective`: r ≠ 0 and s ≠ 0 ⇒ embXY is injective.

**Taylor map and substitution on polynomials**

* `PolyLoc.taylorK` (def): p ↦ Σ_{α,β} C(α+β,β)p_{α+β} x^α y^β, a map K[x] → K[x,y].
* `PolyLoc.taylorK_one`: taylorK 1 = 1.
* `PolyLoc.taylorK_mul`: taylorK is multiplicative.
* `PolyLoc.taylorHom` (def): taylorK as a K-algebra homomorphism.
* `PolyLoc.substXY` (def): the K-algebra homomorphism x_j ↦ x_j + y_j.
* `PolyLoc.taylorHom_X`: taylorHom(x_j) = x_j + y_j.
* `PolyLoc.taylorHom_eq_subst`: taylorHom = substXY.
* `PolyLoc.polyToPow_X`: polyToPow(x_j) is the monomial series x_j.
* `PolyLoc.polyToPow_taylorK`: polyToPow(taylorK q) = serSplit⁻¹(taylor(polyToPow q)).
* `PolyLoc.substV` (def): Σ v_α x^α ↦ Σ (x+y)^α v_α, a map V[x] → V[x,y].
* `PolyLoc.coeff_subst_mono`: the coefficient of x^a y^b in (x+y)^α is C(α,b) if a+b = α, else 0.
* `PolyLoc.polySplit_substV`: polySplit(substV p) = taylorPoly p.
* `PolyLoc.expE2_ofPoly_subst`: e^{y·∂}(p/1) = p(x+y)/1, via substV.
* `PolyLoc.expE1_ofPoly_subst` (CharZero): the same for expE1.

### `PolynomialLocalizations/Duplicates.lean`

* `PolyLoc.Duplicates.registry`: 10 entries, all with relation `ownNotCompared`. For each entry: the point, the own names, the cited Mathlib counterparts, and the own lemmas listed in the `comparison` field.

  | Point | Own names | Cited Mathlib | `comparison` |
  |---|---|---|---|
  | т.1 | Loc, mk, LocRel | LocalizedModule, IsLocalizedModule | mk_eq_mk_iff, mk_eq_zero_iff |
  | т.1 | KLoc, kLocAlg | Localization.Away | kLocAlg_isComm, kLocAlg_isAssoc, kLocAlg_isUnitElem, r_mul_inv, kLoc_ofM_injective |
  | т.2 | VPolyLoc, VPowLoc, VPowGrLoc, locFam | LocalizedModule | vPolyLoc_isGraded, vPowLoc_iSupIndep, vPowLoc_isGraded_of_finite, vPowGrLoc_isGraded |
  | т.3–4 | aPolyLocAlg, aPowLocAlg, aPowGrLocAlg, vPolyLocModule, vPowLocModule, vPowGrLocModule | Localization | aPolyLoc_isGradedLieAlg, aPowLoc_jacobi, aPowGrLoc_isGradedLieAlg, vPolyLocModule_isGraded |
  | т.5 | locDer, vPolyDer, vPowDer, vPowGrDer | MvPolynomial.pderiv, Derivation | vPolyDer_comm and the three `_mem_derDeg` |
  | т.6 Е1 | expDiv, expE1, expE1Poly, expE1Gr, yOp, derPow | PowerSeries.exp | expDiv_eq_sum, expE1_ofPoly, expE1_mul, expE1_act |
  | т.6 Е2 | mchoose, taylor, taylorPoly, expE2, hasseLoc, expE2Gr | Polynomial.hasseDeriv, MvPowerSeries.invOfUnit | taylor_powBilin, expE2_ofPoly, expE2_act_ofM, expE1_eq_expE2, expE1Gr_eq_expE2Gr |
  | т.7 | serSplit, polySplit, serXY, polyXY | MvPolynomial.sumAlgEquiv | serSplit_powBilin, serSplit_ofPoly |
  | т.7 | embXY, embX, embY | none | embXY_injective |
  | т.7 | substXY, substV | Polynomial.taylor, MvPolynomial.aeval | coeff_subst_mono, polySplit_substV, expE2_ofPoly_subst, expE1_ofPoly_subst |

  Every referenced own name exists in the name list.
* `PolyLoc.Duplicates.countBy` (def): the number of registry entries with a given relation. By inspection, ownNotCompared ↦ 10 and every other relation ↦ 0.

### `Expansions/E01_Expansions.lean`: expansion in x⊥ of fractions

Setting: r ∈ K[x], with x = (x∥, x⊥), x∥ the first M variables and x⊥ the last L.

**Setting x⊥ = 0**

* `Expansions.rParFun_finite`: a ↦ r_{join a 0} has finite support.
* `Expansions.rPar` (def): r∥ := r(x∥, 0).
* `Expansions.polyToPow_rPar`: (r∥)_a = r_{join a 0}.
* `Expansions.restr` (def; explicit K M L V): P ↦ P(x∥, 0), a map V[[x]] → V[[x∥]].
* `Expansions.restr_apply`: (restr P)_a = P_{join a 0}.
* `Expansions.restr_mulPS`: restr(rP) = r∥·restr(P).
* `Expansions.restr_polyToPow`: restr(r) = r∥.
* `Expansions.restr_powBilin`: restr is multiplicative for every bilinear f.
* `Expansions.restr_taylor_perp`: restr((taylor F)_{join 0 β}) = (serSplit F)_β.
* `Expansions.mchoose_join`: C(join a b, join 0 b) = 1.
* `Expansions.mfact_join_zero`: (join 0 β)! = β!.
* `Expansions.evPar` (def): F/r^n ↦ F(x∥,0)/r∥^n, a map K[[x]]_r → K[[x∥]]_{r∥}. Defined only for V = K.
* `Expansions.evPar_mk`: that formula.
* `Expansions.evPar_mul`: evPar is multiplicative.

**ι on numerators and the actions involved**

* `Expansions.iota0` (def): V[[x]] → (V[[x∥]]_{r∥})[[x⊥]]. P is expanded in x⊥ and each coefficient is sent to coefficient/1.
* `Expansions.iota0_apply`: (iota0 P)_β = (serSplit P)_β/1.
* `Expansions.iota0_mul` (V = K): iota0 is multiplicative.
* `Expansions.iota0_act`: iota0(F·P) = iota0(F)·iota0(P).
* `Expansions.iota0_mulPS`: iota0(r·P) = iota0(r)·iota0(P).
* `Expansions.parAct` (abbrev): the action K[[x∥]]_{r∥} ↷ V[[x∥]]_{r∥}.
* `Expansions.serA` (abbrev): the induced action (K[[x∥]]_{r∥})[[x⊥]] ↷ (V[[x∥]]_{r∥})[[x⊥]].
* `Expansions.serA_K`: for V = K, serA is the series product.
* `Expansions.scalarAct_eq_mul`: for V = K, the scalar action on K[[x]]_r equals the product of aPowLocAlg (any N).

**ι(r) and its inverse**

* `Expansions.iotaR` (def): ι(r) := iota0(r).
* `Expansions.iotaR_zero`: (ι(r))_0 = r∥/1.
* `Expansions.rInv_mul_ofM`: (1/r)·(r/1) = 1 in K[[x]]_r, for any r ∈ K[x_1,…,x_N].
* `Expansions.iotaRInv` (def): ι(r)^{−1} := sinv(1, 1/r∥, ι(r)).
* `Expansions.iotaRInv_mul`, `Expansions.mul_iotaRInv`: two-sided inverse.
* `Expansions.iotaK_iterate`: serA_K(ι(r)^{−1}) = left multiplication by ι(r)^{−1}, as functions.
* `Expansions.serA_inv`: serA(ι(r)^{−1}) ∘ serA(ι(r)) = id.
* `Expansions.serA_iterate`: serA((ι(r)^{−1}·)^n A) z = serA(ι(r)^{−1})^n(serA(A) z).

**ι on fractions**

* `Expansions.iotaFam` (def): iotaFam n := serA(ι(r)^{−1})^n ∘ iota0.
* `Expansions.iota` (def): ι(P/r^n) := ι(r)^{−n}·iota0(P), a map V[[x]]_r → (V[[x∥]]_{r∥})[[x⊥]].
* `Expansions.iota_mk`: that formula.
* `Expansions.iota_ofM`: ι(P/1) = iota0(P).
* `Expansions.iota_one` (V = K): ι(1) = 1.
* `Expansions.iota_mul` (V = K): ι is multiplicative.
* `Expansions.iota_act`: ι(a·X) = ι(a)·ι(X), for any V.
* `Expansions.iotaR_pow_mul_iota` (V = K): ι(r)^n·ι(1/r^n) = 1.
* `Expansions.iota_unique` (V = K): any function φ with φ(F/1) = iota0(F) and φ((r/1)·X) = ι(r)·φ(X) equals ι.
* `Expansions.iota_target_trivial`: r∥ = 0 ⇒ V[[x∥]]_{r∥} = 0.

**Taylor formula for ι**

* `Expansions.expPerpE2` (def): β ↦ (expE2 X)_{join 0 β}, for X ∈ K[[x]]_r.
* `Expansions.expPerpE1` (def; CharZero binder): the same with expE1.
* `Expansions.expPerpE1_apply` (CharZero): expPerpE1 X β = (β!)⁻¹∂^{join 0 β}X.
* `Expansions.evPar_expE2_ofM`: evPar(expPerpE2(F/1) β) = (iota0 F)_β.
* `Expansions.iota_eq_evPar_expE2` (V = K, every characteristic): ι(X)_β = evPar((expE2 X)_{join 0 β}).
* `Expansions.iota_eq_evPar_expE1` (CharZero, V = K): the same with (β!)⁻¹∂^{join 0 β}.
* `Expansions.iota_rpow_E2` (V = K): the special case X = 1/r^n.

**Algebra helpers** ((G·)^n denotes the n-th iterate of left multiplication)

* `Expansions.act_iterate_left`: act((G·)^n X) z = (act G)^n(act X z). No hypothesis.
* `Expansions.act_iterate_right`: m commutative ⇒ act X((act G)^n z) = (act G)^n(act X z).
* `Expansions.iterate_mul_left`: m associative ⇒ ((G·)^n X)Y = (G·)^n(XY).
* `Expansions.iterate_mul_right`: m associative and commutative ⇒ X((G·)^n Y) = (G·)^n(XY).
* `Expansions.iterate_cancel`: m associative, e a unit and TG = e ⇒ (T·)^n((G·)^n z) = z.

### `Expansions/Duplicates.lean`

* `Expansions.Duplicates.registry`: 4 entries, all `ownNotCompared`:

  | Point | Own names | Cited Mathlib | `comparison` |
  |---|---|---|---|
  | r∥, ev | rPar, restr, evPar | MvPolynomial.eval₂Hom | evPar_mul |
  | а) | iota0 | MvPowerSeries | iota0_act, iota_ofM |
  | в), г) | iota, iotaR, iotaRInv | MvPowerSeries.invOfUnit | iota_mul, iota_one, iota_unique, iota_act, mul_iotaRInv, iota_target_trivial |
  | б) | expPerpE2, expPerpE1 | none | iota_eq_evPar_expE2, iota_eq_evPar_expE1, iota_rpow_E2, iotaR_pow_mul_iota |

* `Expansions.Duplicates.countBy` (def): by inspection, ownNotCompared ↦ 4 and every other relation ↦ 0.

## Coverage

* Every name in `names_bt.txt` appears in this file inside backticks, with the prefix `PersonalBasicMath.` removed.
* This was checked with a fixed-string grep for each of the 461 names; the result is below.

**Verified:** for each of the 461 lines of `names_bt.txt`, the prefix `PersonalBasicMath.` was removed and the string `` `<name>` `` (with backticks) was searched with `grep -F` in this file. Result: 461 found, 0 missing. Of these names, 405 are in `PolyLoc` and 56 in `Expansions`.

## NOTEs

1. **`Loc` compared with the standard localization** (`PolyLoc.Loc`, `PolyLoc.LocRel`, `PolyLoc.mk`, `PolyLoc.KLoc`, `PolyLoc.VPolyLoc`, `PolyLoc.VPowLoc`, `PolyLoc.kLocAlg`)
   * **The definition is correct.** The relation is exactly the localization of the K[T]-module M at the powers of T. For T = multiplication by r this is M[1/r], and for M = K[x] it is `Localization.Away r`.
   * **No universal property or Mathlib bridge.** `lift` and `liftL` are only quotient lifts. There is no uniqueness statement, no universal property, and no isomorphism to `LocalizedModule` or `Localization.Away` (the registry marks this `ownNotCompared`).
   * **Algebra structure only as `Alg`.** The product is an `Alg`, not a Mathlib `CommRing` or `Algebra`.
   * **Two parallel models of K[x]_r without a comparison lemma:**
     * `KLoc r` with `kLocAlg`;
     * `VPolyLoc K r` with `aPolyLocAlg (fieldAlg K) r`.
   * **Worth stating in the notes.** For power series, r(0) ≠ 0 makes r a unit in K[[x]], so V[[x]]_r ≅ V[[x]].

2. **Zero denominators are allowed silently** (`PolyLoc.kLoc_eq_zero_of_r_zero`, `Expansions.iota_target_trivial`, and the `…LocAlg`/`iota` statements)
   * Nothing requires r ≠ 0 or r∥ ≠ 0. For r = 0 every localization is the zero space.
   * The structural theorems then hold vacuously.
   * If r∥ = 0, ι has zero target, and `iota_eq_evPar_expE2`, `iota_mul` and `iota_unique` are trivially true.
   * If the notes assume r ≠ 0 or r∥ ≠ 0, the formalization does not state it.

3. **`PolyLoc.embXY_injective`: the hypotheses r ≠ 0 and s ≠ 0 are superfluous**
   * If r = 0 or s = 0, then embX r·embY s = 0. Multiplication by 0 is the zero map, so the domain Loc(0) is the zero space and injectivity is trivial.
   * Related: embXY is an embedding but not surjective (coefficients may need unbounded powers of r). This agrees with the registry's "влагане".
   * No compatibility of embXY with products, derivatives or ι is stated.

4. **Unused `[AddCommGroup Γ]`** in `PolyLoc.vPolyLoc_isGraded`, `PolyLoc.vPowGrLoc_isGraded`, `PolyLoc.vPowLoc_iSupIndep` and `PolyLoc.vPowLoc_isGraded_of_finite`
   * The binder is printed without a name, so it does not occur in the statement.
   * Nothing involved needs a group structure on Γ; compare `locFam_isGraded`, which has only `DecidableEq Γ`.
   * It probably comes from a section `variable`. It needlessly restricts the index set.

5. **`PolyLoc.yOp_iterate_cst_eq_zero`: two hypotheses are unnecessary**
   * The statement holds for arbitrary, non-commuting D_j and in every characteristic, because y·D raises the y-degree by exactly 1.
   * So both the `Commute` hypothesis and `[CharZero K]` can be dropped.

6. **`CharZero` guards on the E1 definitions, and `expDiv` in characteristic p**
   * **Guards that are not used.** `PolyLoc.expE1`, `PolyLoc.expE1Ser`, `PolyLoc.expE1PolyFun`, `PolyLoc.expE1Poly`, `PolyLoc.expE1Gr`, `PolyLoc.expE1SerGr` and `Expansions.expPerpE1` take `[CharZero K]`. It is used neither in their types nor in their bodies, so it is a pure guard; an unused-argument linter would flag it.
   * **`expDiv` is defined in every characteristic.** `PolyLoc.expDiv`, `PolyLoc.expDiv_apply` and `PolyLoc.derPow` have no guard. `expDiv` uses (β! : K)⁻¹, which equals 0 when p | β!. In characteristic p it is therefore silently not Σ y^β D^β/β!. This should be documented.
   * **In theorems, `CharZero` is a real hypothesis.** In `hasseLoc_eq`, `expDiv_eq_single`, `expDiv_eq_sum`, `expDiv_leib` and `yOp_iterate_cst_self`, the unnamed `CharZero` is genuinely needed and is fine.

7. **E2 and Hasse derivatives on fractions** (`PolyLoc.expE2`, `PolyLoc.expGen`, `PolyLoc.hasseLoc`, `PolyLoc.expE2_act_ofM`, `PolyLoc.expGen_act_ofM`, `PolyLoc.expE2Gr`)
   * **The definition is correct and characteristic-free:** e^{y·∂}(P/r^n) := P(x+y)·r(x+y)^{−n}, with Hasse coefficients C(α+β,β). Its links to the other notions:
     * in characteristic 0, `expE1_eq_expE2` and `hasseLoc_eq`;
     * on series, `expE1Ser_eq_taylor`;
     * on polynomials, `expE2_ofPoly_subst` and `taylorHom_eq_subst`.
   * **What is proved in every characteristic:**
     * values on numerators;
     * multiplicativity only for factors F/1 with F ∈ K[[x]];
     * uniqueness.
   * **What is missing:** general multiplicativity on K[[x]]_r, the Leibniz rule for `hasseLoc`, the composition rule D^{(β)}D^{(γ)} = C(β+γ,β)D^{(β+γ)}, and D^{(e_j)} = ∂_j.
   * **E2 exists only for scalar coefficients.** It is defined only for a K-space V. There is no analogue of `expE1_mul` or `expE1_act` for E2, so in characteristic p no multiplicativity is available for algebra-valued fractions.

8. **The expansion map ι** (`Expansions.iota`, `Expansions.iota_eq_evPar_expE2`, `Expansions.iota_eq_evPar_expE1`, `Expansions.iota_mul`, `Expansions.iota_one`, `Expansions.iota_unique`, `Expansions.iotaR_pow_mul_iota`, `Expansions.evPar`)
   * **The definition is the standard one:** ι(P/r^n) = ι(r)^{−n}·(P expanded in x⊥), where ι(r) is invertible because (ι(r))_0 = r∥/1.
   * **(a) Results only for V = K.** The Taylor formula, multiplicativity, ι(1) = 1 and uniqueness are proved only for V = K. For general V only `iota_act`, `iota_mk` and `iota_ofM` exist. `evPar` exists only for V = K, so a V-valued Taylor formula cannot even be stated.
   * **(b) No injectivity.** There is no injectivity statement for r∥ ≠ 0, although it is true.
   * **(c) No algebra-valued version** of ι.
   * **(d) Check against the notes.** The Hasse derivative is taken in K[[x]]_r and x⊥ is set to 0 afterwards. This matches the registry's "…|_{z⊥=0}".

9. **The isomorphisms V[x][y] ≅ V[x,y] and V[[x]][[y]] ≅ V[[x,y]]** (`PolyLoc.serSplit`, `PolyLoc.polySplit`, `PolyLoc.serXY`, `PolyLoc.polyXY`)
   * **Only linear equivalences.**
   * **Multiplicativity only for series.** It is proved for series (`serSplit_powBilin`) but not for polynomials.
   * **The cited counterpart is stronger.** The registry cites `MvPolynomial.sumAlgEquiv`, an algebra isomorphism, which is stronger than what is formalized.
   * **Index convention to check against the notes:** y (respectively x⊥) is the last block (`natAdd`).

10. **Naming problems**
    * `Expansions.iotaK_iterate` contains no iterate.
    * `PolyLoc.kPow_isAssoc`, `PolyLoc.kPow_isComm` and `PolyLoc.kPow_isUnitElem` concern K[[x]]_r, not K[[x]].
    * `Expansions.rInv_mul_ofM` and `Expansions.scalarAct_eq_mul` are PolyLoc facts placed in the Expansions namespace.
    * In `PolyLoc.expDiv_eq_single`, "single" means the single term k = |β|, not `Finsupp.single`.
    * `PolyLoc.taylor` clashes with Mathlib's `Polynomial.taylor`, which has a different shape.
    * `PolyLoc.aPowLoc_anticomm` and `PolyLoc.aPowLoc_antisymm` have the same conclusion.
    * `PolyLoc.mk_pow`, `PolyLoc.mk_pow'` and `PolyLoc.mk_eq_shift` state one identity three times.

11. **Duplicate definitions**
    * `PolyLoc.coefMap` and `PolyLoc.coefLin` have identical bodies.
    * `PolyLoc.cst` x equals `ofPoly(single 0 x)`. `PolyLoc.spow` and `PolyLoc.geomS` use the latter, while `PolyLoc.sinv` uses `cst`.
    * No lemma relates either pair.

12. **Redundant special cases**
    * `Expansions.iota_rpow_E2` and `Expansions.evPar_expE2_ofM` are special cases of `iota_eq_evPar_expE2`.
    * `PolyLoc.expE1_ofPoly`/`PolyLoc.expE1_ofPoly_subst` and `PolyLoc.expE2_ofPoly`/`PolyLoc.expE2_ofPoly_subst` are pairs with the same left side and equivalent right sides.
    * The registry lists `iota_rpow_E2` as a main result.

13. **One-sided inverses** (`PolyLoc.geomS_mul`, `PolyLoc.sinv_mul`, `PolyLoc.sinv`)
    * `geomS_mul` gives only geomS(U)·(1−U) = 1. It is notable that no associativity is needed.
    * `sinv_mul` gives only a left inverse, under c·T_0 = e.
    * Two-sided inverses are proved only in the commutative scalar cases (`PolyLoc.mul_rTaylorInv`, `Expansions.mul_iotaRInv`).
    * `geomS` truncates the sum at k ≤ |β|.

14. **Stronger hypotheses inherited from dependencies** (`PolyLoc.aPowGrLocAlg`, `PolyLoc.vPowGrLocModule`, `PolyLoc.vPowGrDer_act`, `PolyLoc.expE1Gr_act`, `PolyLoc.vPowLocModule_act_mem`)
    * These require `IsGradedAlg` or `IsGradedAlgModule`, and the latter includes associativity and a unit.
    * Closure of the graded series only needs `mul_mem` and `act_mem`.

15. **Finiteness for gradings of 𝒜[[x]]_r, and `locFam`** (`PolyLoc.aPowLoc_isGradedAlg_of_finite` and its relatives, `PolyLoc.vPowLoc_isGraded_of_finite`, `PolyLoc.vPowLocModule_isGraded_of_finite`, `PolyLoc.locFam`, `PolyLoc.mem_locFam`)
    * **The finiteness hypothesis is necessary** for the spanning part.
    * **Independence and closure correctly come without finiteness.**
    * **Three variants to match against the notes' "(I), (II), (III)":** polynomials; finitely supported gradings; V[[x]]^gr.
    * **`locFam` is a span.** It equals the set {m/T^n : m ∈ Mg γ} only under `Preserves`.

16. **Derivation statements that do not depend on the grading** (`PolyLoc.aPolyDer_mem_derDeg`, `PolyLoc.aPowDer_mem_derDeg`, `PolyLoc.locDer_mem_derDeg`)
    * These have no `IsGraded` hypothesis.
    * Since the degree is 0, sgn = 1 and `par` is irrelevant.
    * Only even derivations of degree 0 occur.

17. **The registries use the `comparison` field differently** (`PolyLoc.Duplicates.registry`, `Expansions.Duplicates.registry`, `PolyLoc.Duplicates.countBy`, `Expansions.Duplicates.countBy`)
    * In the AdvLinAlg registry, `comparison` holds bridge theorems to Mathlib, and `ownNotCompared` entries have an empty list.
    * Here every entry is `ownNotCompared`, yet `comparison` lists internal lemmas.
    * Some cited counterparts are loose: `MvPowerSeries.invOfUnit`, `PowerSeries.exp`, and `Polynomial.taylor` for the multivariate `substXY`.
    * The only formal bridge to Mathlib is `PolyLoc.asMv` with `PolyLoc.mulPS_field_eq`.
