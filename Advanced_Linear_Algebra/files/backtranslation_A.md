# Back-translation A — files S01–S08

Independent reading of the Lean statements in `BT_A_input.txt` (PART 1 statements, PART 2 definition bodies), with Mathlib names looked up in the Mathlib source. The prefix `PersonalBasicMath.AdvLinAlg.` is omitted.

General conventions used below (they hold in every item unless the item says otherwise):
- "K is a field" translates `[Field K]`. No characteristic assumption is made unless `[Invertible 2]` occurs.
- "V is a K-vector space" translates `[AddCommGroup V] [Module K V]`. No finite-dimensionality is assumed unless `[FiniteDimensional K V]` occurs, or a basis indexed by a finite type (`[Fintype ι]`) occurs (which forces V to be finite-dimensional).
- `Fin n` is the set {0, 1, …, n−1}; `⊕` between index types is the disjoint union.
- `V*` = `Module.Dual K V` = Hom_K(V, K), the algebraic dual (all linear functionals, no topology).
- `[DecidableEq ι]` is a technical hypothesis with no mathematical content (always satisfiable classically).
- Mathlib's `LinearMap.BilinForm K V` is by definition `V →ₗ[K] V →ₗ[K] K` = Hom(V, V*); for such g, `g v w` is written g(v, w) below, and g is also a linear map V → V*.

---

## S01

- **vectorSpace_axioms** — theorem. Let K be a field and V a K-vector space. Then (i) a·(u+v) = a·u + a·v for all a ∈ K, u, v ∈ V; (ii) (a+b)·v = a·v + b·v for all a, b ∈ K, v ∈ V; (iii) (ab)·v = a·(b·v) for all a, b ∈ K, v ∈ V; (iv) 1·v = v for all v ∈ V.
  NOTE: This only reads off four of the fields of Mathlib's `Module` structure; the abelian-group axioms for V are presupposed (V is given as an `AddCommGroup`) and are not listed.

- **vectorSpaceOfAxioms** — definition. Let K be a field, V an abelian group, and let a scalar multiplication K × V → V, (a, v) ↦ a·v, be given (an arbitrary map, `SMul K V`). If it satisfies (i)–(iv) of `vectorSpace_axioms` (with 1 the unit of K), then this produces a K-vector-space structure (`Module K V`) on V with that scalar multiplication. The two further Mathlib axioms a·0 = 0 and 0·v = 0 are derived inside the body from (i) and (ii) respectively.

- **subspaceOfCriterion** — definition. Let K be a field, V a K-vector space, and L ⊆ V a subset such that 0 ∈ L and α₁l₁ + α₂l₂ ∈ L for all α₁, α₂ ∈ K and all l₁, l₂ ∈ L. Then this is the linear subspace of V whose underlying set is L.
  NOTE: The criterion is phrased with "0 ∈ L" rather than "L ≠ ∅" (equivalent in the presence of the closure condition).

- **mem_subspaceOfCriterion** — theorem. Under the hypotheses of `subspaceOfCriterion`, for every v ∈ V: v lies in the subspace `subspaceOfCriterion L h0 h` iff v ∈ L.

- **Submodule.criterion** — theorem. Let K be a field, V a K-vector space and L a linear subspace of V. Then 0 ∈ L, and α₁l₁ + α₂l₂ ∈ L for all α₁, α₂ ∈ K and l₁, l₂ ∈ L.

- **linearMapOfCriterion** — definition. Let K be a field, V, W K-vector spaces and A : V → W a function with A(α₁v₁ + α₂v₂) = α₁A(v₁) + α₂A(v₂) for all α₁, α₂ ∈ K, v₁, v₂ ∈ V. Then this is the K-linear map V → W whose underlying function is A.

- **linearMapOfCriterion_apply** — theorem. Under the same hypotheses, the linear map `linearMapOfCriterion A h` sends each v ∈ V to A(v).

- **LinearMap.criterion** — theorem. Let K be a field, V, W K-vector spaces and A : V → W K-linear. Then A(α₁v₁ + α₂v₂) = α₁A(v₁) + α₂A(v₂) for all α₁, α₂ ∈ K, v₁, v₂ ∈ V.

## S02

- **funSpace_add_apply** — theorem. Let S be any set and V any abelian group. For all functions f, g : S → V and all s ∈ S, (f + g)(s) = f(s) + g(s).
  NOTE: No field or vector-space hypothesis; this is the (definitional) pointwise addition on V^S recorded as a lemma.

- **funSpace_smul_apply** — theorem. Let K be a field, S any set, V a K-vector space. For a ∈ K, f : S → V, s ∈ S: (a·f)(s) = a·f(s).

- **finSupp** — definition. Let K be a field, S a set and V a K-vector space. `finSupp K S V` is the linear subspace of the vector space V^S (all functions S → V, pointwise operations) consisting of those f whose support {s ∈ S : f(s) ≠ 0} is a finite set.

- **support_eq_preimage** — theorem. For any set S, any abelian group V and any f : S → V: support(f) = f⁻¹(V ∖ {0}).

- **mem_finSupp** — theorem. Let K be a field, S a set, V a K-vector space, f : S → V. Then f ∈ `finSupp K S V` iff f⁻¹(V ∖ {0}) is finite.

- **finSuppEquiv** — definition. Let K be a field, S a set, V a K-vector space. A K-linear isomorphism between the subspace `finSupp K S V` and Mathlib's type `S →₀ V` of finitely supported functions S → V; on underlying functions it is the identity.

- **homSubmodule** — definition. Let K be a field and L, V K-vector spaces. `homSubmodule K L V` is the linear subspace of V^L (all functions L → V) consisting of the K-linear functions (Mathlib `IsLinearMap`: additive and K-homogeneous).

- **homSubmoduleEquiv** — definition. Let K be a field, L, V K-vector spaces. A K-linear isomorphism `homSubmodule K L V` ≅ Hom_K(L, V) (Mathlib's `L →ₗ[K] V`); identity on underlying functions.

- **hom_le_finSupp_of_finite** — theorem. Let K be a field, L, V K-vector spaces, and assume that the set L is finite (Lean `[Finite L]`: L has finitely many elements). Then `homSubmodule K L V` ⊆ `finSupp K L V`, i.e. every linear map L → V has finite support.
  NOTE: `Finite L` is finiteness of the underlying set of L, not finite-dimensionality. Under it every function on L has finite support, so the statement is trivial; over an infinite field the hypothesis forces L = {0}.

- **not_hom_le_finSupp_rat** — theorem. It is not true that `homSubmodule ℚ ℚ ℚ` ⊆ `finSupp ℚ ℚ ℚ`; i.e. some ℚ-linear map ℚ → ℚ has infinite support.
  NOTE: A single concrete counterexample (K = L = V = ℚ), not a general statement about infinite L.

- **dualSpace** — definition (abbreviation). For a field K and K-vector space V, `dualSpace K V` is Mathlib's `Module.Dual K V` = Hom_K(V, K), the algebraic dual space.

- **IsBilinear** — definition. Let K be a field and L₁, L₂, V K-vector spaces. A function B : L₁ × L₂ → V is bilinear iff for every l₂ ∈ L₂ the map l₁ ↦ B(l₁, l₂) is K-linear and for every l₁ ∈ L₁ the map l₂ ↦ B(l₁, l₂) is K-linear.

- **biLin** — definition. Let K be a field and L₁, L₂, V K-vector spaces. `biLin K L₁ L₂ V` is the linear subspace of V^{L₁×L₂} (all functions L₁ × L₂ → V) consisting of the bilinear functions.

- **biLinEquiv** — definition. Same hypotheses. A K-linear isomorphism `biLin K L₁ L₂ V` ≅ Hom_K(L₁, Hom_K(L₂, V)), B ↦ (x ↦ (y ↦ B(x, y))), with inverse f ↦ ((x, y) ↦ f(x)(y)).

## S03

- **basisEquivIso** — definition. Let K be a field, V a K-vector space and S a set. A bijection (plain `Equiv`, not linear) between the set of bases of V indexed by S and the set of K-linear isomorphisms V ≅ K^{(S)} (`S →₀ K`, finitely supported functions S → K). It sends a basis b to its coordinate isomorphism `b.repr`; the inverse is Mathlib's `Basis.ofRepr`.
  NOTE: In Mathlib a basis is by definition a structure wrapping exactly such an isomorphism (`repr`), so this bijection is definitional (both inverse laws are `rfl`).

- **basisEquivIso'** — definition. Same hypotheses. A bijection between bases of V indexed by S and K-linear isomorphisms V ≅ `finSupp K S K` (finitely supported functions S → K as a subspace of K^S); obtained from `basisEquivIso` by composing with `finSuppEquiv`.

- **basis_repr_self** — theorem. Let K be a field, V a K-vector space, b a basis of V indexed by a set S, and s ∈ S. The coordinate vector of b(s) is δ_s (Mathlib `Finsupp.single s 1`: value 1 at s, 0 elsewhere).

- **card_basis_eq** — theorem. Let K be a field, V a K-vector space, b a basis of V indexed by ι and b′ a basis of V indexed by ι′. Then |ι| = |ι′| as cardinal numbers (both lifted to a common universe).
  NOTE: `Cardinal.lift` is only universe bookkeeping; mathematically |ι| = |ι′|. No finite-dimensionality: infinite cardinals are included.

- **card_basis_eq_rank** — theorem. Let K be a field, V a K-vector space and b a basis of V indexed by ι, where ι lives in the same universe as V. Then |ι| = rank_K V (Mathlib `Module.rank`, dimension as a cardinal).
  NOTE: ι is required to be in the same universe as V (harmless restriction).

- **exists_hamelBasis** — theorem. Let K be a field and V a K-vector space. There exist a subset ι ⊆ V and a basis of V indexed by the elements of ι.
  NOTE: The basis is only *indexed* by the subset ι; it is not required that the basis vector with index x ∈ ι is x itself. Literally the statement is "V has a basis whose index set is a subset of V", weaker in form than "some subset of V is a basis" (it is however equivalent to the existence of a basis). This is the same idiom Mathlib uses in the definition of `LinearMap.trace`.

- **polynomial_hamelBasis** — theorem. For every n ∈ ℕ, the n-th vector of Mathlib's monomial basis `Polynomial.basisMonomials ℝ` of ℝ[X] equals the monomial 1·Xⁿ.
  NOTE: Only over ℝ. That the monomials form a basis is built into the type of `basisMonomials`; the theorem itself only identifies its n-th vector.

- **polyEquivFinsupp** — definition. The ℝ-linear isomorphism ℝ[X] ≅ ℝ^{(ℕ)} (`ℕ →₀ ℝ`) sending a polynomial to its finitely supported coefficient sequence; it is the coordinate isomorphism of the monomial basis.
  NOTE: Only over ℝ (the construction works over any field).

- **powerSeriesEquivFun** — definition. The ℝ-linear isomorphism ℝ[[X]] ≅ ℝ^ℕ (all real sequences), f ↦ (n ↦ coefficient of Xⁿ in f); the inverse sends a sequence a to the power series Σ aₙXⁿ.

- **funEquivDualPoly** — definition. An ℝ-linear isomorphism ℝ^ℕ ≅ (ℝ[X])*, a ↦ (p ↦ Σₙ aₙ·pₙ), where pₙ is the n-th coefficient of p (a finite sum). It is Mathlib's `Finsupp.llift` (ℝ^ℕ ≅ Hom(ℝ^{(ℕ)}, ℝ)) followed by the dual of `polyEquivFinsupp`.

- **powerSeriesEquivDualPoly** — definition. The ℝ-linear isomorphism ℝ[[X]] ≅ (ℝ[X])* obtained by composing `powerSeriesEquivFun` and `funEquivDualPoly`; explicitly f ↦ (p ↦ Σₙ fₙ·pₙ).

- **powerSeries_exists_hamelBasis** — theorem. There exist a subset ι ⊆ ℝ[[X]] and an ℝ-basis of ℝ[[X]] indexed by the elements of ι.
  NOTE: Same caveat as `exists_hamelBasis` (indexed by a subset, not necessarily equal to it); it is a special case of `exists_hamelBasis`.

- **mat** — definition (abbreviation). Let K be a field, V, W K-vector spaces, ι, κ finite index sets (ι with decidable equality), e a basis of V indexed by ι, f a basis of W indexed by κ, and A : V → W linear. `mat e f A` is the κ × ι matrix of A with respect to (e, f), namely Mathlib's `LinearMap.toMatrix e f A`: its (ν, μ) entry is the ν-th f-coordinate of A(e_μ) (rows ↔ basis of the target, columns ↔ basis of the source).

- **mat_apply** — theorem. Same hypotheses; for ν ∈ κ, μ ∈ ι: `mat e f A` (ν, μ) = (f-coordinate vector of A(e_μ))_ν.

- **apply_basis_eq_sum** — theorem. Same hypotheses; for μ ∈ ι: A(e_μ) = Σ_{ν∈κ} `mat e f A`(ν, μ) · f_ν.

- **coord_apply** — theorem. Same hypotheses; for v ∈ V and ν ∈ κ: (f-coordinates of A v)_ν = Σ_{μ∈ι} `mat e f A`(ν, μ) · (e-coordinates of v)_μ.

- **dualBasis_apply_basis** — theorem. Let K be a field, V a K-vector space, ι a finite index set with decidable equality, e a basis of V indexed by ι and e* the dual basis of V*. For μ, ν ∈ ι: e*_μ(e_ν) = 1 if ν = μ, and 0 otherwise.

- **mat_eq_dualBasis** — theorem. Hypotheses of `mat`, plus decidable equality on κ. For ν ∈ κ, μ ∈ ι: `mat e f A`(ν, μ) = f*_ν(A(e_μ)), where f* is the dual basis of f.

- **coord_linearIndependent** — theorem. Let K be a field, V a K-vector space and e a basis of V indexed by an arbitrary (possibly infinite) set ι. The family of coordinate functionals (e.coord i)_{i∈ι} in V* (e.coord i (v) = i-th e-coordinate of v) is linearly independent.

- **coord_not_spanning** — theorem. Let K be a field, V a K-vector space, ι an infinite set and e a basis of V indexed by ι. Then the linear span of {e.coord i : i ∈ ι} is not all of V*.

## S04

- **conj** — definition (abbreviation). Let K be a field, V, W K-vector spaces and A : V → W linear. `conj A` : W* → V* is Mathlib's dual map `A.dualMap`, ψ ↦ ψ ∘ A (a K-linear map).

- **conj_apply** — theorem. Same hypotheses; for ψ ∈ W*, v ∈ V: (conj A)(ψ)(v) = ψ(A v).

- **conj_comp** — theorem. Let K be a field, U, V, W K-vector spaces, A : V → W and B : U → V linear. Then conj(A ∘ B) = conj B ∘ conj A.

- **conj_symm** — theorem. Let K be a field, V, W K-vector spaces and A : V ≅ W a linear isomorphism. Then conj(A⁻¹) = (A.dualMap)⁻¹ as linear maps V* → W*, where `A.dualMap` : W* ≅ V* is the dual isomorphism.

- **mat_conj** — theorem. Let K be a field, V, W K-vector spaces, ι, κ finite with decidable equality, e a basis of V indexed by ι, f a basis of W indexed by κ, A : V → W linear. Then for μ ∈ ι, ν ∈ κ: the (μ, ν) entry of the matrix of conj A with respect to (f*, e*) (source W* with basis f*, target V* with basis e*) equals the (ν, μ) entry of the matrix of A with respect to (e, f). I.e. the matrix of A* is the transpose of the matrix of A.
  NOTE: Stated with Mathlib's `LinearMap.toMatrix` directly, not via `mat`.

- **jV** — definition (abbreviation). Let K be a field and V a K-vector space. `jV K V` : V → V** is Mathlib's `Module.Dual.eval`, v ↦ (ψ ↦ ψ(v)) (K-linear).

- **jV_apply** — theorem. For v ∈ V, ψ ∈ V*: jV(v)(ψ) = ψ(v).

- **jV_injective** — theorem. For every field K and every K-vector space V (no finite-dimensionality), jV : V → V** is injective.

- **jV_basis** — theorem. Let K be a field, V a K-vector space, ι a finite set with decidable equality, e a basis of V indexed by ι. For μ ∈ ι: jV(e_μ) = (e*)*_μ, the μ-th vector of the dual basis of the dual basis e*.

- **jVEquiv** — definition (abbreviation). Let K be a field and V a finite-dimensional K-vector space. The K-linear isomorphism V ≅ V** given by Mathlib's `Module.evalEquiv`.

- **jVEquiv_apply** — theorem. For K a field, V finite-dimensional, v ∈ V: jVEquiv(v) = jV(v).

- **jV_natural** — theorem. Let K be a field, V, W K-vector spaces (any dimension), A : V → W linear. Then conj(conj A) ∘ jV_V = jV_W ∘ A, i.e. A** ∘ j_V = j_W ∘ A.

- **doubleDualFunctor** — definition. For a field F: the functor from the category `ModuleCat F` of F-vector spaces to itself sending X ↦ X** and a linear map f ↦ f** (= dual map of the dual map).
  NOTE: The universe level of `ModuleCat` is not shown in the `#check` (the body writes `ModuleCat.{u} F`); mathematically: the category of all F-vector spaces in a fixed universe.

- **jNatTrans** — definition. For a field F: a natural transformation from the identity functor of `ModuleCat F` to `doubleDualFunctor F`, whose component at X is the evaluation map X → X** (`Dual.eval`).
  NOTE: Only a natural transformation; no claim that it is an isomorphism (infinite-dimensional objects are included).

## S05

- **trB** — definition. Let K be a field, V a K-vector space, ι a finite set with decidable equality, e a basis of V indexed by ι, and A an endomorphism of V. trB e A := Σ_{μ∈ι} e*_μ(A(e_μ)) ∈ K.
  NOTE: The existence of the finite basis e makes V finite-dimensional; no separate hypothesis.

- **trB_eq_matrix_trace** — theorem. Same hypotheses: trB e A = trace of the matrix of A with respect to (e, e).

- **trB_eq_trace** — theorem. Same hypotheses: trB e A = `LinearMap.trace K V A` (Mathlib's basis-free trace).
  NOTE: Mathlib's `LinearMap.trace` is defined for every module (as 0 when no finite basis exists); here a finite basis exists, so it is the usual trace.

- **trB_indep** — theorem. Let K be a field, V a K-vector space, e a basis indexed by a finite set ι and e′ a basis indexed by a finite set ι′ (both with decidable equality), A an endomorphism of V. Then trB e A = trB e′ A.

- **tr** — definition. Let K be a field and V a finite-dimensional K-vector space. For an endomorphism A of V: tr A := trB (Module.finBasis K V) A, where `Module.finBasis K V` is a basis of V indexed by Fin(dim V) = {0, …, dim V − 1} picked by Mathlib using choice.
  NOTE: Depends on a hidden choice of basis; independence of the choice is `tr_eq_trB`.

- **tr_eq_trB** — theorem. Let K be a field, V finite-dimensional, e any basis of V indexed by a finite set ι with decidable equality, A an endomorphism. Then tr A = trB e A.

- **tr_eq_trace** — theorem. K a field, V finite-dimensional, A an endomorphism: tr A = `LinearMap.trace K V A`.

- **tr_mul_comm** — theorem. K a field, V finite-dimensional, A, B endomorphisms of V: tr(A B) = tr(B A), where A B = A ∘ B.

- **tr_one** — theorem. K a field, V finite-dimensional: tr(id_V) = dim_K V, the natural number dim_K V (`Module.finrank`) cast into K.
  NOTE: Cast ℕ → K; in characteristic p this is dim V mod p (possibly 0).

- **tr_comp_comm_of_hom** — theorem. K a field, V, W finite-dimensional K-vector spaces, A : V → W and B : W → V linear. Then tr(A ∘ B) = tr(B ∘ A), the left side a trace of an endomorphism of W, the right side of V.

## S06

- **quotientRel_iff** — theorem. Let K be a field, V a K-vector space, L a subspace, v₁, v₂ ∈ V. Then v₁, v₂ are related by Mathlib's quotient relation `L.quotientRel` iff v₁ − v₂ ∈ L.

- **rel_equivalence** — theorem. Let K be a field, V a K-vector space, L a subspace. The relation v₁ ~ v₂ :⟺ v₁ − v₂ ∈ L is an equivalence relation on V.

- **mk_eq_mk_iff** — theorem. Same; [v₁] = [v₂] in V/L iff v₁ − v₂ ∈ L.

- **class_eq** — theorem. Same; for v ∈ V: {v₁ ∈ V : [v₁] = [v]} = {v₁ : ∃ l ∈ L, v₁ = v + l} (= v + L).

- **lincomb_wellDefined** — theorem. Same; if v₁ − v₁′ ∈ L and v₂ − v₂′ ∈ L, then for all α₁, α₂ ∈ K: (α₁v₁ + α₂v₂) − (α₁v₁′ + α₂v₂′) ∈ L.

- **mk_lincomb** — theorem. Same; in V/L: α₁[v₁] + α₂[v₂] = [α₁v₁ + α₂v₂] for all α₁, α₂ ∈ K, v₁, v₂ ∈ V.

- **mkQ_surjective'** — theorem. The canonical projection π : V → V/L is surjective.

- **mkQ_comp_subtype** — theorem. π ∘ ι_L = 0, where ι_L : L → V is the inclusion.

- **epiEquiv** — definition. Let K be a field, V, W K-vector spaces, L a subspace of V, A : V → W a surjective linear map with ker A = L. Then `epiEquiv L A hA hL` is the K-linear isomorphism V/L ≅ W induced by A ([v] ↦ A v), built as V/L ≅ V/ker A (equal subspaces) followed by Mathlib's first isomorphism theorem `quotKerEquivOfSurjective`.

- **epiEquiv_comp** — theorem. Same hypotheses: epiEquiv ∘ π = A.

- **epiEquiv_unique** — theorem. Same hypotheses; if Ã : V/L ≅ W is a linear isomorphism with Ã ∘ π = A, then Ã = epiEquiv L A hA hL.
  NOTE: Uniqueness is asserted only among linear isomorphisms (uniqueness among all linear maps is the content of `quotient_universal`).

- **quotient_universal** — theorem. Let K be a field, V, H K-vector spaces, L a subspace of V, B : V → H linear with L ⊆ ker B. Then there is exactly one linear map B′ : V/L → H with B′ ∘ π = B.

- **annihilator** — definition (abbreviation). Let K be a field, V a K-vector space, L a subspace. `annihilator L` is Mathlib's `L.dualAnnihilator`, the subspace {φ ∈ V* : φ(l) = 0 for all l ∈ L} of V*.

- **mem_annihilator** — theorem. For φ ∈ V*: φ ∈ annihilator L iff φ(l) = 0 for all l ∈ L.

- **dualQuotEquiv** — definition. Let K be a field, V a K-vector space, L a subspace. A K-linear isomorphism (V/L)* ≅ annihilator L (Mathlib's `dualQuotEquivDualAnnihilator`). No finite-dimensionality assumed.

- **dualQuotEquiv_eq** — theorem. Same; for φ ∈ (V/L)*, the image of φ under `dualQuotEquiv L`, regarded as an element of V*, equals φ ∘ π (= π*(φ)).

## S07

- **prod_lincomb** — theorem. Let K be a field, L, W K-vector spaces, α₁, α₂ ∈ K, x = (x₁, x₂), y = (y₁, y₂) ∈ L × W. Then α₁x + α₂y = (α₁x₁ + α₂y₁, α₁x₂ + α₂y₂).

- **mem_sup_iff** — theorem. Let K be a field, V a K-vector space, L′, W′ subspaces, v ∈ V. Then v ∈ L′ + W′ (lattice join `⊔`) iff there are l ∈ L′ and w ∈ W′ with l + w = v.

- **internalDirectSum** — definition. Let K be a field, V a K-vector space, L′, W′ subspaces with L′ ∩ W′ = {0} and L′ + W′ = V. A K-linear isomorphism L′ × W′ ≅ V (Mathlib `Submodule.prodEquivOfIsCompl`).

- **internalDirectSum_apply** — theorem. Same hypotheses; the isomorphism sends (l, w) to l + w.

- **prod_universal** — theorem. Let K be a field, L, W, H K-vector spaces, A : H → L and B : H → W linear. There is exactly one linear C : H → L × W with pr₁ ∘ C = A and pr₂ ∘ C = B.

- **coprod_universal** — theorem. Let K be a field, L, W, H K-vector spaces, A : L → H and B : W → H linear. There is exactly one linear C : L × W → H with C ∘ in₁ = A and C ∘ in₂ = B, where in₁(l) = (l, 0), in₂(w) = (0, w).

- **coprod_apply'** — theorem. Same; Mathlib's `A.coprod B` : L × W → H satisfies (A.coprod B)(l, w) = A l + B w.

- **inl_fst_add_inr_snd** — theorem. Let K be a field, L, W K-vector spaces. On L × W: in₁ ∘ pr₁ + in₂ ∘ pr₂ = id.

- **pi_universal** — theorem. Let K be a field, H a K-vector space, ι an arbitrary (possibly infinite) index set, (V_a)_{a∈ι} a family of K-vector spaces and A_a : H → V_a linear maps. There is exactly one linear C : H → Π_{a∈ι} V_a (full Cartesian product) with pr_a ∘ C = A_a for all a.

- **directSum_universal** — theorem. Let K be a field, H a K-vector space, ι an index set with decidable equality, (V_a)_{a∈ι} a family of K-vector spaces and A_a : V_a → H linear maps. There is exactly one linear C : ⊕_{a∈ι} V_a → H with C ∘ ι_a = A_a for all a, where ⊕ is Mathlib's `DirectSum` (finitely supported elements of the product) and ι_a = `DirectSum.lof K ι V a` is the canonical inclusion.

- **finSuppEquivDirectSum** — definition. Let K be a field, V a K-vector space, S a set with decidable equality. A K-linear isomorphism `finSupp K S V` ≅ ⊕_{s∈S} V (direct sum of the constant family V), built as `finSuppEquiv` followed by Mathlib's `finsuppLequivDFinsupp`.

## S08

- **scalarProductEquiv** — definition. Let K be a field and V a K-vector space. A K-linear isomorphism `biLin K V V K` (bilinear functions V × V → K) ≅ `LinearMap.BilinForm K V` (= Hom(V, Hom(V, K))); defined as `biLinEquiv K V V K`.
  NOTE: Despite the name, no symmetry or positivity is involved; all bilinear forms. `scalarProductEquiv`, `biLinEquivHomDual` and `hat` are literally the same map `biLinEquiv K V V K` (BilinForm K V is by definition V →ₗ V →ₗ K = Hom(V, V*)).

- **isSymm_iff'** — theorem. Let K be a field, V a K-vector space, g a bilinear form on V. Then g is symmetric (Mathlib `IsSymm`) iff g(v₁, v₂) = g(v₂, v₁) for all v₁, v₂ ∈ V.

- **IsAntisymm** — definition. Let K be a field, V a K-vector space. A bilinear form g on V is called antisymmetric iff g(v₁, v₂) = −g(v₂, v₁) for all v₁, v₂ ∈ V.
  NOTE: This is skew-symmetry, not alternation (g(v, v) = 0). In characteristic 2 it coincides with symmetry; it implies alternation only when 2 is invertible.

- **nondegenerate_iff** — theorem. Let K be a field, V a K-vector space, g a bilinear form on V. Then g is nondegenerate (Mathlib: left- and right-separating) iff (for every v₁ ≠ 0 there is v₂ with g(v₁, v₂) ≠ 0) and (for every v₂ ≠ 0 there is v₁ with g(v₁, v₂) ≠ 0).
  NOTE: Two-sided nondegeneracy; no finite-dimensionality.

- **hat** — definition. Let K be a field, V a K-vector space, g ∈ `biLin K V V K`. `hat g` : V → V* is the linear map v ↦ (v′ ↦ g(v, v′)) (this is `biLinEquiv K V V K g`).

- **hat_apply** — theorem. (hat g)(v)(v′) = g(v, v′).

- **check** — definition. Let K be a field, V a K-vector space, G : V → V* linear. `check G` ∈ `biLin K V V K` is the bilinear function (v₁, v₂) ↦ G(v₁)(v₂) (the inverse of `biLinEquiv K V V K` applied to G).

- **check_apply** — theorem. check G (v₁, v₂) = G(v₁)(v₂).

- **check_hat** — theorem. For g ∈ `biLin K V V K`: check(hat g) = g.

- **hat_check** — theorem. For linear G : V → V*: hat(check G) = G.

- **biLinEquivHomDual** — definition. Let K be a field, V a K-vector space. The K-linear isomorphism `biLin K V V K` ≅ Hom_K(V, V*); defined as `biLinEquiv K V V K`.

- **conj_hat_jV_apply** — theorem. Let K be a field, V a K-vector space, g a bilinear form on V (a Mathlib `BilinForm`, used directly as a linear map V → V*), v, w ∈ V. Then ((conj g) ∘ jV)(v)(w) = g(w, v).
  NOTE: Despite the name, `hat` does not occur; g is a Mathlib BilinForm, which literally is a linear map V → V*. So g* ∘ j_V is the transposed form (v, w) ↦ g(w, v).

- **isSymm_iff_conj** — theorem. Same setting: g is symmetric iff g* ∘ j_V = g (as linear maps V → V*).

- **isAntisymm_iff_conj** — theorem. Same setting: g is antisymmetric (`IsAntisymm`) iff g* ∘ j_V = −g.

- **nondegenerate_iff_bijective** — theorem. Let K be a field, V a finite-dimensional K-vector space, g a bilinear form on V. Then g is nondegenerate iff the map g : V → V*, v ↦ g(v, ·), is bijective.

- **hat_coord** — theorem. Let K be a field, V a K-vector space, g a bilinear form, ι a finite set with decidable equality, e a basis of V indexed by ι, v ∈ V, ν ∈ ι. Then the ν-th coordinate of g(v, ·) ∈ V* in the dual basis e* equals Σ_{μ∈ι} g(e_μ, e_ν) · (e-coordinates of v)_μ.

- **isRefl_of_symm_or_antisymm** — theorem. Let K be a field, V a K-vector space, g a bilinear form. If g is symmetric or antisymmetric, then g is reflexive (Mathlib `IsRefl`: g(x, y) = 0 ⟹ g(y, x) = 0 for all x, y). No characteristic assumption.

- **kerForm** — definition (abbreviation). Let K be a field, V a K-vector space, g a bilinear form. kerForm g := ker(g : V → V*) = {v ∈ V : g(v, w) = 0 for all w}.
  NOTE: This is the left kernel (left radical); it equals the right kernel only under reflexivity (`mem_kerForm_iff'`).

- **mem_kerForm_iff** — theorem. v ∈ kerForm g iff g(v, w) = 0 for all w ∈ V.

- **mem_kerForm_iff'** — theorem. If g is reflexive, then for every v: v ∈ kerForm g iff g(w, v) = 0 for all w ∈ V.

- **quotForm** — definition. Let K be a field, V a K-vector space, g a reflexive bilinear form on V. `quotForm g hr` is the bilinear form on V / kerForm g given by ([v], [w]) ↦ g(v, w) (well defined in the second slot thanks to reflexivity).

- **quotForm_apply** — theorem. For g reflexive and v, w ∈ V: quotForm g hr ([v], [w]) = g(v, w).

- **quotForm_unique** — theorem. For g reflexive: every bilinear form g′ on V / kerForm g with g′([v], [w]) = g(v, w) for all v, w ∈ V equals quotForm g hr.

- **quotForm_nondegenerate** — theorem. For g reflexive (any dimension), quotForm g hr is nondegenerate (two-sided).

- **restrict_isSymm** — theorem. Let K be a field, V a K-vector space, g a symmetric bilinear form. For every subspace W, the restriction g|_{W×W} (Mathlib `g.restrict W`, a bilinear form on W) is symmetric.

- **restrict_isAntisymm** — theorem. Same with "antisymmetric" in hypothesis and conclusion.

- **IsNondegSubspace** — definition (abbreviation). Let K be a field, V a K-vector space, g a bilinear form, W a subspace. W is a nondegenerate subspace for g iff the restricted form g|_{W×W} on W is nondegenerate (two-sided).

- **IsIsotropic** — definition (abbreviation). Same setting. W is isotropic for g iff g|_{W×W} = 0, i.e. g(w, w′) = 0 for all w, w′ ∈ W.
  NOTE: "Isotropic" here means totally isotropic (form vanishes identically on W), not "contains a nonzero isotropic vector".

- **orth** — definition. Same setting. orth g W := {v ∈ V : g(v, w) = 0 for all w ∈ W}, a subspace of V.
  NOTE: Left orthogonal. Mathlib's `g.orthogonal W` is the right one, {v : g(w, v) = 0 for all w ∈ W}; they agree for reflexive g (`orth_eq_orthogonal`).

- **mem_orth** — theorem. v ∈ orth g W iff g(v, w) = 0 for all w ∈ W.

- **orth_eq_orthogonal** — theorem. If g is reflexive, then for every subspace W: orth g W = g.orthogonal W (Mathlib's {v : g(w, v) = 0 ∀ w ∈ W}).

- **orth_top** — theorem. For any bilinear form g: orth g V = kerForm g.

- **nondeg_iff_inf_eq_bot** — theorem. Let g be reflexive. For every subspace W: W is nondegenerate for g iff orth g W ∩ W = {0}.

- **nondeg_iff_isCompl** — theorem. Let g be reflexive and W a finite-dimensional subspace (V arbitrary). Then W is nondegenerate for g iff W and orth g W are complementary subspaces (W ∩ orth g W = {0} and W + orth g W = V).

- **isotropic_iff** — theorem. For any bilinear form g and subspace W: W is isotropic (in the sense above) iff W ⊆ orth g W.

- **exists_orthogonal_basis'** — theorem. Let K be a field in which 2 is invertible, V a finite-dimensional K-vector space, g a symmetric bilinear form on V. Then there is a basis e of V indexed by Fin(dim V) = {0, …, dim V − 1} with g(e_i, e_j) = 0 for all i ≠ j.
  NOTE: `[Invertible 2]` (2 ∈ K invertible) is equivalent to char K ≠ 2.

- **darbouxMatrix** — definition. For a field K and n, m ∈ ℕ: the K-valued square matrix indexed by Fin n ⊕ Fin n ⊕ Fin m (first copy of {0..n−1}, second copy of {0..n−1}, then {0..m−1}) with entry 1 at (i in first block, j in second block) if i = j, entry −1 at (i in second block, j in first block) if i = j, and 0 everywhere else. In block form: [[0, I_n, 0], [−I_n, 0, 0], [0, 0, 0_m]].

- **darbouxSucc** — definition. For n, m ∈ ℕ, an explicit bijection Fin 2 ⊕ (Fin n ⊕ Fin n ⊕ Fin m) → Fin(n+1) ⊕ Fin(n+1) ⊕ Fin m: 0 ∈ Fin 2 ↦ index 0 of the first block; 1 ∈ Fin 2 ↦ index 0 of the second block; i in the first n-block ↦ i+1 in the first block; i in the second n-block ↦ i+1 in the second block; k in the m-block ↦ k in the m-block.

- **darbouxMatrix_succ** — theorem. For a field K, n, m ∈ ℕ and x, y ∈ Fin n ⊕ Fin n ⊕ Fin m, writing σ(x) = darbouxSucc(inr x): darbouxMatrix K (n+1) m (σ(x), σ(y)) = darbouxMatrix K n m (x, y).

- **darbouxMatrix_inl_inr** — theorem. For a field K, n, m ∈ ℕ, i ∈ Fin 2, x ∈ Fin n ⊕ Fin n ⊕ Fin m: darbouxMatrix K (n+1) m (darbouxSucc(inl i), darbouxSucc(inr x)) = 0 and darbouxMatrix K (n+1) m (darbouxSucc(inr x), darbouxSucc(inl i)) = 0.

- **exists_symplectic_basis_aux** — theorem. Let K be a field in which 2 is invertible, d ∈ ℕ, V a finite-dimensional K-vector space, g an antisymmetric bilinear form on V, and suppose dim V = d. Then there exist n, m ∈ ℕ and a basis b of V indexed by Fin n ⊕ Fin n ⊕ Fin m with g(b_x, b_y) = darbouxMatrix K n m (x, y) for all x, y.
  NOTE: d is a vacuous auxiliary parameter (induction device); the content is identical to `exists_symplectic_basis`.

- **exists_symplectic_basis** — theorem. Let K be a field in which 2 is invertible, V a finite-dimensional K-vector space, g an antisymmetric bilinear form on V. Then there exist n, m ∈ ℕ and a basis b of V indexed by Fin n ⊕ Fin n ⊕ Fin m with g(b_x, b_y) = darbouxMatrix K n m (x, y) for all x, y.
  NOTE: Needs char K ≠ 2 (antisymmetric ≠ alternating otherwise). It does not state that m = dim kerForm g, nor that m = 0 when g is nondegenerate; 2n + m = dim V is implicit in the basis.

- **exists_pseudoOrthonormal_basis** — theorem. Let E be a finite-dimensional real vector space and g a symmetric, nondegenerate bilinear form on E. Then there exist a basis e of E indexed by Fin(dim E) and η : Fin(dim E) → ℝ such that η_i ∈ {1, −1} for every i, and g(e_i, e_j) = η_i if i = j and 0 if i ≠ j.

- **card_pos_eq_sigPos** — theorem. Let E be a real vector space, g any bilinear form on E (no symmetry hypothesis), ι a finite set with decidable equality, e a basis of E indexed by ι and η : ι → ℝ with g(e_i, e_j) = η_i if i = j and 0 otherwise. Then #{i ∈ ι : η_i > 0} = sigPos(Q_g), where Q_g(x) = g(x, x) is the associated quadratic form (`LinearMap.BilinMap.toQuadraticMap g`) and Mathlib's `sigPos Q` is the largest dimension of a subspace on which Q is positive definite.
  NOTE: `ncard` is applied to a subset of a finite type, so it is the ordinary cardinality. Mathlib's `sigPos` is defined to be 0 for infinite-dimensional spaces, but E has the finite basis e here. Symmetry of g is not assumed (it is forced by the diagonal form).

- **card_pos_basis_indep** — theorem. Let E be a real vector space, g a bilinear form on E; let e be a basis indexed by a finite set ι with η : ι → ℝ and g(e_i, e_j) = δ_{ij}η_i, and let e′ be a basis indexed by a finite set ι′ with η′ : ι′ → ℝ and g(e′_i, e′_j) = δ_{ij}η′_i. Then #{i : η_i > 0} = #{i : η′_i > 0}.
  NOTE: Only the number of positive diagonal entries is shown to be basis-independent; the negative count is not stated here.

- **traceForm** — definition. For n ∈ ℕ: the bilinear form on M_n(ℝ) (real matrices indexed by Fin n × Fin n) given by (A, B) ↦ tr(AB).

- **traceForm_apply** — theorem. traceForm n (A, B) = tr(AB).

- **traceForm_apply_tr** — theorem. traceForm n (A, B) = tr(x ↦ (AB)x), the project's trace `tr` (S05) of the endomorphism of ℝⁿ = (Fin n → ℝ) given by multiplication by AB (Mathlib `Matrix.toLin'`).

- **traceForm_isSymm** — theorem. For every n, traceForm n is symmetric.

- **trace_mul_transpose_self** — theorem. For A ∈ M_n(ℝ): tr(A Aᵀ) = Σ_{i} Σ_{j} A_{ij}².

- **eq_zero_of_trace_mul_transpose_self** — theorem. For A ∈ M_n(ℝ): if tr(A Aᵀ) = 0 then A = 0.

- **traceForm_nondegenerate** — theorem. For every n, traceForm n is nondegenerate.

- **symMat** — definition. For n ∈ ℕ: the subspace {A ∈ M_n(ℝ) : Aᵀ = A} of symmetric matrices.

- **skewMat** — definition. For n ∈ ℕ: the subspace {A ∈ M_n(ℝ) : Aᵀ = −A} of skew-symmetric matrices.

- **mem_symMat** — theorem. A ∈ symMat n iff Aᵀ = A.

- **mem_skewMat** — theorem. A ∈ skewMat n iff Aᵀ = −A.

- **symMatEquiv** — definition. An ℝ-linear isomorphism symMat n ≅ ℝ^{Sym2(Fin n)}, A ↦ ({i, j} ↦ A_{ij}), where Sym2(Fin n) is the set of unordered pairs {i, j} of elements of {0, …, n−1} (i = j allowed); inverse: f ↦ the matrix with entries A_{ij} = f({i, j}).

- **finrank_symMat** — theorem. dim_ℝ symMat n = n(n+1)/2.
  NOTE: ℕ division (rounds down); exact here since n(n+1) is even.

- **traceForm_symMat_skewMat** — theorem. If S ∈ symMat n and A ∈ skewMat n, then traceForm n (S, A) = tr(SA) = 0.

- **symMat_sup_skewMat** — theorem. symMat n + skewMat n = M_n(ℝ).

- **symMat_inf_skewMat** — theorem. symMat n ∩ skewMat n = {0}.

- **finrank_symMat_add_skewMat** — theorem. dim symMat n + dim skewMat n = n·n.

- **triangle_add_triangle** — theorem. For n ∈ ℕ: n(n+1)/2 + n(n−1)/2 = n·n (computed in ℕ).
  NOTE: ℕ arithmetic: n − 1 is truncated subtraction (0 − 1 = 0) and / is floor division; the identity is still the intended one (n(n±1) is even; for n = 0 both sides are 0).

- **finrank_skewMat** — theorem. dim_ℝ skewMat n = n(n−1)/2.
  NOTE: ℕ subtraction and division; exact (gives 0 for n = 0 and n = 1, as it should).

- **Qtr** — definition (abbreviation). For n ∈ ℕ: the quadratic form on M_n(ℝ) associated with traceForm n, A ↦ traceForm n (A, A).

- **Qtr_apply** — theorem. Qtr n (A) = tr(A·A) = tr(A²).

- **Qtr_sym** — theorem. If A ∈ symMat n then Qtr n (A) = tr(A Aᵀ).

- **Qtr_skew** — theorem. If A ∈ skewMat n then Qtr n (A) = −tr(A Aᵀ).

- **trace_mul_transpose_nonneg** — theorem. For A ∈ M_n(ℝ): 0 ≤ tr(A Aᵀ).

- **trace_mul_transpose_pos** — theorem. For A ∈ M_n(ℝ) with A ≠ 0: 0 < tr(A Aᵀ).

- **posDef_symMat** — theorem. The restriction of Qtr n to symMat n is positive definite (Mathlib `PosDef`: Q(x) > 0 for every nonzero x in symMat n).

- **negDef_skewMat** — theorem. The restriction of −Qtr n to skewMat n is positive definite, i.e. Qtr n is negative definite on skew-symmetric matrices.

- **traceForm_sigPos_sigNeg** — theorem. For n ∈ ℕ, with Q the quadratic form of traceForm n: sigPos(Q) = n(n+1)/2 and sigNeg(Q) = n(n−1)/2, where Mathlib's sigNeg Q := sigPos(−Q) is the largest dimension of a subspace on which Q is negative definite.
  NOTE: ℕ subtraction and division as in `triangle_add_triangle`.

- **traceForm_signature** — theorem. Let n ∈ ℕ, ι a finite set with decidable equality, e a basis of M_n(ℝ) indexed by ι and η : ι → ℝ with η_i ∈ {1, −1} for all i and traceForm n (e_i, e_j) = η_i if i = j, 0 otherwise. Then #{i : η_i = 1} = n(n+1)/2 and #{i : η_i = −1} = n(n−1)/2.
  NOTE: ℕ subtraction and division; `ncard` of subsets of a finite type (ordinary cardinality).

---

Total: 167 declarations (S01: 8, S02: 14, S03: 20, S04: 14, S05: 10, S06: 16, S07: 11, S08: 74).
