# Back-translation of the formal declarations into mathematical English

This text translates 615 declarations (590 + 25, definitions and theorems) of a Lean 4 / Mathlib development into ordinary mathematical language. It was written from the printed types of the declarations and the bodies of the definitions only; every statement is derived from these, not from the name of the declaration. Every declaration name occurs in backticks with its own entry; auxiliary definitions that are used only inside other definitions are described as well. Lines beginning with "NOTE:" carry a number (N1), (N2), … that is used in the summary at the end.

Plausibility tests: the definitions were re-implemented independently (for 𝒪 = K[x_0,…,x_{D−1}], small D and N), and the main formulas were tested on random examples in characteristic 0 and, except for the statements about power series in ε, also in characteristic 2 and 3. Where the text says "tested", this is meant; it is evidence, not proof.

## 0. Conventions

- K is a field; B, B', B'', 𝒪, R are K-algebras, commutative with 1 unless said otherwise. They may be the zero ring unless "𝒪 ≠ 0" (`Nontrivial`) is assumed. "Algebra homomorphism" means K-algebra homomorphism unless another base ring is named.
- **Characteristic is arbitrary unless an entry says otherwise.** "char K = 0" is `[CharZero K]`, "2 ≠ 0 in K" is `[NeZero 2]`, "K infinite" is `[Infinite K]`.
- D, N, D', D'' are natural numbers (0 allowed). μ, ν, ρ, κ run over Fin D = {0,…,D−1}, and A, B, E over Fin N = {0,…,N−1}.
- Multi-indices are elements r, s, σ, τ of ℕ^D (`Fin D →₀ ℕ`); |r| = Σ_j r_j (`mdeg r`), r! = Π_j r_j! (`mfact r`), binom(s,r) = Π_j binom(s_j,r_j) (`mchoose s r`), e_μ = `fun₀ | μ => 1`; ≤, + and the truncated − are componentwise. T^r = Π_j T_j^{r_j} (`derPow T _ r`) for a commuting family of endomorphisms T_0,…,T_{D−1}. Σ_{p+q=r} is the sum over `antidiagonal r`.
- "Derivation of R" means a K-linear derivation R → R. End_K is the ring of K-linear endomorphisms, product = composition.
- R[[ε]] = `PowerSeries R`, coeff_n = coefficient of ε^n, constants are embedded by `PowerSeries.C`. K[[x]] = `MvPowerSeries (Fin D) K`. R[ε]/(ε²) = `TrivSqZeroExt R R`, with inl a + inr b = a + εb.
- C₀ always denotes a coordinate system (`Coord`, Section 1) on 𝒪 with index set Fin D; its coordinates, the independent variables, are written x^μ (= `C₀.y μ`) and its derivations ∂_μ (= `C₀.pd μ`). From Section 7 on, every statement holds for all K, 𝒪, D, N and C₀ unless extra hypotheses are listed.
- Main algebras: 𝒪 = the algebra of functions of the independent variables; 𝒪[u^A] = 𝒪[u^0,…,u^{N−1}] = the polynomials in the field variables (Section 7); 𝒪[u^A_σ] = Jet = the jet algebra (Section 11). A field ψ (in the sense of field theory, not to be confused with the base field K) is an N-tuple ψ = (ψ^A) ∈ 𝒪^N. Ω(𝒪) and Ω(Jet) are the algebras of differential forms over 𝒪 and over the jet algebra (Section 4, Section 19).
- Derivations are given by components: a family Z = (Z^i) stands for the derivation Z = Σ_i Z^i ∂_i. For 𝒪[u^A] and Jet, the Z^μ are the components along ∂_μ, and the Z^A, respectively Z^A_σ, are the components along ∂/∂u^A, respectively ∂/∂u^A_σ.
- In statements about forms the letters x, y (without index) denote forms, and dx is the exterior derivative of the form x; the independent variables always carry an index, x^μ, or are the variables of K[x] and K[[x]].

NOTE: (N1) The definitions of the following notions, which belong to other developments, were not available: `asMv`, `Poly.equivMv`, `Algebras.IsGradedCommAlg`, `Algebras.Alg.ofMul`, `Algebras.parZ`, `DiffAlg.IsDiffZ`. Hence `powDer_eq_pd` and `asMv_derPow` (which use the identification `asMv`) and `form_isGradedCommAlg`, `d_isDiffZ`, `iot_isDiffZ`, `lie_isDiffZ` (which state a predicate) are translated only modulo the meaning of these words. The coordinate system `polyAlgCoord` is defined through `Poly.equivMv`, but it is determined nevertheless: by `mpow_polyAlg` its coordinates are the generators X_j, and derivations are determined by their values on the coordinates.

NOTE: (N2) The printed types hide the type of numerals and casts. I read `[NeZero 2]` (in `no_delta_in_bi0`, `EL_quadL`, `osc_isSol_iff`) as "2 ≠ 0 in K" and `↑(q + 1) ≠ 0` (in `bi0_dh_exact_eq_zero`, `lemma_unique_of_ne`) as "q+1 ≠ 0 in K". `EL_quadL` and `osc_isSol_iff` would be false in characteristic 2 without this (or an equivalent) reading. In `genFun_symIdx` the coefficient ring of the power series is not visible (some fixed ring, presumably ℤ).

## 1. Coordinate systems on a commutative algebra

**Definitions**

- `Coord` K B I (structure): a coordinate system with index set I (any type) on the commutative K-algebra B. Data: elements y^i ∈ B and derivations ∂_i of B (i ∈ I). Axioms: ∂_i y^i = 1; ∂_i y^j = 0 for i ≠ j; for every b ∈ B only finitely many ∂_i b are ≠ 0 (`fin`); a derivation of B that kills all y^i is 0 (`det`).
- `Coord.grad`: the K-linear map b ↦ (∂_i b)_{i∈I} into the finitely supported families. `pair` Z: the B-linear map (g_i) ↦ Σ_i Z^i g_i on finitely supported families, for an arbitrary family Z ∈ B^I.
- `Coord.act` Z, for an arbitrary (possibly infinitely supported) family Z = (Z^i) ∈ B^I: the derivation b ↦ Σ_i Z^i ∂_i b of B, i.e. the derivation Z = Σ_i Z^i ∂_i with components Z^i.
- `Coord.vfEquiv`: the bijection B^I ≅ {derivations of B}, Z ↦ `act Z`, with inverse D ↦ (D y^i)_i. `Coord.vfLinEquiv`: the same bijection as an isomorphism of B-modules.
- `Coord.br` Z W: the components of the commutator, [Z,W]^i = Z(W^i) − W(Z^i).
- `Coord.derBasis`, for finite I: the B-basis of the module of derivations of B coming from `vfLinEquiv`.
- `conjD` φ T = φ ∘ T ∘ φ^{-1} for an algebra isomorphism φ : B ≅ B' and a derivation T of B. `Coord.transport` C φ: the transported coordinate system on B' with coordinates φ(y^i) and derivations φ ∂_i φ^{-1}.
- `polyCoord` K D: the standard coordinate system on K[x_0,…,x_{D−1}] (y^i = x_i, partial derivatives). `powCoord` K D: the same on K[[x_0,…,x_{D−1}]].
- `polyAlgCoord` K D: the standard coordinate system transported along `Poly.equivMv.symm` to `Poly.PolyAlg K D`, another construction of the polynomial algebra, namely the free K-algebra on X_0,…,X_{D−1} (`Poly.X`) modulo the relations X_j X_k = X_k X_j.
- `firstPart` f i (helper): the power series whose coefficient at x^n is the coefficient of f at x^{n+e_i} if n_j = 0 for all j < i, and 0 otherwise; so f = f(0) + Σ_i x_i · firstPart f i.
- Another construction of formal power series, used in `powDer_eq_pd`, `asMv_derPow` and `derPow_powDer_eq`: `PowSer.PowV V D` is the space of all families P = (P_α)_{α∈ℕ^D} with P_α ∈ V, read as P = Σ_α P_α x^α, and `PowSer.powDer` j is the derivative (∂_j P)_α = (α_j + 1) P_{α+e_j}.

**Theorems** (for every coordinate system C = (y, ∂) on B with index set I)

- `Coord.pd_comm`: ∂_i ∂_j b = ∂_j ∂_i b for all i, j, b.
- `Coord.pd_y`: ∂_i y^j = 1 if i = j, else 0 (I with decidable equality).
- `Coord.act_y`: (act Z)(y^j) = Z^j. `Coord.act_comp`: every derivation D of B equals act((D y^i)_i).
- `Coord.derBasis_apply` (I finite): the i-th basis element of `Coord.derBasis` is ∂_i.
- `Coord.der_eq_sum` (I finite): X b = Σ_i X(y^i) ∂_i b for every derivation X of B and b ∈ B.
- `Coord.act_br`: act[Z,W] = act Z ∘ act W − act W ∘ act Z (commutator of derivations).
- `Coord.br_eq_sum` (I finite): [Z,W]^i = Σ_j (Z^j ∂_j W^i − W^j ∂_j Z^i).
- `phiDer_eq_zero`: let φ : K[[x_0..x_{D−1}]] → K[[x'_0..x'_{D'−1}]] be an algebra homomorphism and T a K-linear map between the same algebras with T(fg) = T(f)φ(g) + φ(f)T(g). If T(x_i) = 0 for all i, then T = 0. (No continuity assumption on φ or T; any characteristic.)
- `powDer_eq_pd`: for every D, every j and every P ∈ `PowSer.PowV K D`: asMv(powDer_j P) = ∂_j(asMv P), where ∂_j is the derivation of `powCoord`; under the identification `asMv` of such families with elements of K[[x]] the two derivatives agree.

NOTE: (N3) `Coord` is a weak condition. B need not be generated by the y^i, nor be a domain, reduced or even nonzero, and `det` speaks only about derivations B → B (not into modules or other algebras). Examples covered: K[x], K[[x]], localisations and étale extensions of K[x]; degenerate examples: the zero ring with any I, K[x]/(x^p) in characteristic p, and I = ∅ for every B without nonzero K-derivations. All later theorems are claimed in this generality; I found no contradiction with it.

## 2. Algebra homomorphisms of formal power series rings

- `OrdGe` n f (definition): all coefficients of f ∈ K[[x]] of total degree < n vanish.
- `linPart` φ (definition), for an algebra homomorphism φ : K[[x_0..x_{D−1}]] → K[[x'_0..x'_{D'−1}]]: the D × D' matrix over K with entry (i,j) = coefficient of x'_j in φ(x_i), i.e. the Jacobian matrix formed by the linear parts.
- `constantCoeff_hom_X`: for every algebra homomorphism φ as above and every i, φ(x_i) has constant term 0.
- `powHom_ext`: two algebra homomorphisms K[[x]] → K[[x']] that agree on all x_i are equal.
- `existsUnique_powHom`: for F_0,…,F_{D−1} ∈ K[[x']] with zero constant terms there is exactly one algebra homomorphism φ with φ(x_i) = F_i for all i.
- `linPart_comp`: linPart(φ ∘ φ') = linPart(φ') · linPart(φ) for φ' : K[[x]] → K[[x']], φ : K[[x']] → K[[x'']]. `linPart_id`: linPart(id) = 1.
- `formalDiffeo_iff`: an algebra endomorphism φ of K[[x_0..x_{D−1}]] is bijective if and only if det(linPart φ) ≠ 0.
- `existsUnique_formalDiffeo`: if F_0,…,F_{D−1} ∈ K[[x_0..x_{D−1}]] have zero constant terms and the matrix (coefficient of x_j in F_i)_{i,j} has nonzero determinant, there is exactly one algebra automorphism h of K[[x]] with h(x_i) = F_i.

NOTE: (N4) Index convention: in `linPart` the row is the source variable and the column the target variable, so `linPart` reverses the order of composition (`linPart_comp`), as it must for substitution homomorphisms.

NOTE: (N5) Stronger than one may expect, but true: all statements about algebra homomorphisms K[[x]] → K[[x']] (`phiDer_eq_zero`, `constantCoeff_hom_X`, `powHom_ext`, `existsUnique_powHom`, `formalDiffeo_iff`, `powCoord_isChain`, `fldHom_isChain_pow`) need no continuity hypothesis; continuity is automatic.

## 3. Derivations and their formal flows

Here R is any K-algebra with 1, not necessarily commutative, and T ∈ End_K(R).

- `IsDer` T (definition): T(ab) = T(a)b + aT(b) for all a, b ∈ R.
- `flowL` T (definition): the K-linear map R → R[[ε]], a ↦ Σ_n (n!)^{-1} T^n(a) ε^n, "exp(εT)a". The inverse is taken in K, with 0^{-1} = 0.
- `flow` T hT (definition; char K = 0, hT : T is a derivation): the same map as an algebra homomorphism R → R[[ε]].
- `IsDer.iterate`: if T is a derivation, then T^n(ab) = Σ_{i+j=n} binom(n,i) T^i(a) T^j(b) for all n, a, b.
- `act_isDer`: for a coordinate system C on B and Z ∈ B^I, act Z is a derivation in the sense of `IsDer`.
- `coeff_zero_flowL`: coeff_0(exp(εT)a) = a. `coeff_one_flowL`: coeff_1(exp(εT)a) = T a. (Any characteristic, any linear T.)
- `flowL_mul` (char K = 0): if T is a derivation, exp(εT)(ab) = exp(εT)a · exp(εT)b.
- `flowL_ode` (char K = 0): (n+1)·coeff_{n+1}(exp(εT)a) = coeff_n(exp(εT)(Ta)) for all n, a and all linear T; i.e. d/dε exp(εT)a = exp(εT)Ta.
- `flowL_unique` (char K = 0): if F : R → R[[ε]] is K-linear with coeff_0(Fa) = a and (n+1)·coeff_{n+1}(Fa) = coeff_n(F(Ta)) for all n, a, then F = exp(εT).
- `flowL_group` (char K = 0): coeff_m(exp(εT) coeff_n(exp(εT)a)) = binom(m+n,m)·coeff_{m+n}(exp(εT)a) for all m, n, a; i.e. exp(sT)exp(tT) = exp((s+t)T) coefficientwise.
- `flowL_eq_C_iff`: exp(εT)a = a (constant series) if and only if Ta = 0. (Any characteristic.)
- `isDer_iff_eps`: T is a derivation if and only if (a + εTa)(b + εTb) = ab + εT(ab) in R[ε]/(ε²) for all a, b ∈ R. (Any characteristic.)

NOTE: (N6) Junk value: in characteristic p the factor (n!)^{-1} is 0 for n ≥ p, so `flowL` is the truncated exponential Σ_{n<p}. The statements about `flowL` without `[CharZero K]` (`coeff_zero_flowL`, `coeff_one_flowL`, `flowL_eq_C_iff`, `flow_lie_ofB`, `flow_lie_d`, `flow_isVert_iff`, `flow_isVertCons_iff`, `flow_tanLift`, `variation_of_vert`, `flow_prolF0`, `flow_prolF0_mem`, `IsTempered.flow_mem`, `isInvariant_iff_flow`) are true in characteristic p too, but there they concern this truncated series, which is not a one-parameter group and not multiplicative.

## 4. Differential forms

**Definitions**

- `Ext` K I = Λ_K(K^{(I)}), the exterior algebra of the K-vector space with basis I; `e` i = its i-th generator.
- `Form` K B I = B ⊗_K Λ_K(K^{(I)}): the algebra of differential forms over B with free generators dy^i, i ∈ I. It depends only on B and the index set I, not on a coordinate system.
- `ofB` : B → Form, b ↦ b ⊗ 1 (elements of B as 0-forms, an algebra homomorphism). `dy` i = 1 ⊗ e_i. `dys` m = dy^{m_1} dy^{m_2} ⋯ for a list m of indices. `aug` : Form → B, b ⊗ ω ↦ b·(degree-0 part of ω), an algebra homomorphism (projection to 0-forms).
- `inv`: the grading involution, the algebra endomorphism with b ↦ b, dy^i ↦ −dy^i (so (−1)^r on r-forms).
- `gr` r: the B-submodule of r-forms, i.e. the image of B ⊗ Λ^r. `gr_gradedAlgebra`: the instance that Form is a graded B-algebra ⊕_{r∈ℕ} gr r. `grZ`: the ℤ-indexed version as K-subspaces, gr n for n ≥ 0 and 0 for n < 0.
- `RelDer` L R T, for algebra homomorphisms L, R : Form → A (A any K-algebra) and a K-linear T : Form → A: T(xy) = T(x)R(y) + L(x)T(y) for all x, y.
- `IsOddDer` T, for T ∈ End_K(Form): T(xy) = T(x)y + inv(x)T(y) for all x, y, and T(inv x) = −inv(Tx) for all x (an antiderivation of odd degree). `IsEvenDer` T: T(xy) = T(x)y + xT(y) and T(inv x) = inv(Tx).
- `dBil`: the bilinear map (b, ω) ↦ Σ_i ∂_i b ⊗ (e_i ω). `Coord.d` (for a coordinate system C on B): the exterior derivative, the K-linear map with d(b ⊗ ω) = Σ_i ∂_i b ⊗ (e_i ω).

**Theorems: algebra structure** (all K, B, I)

- `dy_mul_dy`: dy^i dy^j = −dy^j dy^i for all i, j. `ofB_comm`: b x = x b for b ∈ B and every form x.
- `gr_isInternal`: Form is the internal direct sum of the B-submodules gr r, r ∈ ℕ.
- `gr_eq_span`: gr r is the B-span of the products dy^{m_1}⋯dy^{m_r} over all lists m of length r.
- `mul_mem_gr`: gr r · gr s ⊆ gr(r+s). `gr_comm`: xy = (−1)^{rs} yx for x ∈ gr r, y ∈ gr s.
- `gr_eq_bot`: if I is finite with |I| < r, then gr r = 0.
- `form_isGradedCommAlg`: Form with its product and the ℤ-grading `grZ` satisfies the predicate "graded-commutative algebra" of another development for the parity function `parZ` (predicate not visible, see N1).

**Theorems: exterior derivative** (C a coordinate system on B with index set I)

- `Coord.d_ofB`: db = Σ_i (∂_i b) dy^i (finite sum). `Coord.d_dy`: d(dy^i) = 0. `Coord.d_y`: d(y^j) = dy^j.
- `Coord.d_ofB_mul_dys`: d(f dy^{m_1}⋯dy^{m_r}) = df · dy^{m_1}⋯dy^{m_r} for every f ∈ B and every list m.
- `Coord.d_mem_gr`: d(gr r) ⊆ gr(r+1). `Coord.d_mul`: d(xy) = dx·y + (−1)^r x·dy for x ∈ gr r and all y. `Coord.d_d`: d∘d = 0.
- `d_isDiffZ`: d satisfies the predicate `IsDiffZ` of another development for the graded algebra (Form, `grZ`) with degree 1 (read: graded derivation of degree +1; predicate not visible, see N1).
- `Coord.d_eq_sum_lie` (I finite, decidable equality): dx = Σ_i 𝓛_{∂_i}(dy^i x) for every form x, where 𝓛_{∂_i} is the Lie derivative (Section 5) with respect to ∂_i. (Because 𝓛_{∂_i}dy^i = 0 this is the same as Σ_i dy^i 𝓛_{∂_i}x.)
- `Coord.d_eq_famSum` (any I): d = Σ_i dy^i · 𝓛_{∂_i} as a locally finite sum of operators (`famSum`, Section 19).

**Theorems: odd and even derivations of Form**

- `IsOddDer.ext`: two odd derivations T, S with T b = S b for all b ∈ B and T dy^i = S dy^i for all i are equal. `IsEvenDer.ext`: the same for two even derivations.
- `IsOddDer.mul_self`: T odd ⇒ T∘T is an even derivation. `IsOddDer.anticomm`: T, S odd ⇒ TS + ST is an even derivation.
- `IsEvenDer.comm_odd`: T even, S odd ⇒ TS − ST is an odd derivation. `IsEvenDer.comm`: T, S even ⇒ TS − ST is an even derivation.

NOTE: (N7) In characteristic 2 signs disappear: `inv` is the identity, so the parity conditions in `IsOddDer` and `IsEvenDer` are empty and the two notions coincide. `dy_mul_dy` for i = j, and `iot_anticomm` for c = c', then say only 0 = 0; that dy^i dy^i = 0 and i_c i_c = 0 is true by construction, but it is not what these two statements say in characteristic 2.

## 5. Contraction and Lie derivative

**Definitions** (c, Z, W ∈ B^I are arbitrary families, the components of derivations)

- `cL` c: the linear map m ↦ Σ_i m_i c^i from K^{(I)} to B. `kAux` c: the recursion step (m, (ω, η)) ↦ c(m) ⊗ ω − (1 ⊗ m)·η. `kap` c: the contraction on constant-coefficient forms, kap(1) = 0, kap(m ∧ ω) = c(m)ω − m ∧ kap(ω).
- `iot` K c: the contraction i_c ∈ End_K(Form), i_c(b ⊗ ω) = b·kap_c(ω). It does not depend on a coordinate system.
- `Coord.lie` c: the Lie derivative, defined by Cartan's formula 𝓛_c = d∘i_c + i_c∘d.
- `unitC` B i ∈ B^I: the family with entry 1 at i and 0 elsewhere (the components of ∂_i).

**Theorems on i_c** (no coordinate system needed)

- `iot_ofB`: i_c b = 0 for b ∈ B. `iot_dy`: i_c dy^i = c^i. `iot_isOddDer`: i_c is an odd derivation. `iot_mem_gr`: i_c(gr(r+1)) ⊆ gr r.
- `iot_dys`: i_c(dy^{m_0}⋯dy^{m_{r−1}}) = Σ_{j<r} (−1)^j c^{m_j} dy^{m_0}⋯(omit m_j)⋯dy^{m_{r−1}} for every list m.
- `iot_smul`: i_{fc} x = f i_c x for f ∈ B. `iot_add`: i_{c+c'} = i_c + i_{c'}. `iot_anticomm`: i_c i_{c'} + i_{c'} i_c = 0.
- `iot_isDiffZ`: i_c satisfies the predicate `IsDiffZ` with degree −1 (predicate not visible, see N1).

**Theorems on 𝓛_c** (C a coordinate system on B)

- `Coord.lie_isEvenDer`: 𝓛_c is an even derivation. `lie_isDer`: 𝓛_c is a derivation in the ungraded sense `IsDer`. `lie_isDiffZ`: 𝓛_c satisfies `IsDiffZ` with degree 0 (predicate not visible, see N1).
- `cartan_grComm`: 𝓛_c = d i_c − (−1)^{1·(−1)} i_c d, i.e. 𝓛_c is the graded commutator of d (degree 1) and i_c (degree −1).
- `Coord.lie_ofB`: 𝓛_c b = (act c)(b) for b ∈ B. `Coord.lie_dy`: 𝓛_c dy^i = d(c^i). `Coord.lie_mem_gr`: 𝓛_c(gr r) ⊆ gr r.
- `Coord.lie_dys`: 𝓛_c(dy^{m_0}⋯dy^{m_{r−1}}) = Σ_j (the product with its j-th factor replaced by d(c^{m_j})).
- `Coord.lie_ofB_mul_dys`: 𝓛_c(f·dy^m) = (act c)(f)·dy^m + f·𝓛_c(dy^m) for f ∈ B and a list m.
- `lie_unitC_ofB_mul_dys`: for the coordinate system C₀ on 𝒪 with index set Fin D, f ∈ 𝒪 and a list m of indices: 𝓛_{∂_μ}(f dx^{m_1}⋯dx^{m_r}) = (∂_μ f) dx^{m_1}⋯dx^{m_r}; the Lie derivative with respect to ∂_μ differentiates the coefficients.
- `Coord.lie_d`: 𝓛_c d = d 𝓛_c. `Coord.lie_smul`: 𝓛_{fc} x = f 𝓛_c x + df · i_c x for f ∈ B.
- `Coord.lie_iot`: 𝓛_Z i_W − i_W 𝓛_Z = i_{[Z,W]}. `Coord.lie_lie`: 𝓛_Z 𝓛_W − 𝓛_W 𝓛_Z = 𝓛_{[Z,W]}.
- `flow_lie_ofB`: coeff_n(exp(ε𝓛_Z) b) = coeff_n(exp(ε act Z) b) for b ∈ B, all n. `flow_lie_d`: coeff_n(exp(ε𝓛_Z)(dx)) = d(coeff_n(exp(ε𝓛_Z)x)) for all forms x, all n. (Any characteristic, `flowL` as in N6.)
- `flow_lie_unique` (char K = 0): if Φ : Form → Form[[ε]] is an algebra homomorphism with coeff_n(Φ(b)) = coeff_n(exp(ε act Z) b) for all n, b ∈ B, and coeff_n(Φ(dx)) = d(coeff_n(Φ(x))) for all n, x, then Φ = `flow` of 𝓛_Z.

NOTE: (N8) `cartan_grComm` is not a theorem with content: the Lie derivative is *defined* as d i_c + i_c d, and the statement only rewrites the sign (−1)^{−1} = −1. The content sits in `Coord.lie_ofB`, `Coord.lie_dy`, `Coord.lie_isEvenDer`, `Coord.lie_iot`, `Coord.lie_lie` and `flow_lie_unique`.

## 6. Homomorphisms of forms induced by algebra homomorphisms

C is a coordinate system on B (index set I, coordinates y^i), C' one on B' (index set I'), φ : B → B' an algebra homomorphism, d and d' the exterior derivatives.

**Definitions**

- `IsOne` a, for a form a: a x = inv(x) a for all x, inv(a) = −a and a² = 0.
- `pullV` φ: the K-linear map K^{(I)} → Form K B' I', e_i ↦ d'(φ(y^i)). `pullE` φ: its extension to an algebra homomorphism on Λ(K^{(I)}).
- `pull` C C' φ: the induced algebra homomorphism φ^* : Form K B I → Form K B' I' with b ↦ φ(b), dy^i ↦ d'(φ(y^i)).
- `IsChain` C C' φ: the chain rule on B, d'(φ(b)) = φ^*(db) for all b ∈ B, i.e. d'(φ(b)) = Σ_i φ(∂_i b) d'(φ(y^i)).
- `formHomV` a, `formHom` φ a: more generally, for forms a_i (i ∈ I) with `IsOne` a_i, the algebra homomorphism Form K B I → Form K B' I' with b ↦ φ(b), dy^i ↦ a_i (`formHomV` is its restriction to K^{(I)}).

**Theorems**

- `pull_ofB`: φ^*(b) = φ(b). `pull_dy`: φ^*(dy^i) = d'(φ(y^i)). `pull_ofB_mul_dys`: φ^*(f dy^{m_1}⋯dy^{m_r}) = φ(f)·d'(φ(y^{m_1}))⋯d'(φ(y^{m_r})).
- `pull_d`: if `IsChain` φ holds, then φ^*(dx) = d'(φ^*x) for all forms x.
- `isChain_of_comp`: if ∂'_j(φ(b)) = Σ_i φ(∂_i b)·∂'_j(φ(y^i)) for all b ∈ B and all j ∈ I', then `IsChain` φ. (Only this direction is stated.)
- `pull_comp`: for φ₁ : B → B' and φ₂ : B' → B'' with `IsChain` φ₂, (φ₂∘φ₁)^* = φ₂^* ∘ φ₁^*. (Nothing is required of φ₁.)
- `pull_id`: id_B^* = id, with the same coordinate system on both sides.
- `polyCoord_isChain`: every algebra homomorphism φ : K[x_0..x_{D−1}] → B' satisfies the chain rule, for every B' and every coordinate system C' on B'.
- `powCoord_isChain`: every algebra homomorphism K[[x_0..x_{D−1}]] → K[[x'_0..x'_{D'−1}]] satisfies the chain rule (standard coordinates on both sides).
- `coe_isChain`: the inclusion K[x_0..x_{D−1}] → K[[x_0..x_{D−1}]] satisfies the chain rule (standard coordinates; a special case of `polyCoord_isChain`).
- `aut_isChain`: every algebra automorphism h of 𝒪 satisfies the chain rule with respect to C₀ on both sides: d(h(a)) = h^*(da) for all a ∈ 𝒪. (Index set Fin D; see also `chain_aut`, Section 13.)

NOTE: (N9) `pull` is defined for every algebra homomorphism φ, but it commutes with d only if `IsChain` φ holds (`pull_d`). `IsChain` is a genuine extra condition for general B, B' (derivations along φ with values in B' need not be controlled by the axiom `det` of B); it is proved here only for the homomorphisms named in `polyCoord_isChain`, `powCoord_isChain`, `coe_isChain`, `aut_isChain`, `isChain_fld`, `fldHom_isChain_poly`, `fldHom_isChain_pow`, `isChain_jet`, `secF_isChain`, `prolF_isChain`.

NOTE: (N10) The name `IsOne` suggests "is a 1-form", but the condition means "odd with square zero": every odd element with a² = 0 qualifies (0, 1-forms, 3-forms, …), and in characteristic 2 it reduces to a² = 0. This is harmless; it is exactly what the universal property needs.

## 7. Polynomials in the field variables: vertical and 𝒪-preserving derivations and endomorphisms

**Definitions**

- `coeffDerFun` δ p: apply a function δ : 𝒪 → 𝒪 to the coefficients of the polynomial p (on the support of p). `coeffDer` δ, for a derivation δ of 𝒪: the derivation of 𝒪[X_j] that acts by δ on the coefficients and kills all variables X_j.
- `Fld` 𝒪 N = 𝒪[u^0,…,u^{N−1}], the polynomials in the field variables, written 𝒪[u^A]. `FIdx` N D = Fin D ⊔ Fin N, the index set of the coordinates (x^μ, u^A).
- `polyExt` C₀ J, for a coordinate system C₀ on 𝒪 with *finite* index set I₀ and any type J: the coordinate system on 𝒪[X_j : j ∈ J] with index set I₀ ⊔ J, coordinates x^μ and X_j, and derivations `coeffDer` ∂_μ and ∂/∂X_j.
- `fldCoord` C₀ N: the special case J = Fin N, i.e. the coordinates (x^μ, u^A) on 𝒪[u^A]. A family Z = (Z^μ, Z^A) of elements of 𝒪[u^A] stands for the derivation Z = Σ_μ Z^μ ∂_μ + Σ_A Z^A ∂/∂u^A of 𝒪[u^A], with components Z^μ along ∂_μ and Z^A along ∂/∂u^A.
- `IsVert` Z: Z^μ = 0 for all μ, i.e. all components along ∂_μ vanish ("vertical"). `IsVertCons` Z: there is ξ ∈ 𝒪^D with Z^μ = ξ^μ for all μ, i.e. the components along ∂_μ lie in 𝒪 and do not involve the u^A ("Z preserves 𝒪", see `isVertCons_iff`).
- `fldMap` h G, for an algebra endomorphism h of 𝒪 and G ∈ 𝒪[u^A]^N: the algebra endomorphism of 𝒪[u^A] with a ↦ h(a) for a ∈ 𝒪 and u^A ↦ G^A.
- `IsVertConsMap` H, for an algebra endomorphism H of 𝒪[u^A]: for every a ∈ 𝒪 there is b ∈ 𝒪 with H(a) = b, i.e. H(𝒪) ⊆ 𝒪 ("H preserves 𝒪"). `IsVertMap` H: H(a) = a for all a ∈ 𝒪.

NOTE: (N11) Restriction for everything that follows: the dependence on the field variables and their derivatives is *polynomial*, with coefficients in 𝒪. Lagrangians, symmetries and transformations that are not polynomial in the field variables (square roots, 1/u, sin u, …) are not covered; the dependence on x is as general as 𝒪 allows.

**Theorems**

- `fld_act_X`: Z(u^A) = Z^A. `fld_act_C`: Z(a) = Σ_μ Z^μ ∂_μ a for a ∈ 𝒪.
- `fldHom_ext`: two algebra homomorphisms from 𝒪[u^A] to a commutative K-algebra R that agree on 𝒪 and on all u^A are equal.
- `IsVert.isVertCons`: every vertical derivation preserves 𝒪.
- `isVert_iff`: Z is vertical if and only if Z(a) = 0 for all a ∈ 𝒪. `isVertCons_iff`: the components of Z along ∂_μ lie in 𝒪 if and only if Z(𝒪) ⊆ 𝒪.
- `flow_isVert_iff`: Z is vertical if and only if exp(εZ)a = a for all a ∈ 𝒪. `flow_isVertCons_iff`: Z preserves 𝒪 if and only if for all a ∈ 𝒪 and all n, coeff_n(exp(εZ)a) ∈ 𝒪. (Any characteristic, `flowL` as in N6.)
- `br_base`: if Z^μ = ξ^μ and W^μ = ζ^μ with ξ, ζ ∈ 𝒪^D, then [Z,W]^μ = [ξ,ζ]^μ (commutator of derivations of 𝒪).
- `IsVert.br`: if Z preserves 𝒪 and W is vertical, then [Z,W] is vertical. `IsVertCons.br`: if Z and W preserve 𝒪, then so does [Z,W].
- `fldMap_C`: fldMap h G (a) = h(a). `fldMap_X`: fldMap h G (u^A) = G^A.
- `isVertConsMap_iff`: H(𝒪) ⊆ 𝒪 if and only if there is exactly one algebra endomorphism h of 𝒪 with H = fldMap h (H(u^A))_A.
- `IsVertConsMap.comp`, `IsVertMap.comp`: both properties are stable under composition H ∘ H'.
- `fldMap_comp`: fldMap h' G' ∘ fldMap h G = fldMap (h'∘h) (fldMap h' G' (G^A))_A.
- `fldHom_isVertCons_pow`: for 𝒪 = K[[x_0..x_{D−1}]], *every* algebra endomorphism Φ of 𝒪[u^A] satisfies Φ(𝒪) ⊆ 𝒪.
- `isChain_fld`: let φ : 𝒪[u^A] → B' be an algebra homomorphism and C' a coordinate system on B'. If the restriction of φ to 𝒪 satisfies the chain rule (C₀, C'), then φ satisfies it (`fldCoord` C₀, C').
- `fldHom_isChain_poly`: for 𝒪 = K[x] every algebra endomorphism of 𝒪[u^A] satisfies the chain rule. `fldHom_isChain_pow`: the same for 𝒪 = K[[x]].

NOTE: (N12) `fldHom_isVertCons_pow` is surprising but true: over 𝒪 = K[[x]] the condition `IsVertConsMap` is no condition at all (Φ(a) − c is a unit of K[[x]][u^A] for all but one c ∈ K, and the units of K[[x]][u^A] lie in K[[x]]). Over 𝒪 = K[x] with D, N ≥ 1 the statement is false (send the first independent variable x_0 to x_0 + u^0 and fix all other variables).

## 8. Derivations and endomorphisms of 𝒪[u^A] built from those of 𝒪

**Definitions** (ξ, ζ ∈ 𝒪^D; h an algebra automorphism of 𝒪)

- `dt` f = Σ_ρ (∂_ρ f) v^ρ ∈ 𝒪[v^0..v^{D−1}] = `Fld 𝒪 D` for f ∈ 𝒪: the differential of f as a linear form in D new variables v^ρ (here N = D, and the variable X_ρ is called v^ρ).
- `tanLift` ξ: the derivation of 𝒪[v] with components ξ^μ along ∂_μ and dt(ξ^ν) = Σ_ρ (∂_ρ ξ^ν) v^ρ along ∂/∂v^ν.
- `tanMap` h: the algebra endomorphism of 𝒪[v] with a ↦ h(a) for a ∈ 𝒪 and v^ν ↦ dt(h(x^ν)).
- For coefficients Γ = (Γ^A_{ρB}) with entries in 𝒪, argument order `Γ A ρ B`: `conM` Γ ξ A B = Σ_ρ Γ^A_{ρB} ξ^ρ.
- `nabLift` Γ ξ: the derivation of 𝒪[u^A] with components ξ^μ along ∂_μ and Σ_{ρ,B} Γ^A_{ρB} ξ^ρ u^B along ∂/∂u^A.
- `curv` Γ A ρ σ B = ∂_ρ Γ^A_{σB} − ∂_σ Γ^A_{ρB} + Σ_E (Γ^A_{σE} Γ^E_{ρB} − Γ^A_{ρE} Γ^E_{σB}).
- `curvF` Γ ξ ζ: the vertical derivation with components Σ_B (Σ_{ρ,σ} curv^A_{ρσB} ξ^ρ ζ^σ) u^B along ∂/∂u^A.

**Theorems**

- `tanLift_isVertCons`: tanLift ξ preserves 𝒪. `tanMap_dt`: tanMap h (dt f) = dt(h f). `tanMap_comp`: tanMap h' ∘ tanMap h = tanMap(h'∘h) (written `h.trans h'`).
- `act_tanLift_dt`: (tanLift ξ)(dt f) = dt(ξ·∂f) with ξ·∂f = Σ_μ ξ^μ ∂_μ f. `br_tanLift`: [tanLift ξ, tanLift ζ] = tanLift[ξ,ζ].
- `flow_tanLift`: coeff_n(exp(ε tanLift ξ)(dt f)) = dt(coeff_n(exp(ε ξ·∂) f)) for all n and all f ∈ 𝒪. (Any characteristic, `flowL` as in N6.)
- `nabLift_isVertCons`: nabLift Γ ξ preserves 𝒪 (𝒪 any commutative ring).
- `br_nabLift`: [nabLift Γ ξ, nabLift Γ ζ] = nabLift Γ [ξ,ζ] + curvF Γ ξ ζ.

NOTE: (N13) Sign convention: `nabLift` carries +Γ. It belongs to the connection ∇_ρ = ∂_ρ − Γ_ρ on the free 𝒪-module 𝒪^N, with matrices (Γ_ρ)^A_B = Γ^A_{ρB}: the variation (`delta`) of a field is δψ = −Σ_ρ ξ^ρ(∂_ρψ − Γ_ρψ). In matrix notation `curv` = ∂_ρΓ_σ − ∂_σΓ_ρ − [Γ_ρ,Γ_σ]; this is minus the usual curvature of the connection ∂ + ω with ω = −Γ, and it differs from the textbook expression ∂_ρΓ_σ − ∂_σΓ_ρ + [Γ_ρ,Γ_σ] for ∇ = ∂ + Γ. With these conventions `br_nabLift` is correct (tested).

## 9. Fields: substitution, transformation, variation

**Definitions** (ψ ∈ 𝒪^N a field; Z = (Z^μ, Z^A) a derivation of 𝒪[u^A]; for ξ ∈ 𝒪^D write ξ·∂ = Σ_μ ξ^μ ∂_μ)

- `sec0` ψ: the 𝒪-algebra homomorphism 𝒪[u^A] → 𝒪 with u^A ↦ ψ^A, i.e. the substitution u^A = ψ^A(x); I write f(x,ψ) for sec0 ψ f. `secEquiv`: the bijection 𝒪^N ≅ {𝒪-algebra homomorphisms 𝒪[u^A] → 𝒪}, ψ ↦ sec0 ψ, with inverse Φ ↦ (Φ(u^A))_A.
- `transf` h G ψ, for an automorphism h of 𝒪 and G ∈ 𝒪[u^A]^N: the transformed field ψ' with ψ'^A = h^{-1}(G^A(x,ψ)).
- `baseAt` Z ψ = (Z^μ(x,ψ))_μ ∈ 𝒪^D, the components of Z along ∂_μ after the substitution. `delta` Z ψ A = Z^A(x,ψ) − Σ_μ Z^μ(x,ψ) ∂_μψ^A, the variation δ_Zψ of ψ under Z.
- `epsMap` T: the map a + εb ↦ a + ε(b + Ta) on 𝒪[ε]/(ε²), i.e. 1 + εT.
- `horAt` Z ψ = (Z^μ, Σ_μ Z^μ ∂_μψ^A) and `verAt` Z ψ = (0, Z^A − Σ_μ Z^μ ∂_μψ^A): horizontal and vertical part of Z relative to ψ (derivations of 𝒪[u^A], given by their components).
- `IsTangent` Z ψ: for all f ∈ 𝒪[u^A], f(x,ψ) = 0 ⇒ (Zf)(x,ψ) = 0; i.e. Z maps the kernel of the substitution, the ideal generated by the elements u^A − ψ^A, into itself.
- `dvuAt` ψ A = du^A − Σ_μ (∂_μψ^A) dx^μ, a 1-form over 𝒪[u^A].
- `IsVariation` ψ Ψ, for Ψ ∈ 𝒪[[ε]]^N: coeff_0(Ψ^A) = ψ^A for all A (𝒪 any commutative ring).

**Theorems**

- `sec0_C`: sec0 ψ (a) = a for a ∈ 𝒪. `sec0_X`: sec0 ψ (u^A) = ψ^A.
- `eq_transf_iff`: ψ' = transf h G ψ if and only if h(ψ'^A) = G^A(x,ψ) for all A.
- `transf_spec`: h(f(x, transf h G ψ)) = (fldMap h G (f))(x,ψ) for all f ∈ 𝒪[u^A].
- `transf_transf`: transf h₂ G₂ (transf h₁ G₁ ψ) = transf (h₁∘h₂) (fldMap h₁ G₁ (G₂^A))_A ψ.
- `delta_eq_sum`: the formula δ_Zψ^A = Z^A(x,ψ) − Σ_μ Z^μ(x,ψ) ∂_μψ^A.
- `delta_iff`: for δψ ∈ 𝒪^N: (1 + ε·baseAt Z ψ·∂)(ψ^A + ε δψ^A) = ψ^A + ε Z^A(x,ψ) in 𝒪[ε]/(ε²) for all A if and only if δψ = delta Z ψ.
- `sec0_act`: (Zf)(x,ψ) = (baseAt Z ψ·∂)(f(x,ψ)) + Σ_A δ_Zψ^A · (∂f/∂u^A)(x,ψ) for all f ∈ 𝒪[u^A].
- `horAt_add_verAt`: horAt Z ψ + verAt Z ψ = Z. `verAt_isVert`: verAt Z ψ is vertical. `sec0_verAt`: (verAt Z ψ)^A(x,ψ) = δ_Zψ^A.
- `isTangent_iff`: Z preserves the ideal generated by the u^A − ψ^A if and only if δ_Zψ^A = 0 for all A. `horAt_isTangent`: horAt Z ψ preserves this ideal.
- `iot_dvuAt`: i_Z(dvuAt ψ A) = (verAt Z ψ)^A. `iot_horAt_dvuAt`: i_{horAt Z ψ}(dvuAt ψ A) = 0.
- `variation_of_vert`: for every derivation Y of 𝒪[u^A] and every ψ, the family Ψ^A = (exp(εY)u^A)(x,ψ) is a variation of ψ, and coeff_1(Ψ^A) = Y^A(x,ψ). (Any characteristic.)
- `variation_exists_vert`: for every ψ ∈ 𝒪^N and every variation Ψ of ψ there is G = (G^A) ∈ 𝒪[u^A][[ε]]^N with coeff_0(G^A) = u^A and G^A(x,ψ) = Ψ^A (coefficientwise) for all A. (𝒪 any commutative ring.)

NOTE: (N14) Order of composition: transforming a field first with (h₁,G₁) and then with (h₂,G₂) corresponds to `h₂.trans h₁` = h₁∘h₂ on 𝒪 (`transf_transf`), whereas `fldMap_comp`, `tanMap_comp`, `prolMap_comp` compose endomorphisms in the order h'∘h. Both are right, because `transf` contains h^{-1}.

NOTE: (N15) `variation_of_vert` has no hypothesis that Y is vertical, although its name suggests it. For non-vertical Y the statement remains true, but Y^A(x,ψ) is then not the variation δ_Yψ^A = Y^A(x,ψ) − Σ_μ Y^μ(x,ψ)∂_μψ^A of `delta`, because the components along ∂_μ are not taken into account.

NOTE: (N16) `variation_exists_vert` is weaker than its name suggests: it gives a formal family of 𝒪-algebra homomorphisms u^A ↦ G^A (power series in ε with coefficients in 𝒪[u^A]) that produces Ψ from ψ, not a vertical derivation or a one-parameter group. The proof is a trivial choice (G^A = u^A + Σ_{n≥1} Ψ^A_n ε^n works).

## 10. Multi-indices, orderings, Taylor coefficients

**Definitions**

- `SymIdx` D: finite multisets of elements of Fin D ("symmetric index sets" {μ_1,…,μ_k}). `symEquiv`: the additive bijection between multisets and multi-indices, m ↦ (multiplicity of j in m)_j.
- `symMult` m = |m|!/Π_j m_j! (multinomial coefficient). `orderings` m: the finite set of all lists (μ_1,…,μ_k) with underlying multiset m.
- `mpow` x r = Π_j x_j^{r_j} for x ∈ R^D, R a commutative monoid.
- `dPow` δ h_δ σ: the operator δ^σ = Π_μ δ_μ^{σ_μ} for pairwise commuting derivations δ_0,…,δ_{D−1} of a commutative K-algebra R.
- `join` α β = (α,β) ∈ ℕ^{M+L}, the concatenation of α ∈ ℕ^M and β ∈ ℕ^L (first the entries of α, then those of β); `joinIdx` is the corresponding additive bijection ℕ^M × ℕ^L ≅ ℕ^{M+L}.
- `shiftHom` x₀, for x₀ ∈ K^D: the algebra endomorphism x_μ ↦ x₀_μ + x_μ of K[x], i.e. f(x) ↦ f(x₀+x).
- `PowSer.taylor`: the K-linear map P ↦ (T_βP)_{β∈ℕ^D} on `PowSer.PowV V D`, (T_βP)_α = binom(α+β,β) P_{α+β}; these are the Taylor coefficients in P(x+y) = Σ_β (T_βP)(x) y^β.
- `Poly.mono` r = Π_j X_j^{r_j}, the ordered monomial in `Poly.PolyAlg K D`.
- Notions of a second development, namespace `NPubl.N37`, here for the index set Fin D. `NPubl.N37.Coord` K A (Fin D): elements t_j and derivations d_j of a commutative K-algebra A such that the t_j generate A as a K-algebra, the d_j commute, and d_i t_j = δ_ij. `NPubl.N37.Coord.dd` s: for a multiset s = {μ_1,…,μ_k}, the composite d_{μ_1}∘⋯∘d_{μ_k} (built with the step `NPubl.N37.Coord.dStep`). `NPubl.N37.Coord.opD` s U: the map f ↦ (dd s f)·U from A to an A-module 𝒩, for U ∈ 𝒩.
- In the same namespace, for multisets β, s with multiplicities β_j, s_j: `NPubl.N37.mfact` β = Π_j β_j!; `NPubl.N37.mff` β s = Π_j s_j(s_j−1)⋯(s_j−β_j+1) (falling factorials); `NPubl.N37.msets` k: the finite set of all multisets with at most k elements; `NPubl.N37.tupMs` μ: the multiset of the entries of a tuple μ = (μ_1,…,μ_n); `NPubl.N37.fibn` n s: the finite set of all n-tuples with multiset s.
- `NPubl.N37.Coord.Osum` k V, for coefficients V_n(μ) ∈ 𝒩 (n ∈ ℕ, μ ∈ (Fin D)^n): the operator f ↦ Σ_{n≤k} Σ_{μ∈(Fin D)^n} (d_{μ_1}⋯d_{μ_n} f)·V_n(μ) from A to 𝒩, i.e. a differential operator of order ≤ k written with index tuples.
- `NPubl.N14Port.mfact` r = Π_j r_j! (the same function in a third development).

**Theorems: multisets and multi-indices**

- `symEquiv_apply`: (symEquiv m)_j = multiplicity of j in m. `symEquiv_cons`: adding ν to m corresponds to +e_ν. `symEquiv_erase`: removing one ν corresponds to the truncated subtraction −e_ν. `mem_symIdx_iff`: ν ∈ m ⇔ e_ν ≤ symEquiv m. `card_symIdx`: the cardinality of m is |symEquiv m|.
- `symMult_mul_mfact`: (symEquiv m)!·symMult m = (card m)!. `symMult_div` (char K = 0): symMult m/(card m)! = 1/(symEquiv m)! in K.
- `mem_orderings`: a list l lies in orderings m ⇔ m is the multiset of l. `card_orderings`: the number of orderings of m is symMult m.
- `card_fibn`: for every multiset s the number of tuples μ ∈ (Fin D)^{card s} with multiset s is symMult s (the version of `card_orderings` with tuples instead of lists).
- `sum_tuples`: for every n and every function F from multisets to an additive commutative monoid: Σ_{μ∈(Fin D)^n} F({μ_1,…,μ_n}) = Σ_{card s = n} symMult s · F(s).
- `card_symIdx_eq_choose`: for all D, n ∈ ℕ the number of multisets of size n in Fin D is binom(D+n−1, n).
- `genFun_symIdx`: for all D, (1−X)^D · Σ_n #{m : card m = n} X^n = 1 as formal power series.
- `N37_mfact_eq`: `NPubl.N37.mfact` β = (symEquiv β)! for every multiset β in Fin D. `N14_mfact_eq`: `NPubl.N14Port.mfact` r = r! for every r ∈ ℕ^D. (So the factorials of the three developments agree.)
- `N37_mff_eq`: `NPubl.N37.mff` β s = (symEquiv β)!·binom(symEquiv s, symEquiv β) for all multisets β, s in Fin D (β is the first argument; both sides are 0 if β is not contained in s).

NOTE: (N17) Truncated subtraction occurs in `card_symIdx_eq_choose` (D + n − 1), `symEquiv_erase` (σ − e_ν) and `dPow_mpow` (s − r). I checked the degenerate cases: D = 0, n = 0 gives binom(0,0) = 1, D = 0, n > 0 gives binom(n−1,n) = 0, erasing an absent element changes nothing, and for r ≰ s the coefficient binom(s,r) is 0. No junk value causes harm.

**Theorems: concatenated multi-indices** (α, α' ∈ ℕ^M, β, β' ∈ ℕ^L)

- `mdeg_join`: |(α,β)| = |α| + |β|. `mfact_join`: (α,β)! = α!·β!. `mchoose_join_join`: binom((α,β),(α',β')) = binom(α,α')·binom(β,β').
- `mpow_join`: for z ∈ R^{M+L}, R a commutative monoid: z^{(α,β)} = (z_0,…,z_{M−1})^α · (z_M,…,z_{M+L−1})^β.
- `dPow_join`: for pairwise commuting derivations δ_0,…,δ_{M+L−1} of a commutative K-algebra R and r ∈ R: δ^{(α,β)} r = (δ_0,…,δ_{M−1})^α ( (δ_M,…,δ_{M+L−1})^β r ).

**Theorems: monomials and powers of derivations**

- `mpow_zero`: x^0 = 1. `mpow_add`: x^{r+s} = x^r x^s. `mpow_single`: x^{e_j} = x_j. `mpow_symEquiv`: x^{symEquiv m} = Π_{μ∈m} x_μ.
- `mpow_poly`: in K[x_0..x_{D−1}] the power x^r of the coordinates of `polyCoord` is the monomial with exponent r and coefficient 1. `mpow_pow`: the same in K[[x_0..x_{D−1}]] for `powCoord`. `mpow_polyAlg`: in `Poly.PolyAlg K D` the power y^r of the coordinates of `polyAlgCoord` is the monomial `Poly.mono` r = Π_j X_j^{r_j}.
- `mpow_add_pow` (R a commutative semiring): (x+y)^r = Σ_{p+q=r} binom(r,p) x^p y^q.
- `dPow_zero`: δ^0 = id. `dPow_add_single`: δ^{σ+e_μ} r = δ_μ(δ^σ r). `dPow_add`: δ^{σ+τ} = δ^σ δ^τ. `dPow_symEquiv`: for a list l = (μ_1,…,μ_k), δ^{symEquiv l} r = δ_{μ_1}(δ_{μ_2}(⋯δ_{μ_k} r)).
- `dPow_mpow`: for a coordinate system C₀ on B with index set Fin D and all r, s: ∂^r(y^s) = r! binom(s,r) y^{s−r}. `dPow_mpow_eq_zero`: ∂^r(y^s) = 0 if not r ≤ s. `mfact_mul_mchoose`: r! binom(s,r) (s−r)! = s! if r ≤ s.
- `sum_mchoose_add_single`: for every F : ℕ^D × ℕ^D → M (M an additive commutative monoid), Σ_{p+q=r+e_j} binom(r+e_j,p) F(p,q) = Σ_{p+q=r} binom(r,p)(F(p+e_j,q) + F(p,q+e_j)).
- `derPow_leibniz`: let f : U × W → Z be a K-bilinear map of K-vector spaces and let (DU_j), (DW_j), (DZ_j), j ∈ Fin D, be families of pairwise commuting endomorphisms of U, W and Z with DZ_j f(u,w) = f(DU_j u,w) + f(u,DW_j w). Then DZ^r f(u,w) = Σ_{p+q=r} binom(r,p) f(DU^p u, DW^q w).
- `derPow_by_parts`: under the same hypotheses f(DU^r u, a) = Σ_{p+q=r} binom(r,p) DZ^p( f(u, (−DW)^q a) ).
- `dd_eq_dPow`: for a structure (t,d) of type `NPubl.N37.Coord` on A with index set Fin D, a multiset s and f ∈ A: dd s f = d^{symEquiv s} f, i.e. the iterated derivative along a multiset is the power of the commuting derivations d_j with the corresponding multi-index.
- `Osum_symm_eq`: let (t,d) be as before, 𝒩 an A-module (with compatible K-module structure), k ∈ ℕ and U a function from multisets in Fin D to 𝒩. Then the operator `NPubl.N37.Coord.Osum` k V with the coefficients V_n(μ) = U({μ_1,…,μ_n}), which depend only on the multiset of indices, satisfies for all f ∈ A: Σ_{n≤k} Σ_{μ∈(Fin D)^n} (d_{μ_1}⋯d_{μ_n} f)·U({μ_1,…,μ_n}) = Σ_{card s ≤ k} symMult s · (d^{symEquiv s} f)·U(s); the left side is its value on f.

NOTE: (N18) The coordinate structure in `dd_eq_dPow` and `Osum_symm_eq` is not `Coord` of Section 1, although it has the same name in its namespace: `NPubl.N37.Coord` requires that A is generated by the t_j, and it postulates that the d_j commute, which for `Coord` is a theorem (`Coord.pd_comm`). For the index set Fin D it always yields a `Coord` (t, d), but not conversely: 𝒪 = K[[x]] is not covered. In characteristic 0 and for A ≠ 0 the algebra A is the polynomial ring in the t_j. So these two statements compare the notations of two developments on (quotients of) polynomial rings only.

**Theorems: Taylor coefficients**

- `taylor_pow`: for f ∈ K[[x]] and all σ: σ!·(coefficient of x^σ in f) = (∂^σ f)(0). `taylor_pow_coeff` (char K = 0): coefficient of x^σ in f = (σ!)^{-1}(∂^σ f)(0).
- `coeff_dPow_poly_zero`: for f ∈ K[x]: (∂^σ f)(0) = σ!·(coefficient of x^σ in f). `taylor_poly`: for x₀ ∈ K^D: σ!·(coefficient of x^σ in f(x₀+x)) = (∂^σ f)(x₀).
- `derPow_powDer_eq`: for P ∈ `PowSer.PowV K D` and β ∈ ℕ^D: ∂^β P = β!·T_βP, i.e. (∂^β P)_α = β! binom(α+β,β) P_{α+β} for all α. (∂_j = `PowSer.powDer` j, T_βP the Taylor coefficient of `PowSer.taylor`; any characteristic.)
- `asMv_derPow`: asMv(∂^σ P) = ∂^σ(asMv P) for every P ∈ `PowSer.PowV K D` (on the left ∂_j = `PowSer.powDer` j, on the right the derivations of `powCoord`).

## 11. The jet algebra and total derivatives

**Definitions**

- `JVar` N D = Fin N × ℕ^D, the labels (A,σ) of the jet variables u^A_σ; `JIdx` N D = Fin D ⊔ JVar N D, the labels of all coordinates (x^μ, u^A_σ).
- `Jet` 𝒪 N D = 𝒪[u^A_σ : A ∈ Fin N, σ ∈ ℕ^D], the jet algebra. `u` 𝒪 A σ is the variable u^A_σ; u^A_0 = u^A.
- `jetCoord` C₀ N: the coordinate system on 𝒪[u^A_σ] with coordinates x^μ, u^A_σ and derivations ∂_μ (acting on the coefficients) and ∂/∂u^A_σ. A derivation of the jet algebra is given by an arbitrary family Z = (Z^μ, Z^A_σ) of components in Jet (infinitely many may be nonzero).
- `Dtot` C₀ N μ: the total derivative D_μ = ∂_μ + Σ_{A,σ} u^A_{σ+e_μ} ∂/∂u^A_σ. `DtotC` 𝒪 N μ: its components, (D_μ)^ν = δ^ν_μ and (D_μ)^A_σ = u^A_{σ+e_μ}.
- `DPow` C₀ N σ = D^σ = Π_μ D_μ^{σ_μ}. `jetOrd` 𝒪 N D n: the 𝒪-subalgebra generated by the u^A_σ with |σ| ≤ n (elements of jet order ≤ n); jetOrd 0 consists of the polynomials in the u^A_0.
- `jetLift` φ₀ δ h_δ c, for an algebra homomorphism φ₀ : 𝒪 → R, commuting derivations δ_μ of the commutative K-algebra R and c ∈ R^N: the algebra homomorphism Jet → R with a ↦ φ₀(a), u^A_σ ↦ δ^σ(c^A).
- `fldToJet` 𝒪 N D: the 𝒪-algebra homomorphism 𝒪[u^A] → Jet, u^A ↦ u^A_0.

NOTE: (N19) Index convention: derivatives are labelled by multi-indices σ ∈ ℕ^D, there is one variable u^A_σ per σ, and no factorials are built in (the substitution of a field gives ∂^σψ^A for u^A_σ, not ∂^σψ^A/σ!). Hence D_μ, the Euler–Lagrange operator and all sums over σ carry no symmetry factors; in the notation with symmetric index strings μ_1…μ_k the weights `symMult` would appear.

**Theorems**

- `jetCoord_y_inl`, `jetCoord_y_inr`: the coordinates of `jetCoord` are x^μ and u^A_σ. `jetCoord_pd_inl`, `jetCoord_pd_inr`: its derivations are `coeffDer` ∂_μ and ∂/∂u^A_σ.
- `Dtot_C`: D_μ a = ∂_μ a for a ∈ 𝒪. `Dtot_X`: D_μ u^A_σ = u^A_{σ+e_μ}. `act_DtotC`: the derivation with components `DtotC` μ is D_μ. `Dtot_comm`: D_μ D_ν p = D_ν D_μ p.
- `jet_act_C`: for a derivation Z of the jet algebra and a ∈ 𝒪: Z(a) = Σ_μ Z^μ ∂_μ a.
- `jetLift_C`: jetLift(a) = φ₀(a). `jetLift_X`: jetLift(u^A_σ) = δ^σ(c^A).
- `jetLift_Dtot`: if φ₀(∂_μ a) = δ_μ(φ₀ a) for all μ, a, then Φ = jetLift satisfies Φ(D_μ p) = δ_μ(Φ p) for all μ, p.
- `jetLift_unique`: an algebra homomorphism Φ : Jet → R with Φ|_𝒪 = φ₀, Φ(u^A_0) = c^A and Φ∘D_μ = δ_μ∘Φ for all μ equals jetLift φ₀ δ c.
- `jet_universal`: given commuting derivations δ_μ of R, an algebra homomorphism φ₀ : 𝒪 → R with φ₀∘∂_μ = δ_μ∘φ₀, and c ∈ R^N, there is exactly one algebra homomorphism Φ : Jet → R with Φ|_𝒪 = φ₀, Φ(u^A_0) = c^A for all A, and Φ∘D_μ = δ_μ∘Φ for all μ. (Jet is the free differential 𝒪-algebra on N generators.)
- `DPow_X`: D^σ u^A_τ = u^A_{τ+σ}.
- `jetOrd_mono`: jetOrd n ⊆ jetOrd m for n ≤ m. `X_mem_jetOrd`: u^A_σ ∈ jetOrd n if |σ| ≤ n. `exists_mem_jetOrd`: every p ∈ Jet lies in some jetOrd n. `Dtot_mem_jetOrd`: p ∈ jetOrd n ⇒ D_μ p ∈ jetOrd(n+1).
- `range_fldToJet`: the image of `fldToJet` is jetOrd 0. `fldToJet_injective`: `fldToJet` is injective.

## 12. Substitution of fields and separation

**Definitions**

- `sec` C₀ N ψ: the 𝒪-algebra homomorphism Jet → 𝒪 with u^A_σ ↦ ∂^σψ^A, i.e. the substitution u^A = ψ^A(x) together with all derivatives. I write f[ψ] for sec ψ f.
- `powCC` K D and `polyCC` K D: "constant term" as algebra homomorphism K[[x]] → K, respectively K[x] → K.
- `HasJets` C₀ cc, for an algebra homomorphism cc : 𝒪 → K (an augmentation, for example the constant term): (`sep`) if cc(∂^σ a) = 0 for all σ, then a = 0; and (`interp`) for every finitely supported family (c_σ) in K there is a ∈ 𝒪 with cc(∂^σ a) = c_σ for all σ.
- Helpers: `ccMap` cc applies cc to the coefficients, Jet → K[u^A_σ]; `shiftE` μ is the 𝒪-linear derivation u^A_σ ↦ u^A_{σ+e_μ}; `cPow` σ is ∂^σ acting on coefficients only.

**Theorems**

- `sec_C`: a[ψ] = a for a ∈ 𝒪. `sec_X`: u^A_σ[ψ] = ∂^σψ^A. `sec_Dtot`: (D_μ p)[ψ] = ∂_μ(p[ψ]). `sec_fldToJet`: for f ∈ 𝒪[u^A], (fldToJet f)[ψ] = f(x,ψ).
- `hasJets_poly` (char K = 0): K[x_0..x_{D−1}] with the constant term satisfies `HasJets`. `hasJets_pow` (char K = 0): so does K[[x_0..x_{D−1}]].
- `const_of_pd_eq_zero` (`HasJets` C₀ cc): if f ∈ 𝒪 satisfies ∂_μ f = 0 for all μ, then f = cc(f), i.e. f is the constant cc(f) ∈ K.
- `sec_separates` (K infinite; `HasJets` C₀ cc for some cc): if f ∈ Jet satisfies f[ψ] = 0 for all ψ ∈ 𝒪^N, then f = 0. `sec_ext` (same hypotheses): if f[ψ] = g[ψ] for all ψ, then f = g.

NOTE: (N20) `HasJets` is a strong condition. For D ≥ 1 it forces char K = 0: in characteristic p, ∂_μ^p is a derivation that kills all x^ν, hence 0 by `det`, so a prescribed value at σ = p·e_μ cannot be interpolated. Therefore the eight theorems that assume `HasJets` but not `[CharZero K]` have no instance in characteristic p with D ≥ 1: `sec_separates`, `sec_ext`, `prolMap_unique_of_fields`, `prolF0_unique_of_fields`, `forall_isSol_iff`, `isInvariant_iff_fields` (these assume `[Infinite K]`), `const_of_pd_eq_zero` and `osc_energy_const` (no assumption on K). For D = 0 the condition means 𝒪 = K, and for D ≥ 1 the hypothesis "K infinite" is automatic. In characteristic 0 the condition is satisfied by K[x] and K[[x]], so these theorems are not vacuous.

NOTE: (N21) In `const_of_pd_eq_zero` and `osc_energy_const` only the half `sep` of `HasJets` is needed (applied to f − cc(f)); `interp` is not used. With `sep` alone the statement would also cover cases in characteristic p, for example 𝒪 = K[x]/(x^p) with the constant term.

## 13. Prolongation of endomorphisms

Here h is an algebra automorphism of 𝒪 (a change of the independent variables) and G ∈ Jet^N is arbitrary.

**Definitions**

- `horLift` Z = Σ_μ Z^μ D_μ for Z ∈ 𝒪^D, a derivation of Jet. `conjDer` h δ = h∘δ∘h^{-1}. `CK`: the inclusion 𝒪 → Jet as K-algebra homomorphism.
- `invJac` h μ ν = h(∂_μ(h^{-1}(x^ν))).
- `prolMap` h G: the algebra endomorphism Φ of Jet with Φ(a) = h(a) and Φ(u^A_σ) = Δ^σ(G^A), where Δ_μ = Σ_ν invJac(h)_{μν} D_ν (commuting derivations).

**Theorems**

- `chain_aut`: ∂_ν(h(g)) = Σ_μ ∂_ν(h(x^μ)) · h(∂_μ g) for every automorphism h of 𝒪, all g ∈ 𝒪, all ν. (The same fact in terms of forms is `aut_isChain`, Section 6.)
- `jac_mul_invJac`: Σ_μ ∂_ν(h(x^μ)) · invJac(h)_{μκ} = δ_{νκ}.
- `prolMap_C`: Φ(a) = h(a) for a ∈ 𝒪. `prolMap_X_zero`: Φ(u^A_0) = G^A.
- `Dtot_prolMap`: D_ν(Φ f) = Σ_μ ∂_ν(h(x^μ)) · Φ(D_μ f) for all f ∈ Jet.
- `prolMap_existsUnique`: Φ = prolMap h G is the only algebra endomorphism of Jet with Φ|_𝒪 = h, Φ(u^A_0) = G^A for all A, and D_ν(Φf) = Σ_μ ∂_ν(h(x^μ)) Φ(D_μ f) for all ν, f (stated as "there is exactly one such Φ").
- `prolMap_mem_jetOrd`: if all G^A ∈ jetOrd 0, then Φ(jetOrd n) ⊆ jetOrd n for every n.
- `sec_prolMap`: (Φ f)[ψ] = h( f[ψ'] ) with ψ'^A = h^{-1}(G^A[ψ]), for all ψ and f.
- `prolMap_id`: prolMap id (u^A_0) = id. `prolMap_comp`: prolMap h' G' ∘ prolMap h G = prolMap (h'∘h) (prolMap h' G' (G^A))_A.
- `prolMap_unique_of_fields` (K infinite; `HasJets` C₀ cc): if an algebra endomorphism Φ of Jet satisfies (Φ f)[ψ] = h(f[ψ']) with ψ'^A = h^{-1}(G^A[ψ]) for all ψ ∈ 𝒪^N and f ∈ Jet, then Φ = prolMap h G.

NOTE: (N22) Scope of finite transformations: the part acting on 𝒪 must be an automorphism h of 𝒪, so the new independent variables may not depend on the fields. The images G^A of the field variables are more general than usual: they may contain derivatives, and G need not be invertible. For infinitesimal and formal transformations (`prol`, `jetFlow`, `flowField`) the components ξ along ∂_μ may depend on fields and derivatives.

## 14. Prolongation of derivations

**Definitions** (ξ ∈ Jet^D, η ∈ Jet^N, arbitrary)

- `charOf` ξ η: the characteristic Q^A = η^A − Σ_μ u^A_{e_μ} ξ^μ.
- `prol` ξ η: the derivation pr(ξ,η) of the jet algebra with components pr^μ = ξ^μ along ∂_μ and pr^A_σ = D^σ(Q^A) + Σ_μ u^A_{σ+e_μ} ξ^μ along ∂/∂u^A_σ.
- `prolF0` Z, for a derivation Z = (Z^μ,Z^A) of 𝒪[u^A]: pr(Z^μ, Z^A) with the components regarded as elements of Jet via `fldToJet`.

**Theorems**

- `prol_inl`, `prol_inr`: the two component formulas. `prol_zero`: pr^A_0 = η^A.
- `prol_rec`: pr^A_{σ+e_ν} = D_ν(pr^A_σ) − Σ_ρ u^A_{σ+e_ρ} D_ν(ξ^ρ).
- `prol_br`: [pr(ξ,η), D_ν] = −Σ_ρ D_ν(ξ^ρ) D_ρ (equality of components).
- `prol_unique`: a derivation Z of the jet algebra with Z^μ = ξ^μ, Z^A_0 = η^A and [Z, D_ν] = −Σ_ρ D_ν(ξ^ρ) D_ρ for all ν equals pr(ξ,η).
- `prol_mem_jetOrd`: if all ξ^μ, η^A ∈ jetOrd 0, then pr^A_σ ∈ jetOrd |σ|. `prol_preserves`: under the same hypothesis pr(ξ,η)(jetOrd n) ⊆ jetOrd n for every n.
- `prolF0_preserves`: (prolF0 Z)(jetOrd n) ⊆ jetOrd n for every n. `prolF0_fldToJet`: (prolF0 Z)(fldToJet f) = fldToJet(Zf) for f ∈ 𝒪[u^A].
- `flow_prolF0`: coeff_n(exp(ε prolF0 Z)(fldToJet f)) = fldToJet(coeff_n(exp(εZ)f)). `flow_prolF0_mem`: f ∈ jetOrd n ⇒ coeff_k(exp(ε prolF0 Z)f) ∈ jetOrd n for all k, n. (Any characteristic, N6.)

## 15. Horizontal, vertical and evolutionary derivations of the jet algebra

**Definitions** (Z, V derivations of the jet algebra with arbitrary components)

- `IsVertical` Z: Z^μ = 0 for all μ, i.e. all components along ∂_μ vanish.
- `hor` Z = Σ_μ Z^μ D_μ (as components), `ver` Z = Z − hor Z.
- `IsHorConst` V: [D_μ, V] = 0 for all μ ("horizontally constant": V commutes with the total derivatives).
- `evo` Q, for Q ∈ Jet^N: the evolutionary derivation with components (0, D^σ Q^A).
- `varF` η, for η ∈ 𝒪^N: evo(η), i.e. components (0, ∂^ση^A).
- `secEps` ψ η: the algebra homomorphism Jet → 𝒪[ε]/(ε²), a ↦ a, u^A_σ ↦ ∂^σψ^A + ε ∂^ση^A, i.e. f ↦ f[ψ+εη] mod ε².

**Theorems**

- `hor_inl`: (hor Z)^μ = Z^μ. `hor_inr`: (hor Z)^A_σ = Σ_μ Z^μ u^A_{σ+e_μ}. `act_hor`: hor Z acts as Σ_μ Z^μ D_μ. `ver_isVertical`: ver Z is vertical. `hor_add_ver`: hor Z + ver Z = Z.
- `ver_prol`: ver(pr(ξ,η)) = evo(Q) with Q = charOf ξ η.
- `sec_charOf`: for a derivation Z of 𝒪[u^A], Q = charOf(Z^μ, Z^A) satisfies Q^A[ψ] = δ_Zψ^A (`delta`).
- `prolF0_hor_mem`, `prolF0_ver_mem`: for a derivation Z of 𝒪[u^A] and f ∈ jetOrd n, both (hor prolF0 Z)f and (ver prolF0 Z)f lie in jetOrd(n+1).
- `isHorConst_iff` (V vertical): V is horizontally constant if and only if D_μ(V^A_σ) = V^A_{σ+e_μ} for all μ, A, σ.
- `evo_inl`: (evo Q)^μ = 0. `evo_inr`: (evo Q)^A_σ = D^σQ^A. `evo_isVertical`, `evo_isHorConst`: evo Q is vertical and horizontally constant.
- `isHorConst_iff_evo` (V vertical): V is horizontally constant if and only if V = evo(V^A_0)_A.
- `br_evo`: [evo Q, evo Q'] = evo(Q'') with Q''^A = (evo Q)(Q'^A) − (evo Q')(Q^A).
- `act_varF_C`: (varF η)(a) = 0 for a ∈ 𝒪. `act_varF_X`: (varF η)(u^A_σ) = ∂^ση^A.
- `secEps_eq`: f[ψ+εη] = f[ψ] + ε((varF η)f)[ψ] in 𝒪[ε]/(ε²).
- `sec_act_evo`: ((evo Q)f)[ψ] = ((varF η)f)[ψ] with η^A = Q^A[ψ].
- `sec_act_prol`: (pr(ξ,η)f)[ψ] = Σ_μ ξ^μ[ψ] ∂_μ(f[ψ]) + ((varF η')f)[ψ] with η'^A = Q^A[ψ], Q = charOf ξ η.
- `secEps_prolF0`: for a derivation Z of 𝒪[u^A], f[ψ + ε δ_Zψ] = f[ψ] + ε( ((prolF0 Z)f)[ψ] − (baseAt Z ψ·∂)(f[ψ]) ).
- `prolF0_unique_of_fields` (K infinite; `HasJets` C₀ cc): if W is a derivation of the jet algebra (arbitrary components) with f[ψ + ε δ_Zψ] = f[ψ] + ε( (Wf)[ψ] − (baseAt Z ψ·∂)(f[ψ]) ) for all ψ, f, then W = prolF0 Z.

NOTE: (N23) `IsHorConst` does not include verticality; the total derivatives D_ν themselves satisfy it. The characterisations (`isHorConst_iff`, `isHorConst_iff_evo`, `theoremB_ab`, `theoremB_ac`, `corollaryB`) therefore assume `IsVertical` separately, and this hypothesis is needed (for V = D_ν the conclusions of `theoremB_ab` and `corollaryB` fail).

## 16. Tempered derivations

- `IsTempered` Z (definition), for a derivation Z of the jet algebra: there is n₀ with Z(jetOrd n) ⊆ jetOrd n for all n ≥ n₀.
- `isTempered_iff`: Z is tempered if and only if there is n₀ such that for all n ≥ n₀: Z^μ ∈ jetOrd n for all μ, and Z^A_σ ∈ jetOrd n for all A and all |σ| ≤ n.
- `IsTempered.br`: Z, W tempered ⇒ [Z,W] tempered.
- `IsTempered.flow_mem`: if Z is tempered, there is n₀ such that for all n ≥ n₀, f ∈ jetOrd n and all k, coeff_k(exp(εZ)f) ∈ jetOrd n. (Any characteristic, N6.)
- `prol_isTempered`: if all ξ^μ, η^A ∈ jetOrd 0, then pr(ξ,η) is tempered.
- `Dtot_not_isTempered` (𝒪 ≠ 0, and an index A ∈ Fin N is given, so N ≥ 1): D_μ is not tempered, for every μ. (For N = 0 the statement would be false, hence the argument A.)

## 17. Formal flows on the jet algebra and on fields

**Definitions: ε-linear extension** (R, S arbitrary rings)

- `epsExt` h, for a ring homomorphism h : R → S[[ε]]: the ring homomorphism R[[ε]] → S[[ε]], Σ_m g_m ε^m ↦ Σ_m h(g_m) ε^m (the function is `epsFun` h: the coefficient of ε^m is Σ_{i+j=m} coeff_j(h(g_i))).
- `epsInv` h k: the sequence defined recursively by g_m = k_m − Σ_{j<m} coeff_{m−j}(h(g_j)). `epsEquiv` h h₀: if h : R → R[[ε]] satisfies coeff_0(h(a)) = a for all a (hypothesis h₀), epsExt h is bijective; this is the resulting ring automorphism of R[[ε]].
- `cD` T: a derivation T of R applied to all coefficients of a power series.

**Definitions: flows** (char K = 0; ξ ∈ Jet^D, η ∈ Jet^N, ψ ∈ 𝒪^N)

- `jetFlow` ξ η: the algebra homomorphism f ↦ exp(ε pr(ξ,η)) f, Jet → Jet[[ε]].
- `flowAt` ξ η ψ: the ring homomorphism f ↦ (exp(ε pr(ξ,η)) f)[ψ], Jet → 𝒪[[ε]] (substitution of ψ in every coefficient).
- `baseFlow` ξ η ψ: its restriction to 𝒪, 𝒪 → 𝒪[[ε]] (it depends on ψ if ξ depends on the fields).
- `flowField` ξ η ψ: the transformed field ψ_ε = (ψ_ε^A) ∈ 𝒪[[ε]]^N, ψ_ε^A = (epsExt baseFlow)^{-1}(flowAt(u^A_0)).
- `secE` Ψ, for Ψ ∈ 𝒪[[ε]]^N (no hypothesis on the characteristic): the ring homomorphism Jet → 𝒪[[ε]], a ↦ a, u^A_σ ↦ ∂^σΨ^A (coefficientwise); I write f[Ψ].
- `xi0` Z, `eta0` Z: the components Z^μ, Z^A of a derivation of 𝒪[u^A] regarded as elements of Jet.

**Theorems**

- `jetFlow_apply` (char K = 0): jetFlow ξ η f = `flowL` of pr(ξ,η) applied to f.
- `derivative_jetFlow` (char K = 0): d/dε(jetFlow f) = jetFlow(pr(ξ,η)f).
- `jetFlow_chain` (char K = 0): D_ν(jetFlow f) = Σ_ρ D_ν(jetFlow(x^ρ)) · jetFlow(D_ρ f), with D_ν acting coefficientwise; for all ξ, η, ν, f.
- `epsExt_flowField` (char K = 0): epsExt(baseFlow)(ψ_ε^A) = flowAt(u^A_0). `eq_flowField_iff` (char K = 0): Ψ ∈ 𝒪[[ε]]^N equals ψ_ε if and only if epsExt(baseFlow)(Ψ^A) = flowAt(u^A_0) for all A.
- `epsExt_secE_flowField` (char K = 0): epsExt(baseFlow)(f[ψ_ε]) = flowAt(f) for all f ∈ Jet; i.e. the ring homomorphism epsExt(baseFlow) maps f[ψ_ε] to (exp(ε pr(ξ,η))f)[ψ].
- `coeff_zero_flowField` (char K = 0): coeff_0(ψ_ε^A) = ψ^A.
- `baseFlow_fld` (char K = 0; Z a derivation of 𝒪[u^A]): baseFlow (xi0 Z)(eta0 Z) ψ (a) = (exp(εZ)a)(x,ψ) for a ∈ 𝒪.
- `flowField_fld_iff` (char K = 0; Z a derivation of 𝒪[u^A]): Ψ = flowField (xi0 Z)(eta0 Z) ψ if and only if epsExt(baseFlow (xi0 Z)(eta0 Z) ψ)(Ψ^A) = (exp(εZ)u^A)(x,ψ) for all A.
- `coeff_one_flowField_fld` (char K = 0; Z a derivation of 𝒪[u^A]): coeff_1(ψ_ε^A) = δ_Zψ^A (`delta`).
- `coeff_zero_secE`: if coeff_0(Ψ^A) = ψ^A for all A, then coeff_0(f[Ψ]) = f[ψ]. `coeff_one_secE`: under the same hypothesis coeff_1(f[Ψ]) = ((varF η)f)[ψ] with η^A = coeff_1(Ψ^A). (Any characteristic.)
- `jetFlow_unique` (char K = 0; `HasJets` C₀ cc): if Φ : Jet → Jet[[ε]] is any map with (Φ f)[ψ] = epsExt(baseFlow)(f[ψ_ε]) for all ψ ∈ 𝒪^N and f ∈ Jet (ψ_ε = flowField ξ η ψ), then Φ f = jetFlow ξ η f for all f.

NOTE: (N24) All flows are formal power series in ε over a field of characteristic 0; nothing is said about convergence or about finite values of the parameter. This is also why `jetFlow` and `flowField` exist for all ξ, η ∈ Jet, i.e. also for generalised and non-tempered derivations. The definition of `flowField` fixes the sign of the first-order term, δψ^A = η^A − Σ_μ ξ^μ∂_μψ^A (`coeff_one_flowField_fld`).

NOTE: (N25) `jetFlow_unique` is stronger than usual: Φ is an arbitrary function, neither linear nor multiplicative; these properties follow.

## 18. Evolution equations

All statements: char K = 0, Q ∈ Jet^N, ψ ∈ 𝒪^N, and ψ_ε = flowField 0 Q ψ (no components along ∂_μ, ξ = 0).

- `baseFlow_zero`: baseFlow 0 Q ψ (a) = a (constant series) for a ∈ 𝒪.
- `secE_evolution`: f[ψ_ε] = flowAt 0 Q ψ (f) for all f ∈ Jet.
- `derivative_secE_evolution`: d/dε(f[ψ_ε]) = (pr(0,Q)f)[ψ_ε] for all f. `derivative_secE_evolution_X`: d/dε(u^A_σ[ψ_ε]) = (D^σQ^A)[ψ_ε].
- `evolution_eq`: dψ_ε^A/dε = Q^A[ψ_ε] for all A.
- `evolution_unique`: if Ψ ∈ 𝒪[[ε]]^N satisfies coeff_0(Ψ^A) = ψ^A and dΨ^A/dε = Q^A[Ψ] for all A, then Ψ = ψ_ε. (Existence and uniqueness of the formal solution of the initial value problem ∂_εΨ = Q[Ψ].)

## 19. Forms over the jet algebra: d^h, d^v and the contact forms

**Definitions**

- `LocFin` T, for a family T = (T_j)_{j∈J} of K-linear endomorphisms of Form K B I: for every form x only finitely many T_j x are ≠ 0. `famL` T: the map x ↦ (T_j x)_j into finitely supported families. `famSum` a T: the operator x ↦ Σ_j a_j · T_j x for a locally finite T and arbitrary forms a_j.
- `JForm` K 𝒪 N D = Ω(Jet): the forms over the jet algebra with free generators dx^μ, du^A_σ. `dx` μ = dx^μ, `du` (A,σ) = du^A_σ.
- `LD` μ = 𝓛_{D_μ} and `iD` μ = i_{D_μ}: Lie derivative and contraction with respect to the total derivative D_μ.
- `dh`: d^h = Σ_μ dx^μ · 𝓛_{D_μ}. `dv`: d^v = d − d^h. `th` (A,σ): the contact form θ^A_σ, *defined* as d^v u^A_σ.

**Theorems** (x any form over the jet algebra, f ∈ Jet)

- `d_ofB_x`: d(x^μ) = dx^μ. `d_ofB_X`: d(u^A_σ) = du^A_σ. `d_dx`: d(dx^μ) = 0. `d_du`: d(du^A_σ) = 0.
- `LD_ofB`: 𝓛_{D_μ} f = D_μ f. `LD_dx`: 𝓛_{D_μ} dx^ν = 0. `LD_du`: 𝓛_{D_μ} du^A_σ = du^A_{σ+e_μ}. `LD_comm`: 𝓛_{D_μ}𝓛_{D_ν} = 𝓛_{D_ν}𝓛_{D_μ}. `LD_d`, `LD_dh`, `LD_dv`: 𝓛_{D_μ} commutes with d, d^h and d^v.
- `dh_apply`: d^h x = Σ_μ dx^μ · 𝓛_{D_μ} x. `dh_isOddDer`: d^h is an odd derivation. `dh_ofB`: d^h f = Σ_μ (D_μ f) dx^μ. `dh_dx`: d^h dx^ν = 0. `dh_du`: d^h du^A_σ = Σ_μ dx^μ du^A_{σ+e_μ}. `dh_d`: d^h d x = −d d^h x. `dh_dh`: d^h d^h x = 0.
- `dh_unique`: an odd derivation T of Ω(Jet) with T f = Σ_μ (D_μ f) dx^μ for all f ∈ Jet and T(dx) = −d(Tx) for all forms x equals d^h.
- `dv_apply`: d^v x = dx − d^h x. `d_eq_dh_add_dv`: dx = d^h x + d^v x. `dv_isOddDer`: d^v is an odd derivation. `dv_dv`: d^v d^v x = 0. `dv_dh`: d^v d^h x = −d^h d^v x. `dv_d`: d^v d x = −d d^v x. `dv_dx`: d^v dx^μ = 0.
- `dv_ofB`: d^v f = Σ_{(A,σ)} (∂f/∂u^A_σ) θ^A_σ (sum over the variables occurring in f). `dv_ofB_C`: d^v a = 0 for a ∈ 𝒪.
- `th_eq`: θ^A_σ = du^A_σ − Σ_μ u^A_{σ+e_μ} dx^μ. `du_eq`: du^A_σ = θ^A_σ + Σ_μ u^A_{σ+e_μ} dx^μ. `dv_th`: d^v θ^A_σ = 0. `dh_th`: d^h θ^A_σ = Σ_μ dx^μ θ^A_{σ+e_μ}.

## 20. Contact basis and bigrading

**Definitions**

- `cToTh`: the family dx^μ, θ^A_σ. `cFromTh`: the family dx^μ, du^A_σ + Σ_μ u^A_{σ+e_μ} dx^μ. `contactEquiv` C₀ N: the K-algebra automorphism of Ω(Jet) that is the identity on Jet and on dx^μ and sends du^A_σ ↦ θ^A_σ (its inverse sends du^A_σ ↦ du^A_σ + Σ_μ u^A_{σ+e_μ} dx^μ).
- `dxs` m = dx^{m_1}⋯dx^{m_p} for a list m of indices in Fin D; `ths` l = θ_{l_1}⋯θ_{l_q} for a list l of labels (A,σ).
- `biN` n p q = Ω^{(p,q)}_n: the K-span of all f · dxs m · ths l with f ∈ jetOrd n, m of length p, l of length q, and |σ| < n for every label (A,σ) in l.
- `bi` p q = Ω^{(p,q)} = ⋃_n Ω^{(p,q)}_n (defined as supremum). Helper: `biP` n shifts p by one, biP n 0 q = 0 and biP n (p+1) q = biN n p q.
- Helpers: `Nh` = Σ_μ dx^μ i_{D_μ} and `Nv` = Σ_{(A,σ)} θ^A_σ i_{∂/∂u^A_σ}, the operators counting horizontal and vertical degree.

**Theorems**

- `contactEquiv_ofB`, `contactEquiv_dx`, `contactEquiv_du`: the three defining values f ↦ f, dx^μ ↦ dx^μ, du^A_σ ↦ θ^A_σ. So Ω(Jet) is freely generated over Jet by dx^μ, θ^A_σ as well.
- `relDer_ext_th`: let A be a K-algebra (not necessarily commutative), L, R : Ω(Jet) → A algebra homomorphisms, and T, S : Ω(Jet) → A K-linear with T(xy) = T(x)R(y) + L(x)T(y) and the same for S. If T, S agree on Jet, on all dx^μ and on all θ^A_σ, then T = S.
- `form_induction_th`: a property of forms over the jet algebra that holds for all f ∈ Jet, all dx^μ and all θ^A_σ and is stable under products and sums holds for all forms.
- `dv_ofB_mul`: d^v(f · dxs m · ths l) = Σ_{(A,σ)} (∂f/∂u^A_σ) θ^A_σ · dxs m · ths l (sum over the variables occurring in f).
- `biN_mono`: Ω^{(p,q)}_n ⊆ Ω^{(p,q)}_{n'} for n ≤ n'. `mul_mem_biN`: Ω^{(p,q)}_n · Ω^{(p',q')}_n ⊆ Ω^{(p+p',q+q')}_n (same n). `dh_mem_biN`: d^h Ω^{(p,q)}_n ⊆ Ω^{(p+1,q)}_{n+1}. `dv_mem_biN`: d^v Ω^{(p,q)}_n ⊆ Ω^{(p,q+1)}_{n+1}. `biN_eq_bot`: Ω^{(p,q)}_n = 0 for p > D.
- `mem_bi`: x ∈ Ω^{(p,q)} if and only if x ∈ Ω^{(p,q)}_n for some n. `mul_mem_bi`: Ω^{(p,q)}·Ω^{(p',q')} ⊆ Ω^{(p+p',q+q')}. `iSup_bi`: the Ω^{(p,q)} together span Ω(Jet).
- `bi_isInternal` (char K = 0 assumed): Ω(Jet) is the internal direct sum of the K-subspaces Ω^{(p,q)}, (p,q) ∈ ℕ×ℕ.

NOTE: (N26) `contactEquiv` is only a change of generators of the exterior algebra; it does not commute with d (d du^A_σ = 0, but dθ^A_σ = d^hθ^A_σ ≠ 0 in general).

NOTE: (N27) Index convention in `biN`: the coefficients have order ≤ n but the contact forms order < n (so that θ^A_σ involves only variables of order ≤ n). Consequently `biN` 0 p q = 0 for q ≥ 1, which explains the hypotheses 1 ≤ n in `del_mem_biN` and `cur_mem_biN`.

NOTE: (N28) The hypothesis `[CharZero K]` in `bi_isInternal` seems unnecessary: by `contactEquiv` the products of the dx^μ and θ^A_σ (over finite index subsets) form a Jet-basis of Ω(Jet), and Ω^{(p,q)} is the span of those with p factors dx and q factors θ, so the sum is direct in every characteristic. (The degree-operator argument with `Nh`, `Nv` needs characteristic 0, the statement does not.)

## 21. Theorem A and the top horizontal degree

- `iD_th`: i_{D_μ} θ^A_σ = 0.
- `theoremA_jet`: d^v i_{D_μ} x = − i_{D_μ} d^v x for all μ and all forms x over the jet algebra.
- `LD_eq`: 𝓛_{D_μ} x = d^h i_{D_μ} x + i_{D_μ} d^h x (Cartan's formula with d^h instead of d).
- `dh_eq_zero_of_top`: d^h x = 0 for x ∈ Ω^{(D,q)}_n. `LD_top`: 𝓛_{D_μ} x = d^h(i_{D_μ} x) for x ∈ Ω^{(D,q)}_n and all μ.

## 22. Theorem B, vertical Lie derivatives

**Definitions** (V a derivation of the jet algebra with arbitrary components)

- `TB` V = d^h i_V + i_V d^h. `lieV` V = d^v i_V + i_V d^v.
- `duC` (A,σ): the components of the derivation ∂/∂u^A_σ. `Lv` (A,σ) = lieV(∂/∂u^A_σ).

**Theorems**

- `theoremB_ab` (V vertical): V is horizontally constant ([D_μ,V] = 0 for all μ) if and only if d^h i_V x = − i_V d^h x for all forms x.
- `theoremB_ac` (V vertical): V is horizontally constant if and only if d^h 𝓛_V x = 𝓛_V d^h x for all forms x.
- `dh_lie_sub` (every V): d^h 𝓛_V x − 𝓛_V d^h x = TB_V(dx) − d(TB_V x).
- `corollaryB` (V vertical and horizontally constant): lieV V = 𝓛_V.
- `lieV_apply`: lieV V x = d^v i_V x + i_V d^v x. `lieV_isEvenDer`: lieV V is an even derivation (every V). `lie_eq_lieV_add`: 𝓛_V x = lieV V x + TB_V x (every V).
- For V vertical: `lieV_ofB`: lieV V f = V(f). `lieV_dx`: lieV V dx^μ = 0. `lieV_th`: lieV V θ^A_σ = d^v(V^A_σ).
- `Lv_ofB`: Lv_{(A,σ)} f = ∂f/∂u^A_σ. `Lv_dx`: Lv_j dx^μ = 0. `Lv_th`: Lv_j θ_k = 0 for all labels j, k. `Lv_isEvenDer`: Lv_j is an even derivation. (So Lv_{(A,σ)} differentiates the coefficients with respect to u^A_σ in the basis dx, θ; it is not the Lie derivative with respect to ∂/∂u^A_σ.)
- `locFin_Lv`: for every form x only finitely many Lv_j x are ≠ 0. `dv_eq_famSum`: d^v = Σ_{(A,σ)} θ^A_σ · Lv_{(A,σ)} (locally finite sum). `dv_eq_sum`: d^v x = Σ_{j∈S} θ_j · Lv_j x for every finite set S containing all j with Lv_j x ≠ 0. `Lv_th_mul`: Lv_j(θ_k x) = θ_k · Lv_j x.

## 23. Substitution of fields and prolonged endomorphisms on forms; Theorem C

**Definitions**

- `secF` C₀ N ψ = ψ^* : Ω(Jet) → Ω(𝒪) = Form K 𝒪 (Fin D): the homomorphism of forms induced (`pull`) by the substitution `sec` ψ, i.e. f ↦ f[ψ], dx^μ ↦ dx^μ, du^A_σ ↦ d(∂^σψ^A).
- `prolF` C₀ N h G : Ω(Jet) → Ω(Jet): the homomorphism of forms induced by Φ = `prolMap` h G (h an automorphism of 𝒪, G ∈ Jet^N arbitrary).

**Theorems**

- `isChain_jet`: let φ : Jet → B' be an algebra homomorphism and C' a coordinate system on B'. If d'(φ(a)) = φ^*(da) for all a ∈ 𝒪, then φ satisfies the chain rule on all of Jet.
- `prolF_ofB`: prolF f = Φ(f). `prolF_dx`: prolF dx^μ = Σ_ν ∂_ν(h(x^μ)) dx^ν. `prolF_isChain`: Φ satisfies the chain rule. `prolF_d`: prolF(dx) = d(prolF x) for all forms x.
- `prolF_dh_ofB`: prolF(d^h f) = d^h(prolF f) for f ∈ Jet (special case of the next). `theoremC_dh`: prolF(d^h x) = d^h(prolF x) for all forms x. `theoremC_dv`: prolF(d^v x) = d^v(prolF x) for all forms x. (For every automorphism h and every G ∈ Jet^N.)
- `prolF_th_zero`: prolF θ^A_0 = d^v(G^A). `prolF_mem_bi`: prolF(Ω^{(p,q)}) ⊆ Ω^{(p,q)}.
- `secF_ofB`: ψ^*f = f[ψ]. `secF_dx`: ψ^*dx^μ = dx^μ. `secF_isChain`: `sec` ψ satisfies the chain rule. `secF_d`: ψ^*(dx) = d(ψ^*x).
- `secF_th`: ψ^*θ^A_σ = 0. `secF_dv`: ψ^*(d^v x) = 0. `secF_dh`: ψ^*(d^h x) = d(ψ^*x). `secF_bi_pos`: ψ^*x = 0 for x ∈ Ω^{(p,q+1)}.
- `secF_prolF`: for all forms x over the jet algebra: ψ^*(prolF x) = h^*(ψ'^*x) with ψ'^A = h^{-1}(G^A[ψ]), where h^* : Ω(𝒪) → Ω(𝒪) is the homomorphism of forms induced by h. (For every automorphism h of 𝒪, every G ∈ Jet^N and every field ψ.)
- `secF_prolF_ofB`: the special case x = f ∈ Jet: ψ^*(prolF f) = h(f[ψ']) with ψ'^A = h^{-1}(G^A[ψ]).

## 24. The operators del and cur, main identity

**Definitions**

- `LDp` r = 𝓛_D^r = Π_μ 𝓛_{D_μ}^{r_μ}. `LDn` r = (−𝓛_D)^r = (−1)^{|r|} 𝓛_D^r.
- `firstIdx` s (s ≠ 0): the smallest μ with s_μ ≠ 0. `iLD` s: 0 if s = 0, and i_{D_μ} 𝓛_D^{s−e_μ} with μ = firstIdx s if s ≠ 0.
- `delTerm` (A,σ): x ↦ θ^A_0 · (−𝓛_D)^σ x. `del`: δx = Σ_{(A,σ)} θ^A_0 · (−𝓛_D)^σ(Lv_{(A,σ)} x).
- `curTerm` (A,σ): x ↦ Σ_{p+q=σ} binom(σ,p) iLD_p(θ^A_0 · (−𝓛_D)^q x). `cur`: κx = Σ_{(A,σ)} curTerm_{(A,σ)}(Lv_{(A,σ)} x).

Both `del` and `cur` are K-linear endomorphisms of all of Ω(Jet).

**Theorems**

- `LDp_th`: 𝓛_D^r θ^A_σ = θ^A_{σ+r}. `LDp_top`: for s ≠ 0 and x ∈ Ω^{(D,q)}_n: 𝓛_D^s x = d^h(iLD_s x).
- `th_mul_by_parts`: θ^A_σ · a = Σ_{p+q=σ} binom(σ,p) 𝓛_D^p( θ^A_0 · (−𝓛_D)^q a ) for every form a.
- `del_eq_sum`, `cur_eq_sum`: the defining sums may be taken over any finite set S of labels containing all (A,σ) with Lv_{(A,σ)} x ≠ 0.
- `main_identity`: for γ ∈ Ω^{(D,q)}_n (top horizontal degree, any q): d^v γ = δγ + d^h(κγ).
- `main_identity_bi`: for γ ∈ Ω^{(D,q)}: dγ = δγ + d^h(κγ). `d_eq_dv_of_top`: dγ = d^v γ for γ ∈ Ω^{(D,q)}_n.
- `del_mem_biN` (n ≥ 1): γ ∈ Ω^{(D,q)}_n ⇒ δγ ∈ Ω^{(D,q+1)}_{2n}. `cur_mem_biN` (D = p+1, n ≥ 1): γ ∈ Ω^{(D,q)}_n ⇒ κγ ∈ Ω^{(p,q+1)}_{2n−1}.
- `del_mem_bi`: γ ∈ Ω^{(D,q)} ⇒ δγ ∈ Ω^{(D,q+1)}. `cur_mem_bi` (D = p+1): γ ∈ Ω^{(D,q)} ⇒ κγ ∈ Ω^{(p,q+1)}.

NOTE: (N29) `del` and `cur` are defined by the integration-by-parts formula on *all* forms, but they are meaningful only on Ω^{(D,q)}: for horizontal degree p < D the main identity fails (checked on γ = u_{e_0} dx^0, D = 2), and no theorem speaks about that case. Also δ∘δ ≠ 0 as an operator on forms (for D = N = 1 and Λ = ½(u_{e_0})² dx^0 in characteristic ≠ 2 one gets δδΛ = −θ_0 θ_{2e_0} dx^0 ≠ 0); only the induced map `delBar` on classes modulo d^h-exact forms squares to zero.

NOTE: (N30) `cur` is one particular choice of the form under d^h in the main identity: `iLD` peels off the *first* index of s, so for Lagrangians of order ≥ 2 and D ≥ 2 the form κΛ depends on the order of the independent variables (e.g. κ(u_{e_0+e_1} vol) = −θ_{e_1} · i_{D_0}vol). For first-order Lagrangians there is no choice (`cur_first_order`). Convention: iLD_0 = 0, whereas 𝓛_D^0 = id, hence the hypothesis s ≠ 0 in `LDp_top`.

## 25. The subspaces Ω_0^{(p,q)} and uniqueness

**Definitions**

- `bi0` p q = Ω_0^{(p,q)}: the K-span of all f · dxs m · θ^{A_1}_0⋯θ^{A_q}_0 with f ∈ Jet arbitrary, m of length p (only undifferentiated contact forms; the coefficients may have any order). Not to be confused with Ω^{(p,q)}_n for n = 0, i.e. `biN` 0 p q, of Section 20.
- `FA` A: the operator F_A x = Σ_σ (−𝓛_D)^σ( i_{∂/∂u^A_σ} x ) on Ω(Jet). Helper: `iotSub` (A,σ) μ = i_{∂/∂u^A_{σ−e_μ}} if σ_μ ≥ 1, else 0.

**Theorems**

- `bi0_le_bi`: Ω_0^{(p,q)} ⊆ Ω^{(p,q)}. `bi0_zero`: Ω_0^{(p,0)} = Ω^{(p,0)}.
- `FA_eq_sum`: the sum may be taken over any finite set of σ containing all σ with i_{∂/∂u^A_σ} x ≠ 0.
- `FA_dh`: F_A(d^h x) = 0 for every form x and every A. `FA_bi0`: F_A x = i_{∂/∂u^A_0} x for x ∈ Ω_0^{(p,q)}.
- `bi0_dh_exact_eq_zero` (q+1 ≠ 0 in K): if x ∈ Ω_0^{(p,q+1)} and x = d^h y for some form y, then x = 0.
- `lemma_unique_of_ne` (q+1 ≠ 0 in K): if γ₀, γ₀' ∈ Ω_0^{(p,q+1)} and γ₀ + d^hγ₁ = γ₀' + d^hγ₁' for some forms γ₁, γ₁', then γ₀ = γ₀'. `lemma_unique`: the same with char K = 0 instead (special case).
- `del_unique` (any characteristic): let Λ ∈ Ω^{(D,0)}. If E ∈ Ω_0^{(D,1)} and η is any form with dΛ = E + d^hη, then E = δΛ.

NOTE: (N31) The characteristic hypotheses in `bi0_dh_exact_eq_zero`, `lemma_unique_of_ne` and `lemma_unique` seem unnecessary: `FA_dh` and `FA_bi0` give i_{∂/∂u^A_0} x = 0 for all A, and for x ∈ Ω_0^{(p,q+1)} (vertical degree ≥ 1, expanded in the basis dx^I θ_0^S) this already forces x = 0 in every characteristic (tested for char 2, q+1 = 2 and 4, and char 3, q+1 = 3).

## 26. Euler–Lagrange operator and the complex modulo d^h

**Definitions**

- `vol` = dx^0 dx^1⋯dx^{D−1} ∈ Ω(Jet) (= 1 for D = 0). Helpers: `contr` m = iterated contraction with the derivations ∂/∂x^a (not D_a), a ∈ m; `gradA` A L = (∂L/∂u^A_σ)_σ as finitely supported family; `DPn` σ = (−1)^{|σ|} D^σ.
- `EL` A: the K-linear operator E_A(L) = Σ_σ (−1)^{|σ|} D^σ(∂L/∂u^A_σ) on Jet.
- `exTop` q = d^h(Ω^{(D−1,q)}) if D ≥ 1, and 0 if D = 0. `VarQ` q = Ω^{(D,q)}/d^hΩ^{(D−1,q)} (quotient K-vector space).
- `dvTop` q: d^v as a map Ω^{(D,q)} → Ω^{(D,q+1)}. `delBar` q: the map VarQ q → VarQ(q+1) induced by d^v. `prolBar` h G q: the endomorphism of VarQ q induced by `prolF` h G.

**Theorems**

- `mem_bi_top_zero`: x ∈ Ω^{(D,0)} if and only if x = L vol for some L ∈ Jet. `ofB_mul_vol_injective`: L ↦ L vol is injective.
- `EL_eq_sum`: E_A(L) = Σ_{σ∈S} (−1)^{|σ|} D^σ(∂L/∂u^A_σ) for every finite S containing all σ with ∂L/∂u^A_σ ≠ 0.
- `del_lagr`: δ(L vol) = Σ_A E_A(L) · θ^A_0 · vol (θ to the left of vol). `del_lagr_mem_bi0`: δ(L vol) ∈ Ω_0^{(D,1)}.
- `EL_Dtot`: E_A(D_μ f) = 0 for all A, μ, f.
- `dv_sub_del_mem`: d^vγ − δγ ∈ exTop(q+1) for γ ∈ Ω^{(D,q)}.
- `delBar_mk_dv`: delBar[γ] = [d^vγ]. `delBar_mk`: delBar[γ] = [δγ]. `delBar_delBar`: delBar∘delBar = 0.
- `prolBar_delBar`: prolBar(delBar x) = delBar(prolBar x) for every automorphism h, every G ∈ Jet^N, every q and x ∈ VarQ q.
- `prolF_del`: if all G^A ∈ jetOrd 0 (G depends on x and the u^A only, not on derivatives), then prolF(δΛ) = δ(prolF Λ) for all Λ ∈ Ω^{(D,0)}.

NOTE: (N32) `prolF_del` is restricted to order-0 G and to q = 0. The restriction on G is needed (it fails for D = N = 1, h = id, G = u + (u_{e_0})², L = (u_{e_0})²); for general G only the statement on classes, `prolBar_delBar`, holds. The restriction to q = 0 seems not to be needed (tested for q = 1, 2), so the statement is weaker than possible.

NOTE: (N33) Case D = 0: `exTop` and `curSpace` are defined by "p + 1 = D", hence are 0 for D = 0, and VarQ q = Ω^{(0,q)}. The theorems remain true in this degenerate case.

## 27. Example: no canonical δγ ∈ Ω_0 for vertical degree ≥ 1 (D = N = 1)

Here D = N = 1; write u_k = `uk` 𝒪 k = u_{k·e_0}, θ_k = θ_{k·e_0}, dx = dx^0.

- `Dtot_uk`: D u_k = u_{k+1}. `sec_uk`: u_k[ψ] = ∂_0(∂_0(⋯∂_0(f)⋯)) with k-fold application of ∂_0, where f is the only component of the field ψ ∈ 𝒪^1.
- `cexG` (definition): Γ = u_1 dx θ_0. `cexG_mem`: Γ ∈ Ω_0^{(1,1)}. `cexG_eq`: Γ = u_1·(dx·θ_0).
- `bi0_eq_bot`: Ω_0^{(1,2)} = 0 for D = N = 1. `dv_cexG`: d^vΓ = θ_1·(dx·θ_0). `FA_dv_cexG`: F_0(d^vΓ) = 2 θ_1 dx.
- `no_delta_in_bi0` (𝒪 ≠ 0 and 2 ≠ 0 in K): there are no γ₀ ∈ Ω_0^{(1,2)} and γ₁ ∈ Ω(Jet) with d^vΓ = γ₀ + d^hγ₁.

NOTE: (N34) Consequence for `del`: the normal form "δγ ∈ Ω_0^{(D,q+1)}" and its uniqueness hold for Lagrangians (q = 0: `del_lagr_mem_bi0`, `del_unique`) but not for q ≥ 1. For q ≥ 1 `del` γ is merely one representative of the class delBar[γ]; e.g. δΓ = dx θ_0 θ_1 ≠ 0, while Ω_0^{(1,2)} = 0.

NOTE: (N35) The hypothesis 2 ≠ 0 in `no_delta_in_bi0` belongs to the proof via F_0; the statement itself seems to be true in characteristic 2 as well (θ_1 dx θ_0 is not d^h-exact in any characteristic: look at the highest derivative occurring in γ₁).

## 28. Lagrangian forms, first variation, stationary fields

**Definitions** (L ∈ Jet, ψ, η ∈ 𝒪^N)

- `lagr` L = L · vol ∈ Ω^{(D,0)}. `vol0` = dx^0⋯dx^{D−1} ∈ Ω(𝒪).
- `IsSol` L ψ: E_A(L)[ψ] = 0 for all A (Euler–Lagrange equations).
- `IsStatA` L ψ: for every η ∈ 𝒪^N, ψ^*( 𝓛_{varF η}(L vol) ) = − d( ψ^*( i_{varF η} κ(L vol) ) ), with κ = `cur` and varF η = (0, ∂^ση^A).
- `testD` σ φ = (−1)^{|σ|} φ∘∂^σ for a K-linear functional φ on 𝒪 (the σ-th derivative of the functional φ).
- `varS` L ψ φ = Σ_{(A,σ)} (−1)^{|σ|} φ_A( ∂^σ( (∂L/∂u^A_σ)[ψ] ) ) ∈ K for φ = (φ_A), φ_A ∈ Hom_K(𝒪,K) (sum over the variables occurring in L).
- `IsStatB` L ψ: varS L ψ φ = 0 for *all* N-tuples φ of K-linear functionals on 𝒪.

**Theorems**

- `lagr_mem_bi`: L vol ∈ Ω^{(D,0)}. `secF_vol`: ψ^* vol = vol0. `secF_lagr`: ψ^*(L vol) = L[ψ] vol0. `ofB_mul_vol0_injective`: a ↦ a·vol0 is injective on 𝒪.
- `iot_lagr_of_vertical` (V vertical): i_V(L vol) = 0. `iot_del_lagr` (V vertical): i_V(δ(L vol)) = (Σ_A V^A_0 E_A(L)) vol.
- `first_variation`: for Q ∈ Jet^N and Λ ∈ Ω^{(D,0)}: 𝓛_{evo Q}Λ = i_{evo Q}(δΛ) − d^h( i_{evo Q}(κΛ) ).
- `lie_lagr` (V vertical and horizontally constant): 𝓛_V(L vol) = V(L) vol.
- `first_variation_sec`: ψ^*(𝓛_{varF η}(L vol)) = (Σ_A η^A E_A(L)[ψ]) vol0 − d( ψ^*(i_{varF η}κ(L vol)) ) for all L, ψ, η.
- `testD_apply`: (testD σ φ)(g) = (−1)^{|σ|}φ(∂^σ g). `testD_single`: (testD e_μ φ)(g) + φ(∂_μ g) = 0. `testD_add_single`: testD(σ+e_μ)φ = testD e_μ(testD σ φ).
- `varS_eq`: varS L ψ φ = Σ_A φ_A( E_A(L)[ψ] ).
- `euler_lagrange_A`: IsStatA L ψ ⇔ IsSol L ψ. `euler_lagrange_B`: IsStatB L ψ ⇔ IsSol L ψ. `isStatA_iff_isStatB`: IsStatA L ψ ⇔ IsStatB L ψ. (Any characteristic, any 𝒪.)
- `isSol_add_div`: for Γ ∈ Jet^D: ψ solves the equations of L + Σ_μ D_μΓ^μ if and only if it solves those of L.
- `forall_isSol_iff` (K infinite; `HasJets` C₀ cc): every ψ ∈ 𝒪^N solves the equations of L if and only if E_A(L) = 0 for all A.
- `poly_pd_surjective` (char K = 0): ∂_μ : K[x] → K[x] is surjective. `pow_pd_surjective` (char K = 0): ∂_μ : K[[x]] → K[[x]] is surjective.
- `top_form_exact`: if ∂_μ : 𝒪 → 𝒪 is surjective for one μ ∈ Fin D (so D ≥ 1), then every D-form x ∈ Ω(𝒪) is exact: x = dy for some (D−1)-form y over 𝒪. (The hypothesis is essential: over K[x] in characteristic p the 1-form x^{p−1}dx is not exact.)
- `no_integral`: if ∂_μ : 𝒪 → 𝒪 is surjective for one μ, then every K-linear functional φ on 𝒪 with φ(∂_μ g) = 0 for all g is 0. (In this statement and in `top_form_exact` the hypothesis can hold in characteristic p only for 𝒪 = 0, because there ∂_μ^p = 0; cf. N20.)

NOTE: (N36) `IsStatA` does not say "the variation of the action vanishes" and also not "the variation is exact for every η". It says that the variation equals one *specific* exact form, the one built from `cur`. So `euler_lagrange_A` is `first_variation_sec` plus "take η = unit vectors". The specific form is essential: by `top_form_exact` every D-form over 𝒪 is exact as soon as one ∂_μ is surjective, in particular for 𝒪 = K[x] or K[[x]] with D ≥ 1 in characteristic 0 (`poly_pd_surjective`, `pow_pd_surjective`); there the weaker reading "exact for every η" would hold for all ψ.

NOTE: (N37) `IsStatB` contains no integral either. `varS` is *defined* as the already integrated-by-parts expression (via `testD`), with φ_A in the role of an integral against η^A, and φ runs over the full algebraic dual of 𝒪, so stationarity against all φ is immediately equivalent to E_A(L)[ψ] = 0. `no_integral` explains why: for 𝒪 = K[x], K[[x]] with D ≥ 1 in characteristic 0 there is no nonzero functional that annihilates all derivatives.

## 29. First-order Lagrangians, quadratic example

**Definitions**: `volp` μ = i_{D_μ} vol. `idxLeOne` D = {0} ∪ {e_μ} ⊂ ℕ^D (helper). `quadL` g m = ½ Σ_{μ,ν} g^{μν} u_{e_μ} u_{e_ν} − ½ m u_0 u_0 for N = 1, a matrix g over K and m ∈ K (m is the coefficient itself, not its square).

- `volp_eq`: volp_μ = (−1)^μ dx^0⋯(omit dx^μ)⋯dx^{D−1}, with μ counted from 0.
- `EL_first_order` (L ∈ jetOrd 1): E_A(L) = ∂L/∂u^A_0 − Σ_μ D_μ(∂L/∂u^A_{e_μ}).
- `cur_first_order` (L ∈ jetOrd 1): κ(L vol) = − Σ_{A,μ} θ^A_0 · (∂L/∂u^A_{e_μ}) volp_μ.
- `iot_cur_first_order` (L ∈ jetOrd 1, Q ∈ Jet^N): i_{evo Q}κ(L vol) = Σ_μ ( − Σ_A Q^A ∂L/∂u^A_{e_μ} ) volp_μ.
- `quadL_mem`: quadL g m ∈ jetOrd 1.
- `EL_quadL` (2 ≠ 0 in K, g symmetric): E(quadL g m) = − Σ_{μ,ν} g^{μν} u_{e_μ+e_ν} − m u_0.

NOTE: (N38) In characteristic 2 the factor 2^{-1} is 0 in Lean, so `quadL` = 0; the hypothesis 2 ≠ 0 in `EL_quadL` is therefore necessary (checked: the formula fails in characteristic 2).

## 30. Invariance of Lagrangian forms

**Definitions** (ξ ∈ 𝒪^D depends only on x; η ∈ Jet^N arbitrary; Λ ∈ Ω(Jet))

- `prolZ` ξ η = pr(ξ,η). `charZ` ξ η = Q with Q^A = η^A − Σ_μ ξ^μ u^A_{e_μ}.
- `IsInvariant` ξ η Λ: 𝓛_{pr(ξ,η)} Λ = 0.
- `incF`: the homomorphism Ω(𝒪) → Ω(Jet) induced by the inclusion 𝒪 ⊂ Jet. `ofBR`: 𝒪 → Ω(𝒪) as ring homomorphism (helpers).
- `baseFlowF` ξ (char K = 0): the ring endomorphism Σ_m ω_m ε^m ↦ Σ_m exp(ε𝓛_ξ)(ω_m) ε^m of Ω(𝒪)[[ε]], i.e. the formal flow of ξ on forms, extended ε-linearly.
- `actE` L Ψ = L[Ψ] · vol0 ∈ Ω(𝒪)[[ε]] for Ψ ∈ 𝒪[[ε]]^N.
- `IsActionInvariant` ξ η L (char K = 0): for every ψ ∈ 𝒪^N, with ψ_ε = flowField ξ η ψ, baseFlowF ξ( L[ψ_ε] vol0 ) = L[ψ] vol0 (constant series; the right side is ψ^*(L vol)).

**Theorems**

- `isInvariant_iff_flow`: 𝓛_ZΛ = 0 ⇔ exp(ε𝓛_Z)Λ = Λ, for Z = pr(ξ,η) and every form Λ over the jet algebra. (Any characteristic, N6.)
- `baseFlowF_actE` (char K = 0): baseFlowF ξ( L[ψ_ε] vol0 ) = ψ^*( exp(ε𝓛_{pr(ξ,η)})(L vol) ) coefficientwise, for all ξ, η, L, ψ.
- `isActionInvariant_iff` (char K = 0; `HasJets` C₀ cc): IsActionInvariant ξ η L ⇔ IsInvariant ξ η (L vol).
- `isInvariant_iff_fields` (K infinite; `HasJets` C₀ cc; Λ ∈ Ω^{(D,0)}): IsInvariant ξ η Λ ⇔ ψ^*(𝓛_{pr(ξ,η)}Λ) = 0 for all ψ ∈ 𝒪^N.
- `isInvariant_iff_flow_fields` (char K = 0; `HasJets` C₀ cc; Λ ∈ Ω^{(D,0)}): IsInvariant ξ η Λ ⇔ for all ψ ∈ 𝒪^N and all n, ψ^*(coeff_n(exp(ε𝓛_{pr(ξ,η)})Λ)) = coeff_n of the constant series ψ^*Λ.
- `lie_hor`: if Z is a derivation of the jet algebra with Z^μ = ξ^μ ∈ 𝒪, then 𝓛_{hor Z}x = d^h(i_{hor Z}x) + i_{hor Z}(d^h x) for all forms x.
- `prolZ_eq`: pr(ξ,η) = hor(pr(ξ,η)) + evo(Q), Q = charZ ξ η.
- `lie_prolZ` (Λ ∈ Ω^{(D,0)}): 𝓛_{pr(ξ,η)}Λ = 𝓛_{evo Q}Λ + d^h( i_{hor pr(ξ,η)}Λ ).
- `isInvariant_iff` (Λ ∈ Ω^{(D,0)}): IsInvariant ξ η Λ ⇔ 𝓛_{evo Q}Λ = − d^h( i_{hor pr(ξ,η)}Λ ).
- `lie_br_eq_zero`: if 𝓛_ZΛ = 0 and 𝓛_WΛ = 0, then 𝓛_{[Z,W]}Λ = 0 (Z, W any derivations of the jet algebra, Λ any form).

NOTE: (N39) `IsActionInvariant` is not invariance of an action integral. It is invariance of the Lagrangian D-form after substitution of every field ψ, as an identity of forms over 𝒪 in every order of ε, without an integral and without a divergence term. The name suggests a weaker property than the one defined.

NOTE: (N40) `IsInvariant` is strict invariance (no divergence term), and ξ may depend only on x. Divergence symmetries and field-dependent ξ enter only through the evolutionary formulation `IsSymPair` (Section 31). For Λ outside Ω^{(D,0)} the definition makes sense, but the theorems that link it to fields and currents assume Λ ∈ Ω^{(D,0)}.

## 31. Noether currents

**Definitions**

- `curSpace` = Ω^{(D−1,0)} for D ≥ 1, and 0 for D = 0. Helper: `biQ` p shifts q by one, biQ p 0 = 0 and biQ p (q+1) = Ω^{(p,q)}.
- `IsSymPair` Λ Q γ, for Λ, γ ∈ Ω(Jet) and Q ∈ Jet^N: γ ∈ curSpace and 𝓛_{evo Q}Λ = d^hγ (a symmetry up to a divergence).
- `noether` Λ Q γ = i_{evo Q}(κΛ) + γ.
- `brQ` Q Q' = (evo Q)(Q'^A) − (evo Q')(Q^A), A ∈ Fin N.

**Theorems** (Q = charZ ξ η where ξ, η occur)

- `mem_curSpace` (p + 1 = D): x ∈ curSpace ⇔ x ∈ Ω^{(p,0)}.
- `IsInvariant.isSymPair` (Λ ∈ Ω^{(D,0)}): if IsInvariant ξ η Λ, then (Q, γ) with γ = −i_{hor pr(ξ,η)}Λ is a symmetry pair of Λ.
- `dh_noether` (Λ ∈ Ω^{(D,0)}): if (Q,γ) is a symmetry pair of Λ, then d^h(noether Λ Q γ) = i_{evo Q}(δΛ).
- `noether_conserved`: if (Q,γ) is a symmetry pair of L vol and ψ solves the Euler–Lagrange equations of L, then d( ψ^*(noether (L vol) Q γ) ) = 0.
- `noether_theorem`: let ξ ∈ 𝒪^D, η ∈ Jet^N, 𝓛_{pr(ξ,η)}(L vol) = 0 and ψ a solution (`IsSol` L ψ). Then d( ψ^*( i_{evo Q}κ(L vol) − i_{hor pr(ξ,η)}(L vol) ) ) = 0. (Any characteristic, any 𝒪, any order of L.)
- `lie_evo_mem_bi`: 𝓛_{evo Q}(Ω^{(p,q)}) ⊆ Ω^{(p,q)}. `lie_evo_mem_curSpace`: 𝓛_{evo Q}(curSpace) ⊆ curSpace.
- `IsSymPair.bracket`: if (Q,γ) and (Q',γ') are symmetry pairs of Λ, then so is (brQ Q Q', 𝓛_{evo Q}γ' − 𝓛_{evo Q'}γ).
- `dh_current`: for Γ ∈ Jet^D: d^h(Σ_μ Γ^μ volp_μ) = (Σ_μ D_μΓ^μ) vol.
- `exists_current`: every x ∈ curSpace has the form Σ_μ Γ^μ volp_μ with Γ ∈ Jet^D (only existence is stated). `iot_cur_mem_curSpace`: i_{evo Q}κ(L vol) ∈ curSpace for all L, Q.
- `symmetry_coord`: let L ∈ Jet, Q ∈ Jet^N, Γ, B ∈ Jet^D with i_{evo Q}κ(L vol) = Σ_μ B^μ volp_μ. Then 𝓛_{evo Q}(L vol) = d^h(Σ_μ Γ^μ volp_μ) if and only if Σ_A Q^A E_A(L) = Σ_μ D_μ(Γ^μ + B^μ).

NOTE: (N41) Sign of the current: for L of first order the current in `noether_theorem` is Σ_μ ( −Σ_A Q^A ∂L/∂u^A_{e_μ} − ξ^μ L ) volp_μ, i.e. minus the usual textbook current; likewise `noether` = i_{evo Q}κΛ + γ with 𝓛_{evo Q}Λ = +d^hγ. The sign comes from the main identity dΛ = δΛ + d^h(κΛ) together with i_{evo Q} d^h = −d^h i_{evo Q}: the exact part of the first variation is d^h(−i_{evo Q}κΛ) (`first_variation`), and the usual current is built from −i_{evo Q}κΛ. For translations the current of `noether_theorem` gives the energy with the usual sign (`energy_momentum`, `osc_current`).

NOTE: (N42) "Conserved" means: substitution of a solution turns the current into a closed (D−1)-form over 𝒪. No charge or integral is defined. For D = 1 "closed" says that ∂_0 of the current vanishes; that the current is then a constant in K requires a further condition on 𝒪, for example `HasJets` (`const_of_pd_eq_zero`), and is stated only for the oscillator (`osc_energy_const`). The converse direction of Noether's theorem is not claimed; `symmetry_coord` is the equivalence that is proved.

## 32. Translations and energy–momentum

Here ∂_μ L for L ∈ Jet means the derivative of the coefficients of L (`coeffDer` ∂_μ), i.e. with respect to the explicit dependence on x^μ, not D_μ L.

- `prolZ_const`: if ∂_νξ^μ = 0 for all μ, ν, then all components pr(ξ,0)^A_σ vanish.
- `translation_invariant_of_sum`: if ∂_νξ^μ = 0 for all μ, ν and Σ_μ ξ^μ ∂_μ L = 0, then IsInvariant ξ 0 (L vol). (Only this implication is stated. For such ξ one has 𝓛_{pr(ξ,0)}(L vol) = (Σ_μ ξ^μ ∂_μ L) vol, so the converse is true as well.)
- `translation_invariant`: the special case in which ∂_νξ^μ = 0 for all μ, ν and ∂_μ L = 0 for *all* μ: then IsInvariant ξ 0 (L vol).
- `energy_momentum` (L ∈ jetOrd 1; ξ ∈ 𝒪^D *arbitrary*): i_{evo Q}κ(L vol) − i_{hor pr(ξ,0)}(L vol) = Σ_μ ( Σ_ν ξ^ν T_ν^μ ) volp_μ with Q = charZ ξ 0 and T_ν^μ = Σ_A u^A_{e_ν} ∂L/∂u^A_{e_μ} − δ_ν^μ L.

NOTE: (N43) `energy_momentum` is only the coordinate formula for the Noether current of ξ, an algebraic identity for every ξ ∈ 𝒪^D and every first-order L. It contains no invariance hypothesis and no conservation statement; conservation follows only in combination with `translation_invariant_of_sum` (or its special case `translation_invariant`) and `noether_theorem`.

## 33. The harmonic oscillator (D = N = 1)

Here ψ ∈ 𝒪^1 is identified with its only component, ' = ∂_0, and u_k = `uk` 𝒪 k as in Section 27, so u_k[ψ] = ψ^{(k)} (`sec_uk`).

- `oscL` = u_1² − u_0² (definition, without the factor ½). `oscS` a b (helper): the sequence s_0 = a, s_1 = b, s_{n+2} = −s_n/((n+1)(n+2)) in K. `oscL_mem`: oscL ∈ jetOrd 1 (𝒪 any commutative ring).
- `osc_EL`: E(oscL) = −2(u_2 + u_0).
- `osc_isSol_iff` (2 ≠ 0 in K): ψ solves the Euler–Lagrange equation of oscL if and only if ψ'' + ψ = 0. (The hypothesis is needed: in characteristic 2 every ψ is a solution.)
- `osc_current`: for ξ = 1, η = 0: i_{evo Q}κ(oscL vol) − i_{hor pr(1,0)}(oscL vol) = u_1² + u_0². (Any characteristic.)
- `osc_energy_pd` (any characteristic): if ψ'' + ψ = 0, then (ψ'² + ψ²)' = 0 in 𝒪.
- `osc_energy` (any characteristic): if ψ'' + ψ = 0, then d(ψ'² + ψ²) = 0 in Ω(𝒪) (written as d(ψ^*(u_1² + u_0²)) = 0).
- `osc_energy_const` (`HasJets` C₀ cc): if ψ'' + ψ = 0, then ψ'² + ψ² = cc(ψ')² + cc(ψ)²; so the energy is this constant in K.
- `osc_solution_exists` (char K = 0): for all a, b ∈ K there is ψ ∈ K[[x]] solving the Euler–Lagrange equation of oscL with constant term a and x-coefficient b. (Existence only; uniqueness is not stated.)

## Summary of notes

**Verdict.** I found no statement among the 615 that looks false. No theorem looks vacuous in the intended setting (characteristic 0, 𝒪 = K[x] or K[[x]]): the hypotheses are satisfiable there, and the main formulas passed random tests. Restricted vacuity: the eight theorems that assume `HasJets` but not `[CharZero K]` have no instance in characteristic p with D ≥ 1 (N20). Not assessable: the statements that use predicates or maps of other developments whose definitions were not available (N1). The verdict rests on reading types and definition bodies, on hand arguments and on random tests in small cases; I did not check proofs and did not run Lean.

**A. Definitions that mean something more special than their names suggest, and limits of scope**

1. (N36) `IsStatA` says that the first variation of L vol at ψ equals the *specific* exact form built from `cur`, for every η. It is neither "δS = 0" nor "exact for every η" (by `top_form_exact` the latter holds for all ψ if one ∂_μ is surjective, e.g. for 𝒪 = K[x] or K[[x]], D ≥ 1, char 0). So `euler_lagrange_A` is close to a restatement of `first_variation_sec`.
2. (N37) `IsStatB` contains no integral either: `varS` is defined as the already integrated-by-parts expression, and the test objects are all K-linear functionals on 𝒪. `euler_lagrange_B` then follows from `varS_eq` at once.
3. (N39) `IsActionInvariant` is strict invariance of the Lagrangian D-form for every field, in every order of ε; there is no action integral and no divergence term. The name suggests something weaker.
4. (N40) `IsInvariant` is strict (no divergence term) and its ξ depends only on x; divergence symmetries and field-dependent ξ are covered only through `IsSymPair`.
5. (N11) The dependence on the field variables and their derivatives is polynomial; non-polynomial Lagrangians and transformations are not covered.
6. (N20) `HasJets` forces characteristic 0 if D ≥ 1. Hence `sec_separates`, `sec_ext`, `prolMap_unique_of_fields`, `prolF0_unique_of_fields`, `forall_isSol_iff`, `isInvariant_iff_fields`, `const_of_pd_eq_zero`, `osc_energy_const` have no instance in characteristic p with D ≥ 1, and "K infinite" is automatic for D ≥ 1.
7. (N42) "Conserved" means that a (D−1)-form over 𝒪 is closed; no charge or integral, and no converse of Noether's theorem (the equivalence proved is `symmetry_coord`). That a current is a constant in K is stated only for the oscillator (`osc_energy_const`).
8. (N22) Finite transformations (`prolMap`, `prolF`): the part acting on 𝒪 must be an automorphism of 𝒪 independent of the fields; the images G^A of the field variables are arbitrary (may contain derivatives, need not be invertible).
9. (N24) All flows are formal power series in ε over characteristic 0, without convergence; therefore they exist for all ξ, η.
10. (N3) `Coord` is a weak condition (it admits the zero ring, K[x]/(x^p) in characteristic p, any B without derivations for I = ∅), and its uniqueness axiom concerns only derivations B → B.
11. (N18) The structure `NPubl.N37.Coord` in `dd_eq_dPow` and `Osum_symm_eq` is a different, more restrictive notion than `Coord`: the algebra must be generated by the coordinates, so K[[x]] is not covered.

**B. Statements weaker than, or different from, what the name suggests**

12. (N34) "δγ ∈ Ω_0" and its uniqueness hold only for vertical degree q = 0; for q ≥ 1 `del` γ is just one representative of its class modulo d^h-exact forms.
13. (N29) `del` and `cur` are defined on all forms but are meaningful only in horizontal degree D (the main identity fails for p < D). On forms δ∘δ ≠ 0; only `delBar` squares to zero.
14. (N30) `cur` depends on the order of the independent variables for Lagrangians of order ≥ 2 with D ≥ 2 (it always peels off the first index); convention iLD_0 = 0.
15. (N43) `energy_momentum` is an algebraic identity for arbitrary ξ ∈ 𝒪^D; it contains no invariance hypothesis and no conservation statement.
16. (N32) `prolF_del` is stated only for Lagrangian forms and order-0 G. The condition on G is necessary, the restriction to q = 0 seemingly not.
17. (N16) `variation_exists_vert` provides a formal family of 𝒪-algebra homomorphisms, not a vertical derivation or a one-parameter group.
18. (N15) `variation_of_vert` does not assume Y vertical; for non-vertical Y its first-order term is not the variation `delta`.
19. (N8) `cartan_grComm` only restates the definition of the Lie derivative.
20. (N10) `IsOne` means "odd with square zero", not "is a 1-form".

**C. Hypotheses that seem unnecessary (the statement appears to stay true without them)**

21. (N31) The characteristic conditions in `bi0_dh_exact_eq_zero`, `lemma_unique_of_ne` and `lemma_unique`.
22. (N28) `[CharZero K]` in `bi_isInternal`.
23. (N35) `[NeZero 2]` in `no_delta_in_bi0`.
24. (N21) The half `interp` of `HasJets` in `const_of_pd_eq_zero` and `osc_energy_const`.

**D. Signs, orders and index conventions to compare with the source text**

25. (N41) The current in `noether_theorem` and `noether` is minus the usual textbook current: −Σ_A Q^A ∂L/∂u^A_{e_μ} − ξ^μL in first order.
26. (N13) `nabLift`, `curv`: the convention is ∇ = ∂ − Γ, with curv = ∂_ρΓ_σ − ∂_σΓ_ρ − [Γ_ρ,Γ_σ].
27. (N19) Jet variables are labelled by multi-indices σ ∈ ℕ^D, without factorials; no symmetry factors occur in D_μ or E_A.
28. (N27) `biN` n p q: coefficients of order ≤ n, contact forms of order < n; hence `biN` 0 p q = 0 for q ≥ 1.
29. (N14) Order of composition: `transf_transf` gives h₁∘h₂ on 𝒪, `fldMap_comp`, `tanMap_comp`, `prolMap_comp` give h'∘h.
30. (N4) `linPart`: rows are source variables, so composition is reversed.
31. (N23) `IsHorConst` does not include verticality (the D_ν satisfy it); verticality is a separate and necessary hypothesis in Theorem B and its corollary.
32. (N26) `contactEquiv` is a change of generators only and does not commute with d.
33. (N9) `pull` exists for every algebra homomorphism but commutes with d only under `IsChain`.

**E. Stronger than one may expect, but true**

34. (N12) `fldHom_isVertCons_pow`: over 𝒪 = K[[x]] every algebra endomorphism of 𝒪[u^A] maps 𝒪 into itself (false over K[x]).
35. (N5) No continuity assumption is needed for algebra homomorphisms between formal power series rings.
36. (N25) `jetFlow_unique` holds for arbitrary functions Φ, without linearity.

**F. Junk values and degenerate cases (all harmless)**

37. (N6) In characteristic p `flowL` is the truncated exponential; the theorems about it without `[CharZero K]` are true but concern this truncated series.
38. (N38) In characteristic 2 `quadL` = 0, so 2 ≠ 0 is necessary in `EL_quadL`.
39. (N7) In characteristic 2 the parity conditions are empty, and `dy_mul_dy`, `iot_anticomm` do not express that squares vanish.
40. (N33) For D = 0 `exTop` and `curSpace` are 0.
41. (N17) Truncated subtraction in `card_symIdx_eq_choose`, `symEquiv_erase`, `dPow_mpow`: the degenerate cases are correct.

**G. Not visible in the types and definition bodies that were available**

42. (N1) The identification `asMv` and the predicates `IsGradedCommAlg`, `IsDiffZ` belong to other developments: `powDer_eq_pd`, `asMv_derPow`, `form_isGradedCommAlg`, `d_isDiffZ`, `iot_isDiffZ`, `lie_isDiffZ` are translated only modulo the meaning of these words.
43. (N2) Hidden types of numerals: `[NeZero 2]` and `↑(q + 1) ≠ 0` are read as conditions in K; the coefficient ring in `genFun_symIdx` is not shown.
