# Back-translation of the supplementary S12 declarations (PART S1)

Conventions used throughout this file:

- "K is a field, V a K-vector space" translates `[Field K] [AddCommGroup V] [Module K V]`.
- `Fin n` = {0, 1, …, n−1}; `Equiv.Perm (Fin n)` = S_n, the group of permutations of {0,…,n−1}. Mathlib multiplies permutations as composition: (στ)(i) = σ(τ(i)).
- ⊗ⁿV = `⨂[K]^n V` = V ⊗ ⋯ ⊗ V (n factors, positions indexed by {0,…,n−1}); ⊗⁰V = K. `tprod K v` = v₀ ⊗ v₁ ⊗ ⋯ ⊗ v_{n−1} for a family v = (v₀,…,v_{n−1}). `![v, w]` = the family (v, w) indexed by {0,1}, so `tprod K ![v, w]` = v ⊗ w.
- From the context file: permAct, Ps (symmetrizer), Pa (antisymmetrizer), sgnK σ = sign(σ) ∈ {1, −1} viewed in K, SymPow K V n = range(Ps_n) ⊆ ⊗ⁿV, AltPow K V n = range(Pa_n) ⊆ ⊗ⁿV, S(V) := SymPowAll K V = ⊕_{n∈ℕ} SymPow K V n, Λ(V) := AltPowAll K V = ⊕_{n∈ℕ} AltPow K V n (with the products defined in the context file), ιS : V → S(V) and ιA : V → Λ(V) put a vector in degree 1, Com K V₀ V₁ = S(V₀) ⊗_K Λ(V₁) (ordinary tensor product of K-algebras), comι(v, w) = ιS(v) ⊗ 1 + 1 ⊗ ιA(w), comGrade (p ∈ ℤ/2) = K-span of {a ⊗ ω : a ∈ S(V₀), ω ∈ AltPow K V₁ m placed in degree m, m ≡ p mod 2}.
- Lean's convention 0⁻¹ = 0 applies to every inverse written below.

1. **permAct_tprod** — theorem.
   Let K be a field, V a K-vector space, n ∈ ℕ, σ ∈ S_n and v₀,…,v_{n−1} ∈ V. Then
   permAct(σ)(v₀ ⊗ v₁ ⊗ ⋯ ⊗ v_{n−1}) = v_{σ(0)} ⊗ v_{σ(1)} ⊗ ⋯ ⊗ v_{σ(n−1)}.

   NOTE: Convention: position i of the result carries v_{σ(i)}, i.e. the factor sitting in position j is moved to position σ⁻¹(j). Consequently permAct(σ) ∘ permAct(τ) = permAct(τσ): σ ↦ permAct(σ) is a right action (an anti-homomorphism S_n → End(⊗ⁿV)), not a left action. This is harmless for Ps and Pa (sums over all of S_n, and sign(σ⁻¹) = sign(σ)), but matters if permAct is compared with a text that uses σ·(v₀⊗⋯) = v_{σ⁻¹(0)}⊗⋯.

   NOTE: No characteristic or finiteness hypothesis (none is needed).

2. **Ps_tprod** — theorem.
   Let K be a field, V a K-vector space, n ∈ ℕ and v₀,…,v_{n−1} ∈ V. Then
   Ps_n(v₀ ⊗ ⋯ ⊗ v_{n−1}) = (n!)⁻¹ · Σ_{σ∈S_n} v_{σ(0)} ⊗ ⋯ ⊗ v_{σ(n−1)},
   where n! is the image of the integer n! in K.

   NOTE: There is no CharZero hypothesis. If char K = p > 0 and p ≤ n, then n! = 0 in K and, by Lean's convention 0⁻¹ = 0, the right-hand side is 0 (and Ps_n is the zero map). The identity is still true, but Ps_n is then not the symmetrizer/projector onto symmetric tensors. It is the usual symmetrizer only when n! ≠ 0 in K (e.g. char 0).

3. **Pa_tprod** — theorem.
   Let K be a field, V a K-vector space, n ∈ ℕ and v₀,…,v_{n−1} ∈ V. Then
   Pa_n(v₀ ⊗ ⋯ ⊗ v_{n−1}) = (n!)⁻¹ · Σ_{σ∈S_n} sign(σ) · v_{σ(0)} ⊗ ⋯ ⊗ v_{σ(n−1)},
   with sign(σ) ∈ {1, −1} viewed in K.

   NOTE: Same remark as for Ps_tprod: no characteristic hypothesis; in characteristic p ≤ n both sides are 0 because (n!)⁻¹ = 0⁻¹ = 0 in Lean, so Pa_n is the zero map there.

4. **IsSymmetrizer.rangeEquiv** — definition (a piece of data: a linear isomorphism).
   Let K be a field of characteristic 0, V a K-vector space, χ = (χ_n)_{n∈ℕ} a family of functions χ_n : S_n → K, and P = (P_n)_{n∈ℕ} a family of K-linear endomorphisms P_n of ⊗ⁿV such that IsSymmetrizer K V χ P holds. Then rangeEquiv provides a K-linear isomorphism
   ⊕_{n∈ℕ} range(P_n)  ≅  range(Ptot P),
   where the left side is the (external) direct sum of the subspaces range(P_n) ⊆ ⊗ⁿV, and the right side is the range of the total map Ptot P = ⊕_n P_n : T(V) → T(V), T(V) = ⊕_{n∈ℕ} ⊗ⁿV, i.e. a subspace of T(V).

   NOTE: As a type, this only says that some K-linear isomorphism between these two spaces is constructed (the body is not shown). The statement does not say which one: nothing in the type says that it is the natural map (x_n)_n ↦ (x_n)_n ∈ T(V), or that it is compatible with any inclusion or product.

   NOTE: The hypotheses are stronger than needed for the mere existence of such an isomorphism. For any family of linear maps P_n, range(⊕_n P_n) equals ⊕_n range(P_n) inside T(V), with no need for char 0 or IsSymmetrizer. These hypotheses are presumably used only by the particular construction, e.g. through P_n ∘ P_n = P_n.

5. **blockL** — definition.
   For n, m ∈ ℕ and σ ∈ S_n, blockL σ m is the permutation τ of {0,…,n+m−1} given by
   τ(i) = σ(i) for 0 ≤ i < n,  τ(i) = i for n ≤ i < n+m.
   So σ acts on the first block {0,…,n−1} and the last m positions are fixed. Formally it is σ ⊔ id_{Fin m} transported along the bijection Fin n ⊔ Fin m → Fin (n+m), inl i ↦ i, inr j ↦ n + j (permCongr e p = e ∘ p ∘ e⁻¹).

   NOTE: n is an implicit argument (it is read off from σ). The definition itself claims nothing. The facts that σ ↦ blockL σ m is a group homomorphism S_n → S_{n+m} and preserves sign are not part of it. In the context file, IsSymmetrizer requires χ_{n+m}(blockL σ m) = χ_n(σ).

6. **blockR** — definition.
   For n, m ∈ ℕ and σ ∈ S_m, blockR n σ is the permutation τ of {0,…,n+m−1} given by
   τ(i) = i for 0 ≤ i < n,  τ(n + j) = n + σ(j) for 0 ≤ j < m.
   So the first n positions are fixed and σ acts on the last block {n,…,n+m−1}, shifted by n. Formally it is id_{Fin n} ⊔ σ transported along the same bijection Fin n ⊔ Fin m → Fin (n+m).

   NOTE: As for blockL, the definition carries no claim. IsSymmetrizer requires χ_{n+m}(blockR n σ) = χ_m(σ).

7. **comGradedAlgebra** — instance.
   Let K be a field of characteristic 0 and V₀, V₁ K-vector spaces. Let Com = S(V₀) ⊗_K Λ(V₁) with the ordinary tensor-product algebra structure (a ⊗ b)(a′ ⊗ b′) = aa′ ⊗ bb′. Let comGrade(0), comGrade(1) ⊆ Com be the K-subspaces spanned by the a ⊗ ω with a ∈ S(V₀) and ω ∈ Λ^m(V₁), with m even, respectively m odd. The instance asserts that the family (comGrade(p))_{p∈ℤ/2ℤ} is an internal ℤ/2ℤ-grading of the K-algebra Com. By Mathlib's definitions, `GradedAlgebra 𝒜` = `GradedRing 𝒜` = `SetLike.GradedMonoid 𝒜` + `DirectSum.Decomposition 𝒜`, so the instance consists precisely of:
   (a) 1 ∈ comGrade(0);
   (b) for all i, j ∈ ℤ/2ℤ, if x ∈ comGrade(i) and y ∈ comGrade(j), then xy ∈ comGrade(i + j);
   (c) a map decompose : Com → comGrade(0) ⊕ comGrade(1) (external direct sum; here built from a K-linear map comDecomp) that is a two-sided inverse of the canonical summation map comGrade(0) ⊕ comGrade(1) → Com, (x₀, x₁) ↦ x₀ + x₁.
   Condition (c) says that Com = comGrade(0) ⊕ comGrade(1) is an internal direct sum of K-subspaces. Together, (a)–(c) make Com a ℤ/2ℤ-graded K-algebra (a K-superalgebra).

   NOTE: The decomposition data in (c) is unique when it exists (Mathlib proves `Subsingleton (Decomposition 𝒜)`). So this instance carries exactly the content of the proposition "(a), (b) hold and the summation map is bijective".

   NOTE: The instance does not assert graded commutativity (that is com_gradedComm), nor that either component is nonzero, nor that comι is homogeneous (that is comι_mem_zero / comι_mem_one).

   NOTE: The product on Com is the ordinary (unsigned) tensor product of algebras, not the super (Koszul-signed) tensor product. The two agree here only because all of S(V₀) lies in degree 0.

8. **one_mem_comGrade** — theorem.
   Let K be a field of characteristic 0 and V₀, V₁ K-vector spaces. Then the unit 1 of Com K V₀ V₁ lies in comGrade(0).

   NOTE: This is component (a) of comGradedAlgebra.

9. **comGrade_mul_mem** — theorem.
   Let K be a field of characteristic 0 and V₀, V₁ K-vector spaces. For all i, j ∈ ℤ/2ℤ and x, y ∈ Com K V₀ V₁: if x ∈ comGrade(i) and y ∈ comGrade(j), then xy ∈ comGrade(i + j), with addition in ℤ/2ℤ.

   NOTE: This is component (b) of comGradedAlgebra.

10. **com_gradedComm** — theorem.
    Let K be a field of characteristic 0 and V₀, V₁ K-vector spaces. For all i, j ∈ ℤ/2ℤ and x, y ∈ Com K V₀ V₁: if x ∈ comGrade(i) and y ∈ comGrade(j), then
    xy = (−1)^{ī·j̄} · yx,
    where ī, j̄ ∈ {0, 1} ⊂ ℕ are the standard representatives of i, j (`ZMod.val`). So homogeneous elements commute unless both are odd, in which case they anticommute: Com is graded-commutative (supercommutative) for this grading.

    NOTE: The ring in which −1 lives in "(−1)^{…} •" is not printed (ℤ or K). Every reading gives the same element ±yx.

    NOTE: The statement is only about homogeneous x, y. Its consequence x² = 0 for odd x (which uses char ≠ 2) is not stated.

11. **comι_mem_zero** — theorem.
    Let K be a field of characteristic 0 and V₀, V₁ K-vector spaces. For every v ∈ V₀, comι(v, 0) ∈ comGrade(0). Since comι(v, 0) = ιS(v) ⊗ 1 + 1 ⊗ ιA(0) = ιS(v) ⊗ 1, the generators coming from V₀ are even.

12. **comι_mem_one** — theorem.
    Let K be a field of characteristic 0 and V₀, V₁ K-vector spaces. For every w ∈ V₁, comι(0, w) ∈ comGrade(1). Since comι(0, w) = 1 ⊗ ιA(w), the generators coming from V₁ are odd.

13. **com_algHom_ext** — theorem.
    Let K be a field of characteristic 0 and V₀, V₁ K-vector spaces. Let A be any ring with a K-algebra structure (A need not be commutative or graded), and let F, G : Com K V₀ V₁ → A be K-algebra homomorphisms. If F(comι(x)) = G(comι(x)) for every x ∈ V₀ × V₁, then F = G. Equivalently, Com is generated as a K-algebra by comι(V₀ × V₁).

14. **com_algHom_ext_basis** — theorem.
    Let K be a field of characteristic 0 and V₀, V₁ K-vector spaces. Let (b₀_j)_{j∈ι₀} be a basis of V₀ and (b₁_k)_{k∈ι₁} a basis of V₁; the index sets are arbitrary and may be infinite. Let T be any ring with a K-algebra structure, and F, G : Com K V₀ V₁ → T K-algebra homomorphisms. Suppose that
    - F(ιS(b₀_j) ⊗ 1) = G(ιS(b₀_j) ⊗ 1) for all j ∈ ι₀, and
    - F(1 ⊗ ιA(b₁_k)) = G(1 ⊗ ιA(b₁_k)) for all k ∈ ι₁.

    Then F = G.

15. **com_equiv** — theorem.
    Let K be a field of characteristic 0, V₀, V₁ K-vector spaces, (b₀_j)_{j∈ι₀} a basis of V₀ and (b₁_k)_{k∈ι₁} a basis of V₁ (arbitrary index sets). Then there exists a unique K-algebra isomorphism
    e : Com K V₀ V₁ = S(V₀) ⊗_K Λ(V₁) → PolyAlg(K, ι₀) ⊗_K Grassmann(K, ι₁)
    such that e(ιS(b₀_j) ⊗ 1) = x_j ⊗ 1 for every j ∈ ι₀ and e(1 ⊗ ιA(b₁_k)) = 1 ⊗ θ_k for every k ∈ ι₁.
    - PolyAlg(K, ι₀) is the free associative K-algebra on generators x_j (j ∈ ι₀) modulo the ring congruence generated by x_i x_j = x_j x_i, i.e. the polynomial ring K[x_j : j ∈ ι₀].
    - Grassmann(K, ι₁) is the free associative K-algebra on θ_k (k ∈ ι₁) modulo θ_k θ_l = −θ_l θ_k for all k, l, including k = l. This gives 2θ_k² = 0, hence θ_k² = 0 in characteristic 0, so Grassmann(K, ι₁) is the exterior algebra on K^{(ι₁)}.
    - ⊗_K on the right is again the ordinary tensor product of K-algebras.

    NOTE: Here the statement is ∃! (unique existence). The context file S12_for_backtranslation.txt lists a declaration of the same name, com_equiv, with only ∃. The two files disagree; check which version is current. The ∃! version is the stronger one.

    NOTE: The target uses the ordinary (unsigned) tensor product, not the super tensor product. This is consistent only because PolyAlg is commutative and entirely even; the statement is about the ordinary ⊗.

    NOTE: No finiteness is assumed on ι₀, ι₁, so the claim covers infinite-dimensional V₀, V₁.

16. **altPowBasis_apply'** — theorem.
    Let K be a field, V a K-vector space, ι a finite set carrying a linear order, b = (b_i)_{i∈ι} a basis of V, and assume char K = 0. Let r ∈ ℕ and let μ : {0,…,r−1} → ι be strictly increasing. Then the μ-th vector of the basis altPowBasis b r of AltPow K V r, viewed as an element of ⊗ʳV, equals
    Pa_r(b_{μ(0)} ⊗ b_{μ(1)} ⊗ ⋯ ⊗ b_{μ(r−1)}).

    NOTE: Given the body of altPowBasis in the context file (Basis.mk with basis vector Pa_r(tprod(b ∘ μ)) at index μ), this is a "by definition" unfolding lemma.

    NOTE: If r > |ι|, there is no strictly increasing μ, so the statement is vacuous for that r (consistent with AltPow K V r = 0).

17. **example_Ps_two** — theorem.
    Let K be a field of characteristic 0, V a K-vector space and v, w ∈ V. Then
    Ps_2(v ⊗ w) = 2⁻¹ · (v ⊗ w + w ⊗ v).

    NOTE: The CharZero hypothesis is not needed for the truth of the statement. Ps_2 is defined with the factor (2!)⁻¹ = 2⁻¹ ∈ K, so in characteristic 2 both sides are 0 (0⁻¹ = 0). The hypothesis only ensures that 2⁻¹ is a genuine inverse.

    NOTE: The type of the scalar 2⁻¹ is not printed; it is presumably (2 : K)⁻¹.

18. **example_Pa_two** — theorem.
    Let K be a field of characteristic 0, V a K-vector space and v, w ∈ V. Then
    Pa_2(v ⊗ w) = 2⁻¹ · (v ⊗ w − w ⊗ v).

    NOTE: Same remarks as for example_Ps_two: CharZero is superfluous for the truth of the identity (in characteristic 2 both sides are 0), and the type of 2⁻¹ is not printed (presumably K).

19. **example_odot_comm** — theorem.
    Let K be a field of characteristic 0, V a K-vector space and v, w ∈ V. In the algebra S(V) = SymPowAll K V, ιS(v) · ιS(w) = ιS(w) · ιS(v).

    NOTE: This is a special case of the commutativity of the ring S(V), which the context file provides as an instance (instGCommRingSymPow), so it is weaker than what is already available.

20. **example_wedge_anticomm** — theorem.
    Let K be a field of characteristic 0, V a K-vector space and v, w ∈ V. In the algebra Λ(V) = AltPowAll K V, ιA(v) · ιA(w) = −(ιA(w) · ιA(v)).

21. **example_wedge_self** — theorem.
    Let K be a field of characteristic 0, V a K-vector space and v ∈ V. In Λ(V) = AltPowAll K V, ιA(v) · ιA(v) = 0.

22. **example_dim_S2_R2** — theorem.
    Over K = ℝ with V = ℝ² (functions {0,1} → ℝ), the subspace SymPow ℝ ℝ² 2 = range(Ps_2) ⊆ ℝ² ⊗ ℝ² has dimension 3 (`Module.finrank`).

    NOTE: `Module.finrank` is 0 for an infinite-dimensional space. Because the stated value is positive, the statement also implies finite-dimensionality. The same applies to items 22–25.

    NOTE: SymPow/AltPow are subspaces of symmetric/antisymmetric tensors (images of the symmetrizers), not quotients of ⊗ⁿV. The values match C(d+n−1, n) and C(d, n): C(3,2) = 3, C(4,3) = 4, C(3,2) = 3, C(3,3) = 1. This note applies to items 22–25.

23. **example_dim_S3_R2** — theorem.
    Over ℝ, with V = ℝ² (functions {0,1} → ℝ), dim_ℝ SymPow ℝ ℝ² 3 = 4, where SymPow ℝ ℝ² 3 = range(Ps_3) ⊆ ⊗³ℝ².

24. **example_dim_L2_R3** — theorem.
    Over ℝ, with V = ℝ³ (functions {0,1,2} → ℝ), dim_ℝ AltPow ℝ ℝ³ 2 = 3, where AltPow ℝ ℝ³ 2 = range(Pa_2) ⊆ ℝ³ ⊗ ℝ³.

25. **example_dim_L3_R3** — theorem.
    Over ℝ, with V = ℝ³ (functions {0,1,2} → ℝ), dim_ℝ AltPow ℝ ℝ³ 3 = 1, where AltPow ℝ ℝ³ 3 = range(Pa_3) ⊆ ⊗³ℝ³.
