# Back-translation of the Lean namespace `PersonalBasicMath.DiffAlg` into mathematical English

**Provenance.** This text was produced **only** from the two input files
`/home/claude/bt_dif/checks_raw.txt` (the `#check @name` output for the 81 declarations: binder types visible, proofs hidden) and
`/home/claude/bt_dif/bodies.lean.txt` (bodies of the definitions/structures, without comments, and the bodies of a few dependencies from `PersonalBasicMath.Algebras`).
I did not consult any other file, manuscript, note or web source. Proofs were not visible, so I translate only what the declarations *state*. I did not check that the proofs exist or are correct. Wherever I mention Mathlib names, I am relying on my own knowledge of Mathlib.

All 81 names in `checks_raw.txt` are covered below. Structure constructors and projections are grouped with their structure.

---

## 0. Standing conventions and the dependencies from `PersonalBasicMath.Algebras`

Unless stated otherwise, **K is a field** (`[Field K]`), and "vector space" means a K-vector space, possibly infinite-dimensional. **Γ is an abelian group, written additively** (`[AddCommGroup Γ]`), whenever degrees are added. A hypothesis `[DecidableEq Γ]` appears wherever direct sums or gradings are used. It is a purely technical (logical) hypothesis, and I mention it only when it looks out of place.

Dependencies (as defined in the bodies file):

* `Alg K 𝒜`: a **K-algebra structure** on the vector space 𝒜, meaning a map μ : 𝒜 × 𝒜 → 𝒜 that is K-bilinear. The single axiom reads μ(a₁A₁ + a₂A₂, b₁B₁ + b₂B₂) = Σᵢⱼ aᵢbⱼ μ(Aᵢ, Bⱼ). **No associativity, no unit, no (graded) commutativity is assumed.** Below I write `ab` or μ(a, b) for `m.mul a b`.
* `toBilin` / `ofBilin`: the passage Alg-structure ↔ bilinear map 𝒜 →ₗ 𝒜 →ₗ 𝒜.
* `ofMul K R`: for a ring R (not necessarily unital or associative) with a compatible K-module structure, this is the Alg-structure (a, b) ↦ a·b.
* `IsUnitElem e`: e is a two-sided identity, i.e. e·A = A = A·e for all A. `IsAssoc`: μ is associative.
* `IsGraded Vg`, for a family Vg : Γ → {subspaces of V}: the canonical summation map ⨁_γ Vg(γ) → V is **bijective**. In other words, V is the internal direct sum of the Vg(γ), which is Mathlib's `DirectSum.IsInternal`. I call such a family a **Γ-grading** of V and write V_γ := Vg(γ).
* `equiv h`: the resulting isomorphism ⨁_γ V_γ ≅ V. `proj h γ`: the projection V → V onto V_γ along the other components.
* `IsGradedAlg m Ag`: Ag is a Γ-grading of 𝒜, **and** A_γ·A_γ' ⊆ A_{γ+γ'}. There is no unit and no associativity.
* `sgn par γ γ'`: here par : Γ → ℤ/2 is an additive group homomorphism (the "parity"; write |γ| := par(γ)). Then sgn(γ, γ') = (−1)^{|γ|·|γ'|} ∈ {±1} ⊂ ℤ, computed with representatives 0, 1. I write **ε(γ, γ')** for it. In all statements it is cast from ℤ into K.
* `parZ`: the reduction map ℤ → ℤ/2.
* `oddProj h par`: the projection of V onto its **odd part** V₁ := ⨁_{|γ|=1} V_γ along the **even part** V₀ := ⨁_{|γ|=0} V_γ. It needs h : IsGraded.

NOTE: The parity `par` is an extra datum: an arbitrary homomorphism Γ → ℤ/2, independent of the grading. The only sign rule used anywhere is ε(γ, γ') = (−1)^{|γ||γ'|}. There are no general commutation factors or bicharacters. With par = 0, every "graded" (super) notion below reduces to the ordinary (non-super) Γ-graded notion.

NOTE: There are **no characteristic assumptions** anywhere in the namespace. In particular char K = 2 and char K = 3 are allowed; see the remarks on `IsGradedLieAlg`.

---

## 1. Technical tools

* `restrictAlg m H hH`: let m be an Alg-structure on 𝔤, H a subspace of 𝔤, and hH a proof that H is closed under m (a, b ∈ H ⇒ ab ∈ H). Then `restrictAlg m H hH` is the induced Alg-structure on H, with H regarded as a vector space in its own right (the subtype ↥H).
* `restrictAlg_mul_coe`: in that situation, for a, b ∈ H, the product of a and b in `restrictAlg m H hH`, viewed in 𝔤, equals m(a, b).
* `isGraded_comap_of_injective`: let R be a **ring** (not necessarily commutative, not necessarily a field), M and N R-modules, and T : Γ → {submodules of M} an independent family (`iSupIndep T`: each T(γ) meets the sum of the others in 0). Let ι : N → M be an injective R-linear map such that for every x ∈ N, ι(x) ∈ Σ_γ (im ι ∩ T(γ)). Then the family γ ↦ ι⁻¹(T(γ)) is a Γ-grading of N (`IsGraded`).
  NOTE: This is a purely technical lemma. It assumes `[AddCommGroup Γ]`, but the group structure of Γ plays no role in the statement (harmless superfluous hypothesis).
* `zmod2_cases`: every x ∈ ℤ/2 satisfies x = 0 or x = 1.
  NOTE: This is a trivial technical tool.

---

## 2. Graded linear maps ("graded Hom")

Data: vector spaces V and W, with **arbitrary** families Vg : Γ → {subspaces of V} and Wg : Γ → {subspaces of W}. These need not be gradings unless stated.

* `homDeg Vg Wg γ`: the subspace of Hom_K(V, W) consisting of all linear X : V → W with **X(V_{γ'}) ⊆ W_{γ+γ'} for every γ' ∈ Γ** ("homogeneous of degree γ"). The shift is written γ + γ' (degree of the map first). Γ is commutative, so the order does not matter. I write Hom_γ(V, W).
* `mem_homDeg`: X ∈ Hom_γ(V, W) ⇔ for all γ' and all v ∈ V_{γ'}, X v ∈ W_{γ+γ'}. This is the unfolding lemma.
* `homGr Vg Wg`: the subspace Σ_γ Hom_γ(V, W) of Hom_K(V, W) (supremum of subspaces). Its elements are the **finite sums of homogeneous linear maps**. I write Hom^gr(V, W).
  NOTE: Hom^gr(V, W) is in general a proper subspace of Hom_K(V, W), for example when infinitely many V_γ are nonzero. A linear map with infinitely many nonzero homogeneous components is *not* in Hom^gr. This is the "direct-sum" meaning of graded Hom, not the "direct-product" one.
* `homDeg_le_homGr`: Hom_γ(V, W) ⊆ Hom^gr(V, W) for every γ.
* `homDeg_iSupIndep`: if Vg and Wg are Γ-gradings, then the family (Hom_γ(V, W))_{γ∈Γ} is independent (`iSupIndep`). So a finite sum of homogeneous maps of pairwise distinct degrees vanishes only if each summand vanishes.
* `homGrDeg Vg Wg γ`: the same subspace Hom_γ(V, W), now regarded as a subspace of the vector space Hom^gr(V, W) (formally, the preimage of Hom_γ(V, W) under the inclusion Hom^gr(V, W) ↪ Hom_K(V, W)).
  NOTE: There are two parallel encodings: `homDeg` lives in Hom_K(V, W), while `homGrDeg` lives in the subtype Hom^gr(V, W).
* `homGr_isGraded`: if Vg and Wg are Γ-gradings, then (homGrDeg γ)_γ is a Γ-grading of Hom^gr(V, W). In other words, Hom^gr(V, W) = ⨁_γ Hom_γ(V, W) internally.
* `homGrEquiv hV hW`: given Γ-gradings Vg and Wg, the K-linear isomorphism from the external direct sum ⨁_γ Hom_γ(V, W) onto Hom^gr(V, W), (X_γ)_γ ↦ Σ_γ X_γ.
* `homGrEquiv_of`: under `homGrEquiv`, the element of ⨁_γ Hom_γ(V, W) concentrated in degree γ with entry X is sent to X itself.
  NOTE: `homGrEquiv` and `homGr_isGraded` express the same fact (Hom^gr = ⨁ Hom_γ) in two formalisms: an explicit isomorphism, and the `IsGraded` predicate on the subtype.

---

## 3. Graded endomorphisms

Here W = V and Wg = Vg, with Vg an arbitrary family unless stated. Composition is written XY = X ∘ Y (this is `*` in `Module.End K V`).

* `mul_mem_homDeg`: if X ∈ Hom_γ(V, V) and Y ∈ Hom_{γ'}(V, V), then XY ∈ Hom_{γ+γ'}(V, V). There is no grading hypothesis on Vg.
* `one_mem_homDeg`: id_V ∈ Hom_0(V, V).
* `homGr_mul_mem`: if X, Y ∈ Hom^gr(V, V), then XY ∈ Hom^gr(V, V). There is no grading hypothesis.
* `endGr Vg`: the **unital associative K-subalgebra** of End_K(V) whose underlying set is Hom^gr(V, V). It is closed under composition, contains id, and contains the scalars c·id.
* `endGr_toSubmodule`: the underlying subspace of `endGr Vg` is `homGr Vg Vg`.
* `endAlg Vg`: the Alg-structure (in the sense of `Alg`) on the vector space Hom^gr(V, V) (as a subtype) given by composition. Formally it is `restrictAlg` of the composition algebra `ofMul K (End_K V)` to Hom^gr(V, V).
  NOTE: There are again two parallel encodings of the same object: `endGr` (a Mathlib `Subalgebra` of End_K V) and `endAlg` (an `Alg` structure on the subtype ↥(homGr Vg Vg)). The latter is the one used later for graded commutators and Lie algebras.
* `endAlg_mul_coe`: for X, Y ∈ Hom^gr(V, V), their product in `endAlg Vg`, viewed in End_K(V), is the composition XY.
* `endDeg Vg γ`: abbreviation for `homGrDeg Vg Vg γ`, i.e. the degree-γ endomorphisms as a subspace of the subtype Hom^gr(V, V). I write End_γ.
* `mem_endDeg`: for X ∈ Hom^gr(V, V), X ∈ End_γ ⇔ X (as a linear map) ∈ Hom_γ(V, V).
* `endOne Vg`: the identity id_V, regarded as an element of Hom^gr(V, V).
* `endOne_mem_endDeg`: id_V ∈ End_0.
* `endAlg_isAssoc`: `endAlg Vg` is associative. No hypothesis on Vg.
* `endAlg_isUnitElem`: id_V (`endOne Vg`) is a two-sided unit for `endAlg Vg`. No hypothesis on Vg.
* `endGr_isGraded`: if Vg is a Γ-grading of V, then (End_γ)_γ (= `endDeg Vg`) is a Γ-grading of Hom^gr(V, V).
  NOTE: Despite its name, the statement is about the family `endDeg` on the subtype `homGr Vg Vg`, not about the subalgebra `endGr`. It is the special case W = V of `homGr_isGraded`.
* `endAlg_isGradedAlg`: if Vg is a Γ-grading of V, then (`endAlg Vg`, `endDeg Vg`) is a Γ-graded algebra (`IsGradedAlg`): Hom^gr(V, V) = ⨁ End_γ and End_γ·End_γ' ⊆ End_{γ+γ'}.

---

## 4. The graded commutator

Data: an Alg-structure m on 𝒜 (arbitrary: **not assumed associative or graded**), a **Γ-grading** Ag of 𝒜 (hG : `IsGraded Ag`), and a parity par : Γ → ℤ/2. Write a = a₀ + a₁ for the decomposition into even and odd parts.

* `evenP hG par` := id − oddProj: the projection a ↦ a₀ of 𝒜 onto its even part 𝒜₀ = ⨁_{|γ|=0} A_γ along the odd part.
* `parSign hG par` := id − 2·oddProj: the parity operator a ↦ a₀ − a₁, i.e. +1 on 𝒜₀ and −1 on 𝒜₁.
  NOTE: In characteristic 2 this is just the identity (consistent with −1 = 1).
* `grBr m hG par`: the K-bilinear map 𝒜 × 𝒜 → 𝒜 defined (via `toBilin`, `flip` and `LinearMap.compl₁₂`) by
  **[a, b] := ab − b·a₀ − (b₀ − b₁)·a₁**,
  i.e. m − (b ↦ m(b, evenP a)) − (m(parSign b, oddProj a)).
  NOTE: The graded commutator is **not** defined by the textbook formula on homogeneous elements extended bilinearly. It is defined globally through the even/odd projections and the parity operator. Consequently it depends only on the induced ℤ/2-decomposition 𝒜 = 𝒜₀ ⊕ 𝒜₁, not on the finer Γ-grading. It needs the grading to be an actual grading (hG), because the projections are defined through the direct-sum isomorphism. On homogeneous elements it agrees with the textbook formula (`grBr_homog`), and it is the unique such bilinear map (`grBr_unique`).
* `grLie m hG par`: the Alg-structure on 𝒜 whose multiplication is `grBr m hG par` (the "graded commutator algebra" of (𝒜, m)).
* `grLie_mul`: for **all** a, b ∈ 𝒜, [a, b]_{grLie} = ab − b·evenP(a) − parSign(b)·oddProj(a). This is the defining formula made explicit.
* `grBr_homog`: if a ∈ A_γ and a' ∈ A_{γ'} (hypothesis: only hG, so m arbitrary), then
  **[a, a'] = a a' − ε(γ, γ') a' a**, where ε(γ, γ') = (−1)^{|γ||γ'|}.
  NOTE: The name says `grBr`, but the statement is about the multiplication of `grLie` (which is grBr by definition).
* `grBr_unique`: let f : 𝒜 → 𝒜 → 𝒜 be any K-bilinear map with f(a, a') = aa' − ε(γ, γ') a'a for all γ, γ' ∈ Γ, a ∈ A_γ, a' ∈ A_{γ'}. Then f = `grBr m hG par`. Only hG (Ag is a grading) is assumed.
* `grLie_mul_mem`: if (m, Ag) is a Γ-graded algebra (`IsGradedAlg`), a ∈ A_γ and a' ∈ A_{γ'}, then [a, a'] ∈ A_{γ+γ'}. (The grading proof used for `grLie` here is the one contained in the `IsGradedAlg` hypothesis.)

---

## 5. Graded Lie algebras

* `IsGradedLieAlg m Gg par` (a structure, a `Prop`): for an Alg-structure m (written [·,·]) on 𝔤, a family Gg : Γ → {subspaces of 𝔤} and a parity par, it consists of:
  1. `toIsGradedAlg`: (m, Gg) is a Γ-graded algebra, i.e. Gg is a Γ-grading of 𝔤 and [𝔤_α, 𝔤_β] ⊆ 𝔤_{α+β};
  2. `antisymm`: for a ∈ 𝔤_α and b ∈ 𝔤_β: **[a, b] = −ε(α, β) [b, a]**;
  3. `jacobi`: for a ∈ 𝔤_α, b ∈ 𝔤_β, c ∈ 𝔤_γ:
     **ε(α, γ)[a, [b, c]] + ε(β, α)[b, [c, a]] + ε(γ, β)[c, [a, b]] = 0**,
     i.e. (−1)^{|a||c|}[a,[b,c]] + (−1)^{|b||a|}[b,[c,a]] + (−1)^{|c||b|}[c,[a,b]] = 0. This is the standard cyclic super-Jacobi identity.

  In words: a Γ-graded Lie (super)algebra whose sign rule is (−1)^{|α||β|} via par.
  * `IsGradedLieAlg.mk`: the constructor. From `IsGradedAlg m Gg`, the antisymmetry condition and the Jacobi condition, conclude `IsGradedLieAlg m Gg par`.
  * `IsGradedLieAlg.toIsGradedAlg`, `IsGradedLieAlg.antisymm`, `IsGradedLieAlg.jacobi`: the three projections, with exactly the statements 1–3 above.

  NOTE: Antisymmetry and Jacobi are required **only for homogeneous elements**. By bilinearity this is equivalent to the usual formulation.
  NOTE: There is **no characteristic hypothesis**. In char 2, antisymmetry reads [a, b] = [b, a] and does **not** imply [a, a] = 0 for even a. So the notion is weaker than "Lie algebra" in char 2. In char 3, the extra axiom [x, [x, x]] = 0 for odd x, which is often added to the definition of a Lie superalgebra, is absent (Jacobi with a = b = c = x odd only gives 3[x, [x, x]] = 0). For char ≠ 2, 3 this is the standard definition.
* `IsGradedLieAlg.leibniz` (a theorem, not a field): in a graded Lie algebra as above, for a ∈ 𝔤_α, b ∈ 𝔤_β, c ∈ 𝔤_γ:
  **[a, [b, c]] = [[a, b], c] + ε(α, β) [b, [a, c]]**.
  This is the "ad_a is a graded derivation of degree α" form of Jacobi.
* `grLie_isGradedLieAlg`: let (m, Gg) be a Γ-graded algebra (`IsGradedAlg`) with m **associative**. Then for **every** parity par : Γ → ℤ/2, the graded commutator algebra (`grLie m _ par`, Gg, par) is a graded Lie algebra. No unit is needed, and no characteristic is assumed.

---

## 6. Graded subspaces and graded Lie subalgebras

For these definitions Γ is an arbitrary type (no group structure is needed), and Gg : Γ → {subspaces of 𝔤} is an arbitrary family.

* `restrictGr Gg H γ`: for a subspace H ⊆ 𝔤, the subspace H ∩ 𝔤_γ, regarded as a subspace of the vector space H (preimage of Gg γ under H ↪ 𝔤).
* `IsGradedSubspace Gg H`: H ⊆ Σ_γ (H ∩ 𝔤_γ). That is, every element of H is a finite sum of elements of H that are homogeneous (H is a homogeneous or graded subspace). Gg is not assumed to be a grading.
* `IsGradedSubspace.isGraded`: if Gg is a Γ-grading of 𝔤 and H is a graded subspace, then (H ∩ 𝔤_γ)_γ (= `restrictGr Gg H`) is a Γ-grading of H.
* `isGradedSubspace_iff`: if Gg is a Γ-grading of 𝔤, then H is a graded subspace ⇔ `restrictGr Gg H` is a Γ-grading of H.
  NOTE: These two lemmas carry `[AddCommGroup Γ]`, which is not used by the statements (harmless).
* `IsGradedLieSubalg m Gg H` (structure): H is a graded subspace (`isGradedSubspace`) **and** H is closed under m (`mul_mem`: a, b ∈ H ⇒ ab ∈ H).
  * `IsGradedLieSubalg.mk`: the constructor, from these two facts.
  * `IsGradedLieSubalg.isGradedSubspace`, `IsGradedLieSubalg.mul_mem`: the two projections.

  NOTE: Despite the name, nothing "Lie" is required. m is an arbitrary Alg-structure, no parity enters, and (m, Gg) is not assumed to be a graded Lie algebra or even a graded algebra. The definition is "graded subalgebra of an arbitrary algebra", and it becomes "graded Lie subalgebra" only when used inside a graded Lie algebra.
* `IsGradedLieSubalg.isGradedLieAlg`: if (m, Gg, par) is a graded Lie algebra and H is an `IsGradedLieSubalg` of (m, Gg), then H, with the restricted multiplication `restrictAlg m H _` and the restricted grading H_γ = H ∩ 𝔤_γ, is a graded Lie algebra with the same parity par.

---

## 7. Graded derivations

Data: an Alg-structure m on 𝒜 (**not assumed associative, unital, or compatible with the grading**), a family Ag : Γ → {subspaces of 𝒜} (not assumed to be a grading unless stated), and a parity par.

* `derDeg m Ag par γ`: the subspace of End_K(𝒜) of **graded derivations of degree γ**. These are the linear X : 𝒜 → 𝒜 such that
  1. X ∈ Hom_γ(𝒜, 𝒜), i.e. X(A_{γ'}) ⊆ A_{γ+γ'}, and
  2. for every γ', every **homogeneous a ∈ A_{γ'}** and **every a' ∈ 𝒜** (arbitrary, not necessarily homogeneous):
     **X(a a') = X(a) a' + ε(γ, γ') a X(a')**,
     where γ is the degree of X and γ' the degree of a. This is the left graded Leibniz rule D(ab) = D(a)b + (−1)^{|D||a|} a D(b).

  I write Der_γ.

  NOTE: Leibniz is required only with the **first** factor homogeneous. When Ag is a grading this is equivalent (by linearity) to the version for all a with homogeneous components. When Ag is not a grading the condition is weaker.
* `mem_derDeg`: X ∈ Der_γ ⇔ X ∈ Hom_γ(𝒜, 𝒜) and for all γ', a ∈ A_{γ'}, a' ∈ 𝒜: X(aa') = X(a)a' + ε(γ, γ') aX(a'). This is the unfolding lemma.
* `derDeg_le_homDeg`: Der_γ ⊆ Hom_γ(𝒜, 𝒜).
* `derDeg_le_endGr`: Der_γ ⊆ Hom^gr(𝒜, 𝒜).
  NOTE: The name says `endGr`, but the statement uses `homGr Ag Ag` (as a subspace of End_K 𝒜). The sets coincide by `endGr_toSubmodule`.
* `derGr m Ag par`: the subspace Σ_γ Der_γ of End_K(𝒜): **finite sums of homogeneous graded derivations**.
  NOTE: An element of `derGr` is not itself required to satisfy any Leibniz identity. Inhomogeneous sums of derivations of different parities satisfy none in general. This is "the graded space spanned by homogeneous derivations", not the set of all derivations in a textbook sense. With par = 0 and Ag a grading, it consists of the ordinary derivations that are finite sums of homogeneous components.
* `derGr_le_homGr`: Σ_γ Der_γ ⊆ Hom^gr(𝒜, 𝒜).
* `derDeg_iSupIndep`: if Ag is a Γ-grading of 𝒜, the family (Der_γ)_γ is independent.
* `derGr_inf_homDeg`: if Ag is a Γ-grading, then for every γ: (Σ_δ Der_δ) ∩ Hom_γ(𝒜, 𝒜) = Der_γ. So a homogeneous degree-γ map that is a finite sum of homogeneous derivations is itself a derivation of degree γ.
* `derSub m Ag par`: the subspace `derGr` regarded as a subspace of the vector space Hom^gr(𝒜, 𝒜) (as a subtype), i.e. its preimage under Hom^gr ↪ End_K 𝒜.
  NOTE: This is a third parallel encoding (derGr in End_K 𝒜 vs derSub in the subtype homGr). It is used so that `derSub` can be a subalgebra of `endAlg`.
* `mem_derSub`: for X ∈ Hom^gr(𝒜, 𝒜): X ∈ derSub ⇔ X ∈ derGr.
* `derSub_induction`: an induction principle. Let p be a predicate on Hom^gr(𝒜, 𝒜) such that p(0) holds, p(X) ∧ p(Y) ⇒ p(X + Y), and p(X) holds for every γ and every X ∈ Der_γ. Then p holds on all of `derSub`. (No separate scalar case is needed because each Der_γ is a subspace.)
  NOTE: This is a technical tool.
* `grComm_mem_derDeg`: if X ∈ Der_γ and Y ∈ Der_δ, then
  **XY − ε(γ, δ) YX ∈ Der_{γ+δ}**.
  No hypotheses beyond the data: m may be non-associative, Ag need not be a grading, and no characteristic is assumed. The sign uses the degrees γ, δ of the two derivations, and the result has degree γ + δ.
* `derSub_isGradedLieSubalg`: suppose Ag is a Γ-grading of 𝒜 (m arbitrary). Consider the graded commutator algebra `grLie (endAlg Ag) _ par` on Hom^gr(𝒜, 𝒜), built from composition, the grading (End_γ)_γ and the parity par. On homogeneous X ∈ End_γ and Y ∈ End_δ its bracket is XY − ε(γ, δ)YX. Then `derSub` is an `IsGradedLieSubalg` of it with respect to the grading (End_γ)_γ. That is, `derSub` is a graded subspace closed under the graded commutator.
* `derSub_isGradedLieAlg`: under the same hypothesis (Ag a Γ-grading; m arbitrary, **not assumed associative or graded**), `derSub` with the restricted graded commutator and the restricted grading (derSub ∩ End_γ)_γ is a **Γ-graded Lie algebra** with parity par (`IsGradedLieAlg`).
  NOTE: This is the main structural result. It is more general than the usual textbook statement (no associativity of 𝒜, no requirement that m respects the grading). On the other hand, it concerns only finite sums of homogeneous derivations, and "graded Lie algebra" has the weakened meaning in char 2/3 noted in §5.

---

## 8. The ℤ-graded case ("Lecture Z")

Here Γ = ℤ, and the parity is implicitly n ↦ n mod 2.

* `sgn_parZ_cast`: for t, n ∈ ℤ, ε(t, n) computed with par = parZ (reduction mod 2) and cast into K equals (−1)^{t·n} (an integer power of −1 in K).
* `IsDiffZ m Ag t T`: for an Alg-structure m on 𝒜, a family Ag : ℤ → {subspaces of 𝒜} (not assumed to be a grading), t ∈ ℤ and T ∈ End_K(𝒜), this says T ∈ Hom_t(𝒜, 𝒜) (T(A_n) ⊆ A_{t+n}) and for all n ∈ ℤ, all α ∈ A_n and all β ∈ 𝒜:
  **T(αβ) = T(α)β + (−1)^{t·n} α T(β)**,
  with (−1 : K)^{t·n} as an integer power. In words: T is a graded derivation of degree t of the ℤ-graded algebra.
  NOTE: The Greek letters α, β here denote *elements* of 𝒜, not degrees. As in `derDeg`, only the first factor α is assumed homogeneous.
* `isDiffZ_iff`: `IsDiffZ m Ag t T` ⇔ T ∈ `derDeg m Ag parZ t`. So the ℤ-graded notion is exactly the general notion with par = reduction mod 2.
* `theoremA`: if T is a degree-t derivation (`IsDiffZ m Ag t T`) and S a degree-s derivation, then
  **T S − (−1)^{t·s} S T is a derivation of degree t + s**.
  No assumption on m (non-associative allowed) or on Ag (need not be a grading).
  NOTE: This is the special case Γ = ℤ, par = parZ of `grComm_mem_derDeg`. From the `#check` output I cannot see in which ring the scalar (−1)^{t·s} lives (presumably K, as in `IsDiffZ`). Either way it acts as ±1.
* `theoremA_leibniz`: same hypotheses. Put C := TS − (−1)^{ts} ST. Then for every n, every α ∈ A_n and every β ∈ 𝒜:
  **C(αβ) = C(α)β + (−1)^{(t+s)·n} α C(β)**.
  NOTE: This is just the Leibniz half of `theoremA`, stated explicitly (the degree part is omitted). It looks like an intermediate step or presentation lemma.
* `altGr_neg`: for every field K, every vector space V and every integer k < 0: `Algebras.altGr K V k = 0` (the zero subspace ⊥).
  NOTE: `altGr` belongs to `PersonalBasicMath.Algebras`, and its definition is **not** in the input files. Presumably it is the ℤ-indexed family of homogeneous components of an exterior or alternating algebra of V (Λ^k). The statement then says these components vanish in negative degrees, but I cannot verify what `altGr` is. The enclosing section declares `[CharZero K]`, yet the `#check` shows **no** `CharZero` hypothesis on `altGr_neg`. Also, this is the only declaration in the namespace that is about a specific algebra and not about general graded algebras.

---

## 9. Examples

Here Γ = ℤ.

* `degOp hG`: for a ℤ-grading Ag of 𝒜 (hG : `IsGraded Ag`), the **degree (Euler) operator** E : 𝒜 → 𝒜 acting on A_n as multiplication by n (n cast into K), and extended by linearity via the direct-sum decomposition.
* `degOp_of_mem`: for x ∈ A_n, E(x) = n·x.
* `degOp_mem_homDeg`: E ∈ Hom_0(𝒜, 𝒜).
* `degOp_comm`: for every t ∈ ℤ and every X ∈ Hom_t(𝒜, 𝒜): **EX − XE = t·X**. Only hG is assumed.
* `degOp_grComm`: for any parity par : ℤ → ℤ/2, every t and every X ∈ Hom_t(𝒜, 𝒜): EX − ε(0, t)·XE = t·X.
  NOTE: This is trivially the same as `degOp_comm`, because ε(0, t) = (−1)^{par(0)·|t|} = 1 for every par (par is a homomorphism, so par(0) = 0). It is the "graded commutator" form of the identity, with E regarded as having degree 0.
* `degOp_mem_derDeg`: if (m, Ag) is a ℤ-graded algebra (`IsGradedAlg`; no associativity), then for every parity par, E ∈ Der_0, i.e. E(ab) = E(a)b + aE(b). (The sign ε(0, n) is always 1.)
* `one_not_mem_derDeg`: let Γ be any abelian group, m any Alg-structure on 𝒜, Bg any family of subspaces (not assumed to be a grading) and par any parity. Suppose there exist γ', a ∈ B_{γ'} and a' ∈ 𝒜 with **aa' ≠ 0**. Then for every γ ∈ Γ, the identity map id_𝒜 is **not** a graded derivation of degree γ (id ∉ Der_γ).
  NOTE: The hypothesis requires a *homogeneous* a with a nonzero product, which is stronger than "m ≠ 0" when Bg is not a grading. `[DecidableEq Γ]` appears as a hypothesis but is not used by the statement (harmless).

---

## 10. Bookkeeping (non-mathematical)

* `Duplicates.registry`: a list of entries of type `PersonalBasicMath.AdvLinAlg.Duplicates.Entry`. Its body is not in the input files. Presumably it records how declarations of this namespace relate to other declarations (e.g. duplicates of Mathlib or of other folders).
* `Duplicates.countBy`: a function from `AdvLinAlg.Duplicates.Relation` to ℕ. Presumably it counts the registry entries having a given relation type.
  NOTE: These two are pure bookkeeping, with no mathematical content. Their bodies are not given, so their contents cannot be checked here.

---

## Possible issues

1. **Weak notion of graded Lie algebra in small characteristic.** `IsGradedLieAlg` imposes only graded antisymmetry and super-Jacobi, and no characteristic is assumed anywhere. In char 2 this does not force [a, a] = 0 for even a. In char 3 the axiom [x, [x, x]] = 0 for odd x is missing. So in those characteristics the notion is strictly weaker than the textbook one, and the "is a graded Lie algebra" theorems (`grLie_isGradedLieAlg`, `derSub_isGradedLieAlg`, `IsGradedLieSubalg.isGradedLieAlg`) say correspondingly less than they appear to. The stronger identities do hold for graded commutators, but they are not stated.
2. **"Graded Hom" and "graded derivations" are finite sums of homogeneous pieces.** `homGr`, `endGr`, `derGr` and `derSub` contain only finite sums of homogeneous maps. Elements of `derGr` need not satisfy any Leibniz rule themselves. Anyone comparing with a text that means "all linear maps" or "all derivations" must take this into account.
3. **Misleading names:** `derDeg_le_endGr` (the statement uses `homGr`); `endGr_isGraded` (the statement is about `endDeg` on the subtype `homGr`); `grBr_homog` (the statement is about `grLie.mul`); `IsGradedLieSubalg` (no Lie, parity or graded-algebra condition at all: it is just a graded subalgebra of an arbitrary algebra).
4. **Encoding of the bracket.** `grBr` is defined globally as ab − b·a₀ − (b₀ − b₁)·a₁ via even/odd projections, not by the homogeneous formula. Equivalence with the homogeneous formula and uniqueness are proved separately (`grBr_homog`, `grBr_unique`). Unusual, but apparently consistent.
5. **Redundant or trivial statements:** `degOp_grComm` is trivially `degOp_comm` (ε(0, t) = 1). `theoremA_leibniz` is a component of `theoremA`, and `theoremA` is the ℤ-case of `grComm_mem_derDeg`. `homGrEquiv` and `homGr_isGraded` duplicate each other in two formalisms.
6. **Parallel encodings** of the same objects (`homDeg` vs `homGrDeg` and `endDeg`; `endGr` (Subalgebra) vs `endAlg` (Alg on a subtype); `derGr` vs `derSub`). These are not wrong, but every comparison must be careful about which carrier type (End_K V or the subtype ↥(homGr V V)) is meant.
7. **`altGr_neg` cannot be checked from the inputs.** `altGr` is undefined in the given files, the section's `[CharZero K]` does not appear in the theorem, and it is unclear what this statement is doing in the namespace.
8. **Superfluous typeclass hypotheses** (harmless): `[AddCommGroup Γ]` in `isGraded_comap_of_injective`, `IsGradedSubspace.isGraded` and `isGradedSubspace_iff`; `[DecidableEq Γ]` in `one_not_mem_derDeg`.
9. **Scalar type in `theoremA` and `theoremA_leibniz`.** The type of (−1)^{t·s} is not visible in the `#check` output. Mathematically it is ±1 in any case.
10. I found **nothing that looks mathematically false**. Every statement I could check by hand is correct as stated: the sign conventions (left Leibniz rule with ε(deg X, deg a), cyclic super-Jacobi with ε(α,γ), ε(β,α), ε(γ,β), antisymmetry with −ε(α,β)), the degree shifts (always γ + γ', with the map's or left factor's degree first), and the hypotheses (associativity only in `grLie_isGradedLieAlg`, IsGradedAlg only where needed).
