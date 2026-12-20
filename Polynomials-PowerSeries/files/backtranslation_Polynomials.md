# Back-translation of the namespace `PersonalBasicMath.Poly` (Lean 4 / Mathlib → mathematical English)

## Provenance

This back-translation was written from exactly two files and nothing else:
(1) `/home/claude/bt_pol/checks_raw.txt`, the output of `#check @name` for the 84 declarations of the namespace `PersonalBasicMath.Poly` (binder types and statements shown, proofs hidden), and
(2) `/home/claude/bt_pol/bodies.lean.txt`, the comment-free bodies of the definitions and structures of that namespace, plus the bodies of some dependencies from `PersonalBasicMath.Algebras` and `PersonalBasicMath.DiffAlg`.
No other file (no `.lean`, `.tex`, `.md`, notes) and no web source was consulted. General knowledge of Mathlib was used only to read standard Mathlib notions (`Finsupp`, `RingQuot`, `FreeAlgebra`, `MvPolynomial`, `DirectSum`, `TensorProduct`, `Module.Basis`, `GL`, …). Proofs are not visible, so nothing is claimed about them. Everything below describes only what the declarations define or state. One dependency used in a statement, `PersonalBasicMath.Algebras.fieldAlg`, has no body in file (2); this is flagged where it occurs.

## Notation used in this document

- All names are given without the prefix `PersonalBasicMath.Poly.`. Names from other namespaces keep a short prefix (`Algebras.…`, `DiffAlg.…`).
- K is the ground field. Every one of the 84 declarations has the hypothesis `[Field K]`.
- N ∈ ℕ is the number of variables. Variables are indexed by Fin N = {0, …, N−1}.
- A **multi-index** is α ∈ (Fin N →₀ ℕ), a finitely supported function Fin N → ℕ. Because Fin N is finite, this is the same as any function Fin N → ℕ. Addition α + β is pointwise, and 0 is the zero multi-index. e_j denotes the unit multi-index Finsupp.single j 1, written `fun₀ | j => 1` in Lean.
- For a type S with a zero, `fun₀ | a => s` is Finsupp.single a s: the finitely supported function with value s at a and 0 elsewhere. Below it is written single(a, s).
- `Finsupp.sum p g` = Σ_{α ∈ supp p} g(α, p(α)).
- `α.prod (fun j n => y_j ^ n)` = ∏_{j ∈ supp α} y_j^{α_j} (taken in a commutative monoid). Below it is written y^α. In particular X^α := ∏_j X_j^{α_j}.
- "Linear" means K-linear. →ₗ[K] denotes linear maps and ≃ₗ[K] linear isomorphisms. →ₐ[K] and ≃ₐ[K] denote homomorphisms and isomorphisms of associative unital K-algebras in Mathlib's sense. →* denotes monoid homomorphisms. Module.End K W is the monoid of linear endomorphisms of W under composition. A bilinear map U × W → Z is encoded as U →ₗ[K] W →ₗ[K] Z.
- GL (Fin N) K = GL_N(K) is the group of invertible N×N matrices over K (Mathlib's units of the matrix ring). ↑A is the underlying matrix of A.
- Mat_N(K) := Matrix (Fin N) (Fin N) K, with entries A_{jk}.

---

## Standing conventions and dependencies

All the dependencies below come from file (2).

### Ground field
Every declaration in `Poly` has `[Field K]`. The bodies of the dependency structures are written with an ambient `K` whose typeclass assumptions are not shown in file (2). In every use inside `Poly`, K is a field.

### `Algebras.Alg K 𝒜`: "algebra" means only a bilinear product
For a K-vector space 𝒜, a term m : Alg K 𝒜 is **data**. It consists of
- a binary operation m.mul : 𝒜 → 𝒜 → 𝒜, written A·B below (or m(A,B), or [A,B] in the Lie case);
- an axiom `bilin`: for all a₁, a₂, b₁, b₂ ∈ K and A₁, A₂, B₁, B₂ ∈ 𝒜,
  (a₁A₁ + a₂A₂)·(b₁B₁ + b₂B₂) = a₁b₁·A₁B₁ + a₁b₂·A₁B₂ + a₂b₁·A₂B₁ + a₂b₂·A₂B₂.

This single axiom is equivalent to K-bilinearity of the product. **No associativity, no unit and no commutativity are required.** Different products on the same space are different terms of `Alg K 𝒜`.

Related definitions:
- `m.toBilin` : 𝒜 →ₗ 𝒜 →ₗ 𝒜, A ↦ (B ↦ A·B), the product as a bilinear map. Its body uses derived lemmas `m.add_mul`, `m.smul_mul`, `m.mul_add`, `m.mul_smul`, whose statements are not in the files.
- `Alg.ofBilin f`: for a bilinear f : 𝒜 →ₗ 𝒜 →ₗ 𝒜, the Alg with A·B := f(A)(B).
- `Alg.ofMul R`: for a non-unital non-associative ring R that is a K-module with `IsScalarTower K R R` and `SMulCommClass K R R`, the Alg given by ring multiplication.
- `m.IsUnitElem e` :⇔ ∀ A, e·A = A and A·e = A. This is a two-sided unit.
- `m.IsAssoc` :⇔ ∀ A B C, (A·B)·C = A·(B·C).
- `Algebras.fieldAlg K` is used in `coeffEquiv_mul`, but its body is **not** in file (2). See the NOTE at `coeffEquiv_mul`.

### Gradings: `Algebras.IsGraded`, `equiv`, `proj`, `oddProj`, `parZ`
- `IsGraded (Vg : Γ → σ)`, where σ is a set-like type of additive submonoids of W (in every use here σ = Submodule K W), means: the canonical map ⊕_{γ∈Γ} Vg(γ) → W, (w_γ)_γ ↦ Σ_γ w_γ, is bijective. This is exactly Mathlib's `DirectSum.IsInternal`: W is the internal direct sum of the Vg(γ). Γ is an arbitrary index type. Decidable equality on Γ is needed to form the direct sum. Γ needs no other structure, and components may be 0.
- `equiv h : (⨁ γ, Wg γ) ≃ₗ W` is the linear isomorphism obtained from h : IsGraded Wg.
- `proj h γ : W →ₗ W` is the projection of W onto its γ-component, composed with the inclusion back into W.
- `oddProj h par : W →ₗ W` is the projection onto ⊕_{par(γ)=1} Wg(γ), the "odd part".
- `parZ : ℤ →+ ZMod 2` is reduction mod 2.
- `equiv`, `proj`, `oddProj`, `parZ` and `ofMul` do not occur in any of the 84 statements.

### Graded algebras: `Algebras.IsGradedAlg m Ag`
Let Γ have an addition (in all uses here Γ is an additive commutative group with decidable equality) and let Ag : Γ → Submodule K 𝒜. Then `IsGradedAlg m Ag` (a Prop) has two fields:
- `isGraded`: IsGraded Ag, so 𝒜 = ⊕_γ Ag(γ);
- `mul_mem`: Ag(γ)·Ag(γ') ⊆ Ag(γ + γ') for all γ, γ'.

No associativity or unit is required.

### Signs: `Algebras.sgn`
`par : Γ →+ ZMod 2` is an arbitrary additive group homomorphism, the "parity". Nothing ties it to the grading beyond being additive; for example par = 0 is allowed. The sign is

sgn par γ γ' := (−1)^{v(γ)·v(γ')} ∈ ℤ, where v(γ) ∈ {0, 1} is the natural-number representative of par(γ).

So sgn = −1 exactly when both γ and γ' are odd, and +1 otherwise. In the axioms it is cast ℤ → K and used as a scalar.

### Graded-commutative algebras: `Algebras.IsGradedCommAlg m Ag par`
This extends IsGradedAlg m Ag with
- `comm`: for A ∈ Ag(γ), B ∈ Ag(γ'), A·B = sgn(γ,γ')·B·A.

This is graded (super-)commutativity with the Koszul sign rule.

### Graded Lie (super)algebras: `DiffAlg.IsGradedLieAlg m Gg par`
This extends IsGradedAlg m Gg. Write [a,b] := m.mul a b. The extra fields are:
- `antisymm`: for a ∈ Gg(α), b ∈ Gg(β), [a,b] = −sgn(α,β)·[b,a];
- `jacobi`: for a ∈ Gg(α), b ∈ Gg(β), c ∈ Gg(γ),
  sgn(α,γ)·[a,[b,c]] + sgn(β,α)·[b,[c,a]] + sgn(γ,β)·[c,[a,b]] = 0.

This is the usual cyclic super-Jacobi identity.

NOTE: All sign conventions are formulated by casting ±1 into K. In characteristic 2 every sign becomes +1, so graded commutativity, super-antisymmetry and "anticommutativity" (see `IsGradedAnticommAlg` below) all collapse to plain commutativity. The axioms as written also do not force a·a = 0 for odd a in IsGradedCommAlg when char K = 2. They do not force [a,a] = 0 for even a in IsGradedLieAlg when char K = 2, nor [x,[x,x]] = 0 for odd x when char K = 3. The `Poly` statements only transfer these definitions to polynomials and inherit this behaviour.

### Algebra modules: `Algebras.AlgModule m e M` and `Algebras.IsGradedAlgModule`
- `AlgModule m e M` (data) is defined for m : Alg K 𝒜, e ∈ 𝒜 and a K-vector space M. It consists of a bilinear action act : 𝒜 →ₗ M →ₗ M, written A·x, with
  - `mul_act`: (A·A')·x = A·(A'·x);
  - `one_act`: e·x = x.

  This is a left module. The structure itself does not require m to be associative or e to be a unit of m.
- `IsGradedAlgModule m Ag e μ Mg` (a Prop) has the fields
  - `alg`: IsGradedAlg m Ag;
  - `assoc`: m.IsAssoc;
  - `unit`: m.IsUnitElem e;
  - `isGraded`: IsGraded Mg;
  - `act_mem`: Ag(γ)·Mg(δ) ⊆ Mg(γ+δ).

NOTE: `IsGradedAlgModule` bundles associativity of m and the unit property of e, which are not part of `AlgModule`. "Graded module" in this sense therefore only exists over associative unital algebras, and `polyModule_isGraded` (below) silently also asserts that these two properties transfer to polynomials.

### Degree of linear maps: `DiffAlg.homDeg`
For families Vg : Γ → Submodule K V and Wg : Γ → Submodule K W (Γ with an addition) and γ ∈ Γ, `homDeg Vg Wg γ` is the subspace of linear maps X : V → W such that X(Vg(γ')) ⊆ Wg(γ + γ') for every γ'. These are the "maps of degree γ", with the degree added on the left. Neither family has to be a grading for this definition.

---

## 1. The polynomial algebra `PolyAlg K N` (file P01)

**`Rel`** (inductive predicate; signature Rel K N : FreeAlgebra K (Fin N) → FreeAlgebra K (Fin N) → Prop). This is a binary relation on the free associative unital K-algebra K⟨x₀, …, x_{N−1}⟩ (noncommutative polynomials). Its only instances come from its single constructor:

**`Rel.comm`** (constructor): for all j, k ∈ Fin N, Rel(x_j·x_k, x_k·x_j). The case j = k is included and is trivial.

**`PolyAlg`** (abbrev; PolyAlg K N lives in the same universe as K). It is `RingQuot (Rel K N)`: the quotient of K⟨x₀, …, x_{N−1}⟩ by the smallest ring congruence containing Rel, i.e. by the two-sided ideal generated by the commutators x_j x_k − x_k x_j. Because it is an abbreviation, it inherits Mathlib's associative unital ring and K-algebra structures on `RingQuot`. Mathematically it is the commutative polynomial algebra K[X₀, …, X_{N−1}].

NOTE: Every declaration assumes K is a **field**, although the construction of PolyAlg (and most of what follows) makes sense over any commutative ring. This is harmless but stronger than needed.

NOTE: Three different models of "polynomials in N variables over K" coexist:
- PolyAlg K N (the quotient above);
- Mathlib's MvPolynomial (Fin N) K;
- PolyV K N = (Fin N →₀ ℕ) →₀ K (coefficient functions, with the product of `polyAlgX N (fieldAlg K)`).

They are linked only by `equivMv` (an algebra isomorphism), `coeffEquiv` (a linear isomorphism) and `coeffEquiv_mul`.

**`X`** (definition; X K N : Fin N → PolyAlg K N). X K N j =: X_j is the class of the generator x_j, i.e. its image under the quotient K-algebra map.

**`X_mul_X`** (theorem; K, N, j, k explicit): X_j·X_k = X_k·X_j for all j, k ∈ Fin N.

**`polyAlg_mul_comm`** (theorem; K, N explicit): PolyAlg K N is commutative: a·b = b·a for all a, b ∈ PolyAlg K N.

**`instCommRing`** (instance; K, N explicit): makes PolyAlg K N a commutative ring. It takes the existing (Mathlib) ring structure of the quotient and adds commutativity via `polyAlg_mul_comm`. The commutative ring structure and the inherited K-algebra structure therefore use the same multiplication.

**`lift`** (definition). Data:
- B, an associative unital ring that is a K-algebra (`[Ring B] [Algebra K B]`; B need **not** be commutative);
- b : Fin N → B;
- hb, a proof that b_j and b_k commute for all j, k.

Then lift b hb : PolyAlg K N →ₐ[K] B is the K-algebra homomorphism induced from the free-algebra homomorphism x_j ↦ b_j. That homomorphism respects Rel because of hb.

**`lift_X`** (theorem): for B, b, hb as above and every j, lift b hb (X_j) = b_j.

**`hom_ext`** (theorem): let B be a K-algebra with `[Ring B]`. If two K-algebra homomorphisms f, g : PolyAlg K N → B satisfy f(X_j) = g(X_j) for all j, then f = g.

**`existsUnique_lift`** (theorem): let B be a K-algebra with `[Ring B]` (not necessarily commutative), and let b : Fin N → B satisfy b_j b_k = b_k b_j for all j, k. Then there is exactly one K-algebra homomorphism φ : PolyAlg K N → B with φ(X_j) = b_j for all j. In other words, PolyAlg K N is the free associative unital K-algebra on N pairwise commuting generators.

**`existsUnique_lift_comm`** (theorem): let C be a commutative ring with `[Algebra K C]`, and let b : Fin N → C be arbitrary. Then there is exactly one K-algebra homomorphism φ : PolyAlg K N → C with φ(X_j) = b_j for all j. In other words, PolyAlg K N is the free commutative K-algebra on N generators.

**`mono`** (definition; K, N explicit): mono K N α := ∏_{j ∈ supp α} X_j^{α_j} = X^α, the monomial with coefficient 1.

**`mono_zero`** (theorem): mono K N 0 = 1.

**`mono_add`** (theorem): for all multi-indices α, β, X^{α+β} = X^α·X^β.

**`mono_single`** (theorem): for every j, mono K N (e_j) = X_j.

**`map_mono`** (theorem): let B be a **commutative** ring with `[Algebra K B]`, let φ : PolyAlg K N →ₐ[K] B, and let α be a multi-index. Then φ(X^α) = ∏_{j ∈ supp α} φ(X_j)^{α_j}.

NOTE: `map_mono` requires B to be commutative, whereas `lift`, `hom_ext` and `existsUnique_lift` allow noncommutative B. The restriction comes from the right-hand side `Finsupp.prod`, which needs a commutative target monoid. So the lemma does not cover homomorphisms into noncommutative algebras (e.g. matrix algebras), although the identity itself would hold there.

**`toMv`** (definition): the K-algebra homomorphism PolyAlg K N → MvPolynomial (Fin N) K with X_j ↦ MvPolynomial.X j, defined via `lift`.

**`ofMv`** (definition): the K-algebra homomorphism MvPolynomial (Fin N) K → PolyAlg K N given by evaluating at the X_j (`MvPolynomial.aeval (X K N)`), so MvPolynomial.X j ↦ X_j.

**`equivMv`** (definition): the K-algebra isomorphism PolyAlg K N ≃ₐ[K] MvPolynomial (Fin N) K. Its forward map is `toMv` and its inverse is `ofMv`.

**`monoBasis`** (definition; K, N explicit): a K-basis of PolyAlg K N indexed by the multi-indices α ∈ Fin N →₀ ℕ. It is Mathlib's monomial basis of MvPolynomial (α ↦ monomial α 1) transported along equivMv⁻¹.

**`monoBasis_apply`** (theorem): for every α, monoBasis K N α = mono K N α = X^α. Hence the monomials {X^α} form a K-basis of PolyAlg K N.

**`coeffEquiv`** (definition; K, N explicit): the coordinate isomorphism of `monoBasis`. It is a linear isomorphism PolyAlg K N ≃ₗ[K] ((Fin N →₀ ℕ) →₀ K) sending p to the function α ↦ (coefficient of X^α in p).

**`coeffEquiv_X`** (theorem): coeffEquiv(X_j) = single(e_j, 1). (Lean: `fun₀ | fun₀ | j => 1 => 1`.)

**`coeffEquiv_mono`** (theorem): coeffEquiv(X^α) = single(α, 1).

**`coeffEquiv_one`** (theorem): coeffEquiv(1) = single(0, 1).

**`coeffEquiv_symm_single`** (theorem): for every α and c ∈ K, coeffEquiv⁻¹(single(α, c)) = c·X^α.

**`coeffEquiv_mul`** (theorem): for all p, q ∈ PolyAlg K N,
coeffEquiv(p·q) = (polyAlgX N (Algebras.fieldAlg K)).mul (coeffEquiv p) (coeffEquiv q).
In words, the coefficient function of a product is the product of the coefficient functions in the polynomial algebra `polyAlgX` over the coefficient algebra `fieldAlg K` (see §4). If `fieldAlg K` is K with its own multiplication, this is the Cauchy convolution (f ⋆ g)(γ) = Σ_{α+β=γ} f(α)·g(β).

NOTE: `Algebras.fieldAlg K` is used here but its body is **not** in the provided files. From the statement it must be a term of Alg K K, because `polyAlgX N (fieldAlg K)` acts on (Fin N →₀ ℕ) →₀ K. That it is the field multiplication of K is a plausible assumption that could not be checked. The meaning of `coeffEquiv_mul` depends on it.

**`sum_coeff_smul_mono`** (theorem): every p ∈ PolyAlg K N equals Σ_{α ∈ supp coeffEquiv(p)} coeffEquiv(p)(α)·X^α. This is the expansion in the monomial basis.

---

## 2. V-valued polynomials `PolyV V N` and the coefficientwise grading `polyDeg` (file P02)

**`PolyV`** (abbrev; PolyV V N lives in the universe of V; only `[AddCommGroup V]` is needed to form it). PolyV V N := (Fin N →₀ ℕ) →₀ V, the finitely supported functions from multi-indices to V. An element p is read as the "V-valued polynomial" Σ_α p(α) X^α. If V is a K-vector space, PolyV V N is a K-vector space with pointwise operations.

NOTE: None of the 84 declarations defines a PolyAlg K N-module structure on PolyV V N. The only link to PolyAlg K N ⊗ V is the linear isomorphism `tensorEquiv` (§3). Multiplicative structure on PolyV exists only in the form `polyAlgX` / `polyModule` (§4), i.e. with coefficients in an Alg or an AlgModule.

**`vmono`** (abbrev; no K involved): vmono α v := single(α, v), the V-valued monomial v·X^α.

**`sum_vmono`** (theorem; only `[AddCommGroup V]`): for every p ∈ PolyV V N, Σ_{α ∈ supp p} vmono α (p(α)) = p.

**`polyDeg`** (definition; K and N explicit). Data: a K-vector space V, an arbitrary index type Γ (no structure at all), a family Vg : Γ → Submodule K V, and γ ∈ Γ. Then polyDeg K N Vg γ is the subspace of PolyV V N obtained as the image of the coefficientwise inclusion PolyV (Vg γ) N → PolyV V N. It consists of the V-valued polynomials all of whose coefficients lie in Vg(γ); informally it is Vg(γ)[X₀, …, X_{N−1}].

NOTE: The name `polyDeg` is misleading, and it hides a convention. The definition has nothing to do with the polynomial (total) degree in the X_j. It is the grading of V-valued polynomials induced **coefficientwise** from a grading (or any family) Vg of V. The variables X_j have degree 0 and, in the sign conventions of §4, even parity. Polynomial degree in X plays no role in any of the 84 declarations.

**`mem_polyDeg`** (theorem; Γ arbitrary): p ∈ polyDeg K N Vg γ ⇔ p(α) ∈ Vg(γ) for every multi-index α.

**`vmono_mem_polyDeg`** (theorem; Γ arbitrary): if v ∈ Vg(γ), then vmono α v ∈ polyDeg K N Vg γ for every α.

**`polyDeg_induction`** (theorem; Γ, Vg, γ arbitrary): an induction principle. Let P be a predicate on PolyV V N such that
- P(0) holds;
- P(p) and P(q) imply P(p + q);
- P(vmono α v) holds for every α and every v ∈ Vg(γ).

Then P(p) holds for every p ∈ polyDeg K N Vg γ.

**`polyDeg_isGraded`** (theorem): let Γ be an additive commutative group with decidable equality and Vg : Γ → Submodule K V. If IsGraded Vg (V = ⊕_γ Vg(γ) internally), then IsGraded (polyDeg K N Vg), i.e. PolyV V N = ⊕_γ polyDeg K N Vg γ internally.

NOTE: In `polyDeg_isGraded`, the hypothesis `[AddCommGroup Γ]` is not used in the statement. The `#check` output prints it without a binder name, and `IsGraded` needs only decidable equality on Γ. It is a superfluous assumption that only narrows the lemma's applicability.

---

## 3. Tensor identification, substitution, pull-back and the GL_N-action (file P03)

**`tensorEquiv`** (definition; K, N, V explicit): a linear isomorphism PolyAlg K N ⊗_K V ≃ₗ[K] PolyV V N. It is the composite of
1. coeffEquiv ⊗ id_V : PolyAlg K N ⊗ V ≃ ((Fin N →₀ ℕ) →₀ K) ⊗ V, and
2. Mathlib's `TensorProduct.finsuppScalarLeft` : ((Fin N →₀ ℕ) →₀ K) ⊗ V ≃ (Fin N →₀ ℕ) →₀ V, which sends single(α, c) ⊗ v ↦ single(α, c·v).

**`tensorEquiv_tmul_apply`** (theorem): for q ∈ PolyAlg K N, v ∈ V and every multi-index β, tensorEquiv(q ⊗ v)(β) = coeffEquiv(q)(β)·v.

**`tensorEquiv_mono_tmul`** (theorem): tensorEquiv(X^α ⊗ v) = vmono α v.

**`tensorEquiv_symm_vmono`** (theorem): tensorEquiv⁻¹(vmono α v) = X^α ⊗ v.

**`evalAt`** (definition; V explicit). For an N-tuple of polynomials y : Fin N → PolyAlg K N, evalAt V y : PolyV V N →ₗ[K] PolyV V N is the linear map

p ↦ Σ_{α ∈ supp p} tensorEquiv(y^α ⊗ p(α)), where y^α = ∏_j y_j^{α_j} ∈ PolyAlg K N.

Mathematically this is the substitution X_j := y_j(X) in the V-valued polynomial p, i.e. (evalAt V y p)(X) = p(y(X)).

NOTE: The name `evalAt` is misleading. The map does not evaluate at a point of K^N. It substitutes the polynomials y_j for the variables, giving a linear endomorphism of PolyV V N. Evaluation at a point c ∈ K^N is only the special case y_j = c_j·1, whose result is concentrated in multi-index 0.

**`evalAt_apply`** (theorem): the defining formula holds: evalAt V y p = Σ_{α ∈ supp p} tensorEquiv(y^α ⊗ p(α)).

**`evalAt_vmono`** (theorem): evalAt V y (vmono α v) = tensorEquiv(y^α ⊗ v).

**`evalAt_eq`** (theorem): for every y : Fin N → PolyAlg K N,

evalAt V y = tensorEquiv ∘ (lift y ⋯ ⊗ id_V) ∘ tensorEquiv⁻¹.

Here lift y ⋯ is the K-algebra endomorphism of PolyAlg K N with X_j ↦ y_j. The commutation proof is displayed as `⋯`; such a proof always exists because PolyAlg K N is commutative. So evalAt is the base change to V of the substitution endomorphism of PolyAlg K N.

**`linSub`** (definition; K, N explicit). For A ∈ Mat_N(K) and j ∈ Fin N, linSub K N A j := Σ_k A_{jk}·X_k ∈ PolyAlg K N. This is the linear form given by the j-th row of A, i.e. (AX)_j, where X = (X₀, …, X_{N−1})ᵀ is a column vector.

**`substAlg`** (definition): for A ∈ Mat_N(K), substAlg A : PolyAlg K N →ₐ[K] PolyAlg K N is the K-algebra endomorphism with X_j ↦ Σ_k A_{jk} X_k (defined via `lift`). In other words, f(X) ↦ f(AX), the linear change of variables.

**`substAlg_one`** (theorem): substAlg 1 = id, where 1 is the identity matrix.

**`substAlg_mul`** (theorem): for all A, B ∈ Mat_N(K), substAlg(A·B) = substAlg(B) ∘ substAlg(A).

NOTE: `substAlg` and `pull` are **contravariant** in the matrix: A ↦ substAlg A reverses products. This is consistent with the reading f(X) ↦ f(AX), since f((AB)X) is obtained by first substituting A and then B. The variables transform as a column vector, (AX)_j = Σ_k A_{jk} X_k. A reader expecting a row-vector convention (X ↦ XA, or Aᵀ) gets the transposed formulas.

**`pull`** (definition; V explicit): for A ∈ Mat_N(K), pull V A := evalAt V (linSub K N A) : PolyV V N →ₗ[K] PolyV V N. In words, p(X) ↦ p(AX): pull-back of V-valued polynomial functions along x ↦ Ax. It is defined for **every** matrix A, invertible or not.

**`pull_apply`** (theorem): pull V A p = Σ_{α ∈ supp p} tensorEquiv((AX)^α ⊗ p(α)), where (AX)^α = ∏_j (Σ_k A_{jk} X_k)^{α_j}.

**`pull_apply_apply`** (theorem): coefficient formula. For every multi-index β,
(pull V A p)(β) = Σ_{α ∈ supp p} c_{α,β}·p(α), where c_{α,β} = coeffEquiv((AX)^α)(β) is the coefficient of X^β in (AX)^α.

**`pull_vmono`** (theorem): pull V A (vmono α v) = tensorEquiv((AX)^α ⊗ v).

**`pull_eq`** (theorem): pull V A = tensorEquiv ∘ (substAlg A ⊗ id_V) ∘ tensorEquiv⁻¹.

**`pull_one`** (theorem): pull V 1 = id.

**`pull_mul`** (theorem): for all A, B ∈ Mat_N(K), pull V (A·B) = pull V B ∘ pull V A. This is contravariant; see the NOTE at `substAlg_mul`.

**`pull_mem_endDeg`** (theorem). Hypotheses:
- Γ is an additive commutative group (a `[DecidableEq Γ]` is also assumed);
- Vg : Γ → Submodule K V is an **arbitrary** family;
- A ∈ Mat_N(K) is arbitrary.

Conclusion: pull V A ∈ homDeg (polyDeg K N Vg) (polyDeg K N Vg) 0. That is, pull V A maps polyDeg K N Vg γ' into polyDeg K N Vg (0 + γ') for every γ': it has degree 0 for the coefficientwise grading. The name says "endDeg", but the statement uses `homDeg` with equal source and target families.

NOTE: In `pull_mem_endDeg` and `glAct_mem_endDeg`, the hypothesis `[DecidableEq Γ]` is not used in the statement; `#check` prints it without a binder name. Also, Vg is not assumed to be a grading. Apart from that superfluous instance argument, both statements are as general as possible.

**`pullEquiv`** (definition; V explicit): for A ∈ GL_N(K), the linear automorphism of PolyV V N with forward map pull V ↑A and inverse map pull V ↑(A⁻¹). It is built with `LinearEquiv.ofLinearMap` from these two maps.

**`pullEquiv_apply`** (theorem): pullEquiv V A p = pull V ↑A p.

**`pullEquiv_symm_apply`** (theorem): (pullEquiv V A)⁻¹ p = pull V ↑A⁻¹ p. The `#check` notation `↑A⁻¹` is the coercion of the inverse taken in GL_N(K), as in the body of `pullEquiv`. This equals the inverse matrix of ↑A, so the two readings agree.

**`glAct`** (definition; V explicit): the monoid homomorphism GL_N(K) →* Module.End K (PolyV V N) given by A ↦ pull V ↑(A⁻¹), i.e. (A·p)(X) = p(A⁻¹X). Because it is a monoid homomorphism, glAct(1) = id and glAct(AB) = glAct(A) ∘ glAct(B). It is a left action (representation) of GL_N(K) on PolyV V N that acts only on the variables and trivially on the coefficients in V.

NOTE: `glAct` takes values in Module.End (the monoid of all linear endomorphisms), not in the group of linear automorphisms. Invertibility of glAct A is visible only through `glAct_apply` / `pullEquiv`.

**`glAct_apply`** (theorem): glAct V A p = (pullEquiv V A)⁻¹ p. With `pullEquiv_symm_apply`, this is pull V ↑A⁻¹ p.

**`glAct_mem_endDeg`** (theorem): let Γ be an additive commutative group (`[DecidableEq Γ]` is assumed but unused), let Vg : Γ → Submodule K V be arbitrary, and let A ∈ GL_N(K). Then glAct V A ∈ homDeg (polyDeg K N Vg) (polyDeg K N Vg) 0: the action preserves each polyDeg K N Vg γ'.

---

## 4. Polynomial extension of bilinear maps, algebras and modules (file P04)

### Bilinear extension

**`polyBilinAux`** (definition, auxiliary). Data: K-vector spaces U, W, Z, a bilinear map f : U × W → Z, and a multi-index α. Then polyBilinAux f α : U →ₗ PolyV W N →ₗ PolyV Z N is the bilinear map

(u, q) ↦ Σ_{β ∈ supp q} single(α + β, f(u, q(β))).

This is "multiply the monomial u·X^α by q".

**`polyBilin`** (definition): for f : U × W → Z bilinear, polyBilin f : PolyV U N →ₗ PolyV W N →ₗ PolyV Z N is the bilinear map

(p, q) ↦ Σ_{α ∈ supp p} polyBilinAux f α (p(α), q) = Σ_{α,β} single(α + β, f(p(α), q(β))).

Equivalently, (polyBilin f p q)(γ) = Σ_{α+β=γ} f(p(α), q(β)). This is the Cauchy-product extension of f to polynomials, with variables that are central, commuting and carry no sign.

**`polyBilin_single`** (theorem): polyBilin f (single(α, u)) (single(β, w)) = single(α + β, f(u, w)).

**`polyBilin_mem`** (theorem). Hypotheses:
- Γ is any type with an addition (`[Add Γ]` only, no other axioms);
- Ug, Wg, Zg are **arbitrary** families of subspaces of U, W, Z (not assumed to be gradings);
- f(Ug(γ), Wg(δ)) ⊆ Zg(γ + δ) for all γ, δ, written as: u ∈ Ug γ and w ∈ Wg δ imply f u w ∈ Zg(γ+δ).

Conclusion: for all γ, δ, p ∈ polyDeg K N Ug γ and q ∈ polyDeg K N Wg δ imply polyBilin f p q ∈ polyDeg K N Zg (γ + δ).

### The algebra 𝒜[X]

**`polyAlgX`** (definition; N explicit): for m : Alg K 𝒜, polyAlgX N m : Alg K (PolyV 𝒜 N) is `Alg.ofBilin (polyBilin m.toBilin)`. Its product is (P ⋆ Q)(γ) = Σ_{α+β=γ} P(α)·Q(β). These are polynomials 𝒜[X₀, …, X_{N−1}] with coefficients in the possibly non-associative, non-unital algebra 𝒜; informally 𝒜 ⊗ K[X].

**`polyAlgX_mul`** (theorem): (polyAlgX N m).mul P Q = polyBilin m.toBilin P Q.

**`polyAlgX_mul_single`** (theorem): single(α, a) ⋆ single(β, b) = single(α + β, a·b). In other words, (aX^α)(bX^β) = (ab)X^{α+β}.

**`polyAlgX_isAssoc`** (theorem): if m is associative, then polyAlgX N m is associative.

**`polyAlgX_isUnitElem`** (theorem): if e is a two-sided unit of m, then single(0, e) = e·X⁰ is a two-sided unit of polyAlgX N m.

**`polyAlgX_isGradedAlg`** (theorem): let Γ be an additive commutative group with decidable equality. If IsGradedAlg m Ag, then IsGradedAlg (polyAlgX N m) (polyDeg K N Ag). So 𝒜[X] is graded by the degree of its coefficients.

**`polyAlgX_isGradedCommAlg`** (theorem): under the same assumptions on Γ, IsGradedCommAlg m Ag par implies IsGradedCommAlg (polyAlgX N m) (polyDeg K N Ag) par, with the same parity par.

**`polyAlgX_isGradedLieAlg`** (theorem): under the same assumptions on Γ, IsGradedLieAlg m Ag par implies IsGradedLieAlg (polyAlgX N m) (polyDeg K N Ag) par. This is the polynomial "current" Lie superalgebra 𝔤[X].

NOTE: In all `polyAlgX` statements the variables X_j are central, mutually commuting, of degree 0 and even: no sign appears in `polyAlgX_mul_single`, and the grading is `polyDeg`. This is why graded commutativity, the super-Lie identities and the grading transfer to 𝒜[X] with the **same** par. Odd (Grassmann) variables and variables of nonzero degree are not covered.

### Graded "anticommutative" algebras

**`IsGradedAnticommAlg`** (structure, Prop). Data: K a field, 𝒜 a K-vector space, Γ an additive commutative group with decidable equality, m : Alg K 𝒜, Ag : Γ → Submodule K 𝒜, par : Γ →+ ZMod 2. IsGradedAnticommAlg m Ag par has two fields:
- `toIsGradedAlg`: IsGradedAlg m Ag;
- `anticomm`: for A ∈ Ag(γ) and B ∈ Ag(γ'), A·B = −sgn(γ,γ')·B·A.

**`IsGradedAnticommAlg.mk`** (constructor): from a proof of IsGradedAlg m Ag and a proof that A·B = −sgn(γ,γ')·B·A for all A ∈ Ag(γ), B ∈ Ag(γ'), one gets IsGradedAnticommAlg m Ag par.

**`IsGradedAnticommAlg.anticomm`** (projection): if IsGradedAnticommAlg m Ag par holds, then A·B = −sgn(γ,γ')·B·A for all γ, γ' and all A ∈ Ag(γ), B ∈ Ag(γ').

**`IsGradedAnticommAlg.toIsGradedAlg`** (projection): IsGradedAnticommAlg m Ag par implies IsGradedAlg m Ag.

NOTE: The sign convention of `IsGradedAnticommAlg` is A·B = −(−1)^{|A||B|}·B·A. Even–even and even–odd pairs anticommute, and odd–odd pairs commute; this is the super-antisymmetry of Lie superalgebras. In algebraic topology, "graded anticommutative" usually means A·B = (−1)^{|A||B|}·B·A. Here that condition is `IsGradedCommAlg`, not `IsGradedAnticommAlg`, so the name may mislead. Two degenerate cases: for par = 0 the condition is plain anticommutativity A·B = −B·A on homogeneous elements, and in characteristic 2 it coincides with commutativity.

NOTE: The `anticomm` field is word for word the same condition as the `antisymm` field of `DiffAlg.IsGradedLieAlg`, so IsGradedAnticommAlg is "IsGradedLieAlg without the Jacobi identity". It is declared in the `Poly` namespace even though it is a general notion that does not involve polynomials.

**`polyAlgX_anticomm`** (theorem). Hypotheses:
- Γ is an additive commutative group (no decidable equality needed and **no grading hypothesis**);
- Ag : Γ → Submodule K 𝒜 is arbitrary, and par is arbitrary;
- m satisfies A·B = −sgn(γ,γ')·B·A for all A ∈ Ag(γ), B ∈ Ag(γ').

Conclusion: for all γ, γ', P ∈ polyDeg K N Ag γ and Q ∈ polyDeg K N Ag γ' imply P ⋆ Q = −sgn(γ,γ')·Q ⋆ P in polyAlgX N m. The `#check` output shows the sign as `↑(sgn par γ γ')`, a cast of ±1; any reading of the cast gives the same scalar action.

**`polyAlgX_isGradedAnticommAlg`** (theorem): let Γ be an additive commutative group with decidable equality. Then IsGradedAnticommAlg m Ag par implies IsGradedAnticommAlg (polyAlgX N m) (polyDeg K N Ag) par.

### Modules over 𝒜[X]

**`polyModule`** (definition; N explicit). Given μ : AlgModule m e M (with m : Alg K 𝒜 and e ∈ 𝒜 implicit), polyModule N μ is the AlgModule over (polyAlgX N m) with unit element single(0, e), on PolyV M N. Its action is polyBilin(μ.act): (P·x)(γ) = Σ_{α+β=γ} P(α)·x(β). No associativity of m and no unit property of e are assumed; the definition only takes μ.

**`polyModule_act_single`** (theorem): single(α, a)·single(β, x) = single(α + β, a·x). In other words, (aX^α)·(xX^β) = (a·x)X^{α+β}.

**`polyModule_isGraded`** (theorem): let Γ be an additive commutative group with decidable equality. Then IsGradedAlgModule m Ag e μ Mg implies

IsGradedAlgModule (polyAlgX N m) (polyDeg K N Ag) (single(0, e)) (polyModule N μ) (polyDeg K N Mg).

Because of how `IsGradedAlgModule` is defined, this conclusion includes that polyAlgX N m is associative, that single(0, e) is its unit, that 𝒜[X] and M[X] are graded coefficientwise, and that 𝒜[X]_γ·M[X]_δ ⊆ M[X]_{γ+δ}.

### General observations

NOTE: The degenerate case N = 0 is allowed everywhere. Fin 0 is empty, PolyAlg K 0 ≅ K, PolyV V 0 ≅ V (only the multi-index 0), and GL_0(K) is trivial. All statements stay meaningful but become trivial.

NOTE: None of the 84 declarations relates the substitution or GL_N-action (`evalAt`, `pull`, `glAct`) to the multiplicative structures of §4. For example, nothing states that pull V A is an algebra endomorphism of polyAlgX N m, or that it is compatible with `polyModule`. Likewise, there is no PolyAlg K N-module structure on PolyV V N, and no GL_N-action on PolyAlg K N itself (only `substAlg`, without an inverse/equivalence version).

---

## Names covered

All 84 names from `checks_raw.txt` are translated above (prefix `PersonalBasicMath.Poly.` omitted):

1. IsGradedAnticommAlg
2. IsGradedAnticommAlg.anticomm
3. IsGradedAnticommAlg.mk
4. IsGradedAnticommAlg.toIsGradedAlg
5. PolyAlg
6. PolyV
7. Rel
8. Rel.comm
9. X
10. X_mul_X
11. coeffEquiv
12. coeffEquiv_X
13. coeffEquiv_mono
14. coeffEquiv_mul
15. coeffEquiv_one
16. coeffEquiv_symm_single
17. equivMv
18. evalAt
19. evalAt_apply
20. evalAt_eq
21. evalAt_vmono
22. existsUnique_lift
23. existsUnique_lift_comm
24. glAct
25. glAct_apply
26. glAct_mem_endDeg
27. hom_ext
28. instCommRing
29. lift
30. lift_X
31. linSub
32. map_mono
33. mem_polyDeg
34. mono
35. monoBasis
36. monoBasis_apply
37. mono_add
38. mono_single
39. mono_zero
40. ofMv
41. polyAlgX
42. polyAlgX_anticomm
43. polyAlgX_isAssoc
44. polyAlgX_isGradedAlg
45. polyAlgX_isGradedAnticommAlg
46. polyAlgX_isGradedCommAlg
47. polyAlgX_isGradedLieAlg
48. polyAlgX_isUnitElem
49. polyAlgX_mul
50. polyAlgX_mul_single
51. polyAlg_mul_comm
52. polyBilin
53. polyBilinAux
54. polyBilin_mem
55. polyBilin_single
56. polyDeg
57. polyDeg_induction
58. polyDeg_isGraded
59. polyModule
60. polyModule_act_single
61. polyModule_isGraded
62. pull
63. pullEquiv
64. pullEquiv_apply
65. pullEquiv_symm_apply
66. pull_apply
67. pull_apply_apply
68. pull_eq
69. pull_mem_endDeg
70. pull_mul
71. pull_one
72. pull_vmono
73. substAlg
74. substAlg_mul
75. substAlg_one
76. sum_coeff_smul_mono
77. sum_vmono
78. tensorEquiv
79. tensorEquiv_mono_tmul
80. tensorEquiv_symm_vmono
81. tensorEquiv_tmul_apply
82. toMv
83. vmono
84. vmono_mem_polyDeg

Count of names covered: 84 of 84.

Count of NOTE lines: 18.

---

## Supplement (added by the main session after the comparison, not by the independent agent)

The unused hypothesis `[DecidableEq Γ]` was removed from `pull_mem_endDeg` and `glAct_mem_endDeg` (NOTE on lines 281 ff.).
New `#check` output (`checks2_raw.txt`): the statements are otherwise unchanged. `[AddCommGroup Γ]` in `polyDeg_isGraded`
stays: it is not needed by the statement but by the proof (the criterion for internal direct sums that the proof uses),
and every grading of the project is indexed by an abelian group.

```
@PersonalBasicMath.Poly.pull_mem_endDeg : ∀ {K : Type u_1} [inst : Field K] {N : ℕ} {V : Type u_2}
  [inst_1 : AddCommGroup V] [inst_2 : Module K V] {Γ : Type u_3} [inst_3 : AddCommGroup Γ] (Vg : Γ → Submodule K V)
  (A : Matrix (Fin N) (Fin N) K),
  PersonalBasicMath.Poly.pull V A ∈
    PersonalBasicMath.DiffAlg.homDeg (PersonalBasicMath.Poly.polyDeg K N Vg) (PersonalBasicMath.Poly.polyDeg K N Vg) 0
@PersonalBasicMath.Poly.glAct_mem_endDeg : ∀ {K : Type u_1} [inst : Field K] {N : ℕ} {V : Type u_2}
  [inst_1 : AddCommGroup V] [inst_2 : Module K V] {Γ : Type u_3} [inst_3 : AddCommGroup Γ] (Vg : Γ → Submodule K V)
  (A : GL (Fin N) K),
  (PersonalBasicMath.Poly.glAct V) A ∈
    PersonalBasicMath.DiffAlg.homDeg (PersonalBasicMath.Poly.polyDeg K N Vg) (PersonalBasicMath.Poly.polyDeg K N Vg) 0
```
