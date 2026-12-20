# Back-translation B — files S09, S10, S11, S13

Prefix `PersonalBasicMath.AdvLinAlg.` is omitted. Source: `/home/claude/blueprint/BT_B_input.txt` only (plus Mathlib sources for the meaning of Mathlib names).

**Conventions used below (literal from the Lean types).**

* Throughout, `K` is an arbitrary **field** (`Field K`), no assumption on the characteristic unless `CharZero K` is stated. "K-vector space" = `AddCommGroup` + `Module K`. **No finite-dimensionality unless stated.**
* `V ⊗ W` = Mathlib's `TensorProduct K V W` (the usual tensor product over K); `v ⊗ w` its pure tensors. Where the ground ring is not K it is written (`ℂ ⊗_ℝ E`).
* `V^{⊗r}` = Mathlib's `TensorPower K r V` = `⨂[K]^r V`, the tensor product of the constant family `V` indexed by `Fin r = {0,…,r−1}`; for `v : Fin r → V`, `v₀⊗…⊗v_{r−1}` denotes `PiTensorProduct.tprod K v`. For `r = 0` this is a 1-dimensional space spanned by the empty tensor.
* `V* = Module.Dual K V = Hom_K(V, K)`. `Hom(V,W)` = K-linear maps `V →ₗ[K] W` (itself a K-vector space).
* A *bilinear form* on V is `LinearMap.BilinForm K V = V →ₗ V →ₗ K`; write `g(x,y)`. `g.flip(x,y) := g(y,x)`.
  *Nondegenerate* (Mathlib `LinearMap.Nondegenerate`) = left-separating (`g(x,·)=0 ⇒ x=0`) **and** right-separating (`g(·,y)=0 ⇒ y=0`). *Symmetric* (`IsSymm`): `g(x,y)=g(y,x)`. *IsAntisymm* (given): `g(x,y) = −g(y,x)`.
* `dim` = `Module.finrank` (Mathlib convention: `finrank = 0` for infinite-dimensional spaces).
* `S_r` = `Equiv.Perm (Fin r)`; Mathlib's product `σ * τ` is composition `σ ∘ τ`.
* In S13: `G_r := tensorPowerForm g r`; for `μ : Fin r → ι`, `e_μ := e_{μ(0)}⊗…⊗e_{μ(r−1)}` and `m_j(μ) := #{ i ∈ Fin r : μ(i) = j }`.
* "Monotone" = weakly increasing, "StrictMono" = strictly increasing.
* `Ps, Pa, permAct, SymPow, AltPow, symPowBasis, altPowBasis, IsAntisymm` are as described in the task (taken as given). Since `Ps, Pa` contain the factor `(r!)⁻¹` and Lean has `0⁻¹ = 0`, in characteristic `p ≤ r` one gets `Ps = Pa = 0` on `V^{⊗r}` and `SymPow K V r = AltPow K V r = 0`.

---

## File S09

* **tmul_bilinear** — theorem. Let V, W be K-vector spaces. For all `α₁, α₂ ∈ K`, `v₁, v₂ ∈ V`, `w ∈ W`:
  `(α₁v₁ + α₂v₂) ⊗ w = α₁ (v₁ ⊗ w) + α₂ (v₂ ⊗ w)` in `V ⊗ W`.

* **tmul_bilinear'** — theorem. Same setting. For all `α₁, α₂ ∈ K`, `v ∈ V`, `w₁, w₂ ∈ W`:
  `v ⊗ (α₁w₁ + α₂w₂) = α₁ (v ⊗ w₁) + α₂ (v ⊗ w₂)`.

* **tensor_universal** — theorem. Let V, W, L be K-vector spaces and let `Ψ` be a K-bilinear map `V × W → L`, given in curried form as a K-linear map `V → Hom(W, L)`. Then there exists a **unique** K-linear map `Ψ' : V ⊗ W → L` with `Ψ'(v ⊗ w) = Ψ(v)(w)` for all `v ∈ V`, `w ∈ W`.

* **biLinEquivHomTensor** — definition. For K-vector spaces V, W, L: the K-linear isomorphism
  `Hom(V, Hom(W, L)) ≅ Hom(V ⊗ W, L)` given by Mathlib's `TensorProduct.lift.equiv`: a (curried) bilinear map `f` is sent to the unique linear map with `v ⊗ w ↦ f(v)(w)`; the inverse sends `h` to `v ↦ (w ↦ h(v ⊗ w))`.

* **biLinEquivHomTensor'** — definition. For K-vector spaces V, W, L: a K-linear isomorphism from the K-subspace `biLin K V W L` (viewed as a vector space) onto `Hom(V ⊗ W, L)`, defined as the composite of `biLinEquiv K V W L : biLin K V W L ≅ Hom(V, Hom(W, L))` with `biLinEquivHomTensor`.
  NOTE: `biLin` and `biLinEquiv` are not defined in the input (other file). From the types, `biLin K V W L` is a K-submodule of some ambient space (presumably the bilinear maps inside all maps `V × W → L`) and `biLinEquiv` a K-linear isomorphism onto `Hom(V, Hom(W,L))`; what they actually are cannot be checked here.

* **tensorBasis** — definition. Given a basis `e = (e_μ)_{μ∈ι}` of V and a basis `f = (f_ν)_{ν∈κ}` of W (arbitrary index sets, possibly infinite), the basis of `V ⊗ W` indexed by `ι × κ` given by Mathlib's `Basis.tensorProduct e f`.

* **tensorBasis_apply** — theorem. With e, f as above, for all `μ ∈ ι`, `ν ∈ κ`: the `(μ,ν)`-th vector of `tensorBasis e f` is `e_μ ⊗ f_ν`.

* **tensor_char** — theorem. Let V, W, T be K-vector spaces, `e` a basis of V indexed by ι, `f` a basis of W indexed by κ, `β : V × W → T` a K-bilinear map (curried), and `B` a basis of T indexed by `ι × κ`. If `B_{(μ,ν)} = β(e_μ, f_ν)` for all `μ ∈ ι`, `ν ∈ κ`, then the induced linear map `V ⊗ W → T`, `v ⊗ w ↦ β(v, w)` (Mathlib `TensorProduct.lift β`), is bijective.

* **tensor_char_any_basis** — theorem. Same data and same hypothesis `B_{(μ,ν)} = β(e_μ, f_ν)` for all μ, ν. Then for every basis `e'` of V (indexed by any ι') and every basis `f'` of W (indexed by any κ') there exists a basis `B'` of T indexed by `ι' × κ'` with `B'_{(μ,ν)} = β(e'_μ, f'_ν)` for all `μ ∈ ι'`, `ν ∈ κ'`.

* **bilinGenerators** — definition. Let `K^{(V×W)}` be the free K-vector space on the set `V × W` (finitely supported functions `V × W → K`, Mathlib `Finsupp`), and `δ_{(v,w)}` the function equal to 1 at `(v,w)` and 0 elsewhere. `bilinGenerators K V W` is the subset of `K^{(V×W)}` consisting of all elements
  `δ_{(α₁v₁+α₂v₂, w)} − α₁ δ_{(v₁,w)} − α₂ δ_{(v₂,w)}` (`α_i ∈ K, v_i ∈ V, w ∈ W`)
  together with all elements
  `δ_{(v, α₁w₁+α₂w₂)} − α₁ δ_{(v,w₁)} − α₂ δ_{(v,w₂)}` (`α_i ∈ K, v ∈ V, w_i ∈ W`).

* **bilinRel** — definition. The K-linear span of `bilinGenerators K V W` in `K^{(V×W)}`.

* **TensorConstr** — definition (type abbreviation). The quotient vector space `K^{(V×W)} / bilinRel K V W`.

* **tmulC** — definition. For `v ∈ V`, `w ∈ W`: `tmulC v w` := the class of `δ_{(v,w)}` in `TensorConstr K V W`.

* **tmulC_left** — theorem. For all `α₁, α₂ ∈ K`, `v₁, v₂ ∈ V`, `w ∈ W`:
  `tmulC(α₁v₁ + α₂v₂, w) = α₁ tmulC(v₁, w) + α₂ tmulC(v₂, w)` in `TensorConstr`.

* **tmulC_right** — theorem. For all `α₁, α₂ ∈ K`, `v ∈ V`, `w₁, w₂ ∈ W`:
  `tmulC(v, α₁w₁ + α₂w₂) = α₁ tmulC(v, w₁) + α₂ tmulC(v, w₂)`.

* **mkC** — definition. The K-bilinear map `V × W → TensorConstr K V W`, `(v, w) ↦ tmulC v w` (curried, as a linear map `V → Hom(W, TensorConstr)`); bilinearity is derived from `tmulC_left` / `tmulC_right`.

* **toTensor** — definition. The K-linear map `K^{(V×W)} → V ⊗ W` (Mathlib's tensor product) with `δ_{(v,w)} ↦ v ⊗ w`, i.e. `Σ c_{(v,w)} δ_{(v,w)} ↦ Σ c_{(v,w)} (v ⊗ w)` (Mathlib `Finsupp.linearCombination`).

* **bilinRel_le_ker** — theorem. `bilinRel K V W ⊆ ker(toTensor K V W)`.

* **tensorConstrEquiv** — definition. A K-linear isomorphism `TensorConstr K V W ≅ V ⊗ W` (Mathlib's tensor product). Forward map: the map induced on the quotient by `toTensor` (well defined by `bilinRel_le_ker`), i.e. `[δ_{(v,w)}] ↦ v ⊗ w`; inverse: the linear map `V ⊗ W → TensorConstr` induced by the bilinear map `mkC`, i.e. `v ⊗ w ↦ tmulC v w`.

* **tensorConstrEquiv_tmulC** — theorem. For all `v ∈ V`, `w ∈ W`: `tensorConstrEquiv(tmulC v w) = v ⊗ w`.

* **oprTensor** — definition (abbreviation). For K-linear maps `A₁ : V₁ → W₁`, `A₂ : V₂ → W₂`: the K-linear map `A₁ ⊗ A₂ : V₁ ⊗ V₂ → W₁ ⊗ W₂` = Mathlib's `TensorProduct.map A₁ A₂` (characterised by `v₁ ⊗ v₂ ↦ A₁v₁ ⊗ A₂v₂`).

* **oprTensor_tmul** — theorem. For all `v₁ ∈ V₁`, `v₂ ∈ V₂`: `(A₁ ⊗ A₂)(v₁ ⊗ v₂) = A₁v₁ ⊗ A₂v₂`.

* **oprTensor_unique** — theorem. If `C : V₁ ⊗ V₂ → W₁ ⊗ W₂` is K-linear and `C(v₁ ⊗ v₂) = A₁v₁ ⊗ A₂v₂` for all `v₁, v₂`, then `C = A₁ ⊗ A₂`.

* **oprTensor_comp** — theorem. For K-linear `B₁ : U₁ → V₁`, `B₂ : U₂ → V₂`, `A₁ : V₁ → W₁`, `A₂ : V₂ → W₂`:
  `(A₁ ⊗ A₂) ∘ (B₁ ⊗ B₂) = (A₁ ∘ B₁) ⊗ (A₂ ∘ B₂)` as maps `U₁ ⊗ U₂ → W₁ ⊗ W₂`.

* **finrank_tensor_CC** — theorem. `dim_ℂ (ℂ ⊗_ℂ ℂ) = 1`.

* **finrank_tensor_CR** — theorem. `dim_ℂ (ℂ ⊗_ℝ ℂ) = 2`, where the ℂ-vector-space structure on `ℂ ⊗_ℝ ℂ` is Mathlib's default one: ℂ acts on the **left** factor, `z·(a ⊗ b) = (za) ⊗ b`.
  NOTE: the ℂ-structure on `ℂ ⊗_ℝ ℂ` is fixed silently by instance resolution (left factor). (The dimension would be 2 for the right-factor action too.)

* **tensor_field_matters** — theorem. There is no ℂ-linear isomorphism `ℂ ⊗_ℂ ℂ ≅ ℂ ⊗_ℝ ℂ` (Lean: the type of such isomorphisms is empty), with the ℂ-structure on `ℂ ⊗_ℝ ℂ` as in the previous item.

* **complexification** — definition (type abbreviation). For a real vector space E: `complexification E := ℂ ⊗_ℝ E`. It carries Mathlib's default structures: a ℂ-vector space via the left factor, `z·(w ⊗ v) = (zw) ⊗ v`, and the ordinary ℝ-vector-space structure of the tensor product.

* **finrank_complexification** — theorem. If E is a **finite-dimensional** real vector space, then `dim_ℂ (ℂ ⊗_ℝ E) = dim_ℝ E`.
  NOTE: `dim` = `finrank`, which is 0 for infinite-dimensional spaces; the finite-dimensionality hypothesis is present, so the statement is the intended one.

* **finrank_real_complexification** — theorem. If E is a finite-dimensional real vector space, then `dim_ℝ (ℂ ⊗_ℝ E) = 2 · dim_ℝ E`.

* **complexificationEquivProd** — definition. For a real vector space E (no finiteness): the **ℝ-linear** isomorphism `ℂ ⊗_ℝ E ≅ E × E` obtained as the composite of (i) `ℂ ≅ ℝ × ℝ`, `z ↦ (Re z, Im z)`, tensored with `id_E`; (ii) the distributivity isomorphism `(ℝ × ℝ) ⊗_ℝ E ≅ (ℝ ⊗_ℝ E) × (ℝ ⊗_ℝ E)`, `(a,b) ⊗ v ↦ (a ⊗ v, b ⊗ v)` (Mathlib `TensorProduct.prodLeft`); (iii) `ℝ ⊗_ℝ E ≅ E`, `a ⊗ v ↦ a v`, on each component.

* **complexificationEquivProd_tmul** — theorem. For `z ∈ ℂ`, `v ∈ E`: `complexificationEquivProd(z ⊗ v) = ((Re z)·v, (Im z)·v)`.

---

## File S10

* **tensorSelf** — definition. The K-linear isomorphism `K ⊗_K K ≅ K` = Mathlib `TensorProduct.lid K K` (`a ⊗ b ↦ a·b`).

* **tensorSelf_tmul** — theorem. For `a, b ∈ K`: `tensorSelf(a ⊗ b) = a·b`.

* **tensorAssoc** — definition. For K-vector spaces V, W, L: the K-linear isomorphism `(V ⊗ W) ⊗ L ≅ V ⊗ (W ⊗ L)` = Mathlib `TensorProduct.assoc`.

* **tensorAssoc_tmul** — theorem. For `v ∈ V, w ∈ W, l ∈ L`: `tensorAssoc((v ⊗ w) ⊗ l) = v ⊗ (w ⊗ l)`.

* **tau** — definition. The K-linear isomorphism `τ : V ⊗ W ≅ W ⊗ V` = Mathlib `TensorProduct.comm`.

* **tau_tmul** — theorem. `τ(v ⊗ w) = w ⊗ v`.

* **dualProdEquiv** — definition. For K-vector spaces V, W (no finiteness): the K-linear isomorphism `(V × W)* ≅ V* × W*`, defined as the inverse of Mathlib's `Module.dualProdDualEquivDual`, which sends `(φ, ψ)` to `(v, w) ↦ φ(v) + ψ(w)`. Hence `χ ↦ (v ↦ χ(v,0), w ↦ χ(0,w))`.

* **tensorProdLeft** — definition. For K-vector spaces V, W, L: the K-linear isomorphism `(V × W) ⊗ L ≅ (V ⊗ L) × (W ⊗ L)` = Mathlib `TensorProduct.prodLeft`, `(v, w) ⊗ l ↦ (v ⊗ l, w ⊗ l)`.

* **dualTensorHom_tmul** — theorem. About Mathlib's map `dualTensorHom K V W : V* ⊗ W → Hom(V, W)` (no finiteness): for all `φ ∈ V*`, `w ∈ W`, `v ∈ V`, `dualTensorHom(φ ⊗ w)(v) = φ(v)·w`.

* **homEquivDualTensor** — definition. For K-vector spaces V, W with **V finite-dimensional** (W arbitrary): the K-linear isomorphism `Hom(V, W) ≅ V* ⊗ W`, defined as the inverse of Mathlib's `dualTensorHomEquiv` (the bijection `V* ⊗ W → Hom(V,W)`, `φ ⊗ w ↦ (v ↦ φ(v) w)`).

* **dualTensorHom_identity** — theorem. Let `e = (e_μ)_{μ∈ι}` be a basis of V with ι a finite type (with decidable equality; so V is finite-dimensional), and `e*_μ` the dual basis (`e*_μ(e_ν) = δ_{μν}`, Mathlib `Basis.dualBasis`). Then `dualTensorHom(Σ_μ e*_μ ⊗ e_μ) = id_V`.

* **dualTensorHom_matrix** — theorem. Same e, ι. For every K-linear `A : V → V`:
  `dualTensorHom( Σ_μ Σ_ν [A]_{μν} · (e*_ν ⊗ e_μ) ) = A`,
  where `[A]_{μν}` = Mathlib `LinearMap.toMatrix e e A μ ν` = the μ-th e-coordinate of `A e_ν` (column ν = coordinates of `A e_ν`).

* **oprDual** — definition. For `φ ∈ V*`, `ψ ∈ W*`: the linear functional on `V ⊗ W` given by `tensorSelf ∘ (φ ⊗ ψ)`, where `φ ⊗ ψ : V ⊗ W → K ⊗_K K` is `oprTensor φ ψ`; i.e. `v ⊗ w ↦ φ(v)·ψ(w)`.

* **dualDistrib_eq_oprDual** — theorem. For `φ ∈ V*`, `ψ ∈ W*`: Mathlib's `TensorProduct.dualDistrib K V W : V* ⊗ W* → (V ⊗ W)*` sends `φ ⊗ ψ` to `oprDual φ ψ`.

* **dualTensorEquiv** — definition. For **V and W finite-dimensional**: the K-linear isomorphism `V* ⊗ W* ≅ (V ⊗ W)*` = Mathlib `TensorProduct.dualDistribEquiv` (on pure tensors `(φ ⊗ ψ)(v ⊗ w) = ψ(w)·φ(v)`).
  NOTE: both V and W are assumed finite-dimensional; mathematically one of them suffices (hypothesis stronger than necessary, harmless).

* **homTensorEquiv** — definition. For K-vector spaces `V₁, V₂, W₁, W₂` with **V₁, V₂ finite-dimensional** (W₁, W₂ arbitrary): the K-linear isomorphism `Hom(V₁, W₁) ⊗ Hom(V₂, W₂) ≅ Hom(V₁ ⊗ V₂, W₁ ⊗ W₂)` = Mathlib `homTensorHomEquiv` (`A₁ ⊗ A₂ ↦ TensorProduct.map A₁ A₂`).

* **homTensorEquiv_tmul** — theorem. Same hypotheses. For `A₁ ∈ Hom(V₁,W₁)`, `A₂ ∈ Hom(V₂,W₂)`: `homTensorEquiv(A₁ ⊗ A₂) = oprTensor A₁ A₂`.

* **dualMap_dualTensorHom** — theorem. For K-vector spaces V, W (no finiteness), equality of linear maps `V* ⊗ W → Hom(W*, V*)`:
  `Module.Dual.transpose ∘ dualTensorHom K V W = dualTensorHom K W* V* ∘ (jV K W ⊗ id_{V*}) ∘ τ_{V*,W}`,
  where `transpose(A)(ψ) = ψ ∘ A`, `τ_{V*,W} : V* ⊗ W → W ⊗ V*` is the swap, and `jV K W : W → (W*)*`. On a pure tensor: the transpose of `v ↦ φ(v)w` is `ψ ↦ jV(w)(ψ)·φ`.
  NOTE: `jV` is not defined in the input; the type forces `jV K W : W →ₗ W**`. The statement is the correct formula `(φ⊗w)^T = (ψ ↦ ψ(w)φ)` only if `jV` is the canonical evaluation map `w ↦ (ψ ↦ ψ(w))`.

* **conj_dualTensorHom** — theorem. For `φ ∈ V*`, `w ∈ W`:
  `conj(dualTensorHom(φ ⊗ w)) = dualTensorHom K W* V* (jV(w) ⊗ φ)`, an equality in `Hom(W*, V*)`.
  NOTE: `conj` (and `jV`) are not defined in the input; the type forces `conj : Hom(V, W) → Hom(W*, V*)` (presumably the transpose / conjugate operator). Meaning cannot be verified from the input.

---

## File S11

* **tensorPowerZero** — definition. The K-linear isomorphism `V^{⊗0} ≅ K` = Mathlib `PiTensorProduct.isEmptyEquiv (Fin 0)`: it sends the empty pure tensor (tprod of the empty family) to `1`, hence `c·(empty tensor) ↦ c`.

* **tensorPowerMul** — definition. For `n, m ∈ ℕ`: the K-linear isomorphism `V^{⊗n} ⊗ V^{⊗m} ≅ V^{⊗(n+m)}` = Mathlib `TensorPower.mulEquiv`: `(v₀⊗…⊗v_{n−1}) ⊗ (w₀⊗…⊗w_{m−1}) ↦ v₀⊗…⊗v_{n−1}⊗w₀⊗…⊗w_{m−1}` (concatenation: positions `0..n−1` from the first factor, `n..n+m−1` from the second).

* **TV** — definition (type abbreviation). `TV K V := ⨁_{n∈ℕ} V^{⊗n}`, the external direct sum (families with finitely many nonzero components). Its ring and K-algebra structure are Mathlib's graded structure on tensor powers (`TensorPower.gsemiring`, `TensorPower.galgebra`): homogeneous product via `tensorPowerMul` (concatenation), unit = empty tensor in degree 0.
  NOTE: no instance is declared in the input, so the multiplication used in `TV_of_mul_of`, `TV_one`, `TV_mul_assoc`, `TV_universal` is Mathlib's (hidden via instance resolution).

* **TV_of_mul_of** — theorem. Let `ι_k : V^{⊗k} → TV` be the inclusion of the k-th summand (`DirectSum.of`). For `n, m ∈ ℕ`, `a ∈ V^{⊗n}`, `b ∈ V^{⊗m}`: `ι_n(a) · ι_m(b) = ι_{n+m}(tensorPowerMul(a ⊗ b))`.

* **TV_one** — theorem. The unit of TV is `1 = ι_0(tensorPowerZero⁻¹(1))`, i.e. the element `1 ∈ K ≅ V^{⊗0}` placed in degree 0.

* **TV_mul_assoc** — theorem. For all `a, b, c ∈ TV`: `(a·b)·c = a·(b·c)`.
  NOTE: this is just associativity of Mathlib's ring structure on TV; it has no content beyond that instance.

* **tvι** — definition. The K-linear map `V → TV`, `v ↦ ι_1(v)` (v regarded as a 1-fold tensor in degree 1), built from Mathlib's `PiTensorProduct.subsingletonEquiv` (`V^{⊗1} ≅ V`).

* **tvι_apply** — theorem. For `v ∈ V`: `tvι(v) = ι_1(tprod(i ↦ v))`, where `i` ranges over `Fin 1`.

* **tensorAlgebraEquivDirectSum** — definition. The K-algebra isomorphism `T(V) ≅ TV`, Mathlib `TensorAlgebra.equivDirectSum`, where `T(V)` = Mathlib's `TensorAlgebra K V` (the free unital associative K-algebra on the vector space V, built as a quotient of the free algebra on V, with canonical linear map `ι : V → T(V)`).

* **tensorAlgebraEquivDirectSum_ι** — theorem. For `v ∈ V`: `tensorAlgebraEquivDirectSum(ι(v)) = tvι(v)`.

* **TV_universal** — theorem. For every K-algebra A (a not necessarily commutative unital ring with a K-algebra structure: `Ring A`, `Algebra K A`) and every K-linear map `φ : V → A`, there exists a **unique** K-algebra homomorphism (unital) `F : TV → A` with `F(tvι(v)) = φ(v)` for all `v ∈ V`.

* **tensorAlgebra_universal** — theorem. For every K-algebra A as above and K-linear `φ : V → A` there exists a unique K-algebra homomorphism `φ' : T(V) → A` (Mathlib's `TensorAlgebra K V`) with `φ' ∘ ι = φ` as linear maps.

---

## File S13

* **dualForm** — definition. Let V be **finite-dimensional**, `g` a bilinear form on V and `hn` a proof that g is nondegenerate. Let `♭ = g.toDual hn : V ≅ V*` be Mathlib's isomorphism `v ↦ g(v, ·)`. Then `dualForm g hn` is the bilinear form `g*` on V* defined by `g*(φ, ψ) = g(♭⁻¹φ, ♭⁻¹ψ)` (Mathlib `BilinForm.congr ♭ g`).
  NOTE: `♭` uses the **first** slot, `v ↦ g(v,·)`. For g symmetric or antisymmetric the result is the same as with `v ↦ g(·,v)`, but for a general nondegenerate g this is a convention that matters.

* **dualForm_apply** — theorem. Same hypotheses. For `φ, ψ ∈ V*`: `g*(φ, ψ) = g(♭⁻¹φ, ♭⁻¹ψ)`.

* **dualForm_hat** — theorem. Same hypotheses. For `v, w ∈ V`: `g*(g(v,·), g(w,·)) = g(v, w)`.

* **dualForm_nondegenerate** — theorem. Same hypotheses: `g*` is nondegenerate.

* **dualForm_isSymm** — theorem. Same hypotheses; if g is symmetric then `g*` is symmetric.

* **dualForm_isAntisymm** — theorem. Same hypotheses; if g is antisymmetric (`g(v,w) = −g(w,v)` ∀v,w) then `g*` is antisymmetric.
  NOTE: "IsAntisymm" is skew-symmetry `g(v,w) = −g(w,v)`, not "alternating" (`g(v,v)=0`); in characteristic 2 it coincides with symmetry. No characteristic hypothesis anywhere in S13 for the (anti)symmetry statements.

* **sumForm** — definition. For bilinear forms `g₁` on V₁ and `g₂` on V₂ (no hypotheses): the bilinear form on `V₁ × V₂` given by `((x₁,x₂),(y₁,y₂)) ↦ g₁(x₁,y₁) + g₂(x₂,y₂)` (orthogonal direct sum).

* **sumForm_apply** — theorem. For `x, y ∈ V₁ × V₂`: `sumForm g₁ g₂ (x, y) = g₁(x.1, y.1) + g₂(x.2, y.2)`.

* **tensorForm** — definition. For bilinear forms `g₁` on V₁, `g₂` on V₂: the bilinear form `g₁ ⊗ g₂` on `V₁ ⊗ V₂` = Mathlib `LinearMap.BilinForm.tmul g₁ g₂`, the unique bilinear form with `(v₁ ⊗ v₂, w₁ ⊗ w₂) ↦ g₁(v₁,w₁)·g₂(v₂,w₂)`.

* **tensorForm_tmul** — theorem. For `v₁, w₁ ∈ V₁`, `v₂, w₂ ∈ V₂`: `(g₁ ⊗ g₂)(v₁ ⊗ v₂, w₁ ⊗ w₂) = g₁(v₁,w₁)·g₂(v₂,w₂)`.

* **tensorForm_flip** — theorem. `(g₁ ⊗ g₂).flip = g₁.flip ⊗ g₂.flip`, where `B.flip(x,y) = B(y,x)`.

* **sumForm_nondegenerate** — theorem. (No finiteness.) If g₁ and g₂ are nondegenerate, then `sumForm g₁ g₂` is nondegenerate.

* **tensorForm_separatingLeft** — theorem. If **V₁, V₂ are finite-dimensional** and g₁, g₂ are nondegenerate, then `g₁ ⊗ g₂` is left-separating: for `x ∈ V₁ ⊗ V₂`, if `(g₁⊗g₂)(x, y) = 0` for all y then `x = 0`.
  NOTE: over a field the finite-dimensionality hypotheses are not needed for this conclusion (hypothesis stronger than necessary; same remark for `tensorForm_nondegenerate`, `tensorPowerForm_separatingLeft`, `tensorPowerForm_nondegenerate`). Harmless.

* **tensorForm_nondegenerate** — theorem. Same hypotheses (V₁, V₂ finite-dimensional, g₁, g₂ nondegenerate): `g₁ ⊗ g₂` is nondegenerate.

* **sumForm_isSymm** — theorem. If g₁, g₂ are symmetric then `sumForm g₁ g₂` is symmetric.

* **tensorForm_isSymm** — theorem. If g₁, g₂ are symmetric then `g₁ ⊗ g₂` is symmetric.

* **sumForm_isAntisymm** — theorem. If g₁, g₂ are antisymmetric then `sumForm g₁ g₂` is antisymmetric.

* **tensorForm_isSymm_of_antisymm** — theorem. If g₁, g₂ are both antisymmetric then `g₁ ⊗ g₂` is symmetric.

* **tensorForm_isAntisymm** — theorem. If g₁ is symmetric and g₂ is antisymmetric then `g₁ ⊗ g₂` is antisymmetric.
  NOTE: only the order "symmetric ⊗ antisymmetric" is stated; the case "antisymmetric ⊗ symmetric" is not formalised.

* **prod_ite_perm** — theorem. For a field K, `r ∈ ℕ`, `σ, τ ∈ S_r`: in K, `∏_{i∈Fin r} [σ(i) = τ(i)] = [σ = τ]`, where `[P]` is 1 if P holds and 0 otherwise.
  NOTE: K enters only as the ring where the 0/1 values live (implicit argument); a purely combinatorial fact (σ = τ iff they agree pointwise).

* **tensorPowerForm** — definition. For a bilinear form g on V (no hypotheses) and `r ∈ ℕ`: the bilinear form `G_r` on `V^{⊗r}` defined as Mathlib's `PiTensorProduct.dualDistrib ∘ (⨂^r ♭)`, where `♭ : V → V*`, `v ↦ g(v,·)`; concretely the unique bilinear form with
  `G_r(v₀⊗…⊗v_{r−1}, w₀⊗…⊗w_{r−1}) = ∏_{i=0}^{r−1} g(v_i, w_i)`.
  (For r = 0, under `V^{⊗0} ≅ K`, `G_0(c, d) = c·d`.)

* **tensorPowerForm_tprod** — theorem. For `v, w : Fin r → V`: `G_r(v₀⊗…⊗v_{r−1}, w₀⊗…⊗w_{r−1}) = ∏_{i∈Fin r} g(v_i, w_i)`.

* **TensorType** — definition (type abbreviation). For `r, s ∈ ℕ`: `TensorType K V r s := V^{⊗r} ⊗ (V*)^{⊗s}` (no finiteness).
  NOTE: convention — r = number of vector factors, s = number of covector factors, vector factors written first.

* **tensorTypeForm** — definition. For V **finite-dimensional**, g a bilinear form on V, `hn` a proof that g is nondegenerate, and `r, s ∈ ℕ`: the bilinear form on `V^{⊗r} ⊗ (V*)^{⊗s}` equal to `G_r ⊗ (g*)_s` (Mathlib `BilinForm.tmul`), where `(g*)_s = tensorPowerForm (dualForm g hn) s`; i.e. `(x ⊗ α, y ⊗ β) ↦ G_r(x,y) · (g*)_s(α, β)`.

* **tensorPowerForm_flip** — theorem. For every bilinear form g and r: `(G_r).flip = tensorPowerForm (g.flip) r`.

* **tensorPowerForm_separatingLeft** — theorem. If V is finite-dimensional and g is nondegenerate, then for every `r ∈ ℕ`, `G_r` is left-separating.

* **tensorPowerForm_nondegenerate** — theorem. If V is finite-dimensional and g is nondegenerate, then for every `r ∈ ℕ`, `G_r` is nondegenerate.

* **tensorPowerMap** — definition. For a K-linear `A : V → W` and `r ∈ ℕ`: the K-linear map `A^{⊗r} : V^{⊗r} → W^{⊗r}` = Mathlib `PiTensorProduct.map` of the constant family A.

* **tensorPowerMap_tprod** — theorem. For `v : Fin r → V`: `A^{⊗r}(v₀⊗…⊗v_{r−1}) = Av₀⊗…⊗Av_{r−1}`.

* **dualTensorPowerMap** — definition. For K-linear `A : V → W` and `s ∈ ℕ`: the K-linear map `(A^T)^{⊗s} : (W*)^{⊗s} → (V*)^{⊗s}`, where `A^T(ψ) = ψ ∘ A` (Mathlib `dualMap`); on pure tensors `ψ₀⊗…⊗ψ_{s−1} ↦ (ψ₀∘A)⊗…⊗(ψ_{s−1}∘A)`.

* **tensorTypeMap** — definition. For a K-linear **isomorphism** `A : V ≅ W` and `r, s ∈ ℕ`: the K-linear map `TensorType K V r s → TensorType K W r s` equal to `A^{⊗r} ⊗ ((A⁻¹)^T)^{⊗s}`, where `(A⁻¹)^T : V* → W*`, `φ ↦ φ ∘ A⁻¹`. On pure tensors: `v₁⊗…⊗v_r ⊗ φ₁⊗…⊗φ_s ↦ Av₁⊗…⊗Av_r ⊗ (φ₁∘A⁻¹)⊗…⊗(φ_s∘A⁻¹)`.
  NOTE: defined only for isomorphisms A (needed for the covector part) and returned as a linear map, not as an isomorphism; it does not reuse `dualTensorPowerMap` (though it agrees with `A^{⊗r} ⊗ dualTensorPowerMap (A⁻¹) s`).

* **tensorPowerMap_permAct** — theorem. For K-linear `A : V → W`, `r ∈ ℕ`, `σ ∈ S_r`: `A^{⊗r} ∘ permAct_V(σ) = permAct_W(σ) ∘ A^{⊗r}`.

* **tensorPowerMap_Ps** — theorem. For K-linear `A : V → W` and `r ∈ ℕ` (any characteristic): `A^{⊗r} ∘ Ps_V = Ps_W ∘ A^{⊗r}` on `V^{⊗r}`.
  NOTE: no `CharZero`; when `r! = 0` in K, Lean's `0⁻¹ = 0` makes `Ps = Pa = 0` and this (and the next item) is trivially true.

* **tensorPowerMap_Pa** — theorem. Same: `A^{⊗r} ∘ Pa_V = Pa_W ∘ A^{⊗r}`.

* **symPowMap** — definition. For K-linear `A : V → W` and r: the K-linear map `SymPow K V r → SymPow K W r` obtained by restricting `A^{⊗r}` (well defined because `A^{⊗r}(Ps y) = Ps(A^{⊗r} y)` by `tensorPowerMap_Ps`).
  NOTE: no characteristic hypothesis; in characteristic `p ≤ r` both SymPow spaces are `0` (because of `(r!)⁻¹ = 0`), so the map is the zero map between zero spaces (same for `altPowMap`, `wedgeForm`, `odotForm`).

* **altPowMap** — definition. Likewise, the restriction of `A^{⊗r}` to a K-linear map `AltPow K V r → AltPow K W r` (well defined by `tensorPowerMap_Pa`).

* **alternating_comp_eq_det_smul** — theorem. Let V be finite-dimensional, `n = dim V`, N any K-vector space, `f : V^n → N` an alternating n-linear map (Mathlib `AlternatingMap` indexed by `Fin n`), `A : V → V` K-linear and `v = (v₀,…,v_{n−1}) ∈ V^n`. Then `f(Av₀,…,Av_{n−1}) = det(A) · f(v₀,…,v_{n−1})`.

* **alternating_eq_det_smul** — theorem. Same V, n, N, f; let `e` be a basis of V indexed by `Fin n` and `v ∈ V^n`. Then `f(v) = det_e(v) · f(e₀,…,e_{n−1})`, where `det_e(v)` (Mathlib `Basis.det`) is the determinant of the n×n matrix whose j-th column is the e-coordinate vector of `v_j`.

* **Pa_top_eq** — theorem. Let K have **characteristic 0**, V be finite-dimensional, `n = dim V`, and `e` a basis of V indexed by `Fin n`. Then, as linear maps `V^{⊗n} → V^{⊗n}`,
  `Pa(t) = Λ_e(t) · Pa(e₀⊗…⊗e_{n−1})` for all `t`,
  where `Λ_e : V^{⊗n} → K` is the linear functional with `Λ_e(v₀⊗…⊗v_{n−1}) = det_e(v₀,…,v_{n−1})` (Mathlib `PiTensorProduct.lift e.det`, then `smulRight`).

* **Pa_tprod_basis_ne_zero** — theorem. Let K have characteristic 0, `r ∈ ℕ`, and `e` a basis of V indexed by `Fin r` (so `dim V = r`). Then `Pa(e₀⊗…⊗e_{r−1}) ≠ 0` in `V^{⊗r}`.

* **altPow_finrank_top** — theorem. Let K have characteristic 0 and V be finite-dimensional, `n = dim V`. Then `dim AltPow K V n = 1`. (Includes `n = 0`, V = 0.)

* **tensorPowerMap_Pa_top** — theorem. Char 0, V finite-dimensional, `n = dim V`, `A : V → V` K-linear. Then `A^{⊗n} ∘ Pa = det(A) · Pa` as maps `V^{⊗n} → V^{⊗n}`.

* **altPowMap_top_eq_det** — theorem. Same hypotheses. `altPowMap A n = det(A) · id` on `AltPow K V n`.

* **norm_wedge_basis** — theorem. Let g be any bilinear form on V (no symmetry or nondegeneracy assumed), K of characteristic 0, `r ∈ ℕ`, and `e : Fin r → V` a family with `g(e_i, e_j) = 1` if `i = j` and `0` otherwise. Then `G_r(Pa(e₀⊗…⊗e_{r−1}), Pa(e₀⊗…⊗e_{r−1})) = (r!)⁻¹`.

* **gram_tprod** — theorem. Let g be any bilinear form on V, ι any type (with decidable equality), `e : ι → V`, `η : ι → K`, and suppose `g(e_i, e_j) = η_i` if `i = j` and `0` otherwise, for all `i, j ∈ ι`. Then for every `r ∈ ℕ` and all `α, β : Fin r → ι`:
  `G_r(e_α, e_β) = ∏_{i∈Fin r} η_{α(i)}` if `α = β`, and `0` otherwise. (Any characteristic.)

* **comp_perm_of_eq** — theorem. For any type ι, `r ∈ ℕ`, `μ, ν : Fin r → ι` and `σ, τ ∈ S_r`: if `μ ∘ σ = ν ∘ τ` then `μ ∘ (σ ∘ τ⁻¹) = ν`.

* **gram_wedge** — theorem. Let g be any bilinear form on V, ι a linearly ordered type, `e : ι → V`, `η : ι → K`, K of characteristic 0, with `g(e_i, e_j) = η_i` if `i = j` and `0` otherwise. Then for every r and all **strictly increasing** `μ, ν : Fin r → ι`:
  `G_r(Pa(e_μ), Pa(e_ν)) = (∏_{i} η_{μ(i)}) / r!` if `μ = ν`, and `0` otherwise.

* **card_perm_comp_eq** — theorem. Let ι be a finite linearly ordered type, `r ∈ ℕ`, `μ : Fin r → ι` arbitrary and `τ ∈ S_r`. Then
  `#{σ ∈ S_r : μ ∘ σ = μ ∘ τ} = ∏_{j∈ι} (m_j(μ))!`.
  NOTE: the linear order on ι is superfluous (only decidable equality and finiteness are used by the statement).

* **gram_odot** — theorem. Let g be any bilinear form on V, ι a **finite** linearly ordered type, `e : ι → V`, `η : ι → K`, K of characteristic 0, with `g(e_i, e_j) = η_i` if `i = j` and `0` otherwise. Then for every r and all **weakly increasing** `μ, ν : Fin r → ι`:
  `G_r(Ps(e_μ), Ps(e_ν)) = (∏_i η_{μ(i)}) · (∏_{j∈ι} m_j(μ)!) / r!` if `μ = ν`, and `0` otherwise.

* **tensorPowerForm_isSymm** — theorem. If g is symmetric, then for every `r ∈ ℕ`, `G_r` is symmetric.

* **wedgeForm** — definition. For a bilinear form g on V and `r ∈ ℕ` (no hypotheses): the bilinear form on `AltPow K V r` given by `(x, y) ↦ r! · G_r(x, y)` (r! cast into K; G_r restricted to the subspace AltPow).
  NOTE: normalisation convention: the factor r! is built in (the plain restriction of G_r gives norm `1/r!` to `Pa(e₀⊗…)`, cf. `norm_wedge_basis`); in characteristic `p ≤ r` the form lives on the zero space.

* **odotForm** — definition. For a bilinear form g on V and r: the bilinear form on `SymPow K V r` given by `(x, y) ↦ r! · G_r(x, y)`.

* **altPowBasis_apply'** — theorem. K of characteristic 0, ι finite linearly ordered, `b` a basis of V indexed by ι, `r ∈ ℕ`, μ strictly increasing `Fin r → ι`: the μ-th vector of `altPowBasis b r`, viewed in `V^{⊗r}`, equals `Pa(b_{μ(0)}⊗…⊗b_{μ(r−1)})`.

* **wedgeForm_basis** — theorem. Let g be any bilinear form on V, K of characteristic 0, ι finite linearly ordered, `b` a basis of V indexed by ι, `η : ι → K` with `g(b_i, b_j) = η_i` if `i = j` and `0` otherwise. Then for every r and strictly increasing `μ, ν`:
  `wedgeForm g r (altPowBasis_μ, altPowBasis_ν) = ∏_i η_{μ(i)}` if `μ = ν`, and `0` otherwise.

* **odotForm_basis** — theorem. Same hypotheses (with `b`, η). For every r and weakly increasing `μ, ν`:
  `odotForm g r (symPowBasis_μ, symPowBasis_ν) = (∏_i η_{μ(i)}) · ∏_{j∈ι} m_j(μ)!` if `μ = ν`, and `0` otherwise.
  NOTE: so `odotForm` makes `symPowBasis` orthogonal but **not** orthonormal for a g-orthonormal b (extra multiplicity factor `∏ m_j(μ)!`); this is what motivates `odotFormBasis`.

* **odotFormBasis** — definition. Given a bilinear form g on V, K of characteristic 0, ι finite linearly ordered, a basis `b` of V indexed by ι, and r: the bilinear form on `SymPow K V r` whose matrix with respect to `symPowBasis b r` is
  `M_{μν} = ( r! / ∏_{j∈ι} m_j(μ)! ) · G_r(symPowBasis_μ, symPowBasis_ν)`,
  i.e. `(x, y) ↦ Σ_{μ,ν} x_μ M_{μν} y_ν` with `x_μ, y_ν` the coordinates in `symPowBasis b r` (Mathlib `Matrix.toBilin`).
  NOTE: this form depends on the chosen basis b (not canonical); no relation between g and b is required in the definition; the scaling factor depends only on the row index μ, so for b not g-orthogonal the form need not be symmetric even if g is, and need not agree with a rescaling of `odotForm`. Only `odotFormBasis_basis` (orthogonal b) pins it down.

* **odotFormBasis_basis** — theorem. Same hypotheses as `odotForm_basis` (`g(b_i, b_j) = η_i δ_{ij}`). For every r and weakly increasing `μ, ν`:
  `odotFormBasis g b r (symPowBasis_μ, symPowBasis_ν) = ∏_i η_{μ(i)}` if `μ = ν`, and `0` otherwise.

* **altPowBasis_repr** — theorem. K of characteristic 0, ι finite linearly ordered, `b` a basis of V indexed by ι, `r ∈ ℕ`, `y ∈ AltPow K V r`, ν strictly increasing. Then the ν-th coordinate of y with respect to `altPowBasis b r` equals `r!` times the coefficient of `b_{ν(0)}⊗…⊗b_{ν(r−1)}` in the expansion of y (as an element of `V^{⊗r}`) in the product basis `(b_{α(0)}⊗…⊗b_{α(r−1)})_{α : Fin r → ι}` of `V^{⊗r}` (Mathlib `Basis.piTensorProduct`).

* **altPowMap_matrix** — theorem. K of characteristic 0, ι finite linearly ordered, `b` a basis of V indexed by ι, `A : V → V` K-linear, `r ∈ ℕ`, μ, ν strictly increasing. Then the ν-th coordinate (w.r.t. `altPowBasis b r`) of `altPowMap A r (altPowBasis_μ)` equals
  `det( [A]_{ν(i), μ(k)} )_{i,k ∈ Fin r}`,
  where `[A]_{p,q}` is the p-th b-coordinate of `A b_q` (Mathlib `LinearMap.toMatrix b b`). I.e. the matrix of `altPowMap A r` in the basis `altPowBasis b r` is the matrix of r×r minors of `[A]` (rows ν, columns μ).

---

Count: S09 — 32, S10 — 19, S11 — 12, S13 — 59; **total 122 declarations**.
