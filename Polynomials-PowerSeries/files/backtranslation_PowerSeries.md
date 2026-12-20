# Back-translation of the namespace `PersonalBasicMath.PowSer` (196 declarations)

## 1. Provenance

This document was produced from exactly these two files:

1. `/home/claude/bt_psr/checks_raw.txt`: the output of `#check @name` (binder types visible, proofs hidden) for the 196 declarations of `PersonalBasicMath.PowSer`.
2. `/home/claude/bt_psr/bodies.lean.txt`: the comment-free bodies of the definitions and structures of the files Q01–Q07, preceded by the bodies of their dependencies (namespaces `PersonalBasicMath.Algebras`, `PersonalBasicMath.DiffAlg`, `PersonalBasicMath.Poly`).

The name list `/home/claude/bt_psr/names_bt.txt` was also read, as the task explicitly allowed. A one-line consistency check confirmed that the 196 `#check` blocks appear in exactly the order of that list. At the start, one directory listing of `/home/claude/bt_psr` (`ls -la`, `wc -l`) was run to see file sizes. It showed the names of other files in that folder. None of them was opened or read. No other file (`.lean`, `.tex`, `.md`, PDF, other folders) was consulted, and no web resource was used. General Mathlib knowledge was used only to read standard notions (Finsupp, Submodule, `iSup`, `iSupIndep`, DirectSum, antidiagonal, `Finsupp.degree`, MvPolynomial, Matrix, GL, `LinearMap.restrict`, `Set.Finite`/`Set.Infinite`, …).

Limitations:

- Proofs are not visible. This document claims nothing about them. When I say a statement "looks correct" or "is not needed", I am judging the statement mathematically, not reporting on the Lean proof.
- `bodies.lean.txt` assigns only definitions and structures to files. Neither file says which file a theorem lives in. The grouping of theorems into Q01…Q07 below is **inferred**: from the subject matter, from the definitions a theorem mentions, from the lemma names used inside the visible definition bodies (for example, `powModule` uses `agree_ofPoly_trunc`, `powBilin_agree`, `powAlgX_agree`, `ofPoly_polyAlgX_mul`, `ofPoly_polyBilin`, `eq_of_agree`), from the five `omit [AddCommGroup V] in` lines of Q01, and from binder order in the `#check` output. Definitions and structures are placed with certainty. Theorems are marked "(file inferred)" collectively per section.

NOTE: The assignment of theorems to files Q01–Q07 is a reconstruction, not information contained in the two source files; a few borderline lemmas (`coeffEquiv_eq_coeff`, `equivMv_X`, `isHomogeneous_linSub_prod`, `mono_single_pow`, `polyToPow_X_pow_apply`, `sgn_zero_left`, the `box`/degree lemmas) could equally belong to a neighbouring file.

## 2. Notation used in this document

- Names are written relative to `PersonalBasicMath.PowSer` (for example, `Agree.mono` means `PersonalBasicMath.PowSer.Agree.mono`). Dependencies are written as `Poly.X`, `Algebras.sgn`, `DiffAlg.derDeg`, or without a prefix when unambiguous.
- **Default context.** Unless an entry says otherwise, K is a field (`[Field K]`), N ∈ ℕ, and every one of U, V, W, W', Z, M, 𝒜, V' is a **K-space**, meaning `[AddCommGroup _] [Module K _]`. Assumptions on the index type Γ of a grading are stated in every entry that has one, written like "Γ: AddCommGroup, DecidableEq". Every propositional hypothesis is listed.
- **Unused binders.** In the `#check` output an instance binder is printed with a name (`[inst : C]`) when the rest of the type depends on it, and without a name (`[C]`) when it does not. Examples: `geom : (K : Type) → [Field K] → …` and `LinTop : … → [Module K V] → Type`. I read an anonymous instance binder in a *theorem* as "assumed but not used in the statement". Most such binders are probably inherited from section `variable` lines. Q02, for instance, has `variable {Γ : Type*} [AddCommGroup Γ] [DecidableEq Γ]`.
- **Multi-indices.** A multi-index is α : `Fin N →₀ ℕ`, i.e. α ∈ ℕ^(N). α ≤ β is the componentwise order. α + β is pointwise, and α − β is truncated pointwise subtraction. 0 is the zero multi-index.
- e_j := `Finsupp.single j 1`. More generally, n·e_j := `Finsupp.single j n`, printed by Lean as `fun₀ | j => n`.
- |α| := `Finsupp.degree α` = Σ_j α_j, the total degree.
- A(γ) := `Finset.HasAntidiagonal.antidiagonal γ` = {(α, β) : α + β = γ}, a finite set.
- **Power series.** V[[X]] := `PowV V N` = all functions ℕ^(N) → V, with the pointwise K-module structure. P_α := `P α` is the coefficient of X^α.
- **Polynomials.** V[X] := `Poly.PolyV V N` = `(Fin N →₀ ℕ) →₀ V`, the finitely supported coefficient families. p_α := `p α`.
- `single α v` (Lean: `fun₀ | α => v`) is the polynomial with the single coefficient v at α ("v·X^α").
- K[X] := `Poly.PolyAlg K N`, the polynomial ring with generators X_j := `Poly.X K N j`. X^α := `Poly.mono K N α` = Π_j X_j^{α_j}.
- **Bilinear maps.** A bilinear map is a term f : `U →ₗ[K] W →ₗ[K] Z`. I write f(u, w) := `f u w`.
- **Algebras.** An "algebra" m : `Alg K 𝒜` is a bilinear multiplication with no further axioms. I write m(A, B) or A·B (:= `m.mul A B`). For the power-series algebra `powAlgX N m` I write P·Q.
- **Cauchy product.** For bilinear f, (P ⋆_f Q)_γ := Σ_{(α,β)∈A(γ)} f(P_α, Q_β).
- **Parity sign.** par : Γ →+ ZMod 2 is a parity homomorphism. ε(γ, γ') := `((sgn par γ γ' : ℤ) : K)` = (−1)^{par(γ)·par(γ')}, cast into K.
- **Graded pieces.** For Vg : Γ → Submodule K V, I write Vg_γ[[X]] := `powDeg N Vg γ` and Vg_γ[X] := `Poly.polyDeg K N Vg γ`. supp(Vg) := {γ | Vg γ ≠ ⊥}.
- "grading" means `Algebras.IsGraded` (internal direct sum; see §3).
- ord≥n := `ordGe K V N n` (series with P_α = 0 whenever |α| < n).
- **Partial derivatives.** ∂_j := `powDer K V j` on series. ∂_j^pol := `polyDer K V j` on V[X].
- **Matrices.** A ∈ M_N(K) := `Matrix (Fin N) (Fin N) K`. ℓ_j^A := `Poly.linSub K N A j` = Σ_k A_{jk} X_k. "p(AX)" means the substitution X_j ↦ ℓ_j^A.
- **Subtypes and submodules.** ⟨x, h⟩ is an element of a subtype, ↑ is a coercion, `f⁻¹(U)` = `Submodule.comap f U`, and ⨆ is the supremum (sum) of submodules.

## 3. Standing conventions and dependencies

These are readings of the dependency bodies in `bodies.lean.txt` that the PowSer statements use.

**Namespace `Algebras`.**

- **`Alg K 𝒜`** (structure, on a K-space 𝒜) has a field `mul : 𝒜 → 𝒜 → 𝒜` and a field `bilin`. `bilin` states that mul(a₁A₁ + a₂A₂, b₁B₁ + b₂B₂) expands bilinearly into the four terms (a_i b_k)·mul(A_i, B_k). So an `Alg` is a K-bilinear multiplication with no associativity, unit or commutativity requirement.
  - `toBilin m`: the same multiplication packaged as a bilinear map 𝒜 →ₗ 𝒜 →ₗ 𝒜. It uses lemmas `m.add_mul`, `m.smul_mul`, … whose statements are not shown.
  - `ofBilin f`: the `Alg` with mul A B := f A B.
  - `ofMul R`: the `Alg` given by the ring multiplication of a non-unital non-associative ring R that is a K-module, with `IsScalarTower K R R` and `SMulCommClass K R R`.
  - `fieldAlg K := ofMul K K`: K with its own multiplication.
- **`IsUnitElem m e`**: ∀ A, m(e, A) = A ∧ m(A, e) = A (a two-sided unit).
- **`IsAssoc m`**: ∀ A B C, m(m(A, B), C) = m(A, m(B, C)).
- **`IsComm m`**: used by `powAlgK_isComm`. Its body is **not** in the file.
- **`IsGraded Vg`**, for a family Vg : Γ → σ of submodules: the canonical map `DirectSum.coeAddMonoidHom Vg : ⨁_γ Vg γ → W` (sum of the components) is bijective. So W is the internal direct sum of the Vg γ, which amounts to Mathlib's `DirectSum.IsInternal`. It needs `DecidableEq Γ` (for direct sums) and no algebraic structure on Γ.
  - `IsGraded.equiv h`: the resulting linear isomorphism ⨁_γ Vg γ ≃ W.
  - `IsGraded.proj h γ : W →ₗ W`: the projection onto the γ-component, followed by inclusion.
  - `parZ` (the parity ℤ → ZMod 2) and `oddProj` (the sum of the projections onto odd-parity components) appear in the dependency file. No PowSer signature uses them.
- **`IsGradedAlg m Ag`** (structure): `isGraded : IsGraded Ag`, and `mul_mem`: A ∈ Ag γ, B ∈ Ag γ' ⇒ m(A, B) ∈ Ag(γ + γ').
- **`sgn par γ γ'`** := (−1)^{(par γ).val · (par γ').val} ∈ ℤ. In PowSer it is always cast into K, which gives ε(γ, γ').
- **`IsGradedCommAlg m Ag par`**: `IsGradedAlg` plus graded commutativity, m(A, B) = ε(γ, γ')·m(B, A) for A ∈ Ag γ, B ∈ Ag γ'. This is the "supercommutative" notion.
- **`AlgModule m e M`** (structure, data): `act : 𝒜 →ₗ M →ₗ M` (bilinear) with `mul_act`: act(m(A, A'))(x) = act(A)(act(A')(x)), and `one_act`: act(e)(x) = x. The structure does not require m to be associative or e to be a unit of m.
- **`IsGradedAlgModule m Ag e μ Mg`** (structure, Prop): `alg : IsGradedAlg m Ag`, `assoc : m.IsAssoc`, `unit : m.IsUnitElem e`, `isGraded : IsGraded Mg`, and `act_mem`: A ∈ Ag γ, x ∈ Mg δ ⇒ μ.act A x ∈ Mg(γ + δ).

NOTE: `AlgModule` encodes an action of "associative type", act(A·A') = act(A)∘act(A'). For a Lie-type `Alg` (as in `IsGradedLieAlg`) this is not the representation notion (which would be act[a, b] = [act a, act b]). Combined with `IsGradedAlgModule` (which demands associativity and a unit), the module theory here is meant for unital associative algebras only. `powModule` nevertheless builds an `AlgModule` over `powAlgX N m` for arbitrary m.

**Namespace `DiffAlg`.**

- **`homDeg Vg Wg γ`** (file D01): the submodule of `V →ₗ[K] W` of maps X with X(Vg γ') ⊆ Wg(γ + γ') for all γ' (maps "of degree γ"). Only the `carrier` line is shown. The families Vg and Wg are section variables, and their argument order (Vg, Wg, then γ) is inferred from the uses `homDeg (powDeg N Vg) (powDeg N Vg) 0`.
- **`derDeg m Ag par γ`** (file D03): the submodule of `Module.End K 𝒜` of maps X such that X ∈ homDeg Ag Ag γ, and X(m(a, a')) = m(X a, a') + ε(γ, γ')·m(a, X a') for every γ', every a ∈ Ag γ' and **every** a' ∈ 𝒜. These are graded derivations of degree γ, with the Leibniz rule required for homogeneous left factors only. The argument order is inferred from the uses `derDeg (powAlgX N m) (powDeg N Ag) par 0`.
- **`IsGradedLieAlg m Gg par`** (file D02): `IsGradedAlg` plus
  - super-antisymmetry: m(a, b) = −ε(α, β)·m(b, a) for a ∈ Gg α, b ∈ Gg β;
  - super-Jacobi: ε(α, γ)·a(bc) + ε(β, α)·b(ca) + ε(γ, β)·c(ab) = 0 for homogeneous a, b, c of degrees α, β, γ.

NOTE: The argument lists of `homDeg` and `derDeg` are not visible (they come from section `variable`s). The readings above are inferred from how PowSer applies them.

NOTE: `IsGradedLieAlg` has no alternating condition m(a, a) = 0 for even a. In characteristic 2, ε ≡ 1 and −1 = 1 in K, so "super-antisymmetry" becomes plain (graded) commutativity and does not imply [a, a] = 0. Hence in char 2 this is not the usual notion of a Lie (super)algebra. The same applies to every PowSer lemma that transfers `IsGradedLieAlg`.

**Namespace `Poly`.**

- **`PolyAlg K N`** := `RingQuot (Rel K N)`, the free K-algebra on `Fin N` modulo the relations x_j x_k = x_k x_j. This is the commutative polynomial ring K[X_1, …, X_N], with an explicit `CommRing` instance.
  - `X K N j`: the class of the generator x_j.
  - `lift b hb`: the K-algebra map sending X_j ↦ b_j, for pairwise commuting b_j.
- **`mono K N α`** := Π_j X_j^{α_j} (via `Finsupp.prod`), the monomial X^α.
- **`toMv` / `ofMv` / `equivMv`**: a K-algebra isomorphism `PolyAlg K N ≃ₐ MvPolynomial (Fin N) K` with X_j ↦ `MvPolynomial.X j` (`toMv` is `lift` of `MvPolynomial.X`, `ofMv` is `aeval (X K N)`).
- **`monoBasis K N`**: the basis of K[X] indexed by multi-indices, transported from `MvPolynomial.basisMonomials` via `equivMv.symm`.
- **`coeffEquiv K N`** := `(monoBasis K N).repr : PolyAlg K N ≃ₗ ((Fin N →₀ ℕ) →₀ K)`, the coefficient map. Equivalently it is a linear isomorphism K[X] ≃ `PolyV K N`. Its value at β is the coefficient of X^β (see `coeffEquiv_eq_coeff`).
- **`PolyV V N`** := `(Fin N →₀ ℕ) →₀ V` (abbrev): V-valued polynomials V[X]. Also `vmono α v := single α v`.
- **`polyDeg K N Vg γ`** := the range of `Finsupp.mapRange.linearMap (Vg γ).subtype`, i.e. the polynomials all of whose coefficients lie in Vg γ.
- **`tensorEquiv K N V`**: PolyAlg K N ⊗ V ≃ₗ PolyV V N, given by p ⊗ v ↦ Σ_α coeff_α(p)·single α v (built from `coeffEquiv` and `finsuppScalarLeft`).
- **`evalAt V y`**, for y : Fin N → PolyAlg K N: the K-linear map V[X] → V[X] determined by single α v ↦ tensorEquiv((Π_j y_j^{α_j}) ⊗ v). This is the substitution X_j ↦ y_j in V-valued polynomials.
- **`linSub K N A j`** := Σ_k A_{jk}·X_k.
- **`substAlg A`**: the algebra endomorphism of K[X] with X_j ↦ linSub A j. It is not used in PowSer signatures.
- **`pull V A`** := evalAt V (linSub K N A). This is p(X) ↦ p(AX) on V[X], with (pull A (single α v))_β = coeff_β(Π_j (ℓ_j^A)^{α_j})·v. Defined for every matrix A.
- **`pullEquiv V A`** (A ∈ GL_N(K)): the linear equivalence with forward map pull A and inverse pull(A⁻¹). Its proof cites lemmas `pull_mul` and `pull_one` whose statements are not shown.
- **`glAct V`**: the monoid hom GL_N(K) → End_K(V[X]), A ↦ pull(A⁻¹).
- **`polyBilinAux` / `polyBilin f`**: the Cauchy-product extension of a bilinear f : U × W → Z to U[X] × W[X] → Z[X], determined by (single α u, single β w) ↦ single(α + β)(f(u, w)). Its coefficient formula is `polyBilin_apply` below.
- **`polyAlgX N m`** := `Alg.ofBilin (polyBilin m.toBilin)`: the algebra 𝒜[X] with the Cauchy product of m.
- **`IsGradedAnticommAlg m Ag par`** (structure in `Poly`, file P04): `IsGradedAlg` plus m(A, B) = −ε(γ, γ')·m(B, A) for A ∈ Ag γ, B ∈ Ag γ'.
- **`polyModule N μ`**: for μ : AlgModule m e M, the `AlgModule (polyAlgX N m) (single 0 e) (PolyV M N)` with act := polyBilin μ.act.
- `polyAlgDer` is **not** a dependency. It is defined in PowSer file Q03; see there.

NOTE: `IsGradedAnticommAlg` is `IsGradedLieAlg` without the Jacobi identity, i.e. "super-antisymmetric". In much of the literature, "graded anticommutative" means ab = (−1)^{|a||b|} ba, which is what `IsGradedCommAlg` encodes here. The name could therefore mislead. In characteristic 2, `IsGradedAnticommAlg` and `IsGradedCommAlg` coincide.

NOTE: The statements of the lemmas `pull_mul` and `pull_one` (used in `pullEquiv` and `glAct`) are not visible. That `glAct` is a monoid hom via A ↦ pull(A⁻¹) is consistent with the contravariant law pull(AB) = pull B ∘ pull A, which is also the form of the visible `powPull_mul`.

## 4. Declarations

Each entry gives the kind (def / abbrev / structure / field / constructor / theorem) and a mathematical statement in the default context of §2.

### Q01_PowV — power series, truncation, agreement, Cauchy products (theorem placement inferred)

- **`PowV`** — abbrev. `PowV V N := (Fin N →₀ ℕ) → V`, for any type V. It is the set of *all* functions from multi-indices to V, i.e. V[[X_1, …, X_N]] (formal power series with coefficients in V, no finiteness condition). As a function type it carries the pointwise (Pi) additive and K-module structure.
- **`ofPoly`** — def. `ofPoly K V N : V[X] →ₗ[K] V[[X]]` is `Finsupp.lcoeFun`: a finitely supported coefficient family regarded as a function, i.e. a polynomial viewed as a power series.
- **`ofPoly_apply`** — theorem. For p ∈ V[X] and every α: (ofPoly p)_α = p_α.
- **`ofPoly_injective`** — theorem. `ofPoly K V N` is injective.
- **`powDeg`** — def. For any type Γ (no structure), Vg : Γ → Submodule K V and γ ∈ Γ: `powDeg N Vg γ := Submodule.pi Set.univ (fun _ => Vg γ)`. This is the submodule of V[[X]] of series all of whose coefficients lie in Vg γ, i.e. (Vg γ)[[X]].

NOTE: Γ-homogeneity in `powDeg` (as in `Poly.polyDeg`) is purely coefficientwise, so the formal variables X_j implicitly have Γ-degree 0 and even parity. This is consistent with `powDer ∈ derDeg … 0`, but differs from settings where the variables themselves carry a degree or parity.

- **`mem_powDeg`** — theorem. (Γ any type.) P ∈ powDeg N Vg γ ⇔ ∀ α, P_α ∈ Vg γ.
- **`ofPoly_mem_powDeg`** — theorem. (Γ any type.) For p ∈ V[X]: ofPoly p ∈ powDeg N Vg γ ⇔ p ∈ polyDeg K N Vg γ.
- **`trunc`** — def. For a multi-index γ, `trunc K γ : V[[X]] →ₗ[K] V[X]` is (trunc γ P)_β := P_β if β ≤ γ (componentwise) and 0 otherwise. The support lies in the box `Finset.Iic γ`.

NOTE: `trunc` and `Agree` cut along the componentwise order β ≤ γ (a box), while the topology (`ordGe`, `formalTop`) is defined by total degree |α|. The two are linked only through `box` (`le_box_of_degree_le`, `sub_trunc_mem_ordGe`). Also, in `trunc`, `Agree`, `powBilin_agree`, … the letter γ is a multi-index, whereas in `powDeg`, `powGr`, … γ is an element of the grading group Γ. Readers should not conflate the two.

- **`trunc_apply`** — theorem. (trunc K γ P)_β = (if β ≤ γ then P_β else 0).
- **`trunc_mem_polyDeg`** — theorem. (Γ any type.) If P ∈ powDeg N Vg γ, then for every multi-index δ, trunc K δ P ∈ polyDeg K N Vg γ.
- **`Agree`** — def. For any type V, a multi-index γ and P, Q ∈ PowV V N: Agree γ P Q :⇔ ∀ α ≤ γ, P_α = Q_α ("P and Q agree up to γ" in the componentwise order).
- **`agree_ofPoly_trunc`** — theorem. For every γ and P ∈ V[[X]]: Agree γ (ofPoly (trunc K γ P)) P.
- **`Agree.refl`** — theorem. (V any type.) Agree γ P P.
- **`Agree.symm`** — theorem. (V any type.) Agree γ P Q ⇒ Agree γ Q P.
- **`Agree.trans`** — theorem. (V any type.) Agree γ P Q and Agree γ Q R ⇒ Agree γ P R.
- **`Agree.mono`** — theorem. (V any type.) Agree γ P Q and δ ≤ γ ⇒ Agree δ P Q.
- **`Agree.add`** — theorem. (V only an additive commutative group.) Agree γ P P' and Agree γ Q Q' ⇒ Agree γ (P + Q) (P' + Q').
- **`Agree.smul`** — theorem. Agree γ P Q ⇒ for every c ∈ K, Agree γ (c·P) (c·Q).
- **`eq_of_agree`** — theorem. (V any type.) If Agree γ P Q for every multi-index γ, then P = Q.
- **`powBilinFun`** — def. For bilinear f : U × W → Z, P ∈ U[[X]] and Q ∈ W[[X]]: powBilinFun f P Q := (γ ↦ Σ_{(α,β)∈A(γ)} f(P_α, Q_β)), the Cauchy product P ⋆_f Q. The visible `variable` line of the section does not list Z's instances, but the `#check` shows `[AddCommGroup Z] [Module K Z]`.
- **`powBilin`** — def. The K-bilinear map U[[X]] →ₗ W[[X]] →ₗ Z[[X]] whose underlying function is `powBilinFun f` (built with `LinearMap.mk₂`).
- **`powBilin_apply`** — theorem. (powBilin f P Q)_γ = Σ_{(α,β)∈A(γ)} f(P_α, Q_β).
- **`polyBilin_apply`** — theorem. For p ∈ U[X], q ∈ W[X] and every γ: (Poly.polyBilin f p q)_γ = Σ_{(α,β)∈A(γ)} f(p_α, q_β).

NOTE: `polyBilin_apply` concerns only `Poly.polyBilin` but lives in the PowSer namespace. The same is true of several other purely polynomial lemmas here: `polyDer*`, `pull_single_apply_eq_zero`, `pull_apply_congr`, `pull_isContLin`, `equivMv_X`, `coeffEquiv_eq_coeff`, `isHomogeneous_linSub_prod`, `mono_single_pow`, `polyAlgDer*`. They may belong in `PersonalBasicMath.Poly` and might duplicate lemmas there; the invisible `Duplicates` registry may concern this.

- **`sum_antidiagonal_single`** — theorem. For bilinear f, multi-indices α, β, γ, u ∈ U and w ∈ W: Σ_{(a,b)∈A(γ)} f((single α u)_a, (single β w)_b) = (if α + β = γ then f(u, w) else 0).
- **`ofPoly_polyBilin`** — theorem. For p ∈ U[X], q ∈ W[X]: ofPoly(polyBilin f p q) = powBilin f (ofPoly p) (ofPoly q). The polynomial Cauchy product is the restriction of the power-series one.
- **`powBilin_agree`** — theorem. Agree γ P P' and Agree γ Q Q' ⇒ Agree γ (powBilin f P Q) (powBilin f P' Q').
- **`powBilin_agree_trunc`** — theorem. For every γ, P, Q: Agree γ (powBilin f P Q) (ofPoly(polyBilin f (trunc K γ P) (trunc K γ Q))).
- **`powBilin_mem`** — theorem. (Γ with only `[Add Γ]`; Ug, Wg, Zg families of submodules of U, W, Z.) Suppose f(u, w) ∈ Zg(γ + δ) for all γ, δ, u ∈ Ug γ, w ∈ Wg δ. Then for P ∈ powDeg N Ug γ and Q ∈ powDeg N Wg δ: powBilin f P Q ∈ powDeg N Zg (γ + δ).

### Q02_PowAlgebra — restriction of algebras, the power-series algebra, gradings, modules (theorem placement inferred)

- **`algRestrict`** — def. Given m : Alg K W, a submodule S ≤ W and hS : ∀ a ∈ S, ∀ b ∈ S, m(a, b) ∈ S: the `Alg K S` with mul a b := ⟨m(a, b), hS …⟩. Bilinearity is inherited from m.
- **`algRestrict_mul_coe`** — theorem. For a, b ∈ S: ↑((algRestrict m S hS).mul a b) = m(↑a, ↑b).
- **`restrictFamily`** — def. (Γ any type.) restrictFamily S Wg γ := (Wg γ).comap S.subtype, the submodule {s ∈ S : ↑s ∈ Wg γ} of S (Wg γ ∩ S, seen inside S).
- **`isGraded_restrict_iSup`** — theorem. (Γ: AddCommGroup [unused], DecidableEq.) If the family Wg is `iSupIndep`, then `restrictFamily (⨆ γ, Wg γ) Wg` is a grading (`IsGraded`) of the submodule ⨆_γ Wg γ. In words: the sum of an independent family is its internal direct sum.

NOTE: `isGraded_restrict_iSup` carries an anonymous (unused) `[AddCommGroup Γ]`; only `DecidableEq Γ` is needed for `IsGraded`. It is probably inherited from a section `variable` and could be dropped with `omit … in`.

- **`powAlgX`** — def. `powAlgX N m := Alg.ofBilin (powBilin m.toBilin)`: the `Alg` on 𝒜[[X]] with (P·Q)_γ = Σ_{α+β=γ} m(P_α, Q_β). There is no hypothesis on m.
- **`powAlgX_mul`** — theorem. (powAlgX N m).mul P Q = powBilin m.toBilin P Q.
- **`powAlgX_mul_apply`** — theorem. ((powAlgX N m).mul P Q)_γ = Σ_{(α,β)∈A(γ)} m(P_α, Q_β).
- **`ofPoly_polyAlgX_mul`** — theorem. For p, q ∈ 𝒜[X]: ofPoly((polyAlgX N m).mul p q) = (powAlgX N m).mul (ofPoly p) (ofPoly q). The inclusion 𝒜[X] ↪ 𝒜[[X]] is multiplicative.
- **`powAlgX_agree`** — theorem. Agree γ P P' and Agree γ Q Q' ⇒ Agree γ (P·Q) (P'·Q') in powAlgX N m.
- **`powAlgX_isAssoc`** — theorem. m.IsAssoc ⇒ (powAlgX N m).IsAssoc.
- **`powAlgX_isUnitElem`** — theorem. m.IsUnitElem e ⇒ (powAlgX N m).IsUnitElem (ofPoly (single 0 e)). The constant series e is a two-sided unit.
- **`powAlgX_mul_mem`** — theorem. (Γ: AddCommGroup, DecidableEq.) If IsGradedAlg m Ag, then for all γ, δ, P ∈ powDeg N Ag γ and Q ∈ powDeg N Ag δ: P·Q ∈ powDeg N Ag (γ + δ).

NOTE: `powAlgX_mul_mem` assumes the full `IsGradedAlg m Ag`, but mathematically only its `mul_mem` field is relevant to the conclusion (compare `powBilin_mem`, which needs only that). The `isGraded` part is superfluous here. The same is true of `powGr_mul_mem`.

- **`powAlgX_comm`** — theorem. (Γ: AddCommGroup, DecidableEq; par : Γ →+ ZMod 2.) If IsGradedCommAlg m Ag par, then for P ∈ powDeg N Ag γ and Q ∈ powDeg N Ag γ': P·Q = ε(γ, γ')·(Q·P) in powAlgX N m.
- **`powAlgX_anticomm`** — theorem. (Γ: AddCommGroup; `DecidableEq Γ` present but unused.)
  - Hypothesis (a bare property, no grading assumed): for all γ, γ', A ∈ Ag γ, B ∈ Ag γ', m(A, B) = −ε(γ, γ')·m(B, A).
  - Conclusion: for P ∈ powDeg N Ag γ and Q ∈ powDeg N Ag γ', P·Q = −ε(γ, γ')·(Q·P) in powAlgX N m.
- **`powAlgX_antisymm`** — theorem. (Γ: AddCommGroup, DecidableEq.) If IsGradedLieAlg m Ag par, then for P ∈ powDeg N Ag γ and Q ∈ powDeg N Ag γ': P·Q = −ε(γ, γ')·(Q·P).

NOTE: `powAlgX_antisymm` is the special case of `powAlgX_anticomm` obtained from the `antisymm` field; its Jacobi and grading hypotheses are not needed. `powAlgX_comm` likewise uses only the `comm` field of `IsGradedCommAlg`. The three sibling lemmas take hypotheses of inconsistent strength (a bare property in one, full structures in the other two). `powAlgX_anticomm` also has an unused `[DecidableEq Γ]`.

- **`powAlgX_jacobi`** — theorem. (Γ: AddCommGroup, DecidableEq.) If IsGradedLieAlg m Ag par, then for P ∈ powDeg N Ag α, Q ∈ powDeg N Ag β and R ∈ powDeg N Ag γ: ε(α, γ)·P(QR) + ε(β, α)·Q(RP) + ε(γ, β)·R(PQ) = 0 in powAlgX N m.
- **`sum_proj_of_finite`** — theorem. (Γ: AddCommGroup [unused], DecidableEq.) If h : IsGraded Vg and hf : {γ | Vg γ ≠ ⊥} is finite, then for every v ∈ V: Σ_{γ ∈ hf.toFinset} (h.proj γ) v = v.

NOTE: `sum_proj_of_finite` is a generic fact about gradings, unrelated to power series, placed in PowSer.

- **`powDeg_iSupIndep`** — theorem. (Γ: AddCommGroup [unused], DecidableEq.) IsGraded Vg ⇒ the family γ ↦ powDeg N Vg γ is `iSupIndep`.

NOTE: The theorems `sum_proj_of_finite`, `powDeg_iSupIndep`, `powDeg_isGraded_of_finite`, `powDeg_iSup_ne_top`, `powGr_eq_top_of_finite` and `powGr_isGraded` all carry an anonymous, i.e. unused, `[AddCommGroup Γ]` binder, presumably from the section `variable {Γ} [AddCommGroup Γ] [DecidableEq Γ]`. Moreover, `powDeg_iSupIndep` needs mathematically only the independence of Vg, not surjectivity.

- **`powDeg_isGraded_of_finite`** — theorem. (Γ: AddCommGroup [unused], DecidableEq.) IsGraded Vg and {γ | Vg γ ≠ ⊥} finite ⇒ IsGraded (powDeg N Vg), i.e. V[[X]] = ⊕_γ (Vg γ)[[X]] internally.
- **`powDeg_iSup_ne_top`** — theorem. (Γ: AddCommGroup [unused], DecidableEq.) If IsGraded Vg, 0 < N and {γ | Vg γ ≠ ⊥} is infinite, then ⨆_γ powDeg N Vg γ ≠ ⊤. So with infinitely many nonzero components and at least one variable, the `powDeg` family does not exhaust V[[X]] and is not a grading of it. Both hypotheses 0 < N and infinite support are really needed for the conclusion.
- **`powGr`** — def. (Γ any type; N implicit.) `powGr Vg := ⨆ γ, powDeg N Vg γ`, a submodule of V[[X]]. It consists of the series that are finite sums of coefficientwise-homogeneous series.

NOTE: `powGr` (the "graded power series") is the internal sum ⊕_γ (Vg γ)[[X]] when Vg is a grading. In general it is a proper subspace of V[[X]] (`powDeg_iSup_ne_top`); it equals V[[X]] when supp(Vg) is finite (`powGr_eq_top_of_finite`) or N = 0. The structures `powGrAlgX`, `powGrModule` and `powGrDer` live on this subspace, not on all of 𝒜[[X]]. The name could suggest the full V[[X]] with a grading.

- **`powGrDeg`** — def. (Γ any type.) powGrDeg Vg γ := restrictFamily (powGr Vg) (powDeg N Vg) γ, i.e. powDeg N Vg γ viewed as a submodule of powGr Vg.
- **`powGr_eq_top_of_finite`** — theorem. (Γ: AddCommGroup [unused], DecidableEq.) IsGraded Vg and {γ | Vg γ ≠ ⊥} finite ⇒ powGr Vg = ⊤.
- **`powGr_isGraded`** — theorem. (Γ: AddCommGroup [unused], DecidableEq.) IsGraded Vg ⇒ IsGraded (powGrDeg Vg), with no finiteness assumption: powGr Vg is graded by the pieces powDeg N Vg γ.
- **`powAlgX_isGradedAlg_of_finite`** — theorem. (Γ: AddCommGroup, DecidableEq.) IsGradedAlg m Ag and {γ | Ag γ ≠ ⊥} finite ⇒ IsGradedAlg (powAlgX N m) (powDeg N Ag).
- **`powAlgX_isGradedCommAlg_of_finite`** — theorem. (Γ: AddCommGroup, DecidableEq.) IsGradedCommAlg m Ag par and {γ | Ag γ ≠ ⊥} finite ⇒ IsGradedCommAlg (powAlgX N m) (powDeg N Ag) par.
- **`powAlgX_isGradedAnticommAlg_of_finite`** — theorem. (Γ: AddCommGroup, DecidableEq.) IsGradedAnticommAlg m Ag par and {γ | Ag γ ≠ ⊥} finite ⇒ IsGradedAnticommAlg (powAlgX N m) (powDeg N Ag) par.
- **`powAlgX_isGradedLieAlg_of_finite`** — theorem. (Γ: AddCommGroup, DecidableEq.) IsGradedLieAlg m Ag par and {γ | Ag γ ≠ ⊥} finite ⇒ IsGradedLieAlg (powAlgX N m) (powDeg N Ag) par.

NOTE: For N = 0 the finiteness hypotheses of the `…_of_finite` lemmas (`powDeg_isGraded_of_finite`, `powGr_eq_top_of_finite`, the four `powAlgX_isGraded…_of_finite`, `powModule_isGraded_of_finite`) are mathematically unnecessary, since PowV V 0 ≅ V. For N ≥ 1 they are necessary by `powDeg_iSup_ne_top`. This is only an edge case.

- **`powGr_mul_mem`** — theorem. (Γ: AddCommGroup, DecidableEq.) If IsGradedAlg m Ag, then for P, Q ∈ powGr Ag: (powAlgX N m).mul P Q ∈ powGr Ag.
- **`unit_mem_powGr`** — theorem. (Γ: AddCommGroup, DecidableEq.) If IsGradedAlg m Ag and m.IsUnitElem e, then ofPoly(single 0 e) ∈ powGr Ag.

NOTE: In `unit_mem_powGr` the hypothesis `m.IsUnitElem e`, and the `mul_mem` part of `IsGradedAlg`, look unnecessary. Once Ag is a grading, the constant series e (indeed every polynomial) lies in powGr Ag, because e is a finite sum of homogeneous components.

- **`powGrAlgX`** — def. (Γ: AddCommGroup, DecidableEq.) For h : IsGradedAlg m Ag: powGrAlgX N h := algRestrict (powAlgX N m) (powGr Ag) (closure under multiplication from `powGr_mul_mem h`). This is the Cauchy-product algebra restricted to the graded power series.
- **`powGrAlgX_isAssoc`** — theorem. For h : IsGradedAlg m Ag: m.IsAssoc ⇒ (powGrAlgX N h).IsAssoc.
- **`powGrAlgX_isUnitElem`** — theorem. For h : IsGradedAlg m Ag and he : m.IsUnitElem e: (powGrAlgX N h).IsUnitElem ⟨ofPoly(single 0 e), _⟩. The membership proof is hidden (`⋯`).
- **`powGrAlgX_isGradedAlg`** — theorem. For h : IsGradedAlg m Ag: IsGradedAlg (powGrAlgX N h) (powGrDeg Ag). No finiteness assumption.
- **`powGrAlgX_isGradedCommAlg`** — theorem. For h : IsGradedCommAlg m Ag par: IsGradedCommAlg (powGrAlgX N ⋯) (powGrDeg Ag) par. Here `⋯` is a hidden proof of `IsGradedAlg m Ag`, presumably obtained from h. No finiteness assumption.
- **`powGrAlgX_isGradedAnticommAlg`** — theorem. For h : IsGradedAnticommAlg m Ag par: IsGradedAnticommAlg (powGrAlgX N ⋯) (powGrDeg Ag) par. No finiteness assumption.
- **`powGrAlgX_isGradedLieAlg`** — theorem. For h : IsGradedLieAlg m Ag par: IsGradedLieAlg (powGrAlgX N ⋯) (powGrDeg Ag) par. No finiteness assumption.
- **`powModule`** — def. For μ : AlgModule m e M, with no hypotheses on m or e: the `AlgModule (powAlgX N m) (ofPoly (single 0 e)) (PowV M N)` with act := powBilin μ.act, i.e. (P·X)_γ = Σ_{α+β=γ} μ.act(P_α)(X_β), where P ∈ 𝒜[[X]] and X ∈ M[[X]].
- **`powModule_act`** — theorem. (powModule N μ).act P X = powBilin μ.act P X.
- **`powModule_act_mem`** — theorem. (Γ: AddCommGroup, DecidableEq.) If IsGradedAlgModule m Ag e μ Mg, then for P ∈ powDeg N Ag γ and X ∈ powDeg N Mg δ: (powModule N μ).act P X ∈ powDeg N Mg (γ + δ).
- **`powGr_act_mem`** — theorem. (Γ: AddCommGroup, DecidableEq.) If IsGradedAlgModule m Ag e μ Mg, then for P ∈ powGr Ag and X ∈ powGr Mg: (powModule N μ).act P X ∈ powGr Mg.

NOTE: `powModule_act_mem` and `powGr_act_mem` assume the whole `IsGradedAlgModule` (associativity, unit, both gradings), but mathematically only its `act_mem` field (plus bilinearity) bears on these conclusions.

- **`powModule_isGraded_of_finite`** — theorem. (Γ: AddCommGroup, DecidableEq.) If IsGradedAlgModule m Ag e μ Mg, {γ | Ag γ ≠ ⊥} is finite and {γ | Mg γ ≠ ⊥} is finite, then IsGradedAlgModule (powAlgX N m) (powDeg N Ag) (ofPoly(single 0 e)) (powModule N μ) (powDeg N Mg).
- **`powGrModule`** — def. (Γ: AddCommGroup, DecidableEq.) For h : IsGradedAlgModule m Ag e μ Mg: the `AlgModule (powGrAlgX N h.alg) ⟨ofPoly(single 0 e), unit_mem_powGr …⟩ (powGr Mg)` with act P X := ⟨(powModule N μ).act P X, powGr_act_mem …⟩. This is the restriction of `powModule` to the graded parts.
- **`powGrModule_isGraded`** — theorem. For h : IsGradedAlgModule m Ag e μ Mg: IsGradedAlgModule (powGrAlgX N ⋯) (powGrDeg Ag) ⟨ofPoly(single 0 e), ⋯⟩ (powGrModule N h) (powGrDeg Mg). No finiteness assumption.
- **`powAlgK`** — abbrev. powAlgK K N := powAlgX N (fieldAlg K): K[[X]] with the usual Cauchy product.
- **`powAlgK_isAssoc`** — theorem. (powAlgK K N).IsAssoc.
- **`powAlgK_isComm`** — theorem. (powAlgK K N).IsComm.

NOTE: The predicate `Alg.IsComm` used in `powAlgK_isComm` is not among the visible dependency bodies. Its meaning (presumably ∀ A B, mul A B = mul B A) could not be checked.

- **`powAlgK_isUnitElem`** — theorem. (powAlgK K N).IsUnitElem (ofPoly (single 0 1)).
- **`polyToPow`** — def. `polyToPow := ofPoly K K N ∘ₗ coeffEquiv K N : PolyAlg K N →ₗ[K] PowV K N`. It sends p to α ↦ (coefficient of X^α in p).
- **`polyToPow_mul`** — theorem. polyToPow(p·q) = (powAlgK K N).mul (polyToPow p) (polyToPow q), for p, q ∈ K[X].
- **`polyToPow_one`** — theorem. polyToPow 1 = ofPoly (single 0 1).
- **`polyToPow_injective`** — theorem. `polyToPow` is injective.

NOTE: `polyToPow` is packaged only as a K-linear map. Together with `polyToPow_mul` and `polyToPow_one` it is a unital multiplicative embedding K[X] → (K[[X]], powAlgK), but no algebra-hom object exists, since `powAlgK` is a bespoke `Alg` rather than a Mathlib ring.

### Q03_Derivations — partial derivatives (theorem placement inferred)

- **`powDer`** — def. `powDer K V j : V[[X]] →ₗ[K] V[[X]]` is (∂_j P)_α := (α_j + 1)·P_{α+e_j}, with α_j + 1 cast into K. This is the formal partial derivative ∂/∂X_j.
- **`powDer_apply`** — theorem. (powDer K V j P)_α = (α_j + 1)·P_{α+e_j}.
- **`polyDer`** — def. `polyDer K V j : V[X] →ₗ[K] V[X]` is the K-linear map (via `Finsupp.lsum`) determined by single α v ↦ α_j·single(α − e_j)(v), with truncated subtraction.

NOTE: `polyDer` uses the truncated difference α − e_j. When α_j = 0 the term is killed by the scalar α_j = 0, so the definition is right. In characteristic p > 0 the scalars α_j and α_j + 1 are taken in K and can vanish (for example ∂_j X_j^p = 0; cf. `powDer_powMono_single`). The statements stay correct, but derivatives no longer detect all coefficients.

- **`polyDer_apply`** — theorem. For p ∈ V[X] and every β: (polyDer K V j p)_β = (β_j + 1)·p_{β+e_j}.
- **`polyDer_single`** — theorem. polyDer K V j (single α v) = single(α − e_j)(α_j·v).
- **`polyDer_single_single`** — theorem. polyDer K V j (single e_k v) = (if j = k then single 0 v else 0).
- **`sub_single_add_single`** — theorem. For a multi-index α and j ∈ Fin N: 1 ≤ α_j ⇒ (α − e_j) + e_j = α.
- **`ofPoly_polyDer`** — theorem. ofPoly(polyDer K V j p) = powDer K V j (ofPoly p).
- **`powDer_agree`** — theorem. Agree (γ + e_j) P P' ⇒ Agree γ (∂_j P) (∂_j P').
- **`powDer_comm`** — theorem. ∂_j(∂_k P) = ∂_k(∂_j P) for all j, k, P.
- **`polyDer_comm`** — theorem. The same commutation for polyDer on V[X].
- **`powDer_mem`** — theorem. (Γ any type.) P ∈ powDeg N Vg γ ⇒ for every j, ∂_j P ∈ powDeg N Vg γ.
- **`polyDer_mem`** — theorem. (Γ any type.) p ∈ polyDeg K N Vg γ ⇒ for every j, polyDer K V j p ∈ polyDeg K N Vg γ.
- **`powDer_powBilin`** — theorem. (Leibniz rule.) For bilinear f: ∂_j(powBilin f P Q) = powBilin f (∂_j P) Q + powBilin f P (∂_j Q).
- **`polyDer_polyBilin`** — theorem. The same Leibniz rule for polyDer and polyBilin on polynomials.
- **`sgn_zero_left`** — theorem. (Γ: AddCommGroup; K a field.) For every par : Γ →+ ZMod 2 and γ: ((sgn par 0 γ : ℤ) : K) = 1.

NOTE: `sgn_zero_left` is stated only after casting into K, so it needs a field K that plays no other role. The identity sgn par 0 γ = 1 already holds in ℤ, and a ℤ-level lemma would be more reusable.

- **`powDer_mem_derDeg`** — theorem. (Γ: AddCommGroup, DecidableEq [unused].) For **any** m : Alg K 𝒜, Ag, par and j: powDer K 𝒜 j ∈ derDeg (powAlgX N m) (powDeg N Ag) par 0. That is, ∂_j maps each powDeg N Ag γ' into itself, and ∂_j(P·Q) = (∂_j P)·Q + P·(∂_j Q) whenever P ∈ powDeg N Ag γ' (Q arbitrary). The sign is ε(0, γ'), which equals 1.
- **`polyDer_mem_derDeg`** — theorem. (Γ: AddCommGroup, DecidableEq [unused].) For any m, Ag, par, j: polyDer K 𝒜 j ∈ derDeg (polyAlgX N m) (polyDeg K N Ag) par 0.

NOTE: `powDer_mem_derDeg` and `polyDer_mem_derDeg` have no hypotheses on m, Ag or par, and `[DecidableEq Γ]` is unused (anonymous). Membership in `derDeg` asserts the Leibniz rule only for homogeneous left factors in `powDeg N Ag γ'`. Since `powDeg N Ag` is not a grading of 𝒜[[X]] in general (`powDeg_iSup_ne_top`), this alone is weaker than "∂_j is a derivation of powAlgX N m". The full Leibniz rule for all P, Q is `powDer_powBilin`.

- **`powDer_mem_powGr`** — theorem. (Γ: AddCommGroup [unused].) P ∈ powGr Vg ⇒ for every j, powDer K V j P ∈ powGr Vg.
- **`powGrDer`** — def. (Γ: AddCommGroup.) `powGrDer 𝒜 Ag j : Module.End K (powGr Ag)` := `(powDer K 𝒜 j).restrict (powDer_mem_powGr …)`, the restriction of ∂_j to the graded power series.

NOTE: The definition `powGrDer` requires `[AddCommGroup Γ]`, although `powGr` needs no structure on Γ. The requirement comes only from `powDer_mem_powGr`, whose `[AddCommGroup Γ]` binder is unused. Dropping it there (with `omit … in`, as already done for `DecidableEq`) would make `powGrDer` more general.

- **`powGrDer_mem_derDeg`** — theorem. (Γ: AddCommGroup, DecidableEq.) For h : IsGradedAlg m Ag, par and j: powGrDer 𝒜 Ag j ∈ derDeg (powGrAlgX N h) (powGrDeg Ag) par 0. Restricted to the graded power series, ∂_j is a degree-0 graded derivation of the restricted algebra.
- **`powDer_powAlgK_mul`** — theorem. In powAlgK K N: ∂_j(P·Q) = (∂_j P)·Q + P·(∂_j Q) for all P, Q ∈ K[[X]].
- **`polyAlgDer`** — def. `polyAlgDer K j : PolyAlg K N →ₗ[K] PolyAlg K N` := coeffEquiv⁻¹ ∘ polyDer K K j ∘ coeffEquiv. This is ∂/∂X_j on K[X_1, …, X_N], defined through coefficients.

NOTE: `polyAlgDer` is defined by transporting `polyDer K K j` through `coeffEquiv`, not by Mathlib's `MvPolynomial.pderiv` through `equivMv`, and no lemma states that the two agree. It is a purely polynomial notion living in the PowSer namespace; the task lists it among possible dependencies, but its body is in Q03.

- **`coeffEquiv_polyAlgDer`** — theorem. coeffEquiv(polyAlgDer K j p) = polyDer K K j (coeffEquiv p).
- **`polyAlgDer_X`** — theorem. polyAlgDer K j (X_k) = (if j = k then 1 else 0).
- **`polyAlgDer_mul`** — theorem. polyAlgDer K j (p·q) = (polyAlgDer K j p)·q + p·(polyAlgDer K j q) in K[X].
- **`polyAlgDer_comm`** — theorem. polyAlgDer K j ∘ polyAlgDer K k = polyAlgDer K k ∘ polyAlgDer K j (pointwise on p).
- **`polyToPow_polyAlgDer`** — theorem. polyToPow(polyAlgDer K j p) = powDer K K j (polyToPow p).

### Q04_LinearTopology — bespoke linear topologies (theorem placement inferred)

- **`LinTop`** — structure. `LinTop K V` consists of `nhds : Set (Submodule K V)` with the axioms `nonempty` and `directed` (for U₁, U₂ ∈ nhds there is U ∈ nhds with U ≤ U₁ ⊓ U₂). This is the data of a basis of 0-neighbourhoods consisting of submodules, i.e. a linear topology given by a basis.

NOTE: `LinTop` is a bespoke structure, not connected to Mathlib's `TopologicalSpace`, `IsLinearTopology`, `ModuleFilterBasis` or uniform spaces. The names `LinTop.IsOpen`, `LinTop.IsComplete` and `LinTop.IsSeparated` coincide with names of different Mathlib notions (`IsOpen`, `IsComplete` for sets in a uniform space, `IsSeparated`). No theorem here relates them to their Mathlib counterparts.

- **`LinTop.mk`** — constructor. From nhds, a proof of `nhds.Nonempty` and the directedness proof, builds a `LinTop K V`.
- **`LinTop.nhds`** — field. The basis set of submodules.
- **`LinTop.nonempty`** — field. τ.nhds is nonempty.
- **`LinTop.directed`** — field. ∀ U₁ ∈ τ.nhds, ∀ U₂ ∈ τ.nhds, ∃ U ∈ τ.nhds, U ≤ U₁ ⊓ U₂.
- **`LinTop.IsOpen`** — def. τ.IsOpen S :⇔ for every v ∈ S there is U ∈ τ.nhds with v + u ∈ S for all u ∈ U.
- **`LinTop.isOpen_univ`** — theorem. The whole space is τ-open.
- **`LinTop.isOpen_empty`** — theorem. ∅ is τ-open.
- **`LinTop.IsOpen.inter`** — theorem. τ.IsOpen S and τ.IsOpen T ⇒ τ.IsOpen (S ∩ T).
- **`LinTop.isOpen_sUnion`** — theorem. If every S ∈ 𝓢 is τ-open, then ⋃₀ 𝓢 is τ-open. Together with the three previous lemmas, the τ-open sets form a topology.
- **`LinTop.isOpen_of_mem`** — theorem. U ∈ τ.nhds ⇒ (U as a set) is τ-open.
- **`LinTop.IsSeparated`** — def. τ.IsSeparated :⇔ ∀ v, (∀ U ∈ τ.nhds, v ∈ U) → v = 0, i.e. ⋂ τ.nhds = {0} (Hausdorff).
- **`LinTop.IsSeparated.limit_unique`** — theorem. If τ is separated, c : Submodule K V → V, and v, w satisfy v − c(U) ∈ U and w − c(U) ∈ U for all U ∈ τ.nhds, then v = w.
- **`LinTop.IsComplete`** — def. τ.IsComplete :⇔ for every c : Submodule K V → V such that c(U) − c(U') ∈ U' whenever U, U' ∈ τ.nhds and U ≤ U', there is v ∈ V with v − c(U) ∈ U for all U ∈ τ.nhds.

NOTE: `IsComplete` is phrased through maps c : Submodule K V → V (values off τ.nhds are irrelevant) with the "rate" condition c(U) − c(U') ∈ U' for basic U ≤ U'. This is a nonstandard formulation of "every Cauchy net converges", equivalent to it by a routine argument that is not recorded here. It does not include separatedness, so limits need not be unique (cf. `limit_unique`).

- **`LinTop.induced`** — def. For τ : LinTop K W and ι : V →ₗ W: the `LinTop K V` with nhds = {ι⁻¹(U) : U ∈ τ.nhds}.
- **`IsContLin`** — def. IsContLin τ σ f, for f : V →ₗ W :⇔ ∀ U' ∈ σ.nhds, ∃ U ∈ τ.nhds, U ≤ f⁻¹(U'). This is continuity at 0, which suffices for linear maps.
- **`IsContLin.isOpen_preimage`** — theorem. If IsContLin τ σ f, then for every σ-open S ⊆ W, f⁻¹(S) is τ-open.
- **`IsContBilin`** — def. IsContBilin τ σ ρ B, for bilinear B : V × W → Z :⇔ for all v, w and every U'' ∈ ρ.nhds there are U ∈ τ.nhds and U' ∈ σ.nhds with B(v + v', w + w') − B(v, w) ∈ U'' for all v' ∈ U, w' ∈ U'. This is joint continuity at every point.
- **`IsCompletion`** — structure (Prop). For τ : LinTop K V, σ : LinTop K W and ι : V →ₗ W, it bundles:
  1. `separated`: σ is separated.
  2. `complete`: σ is complete.
  3. `cont`: IsContLin τ σ ι.
  4. `induces`: ∀ U ∈ τ.nhds, ∃ U' ∈ σ.nhds, ι⁻¹(U') ≤ U.
  5. `dense`: ∀ w ∈ W, ∀ U' ∈ σ.nhds, ∃ v ∈ V, w − ι(v) ∈ U'.

NOTE: `IsCompletion` requires neither ι to be injective nor τ to be separated, so it describes a Hausdorff completion. `cont` and `induces` together say that τ is exactly the topology induced by ι (mutually cofinal bases). No universal property is part of the definition; the uniqueness statements are `ext_of_dense` and `bilin_ext_of_dense`.

- **`IsCompletion.mk`** — constructor. From proofs of the five fields, builds IsCompletion τ σ ι.
- **`IsCompletion.separated`** — field. IsCompletion τ σ ι ⇒ σ.IsSeparated.
- **`IsCompletion.complete`** — field. IsCompletion τ σ ι ⇒ σ.IsComplete.
- **`IsCompletion.cont`** — field. IsCompletion τ σ ι ⇒ IsContLin τ σ ι.
- **`IsCompletion.induces`** — field. IsCompletion τ σ ι ⇒ ∀ U ∈ τ.nhds, ∃ U' ∈ σ.nhds, ι⁻¹(U') ≤ U.
- **`IsCompletion.dense`** — field. IsCompletion τ σ ι ⇒ ∀ w, ∀ U' ∈ σ.nhds, ∃ v, w − ι(v) ∈ U'.
- **`ext_of_dense`** — theorem. Hypotheses:
  - ι : V →ₗ W has dense image for σ (stated explicitly as ∀ w, ∀ U' ∈ σ.nhds, ∃ v, w − ι(v) ∈ U');
  - ρ : LinTop K Z is separated;
  - f, g : W →ₗ Z are both IsContLin σ ρ;
  - f ∘ ι = g ∘ ι.

  Conclusion: f = g. No topology on V is involved.
- **`bilin_ext_of_dense`** — theorem. Hypotheses:
  - ι : V →ₗ W has dense image for σ, and ι' : V' →ₗ W' has dense image for σ' (both stated explicitly);
  - ρ : LinTop K Z is separated;
  - B, B' : W →ₗ W' →ₗ Z are both IsContBilin σ σ' ρ;
  - B(ι v, ι' v') = B'(ι v, ι' v') for all v ∈ V, v' ∈ V'.

  Conclusion: B = B'.

### Q05_FormalTopology — the order (X-adic) topology (theorem placement inferred)

- **`ordGe`** — def. `ordGe K V N n` := {P ∈ V[[X]] : ∀ α, |α| < n → P_α = 0}, the submodule of series of order ≥ n in total degree.
- **`mem_ordGe`** — theorem. P ∈ ordGe K V N n ⇔ ∀ α, |α| < n → P_α = 0.
- **`ordGe_anti`** — theorem. n ≤ m ⇒ ordGe K V N m ≤ ordGe K V N n.
- **`formalTop`** — def. `formalTop K V N : LinTop K (V[[X]])` with nhds = {ordGe K V N n : n ∈ ℕ}. This is the order topology (the (X_1, …, X_N)-adic topology) on V[[X]].

NOTE: The coefficient space V carries no topology (it is effectively discrete). `formalTop` is the topology by total-degree order, not a product topology. For N = 0 one has ordGe 0 = ⊤ and ordGe n = ⊥ for n ≥ 1, so `formalTop` is discrete.

- **`formalTop_isSeparated`** — theorem. (formalTop K V N).IsSeparated.
- **`formalTop_isComplete`** — theorem. (formalTop K V N).IsComplete.
- **`polyTop`** — def. polyTop K V N := (formalTop K V N).induced (ofPoly K V N), the linear topology on V[X] induced by the inclusion into V[[X]].
- **`box`** — def. box n := the multi-index (n, n, …, n) (`Finsupp.equivFunOnFinite.symm (fun _ => n)`). For N = 0 it is 0.
- **`apply_le_degree`** — theorem. For every multi-index α and j: α_j ≤ |α|.
- **`degree_le_of_add_eq`** — theorem. a + b = γ ⇒ |a| ≤ |γ|.
- **`le_box_of_degree_le`** — theorem. |α| ≤ n ⇒ α ≤ box n.
- **`le_box_of_degree_lt`** — theorem. |α| < n ⇒ α ≤ box n.

NOTE: `le_box_of_degree_lt` is an immediate consequence of `le_box_of_degree_le`, so it is redundant.

- **`sub_trunc_mem_ordGe`** — theorem. For every n and P ∈ V[[X]]: P − ofPoly(trunc K (box n) P) ∈ ordGe K V N n. Polynomials approximate series to any order.
- **`ofPoly_isCompletion`** — theorem. IsCompletion (polyTop K V N) (formalTop K V N) (ofPoly K V N): V[[X]] with the order topology is the completion of V[X].
- **`polyAlgTop`** — def. polyAlgTop K N := (formalTop K K N).induced polyToPow, a linear topology on PolyAlg K N.
- **`polyToPow_isCompletion`** — theorem. IsCompletion (polyAlgTop K N) (formalTop K K N) polyToPow.
- **`powBilin_mem_ordGe_left`** — theorem. For bilinear f, n and P ∈ ordGe K U N n: for every Q ∈ W[[X]], powBilin f P Q ∈ ordGe K Z N n.
- **`powBilin_mem_ordGe_right`** — theorem. For bilinear f, n, every P ∈ U[[X]] and Q ∈ ordGe K W N n: powBilin f P Q ∈ ordGe K Z N n.
- **`powBilin_isContBilin`** — theorem. For every bilinear f: IsContBilin (formalTop K U N) (formalTop K W N) (formalTop K Z N) (powBilin f).
- **`polyBilin_isContBilin`** — theorem. For every bilinear f: IsContBilin (polyTop K U N) (polyTop K W N) (polyTop K Z N) (Poly.polyBilin f).
- **`powBilin_unique`** — theorem. Let f be bilinear and B : U[[X]] →ₗ W[[X]] →ₗ Z[[X]]. Hypotheses:
  - B is IsContBilin for the three formal topologies;
  - B(ofPoly p, ofPoly q) = ofPoly(polyBilin f p q) for all p ∈ U[X], q ∈ W[X].

  Conclusion: B = powBilin f. The Cauchy product is the unique continuous extension of the polynomial product.
- **`powDer_mem_ordGe`** — theorem. P ∈ ordGe K V N (n + 1) ⇒ powDer K V j P ∈ ordGe K V N n.
- **`powDer_isContLin`** — theorem. IsContLin (formalTop K V N) (formalTop K V N) (powDer K V j).
- **`polyDer_isContLin`** — theorem. IsContLin (polyTop K V N) (polyTop K V N) (polyDer K V j).
- **`powDer_unique`** — theorem. Let D : V[[X]] →ₗ V[[X]]. Hypotheses:
  - D is IsContLin for formalTop on both sides;
  - D(ofPoly p) = ofPoly(polyDer K V j p) for all p ∈ V[X].

  Conclusion: D = powDer K V j.

### Q06_Pullback — linear change of variables (theorem placement inferred)

- **`powPull`** — def. For any matrix A ∈ M_N(K), `powPull V A : V[[X]] →ₗ[K] V[[X]]` is (powPull A P)_β := (pull V A (trunc K (box |β|) P))_β. The coefficient at β is obtained by applying the polynomial substitution X_j ↦ Σ_k A_{jk} X_k to the truncation of P to the box of side |β|. Mathematically this is P ↦ P(AX).

NOTE: `powPull` is defined coefficientwise through `trunc (box |β|)`. That box keeps every α ≤ (|β|, …, |β|), including multi-indices of total degree up to N·|β|, but only those with |α| = |β| contribute (`pull_single_apply_eq_zero`, `powPull_apply_congr`). The definition is correct but indirect; a truncation by total degree would make it more transparent. `powPull` is defined for all matrices, not only invertible ones.

- **`powPull_apply`** — theorem. (powPull V A P)_β = (pull V A (trunc K (box |β|) P))_β.
- **`pull_single_apply_eq_zero`** — theorem. If |β| ≠ |α|, then for every v ∈ V: (pull V A (single α v))_β = 0. Linear substitution preserves total degree.
- **`equivMv_X`** — theorem. equivMv (X K N k) = MvPolynomial.X k.
- **`coeffEquiv_eq_coeff`** — theorem. For q ∈ K[X] and every β: (coeffEquiv K N q)_β = MvPolynomial.coeff β (equivMv q).
- **`isHomogeneous_linSub_prod`** — theorem. For every matrix A and multi-index α, the polynomial equivMv(Π_j (ℓ_j^A)^{α_j}) is homogeneous of degree |α| (`MvPolynomial.IsHomogeneous`).
- **`pull_apply_congr`** — theorem. For p, q ∈ V[X] and β: if p_α = q_α for all α with |α| = |β|, then (pull V A p)_β = (pull V A q)_β.
- **`powPull_apply_congr`** — theorem. For P, Q ∈ V[[X]] and β: if P_α = Q_α for all α with |α| = |β|, then (powPull V A P)_β = (powPull V A Q)_β.
- **`powPull_apply_eq`** — theorem. For P ∈ V[[X]], q ∈ V[X] and β: if q_α = P_α for all α with |α| = |β|, then (powPull V A P)_β = (pull V A q)_β.
- **`powPull_ofPoly`** — theorem. powPull V A (ofPoly p) = ofPoly(pull V A p).
- **`powPull_one`** — theorem. powPull V 1 = id.
- **`powPull_mul`** — theorem. powPull V (A·B) = powPull V B ∘ powPull V A.

NOTE: `powPull` is contravariant, powPull(AB) = powPull B ∘ powPull A, as expected for P(X) ↦ P(AX). That is why `powGlAct` (like `Poly.glAct`) uses A⁻¹ to get a left action, (A·P)(X) = P(A⁻¹X). The author may want to state this convention explicitly in the documentation.

- **`powPull_mem_ordGe`** — theorem. P ∈ ordGe K V N n ⇒ powPull V A P ∈ ordGe K V N n.
- **`powPull_isContLin`** — theorem. IsContLin (formalTop K V N) (formalTop K V N) (powPull V A).
- **`pull_isContLin`** — theorem. IsContLin (polyTop K V N) (polyTop K V N) (Poly.pull V A).
- **`powPull_unique`** — theorem. Let F : V[[X]] →ₗ V[[X]]. Hypotheses:
  - F is IsContLin for formalTop on both sides;
  - F(ofPoly p) = ofPoly(pull V A p) for all p ∈ V[X].

  Conclusion: F = powPull V A.
- **`powPull_mem_endDeg`** — theorem. (Γ: AddCommGroup.) For every family Vg and matrix A: powPull V A ∈ homDeg (powDeg N Vg) (powDeg N Vg) 0. That is, powPull A maps each powDeg N Vg γ' into powDeg N Vg (0 + γ'). No grading hypothesis.

NOTE: The names `powPull_mem_endDeg` and `powGlAct_mem_endDeg` mention `endDeg`, but the statements use `DiffAlg.homDeg` (with the same family on both sides, degree 0). An `endDeg` abbreviation, if one exists elsewhere, is not visible here.

- **`powPull_mem_powGr`** — theorem. (Γ: AddCommGroup [unused].) For every family Vg and matrix A: P ∈ powGr Vg ⇒ powPull V A P ∈ powGr Vg.

NOTE: `powPull_mem_powGr` carries an anonymous, i.e. unused, `[AddCommGroup Γ]` (`powGr` needs no structure on Γ).

- **`powPullEquiv`** — def. For A ∈ GL_N(K): the linear equivalence V[[X]] ≃ₗ V[[X]] with forward map powPull V A and inverse powPull V (A⁻¹). It is justified by `powPull_mul` and `powPull_one`.
- **`powGlAct`** — def. The monoid hom GL_N(K) →* End_K(V[[X]]) given by A ↦ powPull V (A⁻¹). This is the left action (A·P)(X) = P(A⁻¹X).
- **`powGlAct_apply`** — theorem. powGlAct V A P = (powPullEquiv V A).symm P.
- **`powGlAct_ofPoly`** — theorem. powGlAct V A (ofPoly p) = ofPoly(Poly.glAct V A p). It extends the polynomial action.
- **`powGlAct_mem_endDeg`** — theorem. (Γ: AddCommGroup.) For every family Vg and A ∈ GL_N(K): powGlAct V A ∈ homDeg (powDeg N Vg) (powDeg N Vg) 0, i.e. it preserves each powDeg N Vg γ.

### Q07_Examples — monomials and the geometric series (theorem placement inferred)

- **`powMono`** — def. powMono K α := polyToPow (mono K N α), the power series X^α.
- **`powMono_apply`** — theorem. (powMono K α)_β = (if β = α then 1 else 0).
- **`mono_single_pow`** — theorem. mono K N (single j k) = X_j^k.
- **`polyToPow_X_pow_apply`** — theorem. (polyToPow(X_j^n))_α = (if single j n = α then 1 else 0).
- **`powMono_mem_ordGe`** — theorem. powMono K α ∈ ordGe K K N |α|.
- **`powMono_not_mem_ordGe`** — theorem. powMono K α ∉ ordGe K K N (|α| + 1). Together with the previous lemma, X^α has order exactly |α|.
- **`powDer_powMono_single`** — theorem. powDer K K j (powMono K (single j (k + 1))) = (k + 1)·powMono K (single j k), i.e. ∂_j X_j^{k+1} = (k + 1)X_j^k. In characteristic p this is 0 when p | k + 1.
- **`geom`** — def. geom K j ∈ K[[X]], with (geom K j)_β := 1 if β = single j (β_j) (that is, β is a multiple n·e_j, including β = 0) and 0 otherwise. This is the geometric series Σ_{n≥0} X_j^n.
- **`geom_agree`** — theorem. For every j and multi-index γ: Agree γ (geom K j) (polyToPow(Σ_{n=0}^{γ_j} X_j^n)).
- **`one_sub_X_mul_geom`** — theorem. In powAlgK K N: polyToPow(1 − X_j)·geom K j = polyToPow 1. So 1/(1 − X_j) = Σ X_j^n.

NOTE: `one_sub_X_mul_geom` states only one side, (1 − X_j)·geom = 1. The other side follows from commutativity (`powAlgK_isComm`) but is not stated.

- **`powPull_mono`** — theorem. For a matrix A, multi-indices α, β and v ∈ V: (powPull V A (ofPoly (single α v)))_β = (coeffEquiv K N (Π_j (ℓ_j^A)^{α_j}))_β·v. The coefficient of X^β in (AX)^α, times v.

NOTE: In `powPull_mono`, "mono" refers to a monomial (single α v), not to monotonicity. This contrasts with `Agree.mono`, where it does mean monotonicity, so the name could mislead. Its binder order ({N} before {V}) suggests that it sits in Q07 with a local `{V}` rather than in Q06.

### Duplicates — bookkeeping declarations (namespace `PowSer.Duplicates`)

- **`Duplicates.registry`** — def (body not visible). A term of type `List PersonalBasicMath.AdvLinAlg.Duplicates.Entry`, i.e. a list of registry entries.
- **`Duplicates.countBy`** — def (body not visible). A function `PersonalBasicMath.AdvLinAlg.Duplicates.Relation → ℕ`. Presumably it counts the registry entries with a given relation, but this cannot be verified.

NOTE: The types `AdvLinAlg.Duplicates.Entry` and `AdvLinAlg.Duplicates.Relation` and the bodies of `registry` and `countBy` are in neither source file, so their content (presumably a record of declarations that duplicate other library or Mathlib results) cannot be back-translated. They are bookkeeping, not mathematical statements.

## 5. Summary

- **Names covered:** 196 of 196. By group: Q01 28, Q02 52, Q03 28, Q04 27, Q05 25, Q06 23, Q07 11, Duplicates 2. The theorem placement is inferred.
- **NOTE lines:** 37 (lines starting with `NOTE:`). Section 1 has 1, section 3 has 5, and section 4 has 31.
- **No statement looks false.** None is vacuous except in degenerate cases: for N = 0 every statement quantified over j : Fin N is empty, and `formalTop` is discrete.

The most important NOTEs:

1. **Graded power series are a subspace.** `powGr` is ⊕_γ (Vg γ)[[X]], a proper subspace of V[[X]] whenever N > 0 and the grading has infinitely many nonzero pieces (`powDeg_iSup_ne_top`). `powGrAlgX`, `powGrModule` and `powGrDer` live only there, while the statements about all of 𝒜[[X]] (`powAlgX_isGraded…_of_finite`, `powModule_isGraded_of_finite`) need finite support.
2. **Naming and sign conventions.** `IsGradedAnticommAlg` is super-antisymmetry (= `IsGradedLieAlg` without Jacobi), not the textbook "graded anticommutative" (which is `IsGradedCommAlg` here). `IsGradedLieAlg` has no condition [a, a] = 0, so in characteristic 2 both notions degenerate to commutativity.
3. **`derDeg` is weaker than "derivation".** `derDeg` membership (`powDer_mem_derDeg`, `polyDer_mem_derDeg`) gives the Leibniz rule only for homogeneous left factors relative to `powDeg`, which is not a grading in general. The full Leibniz rule is `powDer_powBilin`.
4. **Unused typeclass binders.** `[AddCommGroup Γ]` is unused in `isGraded_restrict_iSup`, `sum_proj_of_finite`, `powDeg_iSupIndep`, `powDeg_isGraded_of_finite`, `powDeg_iSup_ne_top`, `powGr_eq_top_of_finite`, `powGr_isGraded`, `powDer_mem_powGr` and `powPull_mem_powGr`. Through `powDer_mem_powGr` it is forced on the **definition** `powGrDer`. `[DecidableEq Γ]` is unused in `powAlgX_anticomm`, `powDer_mem_derDeg` and `polyDer_mem_derDeg`.
5. **Hypotheses stronger than needed.**
   - `unit_mem_powGr`: the unit hypothesis is unnecessary.
   - `powAlgX_mul_mem` and `powGr_mul_mem`: only `mul_mem` is needed.
   - `powModule_act_mem` and `powGr_act_mem`: only `act_mem` is needed.
   - `powAlgX_comm` and `powAlgX_antisymm`: only one field is needed, and `powAlgX_antisymm` is subsumed by `powAlgX_anticomm`.
6. **Invisible content.** `Alg.IsComm` (used in `powAlgK_isComm`) and the `Duplicates` declarations are not visible, so they could not be checked.
7. **Bespoke topology.** `LinTop` with its `IsOpen`, `IsComplete` (a "rate" formulation of completeness) and `IsSeparated` is unrelated to the same-named Mathlib notions. `IsCompletion` does not require ι to be injective.
8. **Truncation vs. topology.** `trunc` and `Agree` use the componentwise (box) order while the topology uses total degree, and γ is used both for multi-indices and for grading degrees. `powPull` is defined through a box truncation that is larger than necessary.
9. **`AlgModule` is of associative type.** Its action, act(AA') = act A ∘ act A', is not the representation notion for Lie-type algebras.
10. **Polynomial lemmas in PowSer.** Several purely polynomial lemmas and definitions live in PowSer (`polyAlgDer`, `polyDer*`, `pull_*`, `equivMv_X`, `coeffEquiv_eq_coeff`, …), and `polyAlgDer` is not related to `MvPolynomial.pderiv`.

---

## Supplement (added after the comparison with the blueprint; not written by the independent agent)

Comparison with `Blueprint_PowerSeries` (Appendix C of the blueprint), 19.12.2026:

- **Hypotheses removed.** The unused `[DecidableEq Γ]` was removed from `powAlgX_anticomm`, `polyDer_mem_derDeg` and `powDer_mem_derDeg`, and the unused `[AddCommGroup Γ]` from `powDer_mem_powGr`. A supplementary `#check` (`checks_supp_raw.txt`) confirms that the statements are otherwise unchanged; `lake build` passes, 0 `sorry`.
- **Hypotheses kept.** In `isGraded_restrict_iSup`, `sum_proj_of_finite`, `powDeg_iSupIndep`, `powDeg_isGraded_of_finite`, `powDeg_iSup_ne_top`, `powGr_isGraded`, `powGr_eq_top_of_finite` and `powPull_mem_powGr` the hypothesis that Γ is an abelian group is needed by the proofs (an attempt to remove it fails); it stays, since every grading of the project is indexed by an abelian group. The same holds for the definition `powGrDer`.
- **Stronger hypotheses than needed** (`unit_mem_powGr`, `powAlgX_mul_mem`, `powGr_mul_mem`, `powModule_act_mem`, `powGr_act_mem`, `powAlgX_comm`, `powAlgX_antisymm`): the statements follow the manuscript, which states them for graded algebras and modules of the given type; they are left as they are.
- No serious discrepancy between the manuscript and the Lean code (rule R15).
