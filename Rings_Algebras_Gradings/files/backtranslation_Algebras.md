# Back-translation of `PersonalBasicMath.Algebras` into mathematical English

Inputs used: **only** `checks_raw.txt` (the `#check` signatures of all 380 declarations in namespace
`PersonalBasicMath.Algebras`) and `bodies.lean.txt` (the bodies of definitions, structures and instances, without comments).
I read no other file.

## 0. Conventions, legend and global remarks

* **[P]** marks a notion that belongs to the project (namespace `PersonalBasicMath.Algebras`).
  **[P-ALA]** marks a project notion from the sibling namespace `PersonalBasicMath.AdvLinAlg`. It is used here, but its
  definition is not in my inputs, so I can only guess what it means from its name and its type.
  **[M]** marks a Mathlib notion.
* "K is a field" always means the Mathlib class `Field K`: a commutative field with Lean's convention `0⁻¹ = 0`.
  "𝒜 is a K-vector space" means `AddCommGroup 𝒜` together with `Module K 𝒜` [M].
* "Ring" (capital R) means Mathlib `Ring`: associative, with a 1, not necessarily commutative.
  `NonUnitalNonAssocRing` [M] means an additive commutative group with a multiplication that distributes over addition
  on both sides. It has no unit and need not be associative.
* Γ (the grading index) is, unless stated otherwise, an **arbitrary additive commutative group with decidable equality**
  (`AddCommGroup Γ`, `DecidableEq Γ`).
* A "parity" is an **arbitrary** additive group homomorphism `par : Γ →+ ZMod 2` [M]. The code chooses it separately from
  the grading.
* `*.congr_simp` lemmas are congruence lemmas that Lean generates automatically. Structure projections and `ext`/`ext_iff`
  lemmas say nothing beyond the definitions. I list them in groups.

NOTE: (G1) `checks_raw.txt` is not grouped by file, and `bodies.lean.txt` contains only definitions. Theorems are therefore
placed below in the file where their subject is defined. **Which file each theorem lives in is my inference.**
File `N10_Examples` has no definitions at all in the bodies file. Some of the counter-example theorems listed under N02–N09
(e.g. `Alg.anticomm_unit_counterexample`, `tensorAlg_not_gradedComm`, `commutatorAlg_not_gradedComm`,
`symAlg_not_isGradedCommAlg_parZ`, `TV_hom_not_unique`) may actually live in N10.

NOTE: (G2) Several theorems have a hypothesis that the `#check` output prints simply as `2 ≠ 0`, without saying in which
type the 2 lives. Those theorems are: `Alg.anticomm_unit_eq_zero`, `IsGradedCommAlg.mul_self_eq_zero`,
`jordanAlg_isUnitElem`, `jordanAlg_not_isAssoc`, `commutatorAlg_not_gradedComm`, `lamAlg_not_isAnticomm` and
`tensorAlg_not_gradedComm`. Each of these statements is **false in characteristic 2** (compare
`Alg.anticomm_unit_counterexample`). So, provided the proofs are genuine, the hypothesis must be `(2 : K) ≠ 0`, i.e.
char K ≠ 2. A reader should still check in the source that the numeral is annotated `(2 : K)`. If it is not, it would
default to `ℕ` and the hypothesis would be vacuous.

NOTE: (G3) This document describes statements only. From these inputs I cannot check whether any proof uses `sorry` or
extra axioms.

---

## N01_Algebra — algebras as bilinear products; first examples

### The basic notion

**`Alg K 𝒜`** [P] (a structure). Let K be an arbitrary field and 𝒜 a K-vector space. An algebra structure on 𝒜 consists of:

* a map `Alg.mul : 𝒜 → 𝒜 → 𝒜`, written A·B, and
* one axiom `Alg.bilin`: for all a₁, a₂, b₁, b₂ ∈ K and A₁, A₂, B₁, B₂ ∈ 𝒜,

  (a₁A₁ + a₂A₂)·(b₁B₁ + b₂B₂) = a₁b₁ A₁B₁ + a₁b₂ A₁B₂ + a₂b₁ A₂B₁ + a₂b₂ A₂B₂.

This axiom says exactly that the product is K-bilinear.

* `Alg.ext`, `Alg.ext_iff`: two algebra structures on the same space are equal iff their multiplications are equal.

NOTE: (A1) An "algebra" here is a K-vector space with an **arbitrary bilinear product**. Associativity, a unit element
and commutativity are **not** required; they are separate predicates (N02). The vector-space structure is fixed beforehand
by type-class instances. A term `m : Alg K 𝒜` is *only* the multiplication, so several algebra structures can live on one
carrier. This is why almost every later notion takes `m` as an explicit argument.

NOTE: (A2) The scalars must form a **field** (`Field K`). Commutative rings are not allowed as scalars, except in the
auxiliary tensor and grading constructions of N04–N07.

**Elementary rules** [P]. These follow from `bilin` with no further hypotheses:
`Alg.add_mul`, `Alg.mul_add` (distributivity), `Alg.smul_mul`, `Alg.mul_smul` ((aA)B = a(AB) = A(aB)),
`Alg.zero_mul`, `Alg.mul_zero`, `Alg.neg_mul`, `Alg.mul_neg`, `Alg.sub_mul`, `Alg.mul_sub`.

**`Alg.axiom_iff_isBilinear`** (theorem). For every map μ : 𝒜 → 𝒜 → 𝒜, the four-term identity above holds iff
`PersonalBasicMath.AdvLinAlg.IsBilinear K 𝒜 𝒜 𝒜 (p ↦ μ p.1 p.2)` [P-ALA].

NOTE: (A3) `IsBilinear` comes from the project's `AdvLinAlg` part. Its definition is not visible to me. Presumably it is
the usual bilinearity of a map 𝒜 × 𝒜 → 𝒜.

**Bridges to Mathlib bilinear maps.**

* `Alg.toBilin m` is the product as a Mathlib bilinear map 𝒜 →ₗ[K] 𝒜 →ₗ[K] 𝒜, built with [M] `LinearMap.mk₂`.
  `Alg.toBilin_apply` says (toBilin m) A B = A·B.
* `Alg.ofBilin f` turns any Mathlib bilinear map f into an algebra. `Alg.ofBilin_mul` says its product is A·B = f A B.
* `Alg.equivBilin K 𝒜` is the bijection `Alg K 𝒜 ≃ (𝒜 →ₗ[K] 𝒜 →ₗ[K] 𝒜)`. The two directions are toBilin and ofBilin, and
  both round trips hold by definition.

NOTE: (A4) `equivBilin` is a Mathlib `Equiv`, i.e. only a **bijection of sets**. It is not stated to be K-linear.

**`Alg.ofMul K R`** (definition). Let R be a Mathlib `NonUnitalNonAssocRing` that is a K-module with `IsScalarTower K R R`
((k·r)s = k·(rs)) and `SMulCommClass K R R` (r(k·s) = k·(rs)). Then ofMul K R is the algebra whose product is the ring
product, via [M] `LinearMap.mul`. `Alg.ofMul_mul` says its product is A·B = A*B.

### Examples (all [P])

* `zeroAlg K 𝒜`: the zero product A·B = 0 on an arbitrary K-vector space (`zeroAlg_mul`).
* `fieldAlg K`: K over itself with the field multiplication (`fieldAlg_mul`).
* `matAlg K n`: the n×n matrices over K (Mathlib `Matrix (Fin n) (Fin n) K`) with the matrix product (`matAlg_mul`).
  This is defined for every n ∈ ℕ, **including n = 0**.
* `jordanAlg K n`: n×n matrices with A∘B = 2⁻¹(AB + BA) (`jordanAlg_mul`).
* `commutatorAlg K n`: n×n matrices with [A,B] = AB − BA (`commutatorAlg_mul`).

NOTE: (A5) `jordanAlg` is defined for **every** field. In characteristic 2, Lean gives 2⁻¹ = 0⁻¹ = 0, so there it is the
zero product. Every non-trivial statement about it assumes (2 : K) ≠ 0 (see N02).

### Quaternions (all [P])

* **`Quat`**: a structure with four real fields, `Quat.t`, `Quat.x`, `Quat.y`, `Quat.z` (read q = t + xi + yj + zk).
  `Quat.ext` and `Quat.ext_iff` say two quaternions are equal iff all four coordinates agree.
* **`Quat.equivTuple`**: the bijection Quat ≃ (Fin 4 → ℝ), q ↦ (t, x, y, z). `Quat.equivTuple_injective` says it is
  injective.
* **Coordinatewise instances.** The operations `Quat.instZero`, `Quat.instAdd`, `Quat.instNeg`, `Quat.instSub`,
  `Quat.instSMulNat`, `Quat.instSMulInt` and `Quat.instSMulReal` act coordinate by coordinate. `Quat.instAddCommGroup` and
  `Quat.instModuleReal` (Quat ≅ ℝ⁴ as a real vector space) are transported from ℝ⁴ along the injection equivTuple.
* **Coordinate simp lemmas:** `Quat.add_t`, `Quat.add_x`, `Quat.add_y`, `Quat.add_z`, `Quat.neg_t`, `Quat.neg_x`,
  `Quat.neg_y`, `Quat.neg_z`, `Quat.smul_t`, `Quat.smul_x`, `Quat.smul_y`, `Quat.smul_z`, `Quat.zero_t`, `Quat.zero_x`,
  `Quat.zero_y`, `Quat.zero_z`.
* **`Quat.qmul`**: the Hamilton product (t,x,y,z)(t',x',y',z') =
  (tt' − xx' − yy' − zz', tx' + xt' + yz' − zy', ty' + yt' + zx' − xz', tz' + zt' + xy' − yx').
  `Quat.qmul_mk` states this formula.
* **Named elements:** `Quat.one` = (1,0,0,0), `Quat.i` = (0,1,0,0), `Quat.j` = (0,0,1,0), `Quat.k` = (0,0,0,1).
* **`quatAlg`**: the algebra `Alg ℝ Quat` with product qmul. `quatAlg_mul` says quatAlg.mul p q = qmul p q.

NOTE: (A6) `Quat` is the project's own 4-tuple type, **not** Mathlib's `Quaternion`/`ℍ`. It carries no ring instance; its
multiplication exists only as the algebra structure `quatAlg`.

---

## N02_Types — types of algebras (commutative, unital, division, …) and examples

### Change of scalars

* **`Alg.restrictScalars K L m`** (definition). Let K and L be fields with `Algebra K L` [M]. Let 𝒜 carry both a K-module
  and an L-module structure, compatible in the sense of `IsScalarTower K L 𝒜`. Then an L-algebra m on 𝒜 is turned into a
  K-algebra with the **same** multiplication. `Alg.restrictScalars_mul` says the product is unchanged.
  `Alg.restrictScalars.congr_simp` is auto-generated.
* **`Alg.complexToReal m`**: the case ℂ → ℝ. The real structure on 𝒜 comes from the complex one through a Mathlib instance;
  this is noncomputable.

### Predicates on an algebra m : Alg K 𝒜 (all [P])

* **`Alg.IsComm`**: A·B = B·A for all A, B.
* **`Alg.IsAnticomm`**: A·B = −(B·A) for all A, B.
* **`Alg.IsUnitElem e`**: e·A = A and A·e = A for all A, i.e. e is a two-sided identity element.
* **`Alg.HasUnit`**: some element e satisfies IsUnitElem e.
* **`Alg.IsDivision`**: there is a unit element e such that every A ≠ 0 has a B with A·B = e **and** B·A = e.
* **`Alg.IsAssoc`**: (A·B)·C = A·(B·C) for all A, B, C.
* **`Alg.IsNoncomm`**: ¬IsComm **and** ¬IsAnticomm.

NOTE: (B1) "Unit" (`IsUnitElem`, `HasUnit`) means **identity element**, not "invertible element".

NOTE: (B2) `IsAnticomm` is defined as AB = −BA. It is **not** the alternating condition A·A = 0. The two agree when
char K ≠ 2. In characteristic 2, IsAnticomm is the same as IsComm (see `Alg.anticomm_unit_counterexample`).

NOTE: (B3) `IsNoncomm` is stronger than "not commutative": it also excludes anticommutative algebras.

NOTE: (B4) `IsDivision` differs from the usual textbook notions in three ways:
* it asks for a unit plus **two-sided inverses** of all nonzero elements, and **does not** require associativity;
* it does not ask that left and right multiplications by A ≠ 0 be bijective, nor that there be no zero divisors (for
  non-associative algebras these conditions are not equivalent to the existence of inverses);
* it does **not** require 1 ≠ 0, so the zero space is a division algebra (`Alg.isDivision_of_subsingleton`).

### General theorems

* `Alg.unit_unique`: two unit elements of the same algebra are equal. No hypotheses.
* `Alg.unit_ne_zero`: if 𝒜 is `Nontrivial` [M] (has two distinct elements), a unit element is ≠ 0.
* `Alg.inverse_unique`: if m is associative and e is a unit, then two-sided inverses (w.r.t. e) are unique.
* `Alg.anticomm_unit_eq_zero`: if (2 : K) ≠ 0 (see G2), an anticommutative algebra with a unit element is the zero space
  (every A = 0).
* `Alg.anticomm_unit_counterexample`: over K = ZMod 2, fieldAlg is anticommutative, 1 is a unit and 1 ≠ 0. So the
  hypothesis 2 ≠ 0 above cannot be dropped.
* `Alg.isDivision_of_subsingleton`: if 𝒜 has at most one element (`Subsingleton`), **every** algebra on 𝒜 is a division
  algebra.

### Examples

* **Zero algebra:** `zeroAlg_isComm`, `zeroAlg_isAnticomm`, `zeroAlg_isAssoc`. `zeroAlg_hasUnit_iff` says the zero algebra
  has a unit iff 𝒜 is a subsingleton (the zero space).
* **Field:** `fieldAlg_isAssoc`, `fieldAlg_isComm`, `fieldAlg_isUnitElem` (1 is the unit), `fieldAlg_isDivision`.
* **Matrices:**
  * `matAlg_isAssoc` and `matAlg_isUnitElem` (the identity matrix is the unit) hold for **all** n, including n = 0.
  * For 1 < n: `matAlg_isNoncomm`, `matAlg_not_isComm`, `matAlg_not_isAnticomm` and `matAlg_not_isDivision`. These need
    no assumption on the characteristic.
* **Jordan:**
  * `jordanAlg_isComm`: commutative, for all K and n.
  * `jordanAlg_isUnitElem`: if (2:K) ≠ 0, the identity matrix is a unit, for every n.
  * `jordanAlg_not_isAssoc`: if (2:K) ≠ 0 and 1 < n, not associative.
* **Commutator:**
  * `commutatorAlg_isAnticomm`: anticommutative, for all K and n.
  * `commutatorAlg_not_isAssoc`: not associative for 1 < n, with **no** characteristic hypothesis.
* **Matrix units** [P], all for arbitrary n:
  * `E K i j` (an abbreviation): the matrix unit with a 1 in position (i, j), i.e. Mathlib `Matrix.single i j 1`.
  * `E_apply`: (E i j)_{a b} = 1 if (i = a ∧ j = b), else 0.
  * `E_mul_E_same`: E_ij·E_jl = E_il.
  * `E_mul_E_ne`: if j ≠ k then E_ij·E_kl = 0.
* `fin_zero_ne_one` (auxiliary): for 1 < n, the elements 0 and 1 of Fin n are different.
* **Quaternions:**
  * `Quat.conj` q = (t, −x, −y, −z) and `Quat.normSq` q = t² + x² + y² + z² [P].
  * `Quat.mul_conj`: q·q̄ = normSq(q)·1 and q̄·q = normSq(q)·1.
  * `Quat.normSq_ne_zero`: q ≠ 0 ⇒ normSq q ≠ 0.
  * Properties of quatAlg: `quatAlg_isAssoc`, `quatAlg_isUnitElem` (with unit Quat.one), `quatAlg_isDivision`,
    `quatAlg_isNoncomm`, `quatAlg_not_isComm`, `quatAlg_not_isAnticomm`.
  * `quat_table`: i² = j² = k² = −1, ij = k, ji = −k, jk = i, kj = −i, ki = j, ik = −j.

---

## N03_Morphisms — morphisms, subalgebras, the quaternion embedding

### Morphisms

**`Alg.Hom m₁ m₂`** [P] (a structure). Let m₁ and m₂ be algebras over the same field K, on 𝒜₁ and 𝒜₂. A morphism is a
K-linear map π : 𝒜₁ → 𝒜₂ (the field `Alg.Hom.toLin`) such that π(A·B) = π(A)·π(B) (the field `Alg.Hom.map_mul`).

* `Alg.Hom.instCoeFunForall` lets a morphism be used as a function.
* `Alg.Hom.ext`, `Alg.Hom.ext_iff`: two morphisms are equal iff they agree pointwise.
* `Alg.Hom.id`: the identity morphism. `Alg.Hom.comp`: composition. `Alg.Hom.comp_apply`: (σ∘π)(A) = σ(π(A)).

NOTE: (C1) A morphism **does not have to preserve units**. Unit preservation is the separate predicate
**`Alg.Hom.IsUnital π e₁ e₂`**, which simply means π(e₁) = e₂ for the two *given* elements. The definition does not require
e₁ or e₂ to be units.

**Predicates on a morphism π** [P]:

* `Alg.Hom.IsIso`: π is bijective.
* `Alg.Hom.IsMono`: A ≠ B ⇒ π A ≠ π B, i.e. π is injective.
* `Alg.Hom.IsEpi`: range π = all of 𝒜₂, i.e. π is surjective.
* `Alg.Hom.Endo m` is Hom m m (an abbreviation), and `Alg.Hom.IsAuto` π means IsIso for an endomorphism.

NOTE: (C2) "Mono" and "Epi" mean **injective** and **surjective**, not the categorical notions.

**Theorems about morphisms:**

* `Alg.Hom.isMono_iff_injective` and `Alg.Hom.isEpi_iff_surjective`.
* `Alg.Hom.isIso_iff`: Iso ⇔ Mono ∧ Epi.
* `Alg.Hom.inv π h` (definition, noncomputable, built with [M] `LinearEquiv.ofBijective`): for a bijective morphism, the
  inverse map is again a morphism. `Alg.Hom.inv_isIso` says the inverse is an isomorphism; `Alg.Hom.apply_inv_apply` and
  `Alg.Hom.inv_apply_apply` say the two compositions are the identity.
* `Alg.Hom.isUnitElem_of_isEpi`: a **surjective** morphism maps a unit element of 𝒜₁ to a unit element of 𝒜₂.
* `Alg.Hom.isUnital_of_isEpi`: if π is surjective and e₁, e₂ are the units of 𝒜₁, 𝒜₂, then π(e₁) = e₂.

### Subalgebras (all [P])

* **`Alg.IsSubalg m S`**: the K-subspace S (a Mathlib `Submodule`) is closed under the product.
* **`Alg.restrict m S hS`**: the induced algebra structure on S.
* **`Alg.inclusion m S hS`**: the morphism restrict → m given by the inclusion S ↪ 𝒜.
  `Alg.inclusion_isMono` says it is injective.
* `Alg.range_isSubalg`: the image (Mathlib `LinearMap.range`) of a morphism is a subalgebra.
* `Alg.Hom.isIso_onto_range`: if π is injective, there is a morphism σ from m₁ onto the restriction of m₂ to range π. It is
  an isomorphism, and σ(A) = π(A) as elements of 𝒜₂.

NOTE: (C3) A subalgebra is just a subspace closed under the product. It is **not** required to contain the unit.

### The quaternion embedding (all [P])

* `mat2C_real`: the complex 2×2 matrices with the matrix product, viewed as a **real** algebra
  (restrictScalars ℝ ℂ (matAlg ℂ 2)). `mat2C_real_isUnitElem` says the identity matrix is its unit.
* `qhatFun` (t,x,y,z) is the matrix

  [[ t + i x,  y + i z ],
   [ −y + i z,  t − i x ]]

  (Lean's `⟨a, b⟩ : ℂ` means a + bi).
* `qhatLin`: the same map, as a real-linear map.
* `qhat`: the morphism quatAlg → mat2C_real. `qhat_apply` says it equals qhatFun.
* `qhat_isMono`: qhat is injective.
* `qhat_isUnital`: qhat(Quat.one) = identity matrix.
* `qhat_range_not_complex`: the scalar matrix i·I (`Complex.I • 1`) is **not** in the image, so qhat is not surjective.

---

## N04_Graded — graded spaces, graded algebras and rings, signs, graded commutativity

### Gradings

**`IsGraded Vg`** [P]. Let M be an additive commutative monoid and Vg : Γ → σ a family of additive submonoids. Here σ is
any "set-like" type of additive submonoids, e.g. Mathlib `Submodule` or `AddSubgroup`. IsGraded Vg means: the canonical map
from the external direct sum ⨁_γ Vg(γ) to M ([M] `DirectSum.coeAddMonoidHom`) is **bijective**.

* `isGraded_iff_isInternal`: this is equivalent to Mathlib's `DirectSum.IsInternal Vg`.
* `isGraded_iff_existsUnique`: equivalently, every v ∈ M has a unique decomposition as an element of ⨁ Vg(γ).

**Special cases:**

* `IsGradedSpace` (abbreviation): IsGraded for a family of K-subspaces of a K-vector space.
* `IsGradedGroup` (abbreviation): IsGraded for a family of subgroups of an abelian group.

**Tools.** Here R is a Ring, W an R-module, Wg a family of R-submodules, and h : IsGraded Wg.

* `IsGraded.equiv h`: the R-linear isomorphism ⨁ Wg(γ) ≃ W (noncomputable).
  `IsGraded.equiv_of` and `IsGraded.equiv_symm_of_mem` say a homogeneous x ∈ Wg(γ) corresponds to the single-component
  element. `IsGraded.equiv.congr_simp` is auto-generated.
* `IsGraded.proj h γ`: the R-linear projection W → W onto the γ-component.
  * `IsGraded.proj_mem`: the image lies in Wg(γ).
  * `IsGraded.proj_of_mem_same`: it is the identity on Wg(γ).
  * `IsGraded.proj_of_mem_ne`: it is zero on Wg(δ) for δ ≠ γ.
  * `IsGraded.proj.congr_simp` is auto-generated.
* `IsGraded.induction` (for submodules) and `IsGraded.induction_grp` (for subgroups): a property that holds for 0, is
  closed under +, and holds for all homogeneous elements, holds everywhere.
* `IsGraded.linearMap_ext`: two R-linear maps W → U that agree on all homogeneous elements are equal.
* `isGraded_of_projections`: let T(γ) be R-submodules with ⨆ T(γ) = W. Suppose there are linear maps P(γ) with
  P(γ) = id on T(γ) and P(γ) = 0 on T(δ) for δ ≠ γ. Then T is a grading.

NOTE: (D1) The index set Γ is an **arbitrary abelian group** with decidable equality. `IsGraded` itself uses only the
decidable equality, not the group structure. ℕ-gradings are not used directly; ℕ-graded objects are *regraded* along a
monoid homomorphism ℕ → Γ, in practice ℕ → ℤ (N08). A grading is an **internal** direct-sum decomposition of a given space.

### Graded algebras and graded rings

* **`IsGradedAlg m Ag`** [P] (a structure). For an algebra m on 𝒜 and K-subspaces Ag(γ):
  * `IsGradedAlg.isGraded`: Ag is a grading;
  * `IsGradedAlg.mul_mem`: Ag(γ)·Ag(γ') ⊆ Ag(γ + γ').
* **`IsGradedRing Rg`** [P] (a structure). For ℛ a `NonUnitalNonAssocRing` and additive subgroups Rg(γ):
  * `IsGradedRing.isGraded`: Rg is a grading;
  * `IsGradedRing.mul_mem`: Rg(γ)·Rg(γ') ⊆ Rg(γ + γ').
* `unit_mem_zero`: in a graded algebra, every unit element lies in Ag(0).
* `one_mem_zero_ring`: if ℛ is a Ring and Rg makes it a graded ring, then 1 ∈ Rg(0).

NOTE: (D2) "The unit lies in degree 0" is **not an axiom**. Graded algebras need not be unital or associative. When a unit
exists, it is in degree 0 by a theorem (`unit_mem_zero`, `one_mem_zero_ring`).

### Signs

**`sgn par γ γ'`** [P] := (−1)^( val(par γ) · val(par γ') ) ∈ ℤ. Here val : ZMod 2 → ℕ is 0 or 1.

* `sgn_eq_pow_val_mul`: sgn = (−1)^((par γ · par γ').val).
* `sgn_comm`: symmetric.
* `sgn_add_left`, `sgn_add_right`: multiplicative in each argument.
* `sgn_mul_self`: its square is 1. `sgn_cast_mul_self`: the same after casting into any field.
* `sgn_mul_sgn_symm`: sgn(γ,γ')·sgn(γ',γ) = 1.
* `sgn_eq_one_of_left`, `sgn_eq_one_of_right`: sgn = 1 if one argument is even (par = 0).
* `sgn_odd`: sgn = −1 if both arguments are odd.

**Parities and ZMod 2:**

* `parZ`: the reduction ℤ → ZMod 2 (Mathlib `Int.castAddHom`). `parZ_val`: (parZ n).val, as an integer, equals n % 2.
* `zmod2_cases`: every p ∈ ZMod 2 is 0 or 1. `zmod2_eq_zero_of_ne_one`: a ≠ 1 ⇒ a = 0 in ZMod 2.

NOTE: (D3) The sign rule uses a **separately chosen parity homomorphism** `par : Γ →+ ZMod 2`, not "the degree mod 2" of
a fixed convention. The cases used are:
* par = 0: no signs, i.e. ordinary commutativity (see `isGradedCommAlg_zero_iff`);
* par = `parZ` for ℤ-gradings: the usual (−1)^{pq};
* par = id of ZMod 2 for superalgebras.
For general Γ, a single grading can have several "graded-commutativity" notions, one for each par.

### Graded commutativity

* **`IsGradedCommAlg m Ag par`** [P] (a structure). It extends IsGradedAlg (`IsGradedCommAlg.toIsGradedAlg`) by the axiom
  `IsGradedCommAlg.comm`: for A ∈ Ag(γ) and B ∈ Ag(γ'), A·B = sgn(γ,γ')·(B·A), with the sign cast from ℤ into K.
* **`IsGradedCommRing Rg par`** [P] (a structure). The same for a NonUnitalNonAssocRing: it extends IsGradedRing
  (`IsGradedCommRing.toIsGradedRing`), and `IsGradedCommRing.comm` says r·r' = sgn(γ,γ') • (r'·r) (an integer multiple).
* `IsGradedCommAlg.mul_self_eq_zero`: if (2:K) ≠ 0 and par γ = 1, then a·a = 0 for every a ∈ Ag(γ).
* `isGradedCommAlg_zero_iff`: IsGradedCommAlg m Ag 0 ⇔ (IsGradedAlg m Ag ∧ m commutative).

NOTE: (D4) Graded commutativity requires neither associativity nor a unit.

---

## N05_GradedModules — odd projection, graded modules, modules over algebras, algebras over graded-commutative bases

### The odd projection

**`oddProj h par`** [P]. Let W be a module over a Ring R with grading h : IsGraded Wg. oddProj is the R-linear map W → W
that keeps the components of odd degree (par γ = 1) and kills the others.

* `oddProj_of_mem`: for x ∈ Wg(γ), oddProj x = (x if par γ = 1, else 0).
* `oddProj_of_mem_even` and `oddProj_of_mem_odd` are the two cases.
* `oddProj.congr_simp` is auto-generated.

### Graded modules over graded rings

* **`IsGradedModule Rg Mg`** [P] (a structure). Let ℛ be a Ring and M a Mathlib ℛ-module (a left module, on which 1 acts as
  the identity). Rg and Mg are families of additive subgroups. The structure requires:
  * `IsGradedModule.ring`: IsGradedRing Rg;
  * `IsGradedModule.isGraded`: IsGraded Mg;
  * `IsGradedModule.smul_mem`: Rg(γ)•Mg(δ) ⊆ Mg(γ + δ).
* `IsGradedRing.isGradedModule_self`: a graded Ring is a graded module over itself.

### Modules over an algebra

**`AlgModule m e M`** [P] (a structure). Let m be an algebra on 𝒜, **e ∈ 𝒜 a chosen element**, and M a K-vector space. The
data are:

* `AlgModule.act`: a K-bilinear action 𝒜 × M → M;
* `AlgModule.mul_act`: (A·A')·x = A·(A'·x);
* `AlgModule.one_act`: e·x = x.

NOTE: (E1) In `AlgModule` the element e is only a parameter. The structure itself requires **neither** that e be a unit of
m **nor** that m be associative. These requirements are imposed later, in `IsGradedAlgModule`.

* `AlgModule.self m e hA he`: if m is associative and e is a unit, 𝒜 is a module over itself by left multiplication.
  `AlgModule.self_act` says the action is A·x = m.mul A x. `AlgModule.self.congr_simp` is auto-generated.

**`IsGradedAlgModule m Ag e μ Mg`** [P] (a structure). The fields are:

* `IsGradedAlgModule.alg`: m is graded by Ag;
* `IsGradedAlgModule.assoc`: m is associative;
* `IsGradedAlgModule.unit`: e is a unit of m;
* `IsGradedAlgModule.isGraded`: Mg (K-subspaces) is a grading of M;
* `IsGradedAlgModule.act_mem`: Ag(γ)·Mg(δ) ⊆ Mg(γ + δ).

`isGradedAlgModule_self`: a graded, associative, unital algebra is a graded module over itself.

### Algebras over a graded-commutative base

**`IsGradedAlgAlgebra m Ag par e mB Bg μ`** [P] (a structure). Here m is an algebra on 𝒜, mB an algebra on ℬ, and μ an
AlgModule structure of ℬ over (m, e). The fields are:

* `IsGradedAlgAlgebra.base`: m is graded-commutative with respect to par;
* `IsGradedAlgAlgebra.alg`: mB is graded by Bg;
* `IsGradedAlgAlgebra.module`: ℬ is a graded module over 𝒜 (this includes that m is associative and e is its unit);
* `IsGradedAlgAlgebra.act_mul_left`: a·(b·b') = (a·b)·b' for **all** a, b, b' (no sign);
* `IsGradedAlgAlgebra.act_mul_right`: for a ∈ Ag(α) and b ∈ Bg(β), a·(b·b') = sgn(α,β)·(b·(a·b')).

`isGradedAlgAlgebra_self`: a graded-commutative, associative, unital algebra is such an algebra over itself.

NOTE: (E2) In `IsGradedAlgAlgebra` the algebra ℬ need **not** be associative or unital. Nothing relates the unit e of 𝒜 to
any element of ℬ: there is no structure map 𝒜 → ℬ, only the action μ. The first compatibility law carries no sign. The
second carries the Koszul sign and is required only for homogeneous a and b (b' arbitrary).

**`IsGradedRingAlgebra Rg par Sg`** [P] (a structure). This is the ring version. ℛ is a Ring, and 𝒮 is a
NonUnitalNonAssocRing that is a Mathlib ℛ-module. The fields are:

* `IsGradedRingAlgebra.base`: ℛ is graded-commutative with respect to par;
* `IsGradedRingAlgebra.ring`: 𝒮 is a graded ring;
* `IsGradedRingAlgebra.module`: 𝒮 is a graded ℛ-module;
* `IsGradedRingAlgebra.smul_mul_left`: r(ss') = (rs)s';
* `IsGradedRingAlgebra.smul_mul_right`: r(ss') = sgn(ρ,σ)·s(rs') for r ∈ Rg(ρ) and s ∈ Sg(σ).

`isGradedRingAlgebra_self`: a graded-commutative Ring is such an algebra over itself.

---

## N06_GradedTensor — tensor gradings, the plain and the Koszul-signed tensor product of algebras, Λ = K[θ]/(θ²)

### The tensor grading of modules

Throughout this subsection R is a **commutative ring** and V, W are R-modules; ⊗ is Mathlib's `TensorProduct R`.

* **`tensorGrading Vg Wg γ`** [P]: the R-span of {v ⊗ w : v ∈ Vg(α), w ∈ Wg(β), α + β = γ}.
  * `tmul_mem_tensorGrading`: v ⊗ w lies in degree α + β. `tmul_mem_tensorGrading'`: the same with γ given and α + β = γ.
  * `iSup_tensorGrading`: if Vg and Wg are gradings, the pieces span V ⊗ W.
* **`tensorProj hV hW γ`** [P]: the R-linear endomorphism of V ⊗ W given by v ⊗ w ↦ Σ_α v_α ⊗ (w)_{γ−α}.
  * `tensorProj_tmul`: for v ∈ Vg(α) and w ∈ Wg(β), the value is v ⊗ w if α + β = γ, else 0.
  * `tensorProj_of_mem_same`: identity on degree γ. `tensorProj_of_mem_ne`: zero on degree δ ≠ γ.
  * `tensorProj.congr_simp` is auto-generated.
* `isGraded_tensorGrading`: gradings of V and W give a grading of V ⊗_R W.
* `tensor_induction`: a property that holds for 0, is closed under +, and holds for homogeneous pure tensors, holds for all
  of V ⊗ W.

### Tensor products of algebras over K

In this subsection K is a field and ⊗ = ⊗_K (Mathlib `TensorProduct K`).

* **`tensorMul m₁ m₂`** [P]: the bilinear map on 𝒜 ⊗ ℬ with (a⊗b)(a'⊗b') = aa' ⊗ bb', built with [M] `TensorProduct.map₂`.
* **`tensorAlg m₁ m₂`** [P]: the "plain" tensor product algebra on 𝒜 ⊗ ℬ, with **no signs**. `tensorAlg_tmul` says
  (a⊗b)(a'⊗b') = aa' ⊗ bb'.
* **`gradedTensorAlg hA hB par m₁ m₂`** [P]: the algebra on 𝒜 ⊗ ℬ whose product is, by definition,

  x * y = tensorMul(x, y) − 2·tensorMul( (id ⊗ odd_B)(x), (odd_A ⊗ id)(y) ).

  On pure tensors this is (`gradedTensorAlg_mul_tmul`):

  (a⊗b)(a'⊗b') = aa' ⊗ bb' − 2·( a·odd(a') ) ⊗ ( odd(b)·b' ).

  `gradedTensorAlg_tmul`: for homogeneous b ∈ Bg(β) and a' ∈ Ag(α') (a and b' arbitrary),
  (a⊗b)(a'⊗b') = sgn(β, α')·(aa' ⊗ bb'). This is the **Koszul sign rule**: the sign comes from moving b past a'.

NOTE: (F1) The sign is not written directly in the definition of `gradedTensorAlg`. It is encoded by the identity
(−1)^{pq} = 1 − 2pq for p, q ∈ {0, 1}, using the odd projections. This is valid in **every** characteristic: in
characteristic 2 both sides equal 1. `gradedTensorAlg_tmul` recovers the usual sign form.

NOTE: (F2) `gradedTensorAlg` takes only `IsGraded Ag` and `IsGraded Bg`, i.e. gradings of the underlying *spaces*. It does
not ask that the gradings be compatible with the multiplications. The theorems below about associativity, units and
gradedness assume `IsGradedAlg` for both factors. The tensor product is over the base field K (Mathlib
`TensorProduct K 𝒜 ℬ`), not over ℤ.

NOTE: (F3) The code contains **two** tensor products of graded algebras. They use the same underlying space and the same
grading `tensorGrading Ag Bg`:
* the plain one, `tensorAlg` (no signs; graded, but generally **not** graded-commutative, see
  `tensorAlg_not_gradedComm`);
* the sign-twisted (Koszul) one, `gradedTensorAlg`.
They coincide when one factor is purely even (`gradedTensorAlg_eq_plain_of_even`).

**Comparison lemmas:**

* `gradedTensorAlg_eq_plain_left`: if b is even (oddProj b = 0), then (a⊗b)·y is the same in both products, for every y.
* `gradedTensorAlg_eq_plain_right`: if a' is even, then x·(a'⊗b') is the same in both products, for every x.
* `gradedTensorAlg_eq_plain_of_even`: if oddProj_A = 0 on all of 𝒜 (𝒜 purely even), then gradedTensorAlg = tensorAlg.

**Structural theorems:**

* `isGradedAlg_tensorAlg` and `isGradedAlg_gradedTensorAlg`: if m₁ and m₂ are graded algebras (IsGradedAlg), then both
  tensor products are graded algebras for tensorGrading Ag Bg.
* `isAssoc_tensorAlg`: if m₁ and m₂ are associative, so is tensorAlg.
* `isAssoc_gradedTensorAlg`: if m₁ and m₂ are **graded** (IsGradedAlg) and associative, so is gradedTensorAlg.
* `isUnitElem_tensorAlg`: units e₁ and e₂ give the unit e₁ ⊗ e₂ of tensorAlg.
* `isUnitElem_gradedTensorAlg`: the same for gradedTensorAlg, under IsGradedAlg for both factors.
* `isGradedCommAlg_gradedTensorAlg`: if m₁ and m₂ are both graded-commutative with respect to the **same** par, then
  gradedTensorAlg is graded-commutative with respect to tensorGrading and par. Associativity is not assumed.
* `tensor_induction₃` (a tool): an algebra on 𝒜 ⊗_K ℬ (𝒜, ℬ graded) is associative as soon as associativity holds on all
  triples of homogeneous pure tensors.

NOTE: (F4) `isAssoc_tensorAlg` and `isUnitElem_tensorAlg` carry **superfluous hypotheses**: `IsGraded Ag` and `IsGraded Bg`,
together with an otherwise unused Γ, Ag and Bg. The plain tensor product does not need gradings. Nothing is lost
mathematically, because the trivial grading `trivGr` always exists (N08). Still, the statements are formally weaker than
the natural ones.

### The example Λ = K[θ]/(θ²) (all [P], K an arbitrary field)

* `lamAlg K`: K × K with (x₁,x₂)(y₁,y₂) = (x₁y₁, x₁y₂ + x₂y₁) (`lamAlg_mul`). These are the dual numbers, i.e. the exterior
  algebra of a 1-dimensional space, with θ = (0, 1).
* `lamGr K`: the ZMod 2-grading with degree 0 = K × 0 and degree 1 = 0 × K. `mem_lamGr_zero` says x ∈ degree 0 ⇔ x.2 = 0;
  `mem_lamGr_one` says x ∈ degree 1 ⇔ x.1 = 0. `lamGr_isGraded` says it is a grading.
* `lamP K p`: the two coordinate projections. `lamP_zero`: x ↦ (x.1, 0); `lamP_one`: x ↦ (0, x.2).
* `lamAlg_isUnitElem`: (1, 0) is the unit.
* `lamAlg_isGradedCommAlg`: graded-commutative for par = id of ZMod 2.
* `lamAlg_not_isAnticomm`: if (2:K) ≠ 0, Λ is not anticommutative.
* `theta_tmul_theta_ne_zero`: θ ⊗ θ ≠ 0 in (K×K) ⊗ (K×K).
* `tensorAlg_not_gradedComm`: if (2:K) ≠ 0, the **plain** tensor product Λ ⊗ Λ, with the tensor grading and par = id, is
  **not** graded-commutative. This motivates the Koszul sign.

---

## N07_GradedTensorModules — the tensor product M ⊗_ℛ N over a graded-commutative ring

Setting. ℛ is a Ring with a grading Rg by additive subgroups and a parity par. M and N are Mathlib (left) ℛ-modules with
gradings Mg and Ng by additive subgroups.

* `intGr Mg γ` [P] (abbreviation): the subgroup Mg(γ) viewed as a ℤ-submodule ([M] `AddSubgroup.toIntSubmodule`).
  `mem_intGr`: membership is unchanged. `IsGraded.toInt`: a grading by subgroups is also a grading by ℤ-submodules.

### The signed right action

**`rightAct hR hM par m r`** [P] (hR : IsGraded Rg, hM : IsGraded Mg) := r•m − 2·( odd(r) • odd(m) ).

* `rightAct_of_mem`: for m ∈ Mg(μ) and r ∈ Rg(ρ), rightAct m r = sgn(μ,ρ)·(r•m). That is, m·r := (−1)^{|m||r|} r·m.
* `rightAct_add_left`, `rightAct_add_right`, `rightAct_zero_left`, `rightAct_zero_right`: biadditivity.
* `rightAct_one`: m·1 = m. This assumes IsGradedCommRing and IsGradedModule.
* `rightAct_rightAct`: (m·r)·r' = m·(rr'), i.e. a right action. This assumes graded commutativity of ℛ and IsGradedModule.
* `smul_rightAct`: r•(m·r') = (r•m)·r', i.e. the bimodule law. Same hypotheses.
* `rightAct.congr_simp` is auto-generated.

### The balanced tensor product, constructed over ℤ

* **`tensorOverRel par N hRg hMg`** [P]: the ℤ-submodule of M ⊗_ℤ N spanned by (m·r) ⊗ n − m ⊗ (r•n), for m ∈ M, r ∈ ℛ,
  n ∈ N. `tensorOverRel.congr_simp` is auto-generated.
* **`TensorOver par N hRg hMg`** [P] := (M ⊗_ℤ N) / tensorOverRel. This is the model of M ⊗_ℛ N.
* **`lact r`** [P]: the ℤ-linear map m ⊗ n ↦ (r•m) ⊗ n on M ⊗_ℤ N. The lemmas are `lact_tmul`, `lact_zero`, `lact_one`
  (lact 1 = id), `lact_add` and `lact_mul` (lact(rr') = lact r ∘ lact r').
* `tensorOverRel_le_comap`: lact r maps the relations into the relations. This assumes ℛ graded-commutative and M a graded
  module.
* **`tensorOverSmul hR hM r`**: the induced ℤ-linear map on TensorOver. `tensorOverSmul_mk` says
  r·[t] = [lact r t]. The module laws are `tensorOverSmul_one`, `tensorOverSmul_mul`, `tensorOverSmul_add` and
  `tensorOverSmul_zero`.
* **`tensorOverModule hR hM`**: the resulting Mathlib `Module ℛ` structure on TensorOver, with r·[m⊗n] = [(r•m)⊗n].

NOTE: (H1) M ⊗_ℛ N is built as a **quotient of the tensor product over ℤ**, M ⊗_ℤ N. This is needed because ℛ is not
commutative, only graded-commutative, and Mathlib's `TensorProduct` requires a commutative base. The relations use the
**signed** right action m·r = (−1)^{|m||r|} r m. The ℛ-module structure acts through the left factor. It is a `def`
(`tensorOverModule`), **not a global instance**. The type `TensorOver` formally depends on the proofs hRg and hMg; by proof
irrelevance this does not matter.

### Its grading

* **`tensorOverGr Ng hR hM γ`** [P]: the image in TensorOver of tensorGrading(intGr Mg, intGr Ng)(γ) ⊆ M ⊗_ℤ N. It is a
  ℤ-submodule.
* `tensorOverRel_le_comap_proj`: the relations are stable under the tensor projections tensorProj γ. This also assumes N is
  a graded module (hN).
* `isGraded_tensorOverGr`: tensorOverGr is a grading of TensorOver. This assumes ℛ graded-commutative and M, N graded
  modules.
* `tensorOverSmul_mem`: r ∈ Rg(ρ) and x in degree γ imply r·x in degree ρ + γ.
* `isGradedModule_tensorOver`: TensorOver, graded by tensorOverGr (as subgroups), is a graded ℛ-module.

NOTE: (H2) In `isGradedModule_tensorOver`, the `Module ℛ (TensorOver …)` instance argument is implicit and does **not**
appear in the printed signature. Since `tensorOverModule` is a `def`, the statement presumably installs it locally (with
`letI`). From the inputs I cannot confirm which module structure is meant.

---

## N08_Consistency — consistency checks: trivial grading, superalgebras, regrading of ℕ-graded algebras

* **`IsSuperCommAlg m Ag`** [P] (abbreviation): Ag : ZMod 2 → subspaces, and m is IsGradedCommAlg with par = identity of
  ZMod 2. These are the supercommutative algebras.
* **`trivGr 𝒜 K γ`** [P]: the trivial grading, with all of 𝒜 in degree 0 (⊤) and 0 (⊥) in every other degree.
  * `trivGr_isGraded`: it is a grading.
  * `trivGr_isGradedAlg`: **every** algebra is graded by trivGr.
  * `oddProj_trivGr`: for the trivial grading, oddProj = 0 for every par.
  * `trivGr.congr_simp` is auto-generated.
* `gradedTensorAlg_trivGr_tmul`: assume **CharZero K**, and let 𝒜 carry the trivial grading. Then on pure tensors both the
  graded and the plain tensor product equal aa' ⊗ bb'.

NOTE: (I1) `gradedTensorAlg_trivGr_tmul` assumes `CharZero K`, but `gradedTensorAlg_eq_plain_of_even` together with
`oddProj_trivGr` give the same conclusion with no characteristic assumption. The hypothesis looks **superfluous**.

* `commutatorAlg_not_gradedComm`: if (2:K) ≠ 0 and 1 < n, then for **every** parity par, the commutator algebra with the
  trivial grading is not graded-commutative.

### Regrading of ℕ-indexed direct sums

Let A : ℕ → (K-vector spaces) and let f : ℕ →+ Γ be an additive monoid homomorphism.

* **`regradeGr K A f γ`** [P]: the subspace of ⨁ₙ A n spanned by the summands A n with f(n) = γ.
  * `lof_mem_regradeGr`: the n-th summand lies in degree f(n).
  * `regradeGr_induction`: an induction principle for elements of regradeGr γ.
  * `regradeGr_isGraded`: regradeGr is a grading, for **any** f (summands with the same image are merged).
  * `regradeGr_natToInt_neg`: for f = ℕ → ℤ and z < 0, regradeGr z = 0.
* **`regradeProj A f γ`** [P]: the corresponding projection. `regradeProj_lof` says it keeps the n-th summand iff f n = γ.
* **`dsAlg K A`** [P]: given Mathlib's graded-semiring structure `DirectSum.GSemiring A` and `DirectSum.GAlgebra K A`, the
  algebra on ⨁ₙ A n whose product is Mathlib's direct-sum multiplication.
  * `dsAlg_mul`: the product is x * y.
  * `dsAlg_isAssoc`: it is associative.
  * `dsAlg_isUnitElem`: 1 is a unit.
  * `regradeGr_isGradedAlg`: it is graded by regradeGr K A f, for any f.
* `natToInt` (ℕ →+ ℤ) and `natToZMod2` (ℕ →+ ZMod 2): the cast homomorphisms.

---

## N09_Integration — bridges to Mathlib; T(V), Sym(V), Λ(V), Com(V₀, V₁)

### Transfer to Mathlib structures (all [P], reducible `def`s, not instances)

* **`Alg.toRing m hA he`**: from an associative algebra m with unit e, the Mathlib `Ring` structure on 𝒜. It uses the
  existing addition, has multiplication m.mul and has 1 = e.
* **`Alg.toAlgebra m hA he`**: the Mathlib `Algebra K 𝒜` structure compatible with toRing (built with
  `Algebra.ofModule`).
* **`Alg.mkAlgHom m hA he F …`**: let R be a Mathlib K-algebra (a Semiring with `Algebra K R`) and F : R → 𝒜 a map that is
  additive and K-homogeneous, with F(1) = e and F(xy) = F(x)·F(y). Then F is a Mathlib `AlgHom R →ₐ[K] 𝒜`, for the
  structures toRing and toAlgebra.

NOTE: (J1) `Alg.toRing` and `Alg.toAlgebra` are reducible definitions, used locally. They are not registered instances.
Using them next to other ring instances on the same type could create instance conflicts; I cannot see whether that
happens.

### Tensor algebra

* **`tvAlg K V`** [P]: the algebra on `PersonalBasicMath.AdvLinAlg.TV K V` [P-ALA]. It is dsAlg for the Mathlib family
  n ↦ `TensorPower K n V` (= ⨂[K]^n V), so its product is Mathlib's graded multiplication of tensor powers. The code treats
  `TV K V` as ⨁ₙ ⨂ⁿ V.
  * `tvAlg_isAssoc`: associative.
  * `tvAlg_isUnitElem`: 1 is the unit.
  * `tvAlg_isGradedAlg`: a ℤ-graded algebra via regradeGr natToInt.
* **`TV_universal_alg`**: K a field, V any K-vector space, m any **associative** algebra on 𝒜 with unit e, and φ : V → 𝒜
  K-linear. Then there is a **unique** morphism F : tvAlg K V → m with F(1) = e and F(tvι v) = φ(v) for all v. Here
  `tvι` [P-ALA] is the inclusion of V into T(V).
* **`TV_hom_not_unique`**: if 𝒜 is nontrivial, associative and unital, there exist two **different** morphisms
  tvAlg → m that both vanish on tvι(V). Hence uniqueness fails without the unitality condition F(1) = e.

NOTE: (J2) In the universal properties, uniqueness holds **only among unital morphisms** (F(1) = e), because morphisms
(N03) need not preserve units. `TV_hom_not_unique` shows this condition is needed.

### Symmetric and exterior algebras (these require **CharZero K**)

* **`symAlg K V`**: dsAlg on `SymPowAll K V` = ⨁ₙ `SymPow K V n` [P-ALA].
* **`altAlg K V`**: dsAlg on `AltPowAll K V` = ⨁ₙ `AltPow K V n` [P-ALA].
* **`symGr K V`** and **`altGr K V`**: their ℤ-gradings via regradeGr natToInt. These two have no CharZero hypothesis.
* `symAlg.congr_simp` and `altAlg.congr_simp` are auto-generated.
* `symAlg_isGradedAlg` and `altAlg_isGradedAlg`: both are ℤ-graded algebras.
* `altAlg_isGradedCommAlg`: Λ(V) is graded-commutative with the usual sign (par = parZ, i.e. (−1)^{pq}).
* `symAlg_isGradedCommAlg_zero`: Sym(V) is graded-commutative with par = 0, i.e. commutative.
* `symAlg_not_isGradedCommAlg_parZ`: if V is nontrivial, Sym(V) is **not** graded-commutative with the Koszul sign parZ.
* **`symPowAll_universal_alg`**: let m be associative, **commutative** and unital (unit e), and φ : V → 𝒜 linear. Then there
  is a unique morphism F : symAlg → m with F(1) = e and F(ιS v) = φ v. Here `ιS` [P-ALA] is the inclusion of V.
* **`altPowAll_universal_alg`**: let m be associative and unital (not necessarily graded-commutative), and φ linear with
  φ(v)·φ(v) = 0 for all v. Then there is a unique morphism F : altAlg → m with F(1) = e and F(ιA v) = φ v. Here `ιA`
  [P-ALA] is the inclusion of V.

NOTE: (J3) `SymPow K V n` and `AltPow K V n` are used as **submodules**, coerced to types with `↥`. So Sym(V) and Λ(V) seem
to be realized as *subspaces* (presumably of symmetric and antisymmetric tensors) rather than as quotients of T(V). This
would explain the hypothesis **CharZero K** on the algebra structures and on all their theorems. The definitions of
`SymPow`, `AltPow`, `SymPowAll`, `AltPowAll`, `TV`, `tvι`, `ιS` and `ιA` are [P-ALA] and not visible to me; this reading
is inferred from the types.

### Com(V₀, V₁) (CharZero K)

* **`comAddCommGroup K V₀ V₁`**: a noncomputable **instance** that puts an additive group structure on
  `Com K V₀ V₁` [P-ALA]. It is obtained from its K-module structure (Mathlib `Module.addCommMonoidToAddCommGroup`), with
  negation = (−1)·.
* **`comAlg K V₀ V₁`**: the algebra whose product is the multiplication that already exists on Com (`comAlg_mul`: the
  product is x * y).
* `comAlg_isSuperCommAlg`: comAlg is supercommutative for the ZMod 2-grading `comGrade K V₀ V₁` [P-ALA].

NOTE: (J4) What `Com K V₀ V₁` is cannot be determined from the inputs. Judging by the name and by
`comAlg_isSuperCommAlg`, it is presumably the free supercommutative algebra Sym(V₀) ⊗ Λ(V₁) with even part generated by V₀
and odd part by V₁. Declaring `comAddCommGroup` as a global instance could cause an instance diamond if `Com` already had an
additive group structure elsewhere; I cannot check this.

---

## Other declarations (file unknown)

* `Duplicates.registry : List PersonalBasicMath.AdvLinAlg.Duplicates.Entry` and
  `Duplicates.countBy : PersonalBasicMath.AdvLinAlg.Duplicates.Relation → ℕ`.

NOTE: (K1) These two declarations have no body in my inputs. Their types refer to [P-ALA] types `Duplicates.Entry` and
`Duplicates.Relation`. They look like bookkeeping (a registry of entries, presumably recording how project notions relate
to Mathlib notions, and a count of entries per relation type), not mathematics. **Their precise meaning cannot be
determined** from the inputs.

---

## Summary of NOTEs

* **G1** Theorems were assigned to files N01–N09 by subject. The assignment is inferred; some counter-examples may be in
  N10_Examples, which has no definitions.
* **G2** The hypothesis printed as `2 ≠ 0` does not show its type. For the statements to be true it must be (2 : K) ≠ 0, i.e.
  char K ≠ 2. Check in the source that the numeral is typed.
* **G3** Only statements are described. I could not check for `sorry` or extra axioms.
* **A1** "Algebra" = arbitrary bilinear product on a fixed K-vector space: no associativity, no unit. An `Alg K 𝒜` is just
  the multiplication.
* **A2** Scalars must form a field.
* **A3** `AdvLinAlg.IsBilinear` is a project notion whose definition is not visible.
* **A4** `equivBilin` is only a bijection of sets, not a linear isomorphism.
* **A5** `jordanAlg` uses 2⁻¹ for every field; in characteristic 2 it is the zero product (2⁻¹ = 0 in Lean).
* **A6** `Quat` is the project's own type, not Mathlib's ℍ. Its multiplication exists only as `quatAlg`.
* **B1** "Unit" means identity element, not invertible element.
* **B2** `IsAnticomm` means AB = −BA, not A² = 0. In characteristic 2 it equals IsComm.
* **B3** `IsNoncomm` means neither commutative nor anticommutative.
* **B4** `IsDivision` = unit plus two-sided inverses of nonzero elements. It does not require associativity, does not
  exclude zero divisors, and holds for the zero space (1 ≠ 0 is not required).
* **C1** Morphisms (`Alg.Hom`) are multiplicative K-linear maps. Unit preservation is the separate predicate `IsUnital`
  (π e₁ = e₂ for given elements).
* **C2** `IsMono` and `IsEpi` mean injective and surjective, not the categorical notions.
* **C3** Subalgebras need not contain the unit.
* **D1** Γ is an arbitrary abelian group with decidable equality. A grading is an internal direct-sum decomposition
  (equivalent to `DirectSum.IsInternal`). ℕ-gradings are handled by regrading along ℕ → Γ.
* **D2** "Unit in degree 0" is a theorem (`unit_mem_zero`, `one_mem_zero_ring`), not an axiom. Graded algebras need not be
  unital or associative.
* **D3** Signs are (−1)^{par(γ)·par(γ')} for a separately chosen parity homomorphism par : Γ →+ ZMod 2. par = 0 gives
  ordinary commutativity, parZ the usual sign for ℤ, id the super case.
* **D4** Graded commutativity requires neither associativity nor a unit.
* **E1** `AlgModule m e M` does not require e to be a unit or m to be associative. That is imposed only in
  `IsGradedAlgModule`.
* **E2** `IsGradedAlgAlgebra`: ℬ need not be associative or unital, and there is no structure map 𝒜 → ℬ. Left
  compatibility carries no sign. Right compatibility carries the Koszul sign and is required for homogeneous a and b only.
* **F1** `gradedTensorAlg` encodes the Koszul sign via 1 − 2·odd·odd, which is valid in every characteristic. On
  homogeneous elements it is (a⊗b)(a'⊗b') = (−1)^{|b||a'|} aa'⊗bb'.
* **F2** `gradedTensorAlg` needs only gradings of the underlying spaces. Associativity, unit and gradedness need
  `IsGradedAlg`. The tensor product is over K.
* **F3** Two tensor products of graded algebras exist: `tensorAlg` (plain, no signs; not graded-commutative in general, see
  `tensorAlg_not_gradedComm`) and `gradedTensorAlg` (Koszul signs). Both use `tensorGrading`.
* **F4** `isAssoc_tensorAlg` and `isUnitElem_tensorAlg` carry superfluous grading hypotheses.
* **H1** M ⊗_ℛ N is built as a quotient of M ⊗_ℤ N, using the signed right action m·r = (−1)^{|m||r|} r m. The
  ℛ-module structure is a `def`, not an instance, and acts through the left factor.
* **H2** In `isGradedModule_tensorOver` the module instance on TensorOver is hidden in the signature; presumably it is
  `tensorOverModule`.
* **I1** `gradedTensorAlg_trivGr_tmul` has a seemingly superfluous `CharZero K` hypothesis.
* **J1** `Alg.toRing` and `Alg.toAlgebra` are local bridge definitions, not instances.
* **J2** In the universal properties (T, Sym, Λ), uniqueness holds only among unital morphisms. `TV_hom_not_unique` shows
  this is necessary.
* **J3** Sym and Λ are built from `SymPow` and `AltPow` submodules and require `CharZero K`. Their definitions ([P-ALA]) are
  not visible; they seem to be realized as subspaces, not quotients.
* **J4** `Com K V₀ V₁` ([P-ALA]) is not visible; presumably Sym(V₀) ⊗ Λ(V₁). The global instance `comAddCommGroup` may risk
  an instance diamond.
* **K1** `Duplicates.registry` and `Duplicates.countBy` are bookkeeping declarations whose meaning cannot be determined.
