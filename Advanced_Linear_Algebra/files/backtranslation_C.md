# Back-translation C (19 declarations)

Conventions used throughout. K is a field. "Vector space" means K-vector space (`AddCommGroup` + `Module K`). There are no finite-dimensionality assumptions unless stated. `V ⊗ W` is Mathlib's tensor product `TensorProduct K V W`. A linear map `β : V →ₗ[K] W →ₗ[K] T` is the same as a K-bilinear map `V × W → T`, written β(v, w). For n ∈ ℕ, `V^{⊗n}` = `⨂[K]^n V` = `TensorPower K n V`, Mathlib's tensor product of n copies of V indexed by Fin n = {0, …, n−1}. For a : Fin n → V, `tprod a` = a₀ ⊗ a₁ ⊗ … ⊗ a_{n−1} ∈ V^{⊗n}. For n = 0 this is the "empty tensor" 1 ∈ V^{⊗0}, and V^{⊗0} ≅ K. `V*` = `Module.Dual K V` = Hom_K(V, K). A bilinear form on V is a K-bilinear map V × V → K. Mathlib definitions used:
- **left-separating** (`LinearMap.SeparatingLeft B`): for every x, if B(x, y) = 0 for all y, then x = 0.
- **right-separating**: for every y, if B(x, y) = 0 for all x, then y = 0.
- **`BilinForm.Nondegenerate B`** (this Mathlib version): B is left-separating AND right-separating.

---

1. **tensor_unique_of_universal** — theorem.
   Let V, W, T be vector spaces over K and let β : V × W → T be bilinear. Assume that (T, β) has the universal property of the tensor product with respect to every target space L in the universe `Type (max u₁ u₂ u₃ u₄)`. That is: for every such vector space L and every bilinear map Ψ : V × W → L there is exactly one linear map Ψ' : T → L with Ψ'(β(v, w)) = Ψ(v, w) for all v ∈ V, w ∈ W. (Both existence and uniqueness of Ψ' are assumed.) Then the linear map `TensorProduct.lift β` : V ⊗ W → T is bijective. This is the unique linear map with v ⊗ w ↦ β(v, w).
   Conclusion: the canonical comparison map from Mathlib's tensor product to T is an isomorphism. In other words, any pair (T, β) with the universal property is isomorphic to (V ⊗ W, ⊗) by an isomorphism that matches ⊗ with β.
   NOTE: The universal property is assumed only for targets L in one fixed universe (the max of the universes of K, V, W, T), not for "all vector spaces". Mathematically this is harmless, because that universe contains copies of T and of V ⊗ W, which is all the proof needs.
   NOTE: The statement does not say "any two universal pairs (T, β) and (T', β') are isomorphic". It compares (T, β) only with Mathlib's specific construction V ⊗ W. This is equivalent, because V ⊗ W itself is universal. It also does not state that the isomorphism is unique. That follows because the pure tensors span V ⊗ W, but it is not part of the statement.
   NOTE: K is assumed to be a field. The same statement holds over any commutative ring, so this hypothesis is stronger than needed (harmless).

2. **tensorEquivOfUniversal** — definition (noncomputable).
   Data: given V, W, T, β and the universal-property hypothesis hβ exactly as in item 1, this is a K-linear isomorphism V ⊗ W ≅ T. By its body, it is the bijective linear map `TensorProduct.lift β` of item 1 (v ⊗ w ↦ β(v, w)), turned into a linear equivalence.

3. **tensorEquivOfUniversal_tmul** — theorem.
   Assume V, W, T, β and hβ as in item 1. Then for all v ∈ V and w ∈ W, the isomorphism of item 2 sends v ⊗ w to β(v, w).

4. **dualProdEquiv_apply** — theorem (about the definition `dualProdEquiv`).
   `dualProdEquiv K V W` : (V × W)* ≅ V* × W* is the inverse of Mathlib's `Module.dualProdDualEquivDual`, which sends (f, g) to the functional (v, w) ↦ f(v) + g(w). The theorem says: for every φ ∈ (V × W)*, dualProdEquiv(φ) = (φ ∘ ι_V, φ ∘ ι_W), where ι_V(v) = (v, 0) and ι_W(w) = (0, w) are the canonical inclusions. There are no finite-dimensionality assumptions.
   Remark: by definition this is Mathlib's `Module.dualProdDualEquivDual` inverted (a Mathlib duplicate).

5. **tensorProdLeft_tmul** — theorem (about the definition `tensorProdLeft`).
   `tensorProdLeft K V W L` : (V × W) ⊗ L ≅ (V ⊗ L) × (W ⊗ L) is a K-linear isomorphism, by definition Mathlib's `TensorProduct.prodLeft`. The theorem says: for all v ∈ V, w ∈ W, l ∈ L, it sends (v, w) ⊗ l to (v ⊗ l, w ⊗ l). There are no finite-dimensionality assumptions.

6. **homEquivDualTensor_symm_tmul** — theorem (about the definition `homEquivDualTensor`).
   Let V be finite-dimensional and W arbitrary. `homEquivDualTensor K V W` : Hom_K(V, W) ≅ V* ⊗ W is a K-linear isomorphism, by definition the inverse of Mathlib's `dualTensorHomEquiv`. The theorem says: for all φ ∈ V*, w ∈ W, v ∈ V, the inverse isomorphism V* ⊗ W → Hom(V, W) sends φ ⊗ w to the linear map v ↦ φ(v)·w.
   NOTE: The statement describes only the inverse direction (V* ⊗ W → Hom(V, W)) on pure tensors. That determines the isomorphism. However, no explicit formula for the forward direction (e.g. f ↦ Σᵢ eᵢ* ⊗ f(eᵢ) for a basis (eᵢ)) is formalized here. Only V is required to be finite-dimensional, which is the correct hypothesis.

7. **dualTensorEquiv_tmul** — theorem (about the definition `dualTensorEquiv`).
   Let V and W both be finite-dimensional. `dualTensorEquiv K V W` : V* ⊗ W* ≅ (V ⊗ W)* is a K-linear isomorphism, by definition Mathlib's `TensorProduct.dualDistribEquiv`. The theorem says: for all φ ∈ V*, ψ ∈ W*, it sends φ ⊗ ψ to `oprDual φ ψ`, the functional on V ⊗ W with v ⊗ w ↦ φ(v)·ψ(w).
   NOTE: Both V and W are assumed finite-dimensional. The natural map V* ⊗ W* → (V ⊗ W)* is already an isomorphism when only one of them is finite-dimensional, so the hypothesis is stronger than needed. (It is fine if the informal text also assumes both.)

8. **tensorPowerMul_tprod** — theorem (about the definition `tensorPowerMul`).
   `tensorPowerMul K V n m` : V^{⊗n} ⊗ V^{⊗m} ≅ V^{⊗(n+m)} is by definition Mathlib's `TensorPower.mulEquiv`. The theorem says: for all n, m ∈ ℕ and all families a : Fin n → V, b : Fin m → V,
   tensorPowerMul((a₀ ⊗ … ⊗ a_{n−1}) ⊗ (b₀ ⊗ … ⊗ b_{m−1})) = a₀ ⊗ … ⊗ a_{n−1} ⊗ b₀ ⊗ … ⊗ b_{m−1}.
   Here the right-hand side is `tprod` of the concatenated family `Fin.append a b`: the first n slots are a, the last m slots are b.
   Remark: this is a restatement of Mathlib's `TensorPower.tprod_mul_tprod` / `mulEquiv` (a Mathlib duplicate).

9. **iterTensorPower** — definition (noncomputable).
   For a field K and a vector space V **in the same universe as K**, this defines, by recursion on n ∈ ℕ, an object T_n of the category `ModuleCat K` (a bundled K-vector space):
   - T_0 = K (K as a vector space over itself);
   - T_{n+1} = T_n ⊗_K V.
   So T_n = (…((K ⊗ V) ⊗ V) ⊗ …) ⊗ V, with n copies of V, bracketed to the left, starting from K.
   NOTE: The base case is K, not V. So T_1 = K ⊗ V, which is canonically isomorphic to V but is not V. T_2 = (K ⊗ V) ⊗ V, not V ⊗ V. If the informal text defines V^{⊗1} = V and V^{⊗(n+1)} = V^{⊗n} ⊗ V (or uses right bracketing V ⊗ V^{⊗n}), this object agrees only up to canonical isomorphism.
   NOTE: V is required to live in the same universe as K, a restriction absent from all the other declarations. It has no mathematical content but limits generality formally.

10. **iterTmul** — definition (noncomputable).
    For n ∈ ℕ and a family v : Fin n → V (v₀, …, v_{n−1}), this defines an element of T_n (item 9) by recursion:
    - iterTmul 0 (empty family) = 1 ∈ K = T_0;
    - iterTmul (n+1) v = iterTmul n (v₀, …, v_{n−1}) ⊗ v_n.
    Here `Fin.init v` drops the last entry and `v (Fin.last n)` = v_n. So iterTmul n v = (…((1 ⊗ v₀) ⊗ v₁) ⊗ …) ⊗ v_{n−1}, the left-bracketed pure tensor starting from 1 ∈ K. Same universe restriction as item 9.

11. **iterTensorPowerEquiv** — definition (noncomputable).
    For each n ∈ ℕ, this is a K-linear isomorphism E_n : T_n ≅ V^{⊗n} (Mathlib's `TensorPower K n V`), defined by recursion:
    - n = 0: E_0 : K → V^{⊗0} is c ↦ c·(empty tensor), the inverse of `PiTensorProduct.isEmptyEquiv`.
    - n+1: E_{n+1} : T_n ⊗ V → V^{⊗(n+1)} is the composite of three maps:
      1. E_n ⊗ (V ≅ V^{⊗1}, v ↦ ⊗ of the one-element family (v)), which gives T_n ⊗ V ≅ V^{⊗n} ⊗ V^{⊗1};
      2. Mathlib's `TensorPower.mulEquiv` V^{⊗n} ⊗ V^{⊗1} ≅ V^{⊗(n+1)};
      3. the composite therefore sends x ⊗ v ↦ E_n(x) "followed by" v (the new factor in the last slot).
    On pure tensors: E_n((…((c ⊗ v₀) ⊗ v₁) ⊗ …) ⊗ v_{n−1}) = c·(v₀ ⊗ v₁ ⊗ … ⊗ v_{n−1}). In particular, E_n(iterTmul n v) = v₀ ⊗ … ⊗ v_{n−1} (item 12). Same universe restriction as item 9.

12. **iterTensorPowerEquiv_tmul** — theorem.
    For every n ∈ ℕ and every family v : Fin n → V, E_n((…((1 ⊗ v₀) ⊗ v₁) ⊗ …) ⊗ v_{n−1}) = v₀ ⊗ v₁ ⊗ … ⊗ v_{n−1} ∈ V^{⊗n}. For n = 0: E_0(1) = the empty tensor in V^{⊗0}. Hypotheses: K a field, V a K-vector space in the same universe as K.

13. **tensorForm_separatingLeft** — theorem.
    Let V₁, V₂ be vector spaces (arbitrary dimension) and g₁, g₂ bilinear forms on V₁ and V₂ (not assumed symmetric). If g₁ and g₂ are both left-separating, then the tensor-product form g₁ ⊗ g₂ on V₁ ⊗ V₂ is left-separating. That form is (v₁ ⊗ v₂, w₁ ⊗ w₂) ↦ g₁(v₁, w₁)·g₂(v₂, w₂).

14. **tensorForm_nondegenerate** — theorem.
    Same setting as item 13. If g₁ and g₂ are nondegenerate, then g₁ ⊗ g₂ is nondegenerate. Here nondegenerate means: both left- and right-separating (Mathlib's `BilinForm.Nondegenerate` = `LinearMap.Nondegenerate`). There is no finite-dimensionality or symmetry assumption.
    NOTE: The meaning of "nondegenerate" depends on convention. In this Mathlib version it is two-sided (left AND right separating). Before Mathlib PR #34110 (Jan 2026) `BilinForm.Nondegenerate` meant left-separating only. If the informal text defines nondegenerate as "the map V → V*, v ↦ g(v, ·), is an isomorphism", that is a different, stronger notion. It agrees only in finite dimension and is not what is proved here. (The two-sided statement as formalized is true in arbitrary dimension.)

15. **tensorPowerSuccEquiv** — definition (noncomputable).
    For n ∈ ℕ, this is a K-linear isomorphism S_n : V^{⊗n} ⊗ V ≅ V^{⊗(n+1)}. It is defined as id ⊗ (V ≅ V^{⊗1}, v ↦ (v)) followed by Mathlib's `TensorPower.mulEquiv` V^{⊗n} ⊗ V^{⊗1} ≅ V^{⊗(n+1)}. This is the same construction as the recursive step of item 11.

16. **tensorPowerSuccEquiv_tmul** — theorem.
    For every n, every a : Fin n → V and every v ∈ V: S_n((a₀ ⊗ … ⊗ a_{n−1}) ⊗ v) = a₀ ⊗ … ⊗ a_{n−1} ⊗ v. The right-hand side is `tprod (Fin.snoc a v)`: v is put in the last slot n.

17. **tensorPowerForm_succEquiv** — theorem.
    Let g be a bilinear form on V and n ∈ ℕ. For all u, w ∈ V^{⊗n} ⊗ V:
    g^{⊗(n+1)}(S_n u, S_n w) = (g^{⊗n} ⊗ g)(u, w).
    Here g^{⊗r} = `tensorPowerForm g r` (⊗vᵢ, ⊗wᵢ) ↦ ∏ g(vᵢ, wᵢ), and the right-hand side uses the tensor-product form of item 13 applied to g^{⊗n} and g. In words: S_n is an isometry from (V^{⊗n} ⊗ V, g^{⊗n} ⊗ g) to (V^{⊗(n+1)}, g^{⊗(n+1)}).

18. **tensorPowerForm_separatingLeft** — theorem.
    Let g be a bilinear form on a vector space V (arbitrary dimension, not assumed symmetric). If g is left-separating, then for every r ∈ ℕ the form g^{⊗r} on V^{⊗r} is left-separating. This includes r = 0, where V^{⊗0} ≅ K carries the form (c, d) ↦ c·d (empty product = 1), so that case holds trivially.

19. **tensorPowerForm_nondegenerate** — theorem.
    Let g be a bilinear form on V. If g is nondegenerate (left- and right-separating), then for every r ∈ ℕ the form g^{⊗r} on V^{⊗r} is nondegenerate (left- and right-separating). This includes r = 0.
    NOTE: The same convention dependence of "nondegenerate" as in item 14 applies (two-sided separation, not "V → V* is an isomorphism"; no finite-dimensionality assumed).
