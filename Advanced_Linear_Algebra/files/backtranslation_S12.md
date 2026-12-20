# Independent back-translation of the S12 Lean declarations

Source used: only `/home/claude/blueprint/S12_for_backtranslation.txt`, plus the Mathlib source tree
(to read `PiTensorProduct.reindex`, `TensorPower.mulEquiv`, `DirectSum.lmap`, `DirectSum.GAlgebra`,
`RingQuot`, `Basis.mk`, `Basis.dualBasis`, `PiTensorProduct.dualDistrib`, `isEmptyEquiv`,
`subsingletonEquiv`, `Algebra.TensorProduct.{includeLeft, includeRight, lid, rid}`, `GradedAlgebra`).

Conventions used in every item below:

* $K$ is a field (`Field K`). "$V$ is a $K$-vector space" stands for `[AddCommGroup V] [Module K V]`.
  No finiteness and no characteristic assumption is made unless it is stated in the item.
* $V^{\otimes n}$ = `⨂[K]^n V`, the $n$-fold tensor power; its tensor factors are indexed by
  $\{0,1,\dots,n-1\}$ (`Fin n`). For $v:\{0,\dots,n-1\}\to V$, `tprod K v` $=v_0\otimes v_1\otimes\cdots\otimes v_{n-1}$.
  $V^{\otimes 0}$ is one-dimensional, spanned by the empty tensor product.
* $S_n$ = `Equiv.Perm (Fin n)`, the permutations of $\{0,\dots,n-1\}$; product $\sigma\tau=\sigma\circ\tau$ (Mathlib convention).
* `Module.End K W` $=\mathrm{End}_K(W)$, the $K$-linear maps $W\to W$; its multiplication is composition.
* Lean defines $0^{-1}:=0$. Hence the scalar $(n!)^{-1}$ (computed in $K$) is the usual inverse when $n!\neq0$ in $K$,
  and is $0$ when $\operatorname{char}K=p$ with $p\le n$.
* `List.prod (List.ofFn f)` for $f:\{0,\dots,k-1\}\to R$ is the ordered product $f(0)\,f(1)\cdots f(k-1)$ (the empty product is $1$).
* `DirectSum.of A n x`, written $\mathrm{of}_n(x)$, is the element of the external direct sum $\bigoplus_{m}A_m$ that equals $x$ in degree $n$ and $0$ in all other degrees.
* "$a\cdot b$" for $a\in V^{\otimes n}$, $b\in V^{\otimes m}$ means `TensorPower.mulEquiv (a ⊗ₜ b)` $\in V^{\otimes(n+m)}$, the concatenation:
  $(v_0\otimes\cdots\otimes v_{n-1})\cdot(w_0\otimes\cdots\otimes w_{m-1})=v_0\otimes\cdots\otimes v_{n-1}\otimes w_0\otimes\cdots\otimes w_{m-1}$.
* `#check` does not display the type of a variable bound by `∃` / `∃!`. Where this matters it is said explicitly.

---

- **`permAct`** — *definition.*
  Data: a field $K$, a $K$-vector space $V$, $n\in\mathbb N$, $\sigma\in S_n$.
  Value: the $K$-linear endomorphism $\mathrm{permAct}(\sigma)$ of $V^{\otimes n}$ given by Mathlib's `PiTensorProduct.reindex` along $\sigma^{-1}$.
  Since Mathlib's `reindex_tprod` says `reindex e (tprod f) = tprod (i ↦ f (e⁻¹ i))`, on pure tensors
  $$\mathrm{permAct}(\sigma)(v_0\otimes\cdots\otimes v_{n-1})=v_{\sigma(0)}\otimes v_{\sigma(1)}\otimes\cdots\otimes v_{\sigma(n-1)} .$$
  (It is bijective, but it is packaged as an element of $\mathrm{End}_K(V^{\otimes n})$.)
  Consequence of this convention: $\mathrm{permAct}(\sigma)\circ\mathrm{permAct}(\tau)=\mathrm{permAct}(\tau\sigma)$, i.e. $\sigma\mapsto\mathrm{permAct}(\sigma)$ is an anti-homomorphism (a right action). The usual left action $\sigma\cdot(v_0\otimes\cdots)=v_{\sigma^{-1}(0)}\otimes\cdots$ is $\mathrm{permAct}(\sigma^{-1})$.
  NOTE: permAct is a right action (anti-homomorphism $S_n\to\mathrm{End}$), $v_0\otimes\cdots\otimes v_{n-1}\mapsto v_{\sigma(0)}\otimes\cdots\otimes v_{\sigma(n-1)}$. This is harmless for `Ps`/`Pa` (sums over all of $S_n$, and $\chi(\sigma^{-1})=\chi(\sigma)$), but must match the convention of the informal text.

- **`sgnK`** — *definition.*
  For a field $K$, $n\in\mathbb N$ and $\sigma\in S_n$: $\mathrm{sgnK}(\sigma)\in K$ is the sign $\operatorname{sgn}(\sigma)\in\{1,-1\}\subset\mathbb Z$ mapped into $K$. (In characteristic $2$ it is always $1$.)

- **`Ps`** — *definition.*
  For $K$, $V$, $n$: the $K$-linear endomorphism of $V^{\otimes n}$
  $$P^s_n:=(n!)^{-1}\sum_{\sigma\in S_n}\mathrm{permAct}(\sigma),\qquad P^s_n(v_0\otimes\cdots\otimes v_{n-1})=\frac1{n!}\sum_{\sigma\in S_n}v_{\sigma(0)}\otimes\cdots\otimes v_{\sigma(n-1)} .$$
  NOTE: no characteristic assumption; if $\operatorname{char}K=p>0$ and $n\ge p$, then $(n!)^{-1}=0$ in Lean and $P^s_n=0$ (not a symmetrizer).

- **`Pa`** — *definition.*
  For $K$, $V$, $n$: the $K$-linear endomorphism of $V^{\otimes n}$
  $$P^a_n:=(n!)^{-1}\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\,\mathrm{permAct}(\sigma),\qquad P^a_n(v_0\otimes\cdots\otimes v_{n-1})=\frac1{n!}\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\,v_{\sigma(0)}\otimes\cdots\otimes v_{\sigma(n-1)} .$$
  NOTE: same as for `Ps`: $P^a_n=0$ when $\operatorname{char}K=p\le n$; in characteristic 2, $P^a_n=P^s_n$.

- **`TV`** — *definition (a type).*
  $\mathrm{TV}(K,V):=\bigoplus_{n\in\mathbb N}V^{\otimes n}$, the external direct sum of $K$-modules.
  Through Mathlib's instances `TensorPower.gsemiring` / `TensorPower.galgebra` this type carries an associative unital $K$-algebra structure in which the product of homogeneous elements is the concatenation $x\cdot y$ ($x\in V^{\otimes n}$, $y\in V^{\otimes m}$, $x\cdot y\in V^{\otimes(n+m)}$) and the unit is the empty tensor in degree $0$; i.e. $\mathrm{TV}(K,V)$ is a model of the tensor algebra $T(V)$. This is the product used in `IsSymmetrizer.Ptot_prod`.

- **`Ptot`** — *definition.*
  For any family $P=(P_n)_{n\in\mathbb N}$ with $P_n\in\mathrm{End}_K(V^{\otimes n})$ (no conditions), $\mathrm{Ptot}(P):\mathrm{TV}(K,V)\to\mathrm{TV}(K,V)$ is the $K$-linear map acting degreewise, $(x_n)_{n}\mapsto(P_n x_n)_{n}$ (`DirectSum.lmap`), i.e. $\mathrm{Ptot}(P)=\bigoplus_n P_n$.

- **`SymPow`** — *definition.*
  $\mathrm{SymPow}(K,V,n):=\operatorname{im}(P^s_n)$, a $K$-linear subspace of $V^{\otimes n}$.
  NOTE: defined for every field; for $\operatorname{char}K=p\le n$ it is $\{0\}$.

- **`AltPow`** — *definition.*
  $\mathrm{AltPow}(K,V,n):=\operatorname{im}(P^a_n)$, a $K$-linear subspace of $V^{\otimes n}$.
  NOTE: defined for every field; for $\operatorname{char}K=p\le n$ it is $\{0\}$.

- **`SymPowAll`** — *definition (a type).*
  $\mathrm{SymPowAll}(K,V):=\bigoplus_{n\in\mathbb N}\mathrm{SymPow}(K,V,n)$, the external direct sum of the subspaces $\mathrm{SymPow}(K,V,n)$ (as $K$-modules). Its ring and $K$-algebra structures come from `instGCommRingSymPow` and `instGAlgebraSymPow` (only for $\operatorname{char}K=0$).

- **`AltPowAll`** — *definition (a type).*
  $\mathrm{AltPowAll}(K,V):=\bigoplus_{n\in\mathbb N}\mathrm{AltPow}(K,V,n)$ (external direct sum). Ring and algebra structures from `instGRingAltPow`, `instGAlgebraAltPow` (only for $\operatorname{char}K=0$).

- **`Ps_idem`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V$ a $K$-vector space, $n\in\mathbb N$. Then $P^s_n\circ P^s_n=P^s_n$.
  NOTE: the hypothesis `CharZero K` is not needed for the Lean statement (if $n!\ne0$ in $K$ the usual proof works; if $n!=0$ then $P^s_n=0$). Superfluous but harmless.

- **`Pa_idem`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V$ a $K$-vector space, $n\in\mathbb N$. Then $P^a_n\circ P^a_n=P^a_n$.
  NOTE: as for `Ps_idem`, `CharZero K` is superfluous (harmless).

- **`IsSymmetrizer`** — *definition (a predicate).*
  Data: $K$, $V$, a family $\chi=(\chi_n)_{n\in\mathbb N}$ of functions $\chi_n:S_n\to K$, and a family $P=(P_n)_{n\in\mathbb N}$, $P_n\in\mathrm{End}_K(V^{\otimes n})$.
  $\mathrm{IsSymmetrizer}(K,V,\chi,P)$ holds iff all of the following hold:
  1. (`eq`) for all $n$: $P_n=(n!)^{-1}\sum_{\sigma\in S_n}\chi_n(\sigma)\,\mathrm{permAct}(\sigma)$;
  2. (`map_mul`) for all $n$ and $\sigma,\tau\in S_n$: $\chi_n(\sigma\tau)=\chi_n(\sigma)\chi_n(\tau)$;
  3. (`mul_self`) for all $n$ and $\sigma\in S_n$: $\chi_n(\sigma)^2=1$;
  4. (`blockL`) for all $n,m$ and $\sigma\in S_n$: $\chi_{n+m}(\mathrm{blockL}(\sigma,m))=\chi_n(\sigma)$;
  5. (`blockR`) for all $n,m$ and $\sigma\in S_m$: $\chi_{n+m}(\mathrm{blockR}(n,\sigma))=\chi_m(\sigma)$.

  Here $\mathrm{blockL}(\sigma,m)\in S_{n+m}$ and $\mathrm{blockR}(n,\sigma)\in S_{n+m}$ are auxiliary permutations whose definitions are **not** contained in the input (by their names, presumably $\sigma$ acting on the first $n$, resp. last $m$, positions and the identity on the remaining ones).
  (Reviewer's remark, not part of the Lean text: 2+3 say that each $\chi_n$ is a group homomorphism $S_n\to\{\pm1\}\subset K^\times$, so each $\chi_n$ is the trivial character or the sign; 3 only adds, on top of 2, that $\chi_n\not\equiv0$. Under the presumed meaning of blockL/blockR, 4–5 force the same choice for all $n\ge2$. The family $P$ is completely determined by $\chi$ through 1.)
  NOTE: `blockL` and `blockR` are used in the definition but are not defined in the input; the content of conditions 4–5 cannot be checked from the input alone.

- **`isSymmetrizer_s`** — *theorem.*
  For every field $K$ (any characteristic) and every $K$-vector space $V$: $\mathrm{IsSymmetrizer}(K,V,\chi,P^s)$ holds with $\chi_n(\sigma)=1$ for all $n,\sigma$, and $P^s=(P^s_n)_n$.

- **`isSymmetrizer_a`** — *theorem.*
  For every field $K$ and every $K$-vector space $V$: $\mathrm{IsSymmetrizer}(K,V,\chi,P^a)$ holds with $\chi_n(\sigma)=\mathrm{sgnK}(\sigma)$, and $P^a=(P^a_n)_n$.

- **`IsSymmetrizer.Ptot_prod`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V$ a $K$-vector space, and $\chi,P$ families with $\mathrm{IsSymmetrizer}(K,V,\chi,P)$. Put $\mathcal P:=\mathrm{Ptot}(P):\mathrm{TV}(K,V)\to\mathrm{TV}(K,V)$. Then for every $k\in\mathbb N$ and all $\omega_0,\dots,\omega_{k-1}\in\mathrm{TV}(K,V)$:
  $$\mathcal P\big(\mathcal P(\omega_0)\cdot\mathcal P(\omega_1)\cdots\mathcal P(\omega_{k-1})\big)=\mathcal P\big(\omega_0\cdot\omega_1\cdots\omega_{k-1}\big),$$
  where the products are taken in the tensor algebra $\mathrm{TV}(K,V)$ (concatenation). (For $k=0$ both sides are $\mathcal P(1)$.)
  NOTE: by the $0^{-1}=0$ convention this identity would also hold in positive characteristic (components of total degree $\ge p$ are killed on both sides), so `CharZero K` is not strictly needed; harmless.

- **`IsSymmetrizer.idem`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V$ a $K$-vector space, $\mathrm{IsSymmetrizer}(K,V,\chi,P)$. Then for every $n$ and every $x\in V^{\otimes n}$: $P_n(P_n(x))=P_n(x)$.
  NOTE: `CharZero K` superfluous for the same reason as in `Ps_idem` (harmless).

- **`symPow_zero`** — *theorem.*
  For every field $K$ and $K$-vector space $V$: $\mathrm{SymPow}(K,V,0)=V^{\otimes0}$ (the whole space).

- **`altPow_zero`** — *theorem.*
  For every field $K$ and $K$-vector space $V$: $\mathrm{AltPow}(K,V,0)=V^{\otimes0}$ (the whole space).

- **`tensorPowerZeroEquiv`** — *definition.*
  For $K$, $V$: the $K$-linear isomorphism $V^{\otimes0}\xrightarrow{\ \sim\ }K$ (Mathlib's `PiTensorProduct.isEmptyEquiv`) that sends the empty tensor product to $1\in K$; its inverse is $r\mapsto r\cdot(\text{empty tensor})$.

- **`altPow_eq_bot`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V$ a finite-dimensional $K$-vector space, $n\in\mathbb N$ with $\dim_K V<n$. Then $\mathrm{AltPow}(K,V,n)=\{0\}$.

- **`altPow_finrank_top`** — *theorem.*
  Let $K$ be a field of characteristic $0$ and $V$ a finite-dimensional $K$-vector space, $d=\dim_K V$. Then $\dim_K\mathrm{AltPow}(K,V,d)=1$.

- **`gMulP`** — *definition (a graded multiplication).*
  For any family $P=(P_n)_n$, $P_n\in\mathrm{End}_K(V^{\otimes n})$ (no conditions), and $A_n:=\operatorname{im}(P_n)\subseteq V^{\otimes n}$: the family of maps
  $$A_i\times A_j\to A_{i+j},\qquad (a,b)\mapsto P_{i+j}(a\cdot b)$$
  ($a\cdot b$ = concatenation in $V^{\otimes(i+j)}$). This is only the multiplication operation (Mathlib's `GradedMonoid.GMul`); no associativity or unit is asserted here.

- **`IsSymmetrizer.gOneP`** — *definition (graded unit).*
  Given $\operatorname{char}K=0$ and $\mathrm{IsSymmetrizer}(K,V,\chi,P)$: the element $1:=t_1\in A_0=\operatorname{im}(P_0)$ (Mathlib's `GradedMonoid.GOne`). The element `tOne` $=t_1\in V^{\otimes 0}$ is not defined in the input (presumably the empty tensor product, i.e. the element corresponding to $1\in K$); membership in $\operatorname{im}(P_0)$ is justified by $P_0(t_1)=t_1$ (helper lemmas `mem_range_iff`, `apply_zero`, not shown).

- **`IsSymmetrizer.scalar`** — *definition.*
  Given $\operatorname{char}K=0$ and $\mathrm{IsSymmetrizer}(K,V,\chi,P)$: the additive group homomorphism $K\to\operatorname{im}(P_0)$, $r\mapsto r\,t_1$ (with $t_1$ = `tOne` as above).

- **`instGCommRingSymPow`** — *instance (structure).*
  For a field $K$ of characteristic $0$ and a $K$-vector space $V$: a graded commutative ring structure (`DirectSum.GCommRing`) on the family $(\mathrm{SymPow}(K,V,n))_{n\in\mathbb N}$; hence $\mathrm{SymPowAll}(K,V)$ becomes a commutative (associative, unital) ring. The underlying graded ring is `isSymmetrizer_s.gring` (not shown); by `symPow_of_mul_of` its product of $a\in\mathrm{SymPow}_n$, $b\in\mathrm{SymPow}_m$ is $P^s_{n+m}(a\cdot b)\in\mathrm{SymPow}_{n+m}$, and by `symPow_of_tprod` (case $n=0$) its unit is the empty tensor in degree $0$. The added commutativity proof shows $P^s_{i+j}(a\cdot b)=P^s_{j+i}(b\cdot a)$ after the canonical identification $V^{\otimes(i+j)}=V^{\otimes(j+i)}$ (`TensorPower.cast`).

- **`instGRingAltPow`** — *instance (structure).*
  For $\operatorname{char}K=0$: a graded ring structure (`DirectSum.GRing`) on $(\mathrm{AltPow}(K,V,n))_n$ (taken from `isSymmetrizer_a.gring`, not shown), making $\mathrm{AltPowAll}(K,V)$ an associative unital ring (not asserted commutative). Product of homogeneous elements: $P^a_{n+m}(a\cdot b)$ (see `altPow_of_mul_of`).

- **`instGAlgebraSymPow`** — *instance (structure).*
  For $\operatorname{char}K=0$: a graded $K$-algebra structure (`DirectSum.GAlgebra K`) on $(\mathrm{SymPow}(K,V,n))_n$ (from `isSymmetrizer_s.galgebra`, not shown). Through Mathlib this makes $\mathrm{SymPowAll}(K,V)$ a $K$-algebra whose scalar multiplication is the existing degreewise one; the structure map $K\to\mathrm{SymPowAll}(K,V)$ is $r\mapsto r\cdot1$ in degree $0$ (forced by the `GAlgebra` axiom `smul_def`).

- **`instGAlgebraAltPow`** — *instance (structure).*
  Same as the previous item for $(\mathrm{AltPow}(K,V,n))_n$: $\mathrm{AltPowAll}(K,V)$ becomes a $K$-algebra (from `isSymmetrizer_a.galgebra`, not shown).

- **`symPow_of_mul_of`** — *theorem.*
  Let $\operatorname{char}K=0$, $V$ a $K$-vector space, $n,m\in\mathbb N$, $a\in\mathrm{SymPow}(K,V,n)$, $b\in\mathrm{SymPow}(K,V,m)$. Then in the ring $\mathrm{SymPowAll}(K,V)$:
  $$\mathrm{of}_n(a)\,\mathrm{of}_m(b)=\mathrm{of}_{n+m}\big(P^s_{n+m}(a\cdot b)\big).$$

- **`altPow_of_mul_of`** — *theorem.*
  Let $\operatorname{char}K=0$, $n,m\in\mathbb N$, $a\in\mathrm{AltPow}(K,V,n)$, $b\in\mathrm{AltPow}(K,V,m)$. Then in $\mathrm{AltPowAll}(K,V)$:
  $$\mathrm{of}_n(a)\,\mathrm{of}_m(b)=\mathrm{of}_{n+m}\big(P^a_{n+m}(a\cdot b)\big).$$

- **`altPow_gradedComm`** — *theorem.*
  Let $\operatorname{char}K=0$, $n,m\in\mathbb N$, $a\in\mathrm{AltPow}(K,V,n)$, $b\in\mathrm{AltPow}(K,V,m)$. Then in $\mathrm{AltPowAll}(K,V)$:
  $$\mathrm{of}_n(a)\,\mathrm{of}_m(b)=(-1)^{nm}\,\mathrm{of}_m(b)\,\mathrm{of}_n(a).$$

- **`IsSymmetrizer.ι`** — *definition.*
  Given $\mathrm{IsSymmetrizer}(K,V,\chi,P)$ (no characteristic assumption): the $K$-linear map
  $$V\to\bigoplus_{n\in\mathbb N}\operatorname{im}(P_n),\qquad v\mapsto\mathrm{of}_1(v),$$
  where $v$ is regarded as the 1-fold tensor in $V^{\otimes1}$ via the canonical isomorphism $V^{\otimes 1}\cong V$ (`subsingletonEquiv`); it lies in $\operatorname{im}(P_1)$ because $P_1$ fixes it (helper `apply_one`, not shown).

- **`ιS`** — *definition.*
  $\iota_S:=\mathrm{isSymmetrizer\_s}.\iota:V\to\mathrm{SymPowAll}(K,V)$, $K$-linear, $v\mapsto v$ placed in degree $1$.

- **`ιA`** — *definition.*
  $\iota_A:=\mathrm{isSymmetrizer\_a}.\iota:V\to\mathrm{AltPowAll}(K,V)$, $K$-linear, $v\mapsto v$ placed in degree $1$.

- **`symPowAll_universal`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V$ a $K$-vector space, $B$ a commutative ring with a $K$-algebra structure, and $\varphi:V\to B$ a $K$-linear map. Then there exists a unique $F$ such that $F(\iota_S(v))=\varphi(v)$ for all $v\in V$.
  The type over which $F$ ranges is not displayed in the input; the statement is the universal property of the symmetric algebra if $F$ ranges over $K$-algebra homomorphisms $\mathrm{SymPowAll}(K,V)\to B$.
  NOTE: the type of $F$ in `∃! F` is hidden by `#check`; uniqueness would be false if $F$ ranged over $K$-linear maps (or over ring homomorphisms not required to be $K$-linear, e.g. for $K=\mathbb R$). Must be confirmed to be `SymPowAll K V →ₐ[K] B`.

- **`altPowAll_universal`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V$ a $K$-vector space, $B$ a (not necessarily commutative) ring with a $K$-algebra structure, and $\varphi:V\to B$ a $K$-linear map with $\varphi(v)\varphi(v)=0$ for all $v\in V$. Then there exists a unique $F$ such that $F(\iota_A(v))=\varphi(v)$ for all $v\in V$.
  (Type of $F$ not displayed; universal property of the exterior algebra if $F$ ranges over $K$-algebra homomorphisms $\mathrm{AltPowAll}(K,V)\to B$.)
  NOTE: the type of $F$ in `∃! F` is hidden; must be confirmed to be `AltPowAll K V →ₐ[K] B`.

- **`Com`** — *definition (a type).*
  For a field $K$ of characteristic $0$ and $K$-vector spaces $V_0,V_1$:
  $$\mathrm{Com}(K,V_0,V_1):=\mathrm{SymPowAll}(K,V_0)\otimes_K\mathrm{AltPowAll}(K,V_1),$$
  the tensor product of the $K$-modules underlying the two $K$-algebras. Where an algebra structure on it is used (`comι`, `fockEquiv…`), it is Mathlib's `Algebra.TensorProduct` structure: $(s\otimes a)(s'\otimes a')=ss'\otimes aa'$ — the ordinary (not sign-twisted) tensor product of algebras. (Reviewer's remark: since the left factor is commutative and entirely "even", this coincides with the $\mathbb Z/2$-graded tensor product.)

- **`comι`** — *definition.*
  For $\operatorname{char}K=0$: the $K$-linear map
  $$V_0\times V_1\to\mathrm{Com}(K,V_0,V_1),\qquad (v,w)\mapsto \iota_S(v)\otimes1+1\otimes\iota_A(w).$$

- **`comGrade`** — *definition.*
  For $\operatorname{char}K=0$ and $p\in\mathbb Z/2$: the $K$-subspace
  $$\mathrm{comGrade}(p):=\operatorname{span}_K\{\,s\otimes\mathrm{of}_m(b)\;:\;s\in\mathrm{SymPowAll}(K,V_0),\ m\in\mathbb N,\ b\in\mathrm{AltPow}(K,V_1,m),\ m\equiv p\pmod 2\,\}\subseteq\mathrm{Com}(K,V_0,V_1),$$
  i.e. the span of $s\otimes(\text{homogeneous exterior element of even, resp. odd, degree})$.

- **`com_universal`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V_0,V_1$ $K$-vector spaces, $A$ a ring with a $K$-algebra structure, and $(\mathcal A_0,\mathcal A_1)$ ($\mathcal A:\mathbb Z/2\to$ subspaces of $A$) a $\mathbb Z/2$-grading of the $K$-algebra $A$ (`GradedAlgebra`: $A=\mathcal A_0\oplus\mathcal A_1$ as internal direct sum, $1\in\mathcal A_0$, $\mathcal A_i\mathcal A_j\subseteq\mathcal A_{i+j}$). Assume supercommutativity: for all $i,j\in\mathbb Z/2$, $a\in\mathcal A_i$, $b\in\mathcal A_j$: $ab=(-1)^{\bar i\,\bar j}\,ba$, where $\bar i,\bar j\in\{0,1\}$ are the representatives (`ZMod.val`).
  Then for every $K$-linear $\varphi:V_0\times V_1\to A$ with $\varphi(v,0)\in\mathcal A_0$ for all $v\in V_0$ and $\varphi(0,w)\in\mathcal A_1$ for all $w\in V_1$, there exists a unique $F$ such that
  (a) $F(\mathrm{comι}(x))=\varphi(x)$ for all $x\in V_0\times V_1$, and
  (b) $F(c)\in\mathcal A_p$ for all $p\in\mathbb Z/2$ and all $c\in\mathrm{comGrade}(p)$.
  (Type of $F$ not displayed; presumably $K$-algebra homomorphisms $\mathrm{Com}(K,V_0,V_1)\to A$.)
  NOTE: the type of $F$ in `∃! F` is hidden; must be confirmed to be `Com K V₀ V₁ →ₐ[K] A`.
  NOTE: condition (b) is automatically satisfied by any $K$-algebra homomorphism satisfying (a) (the algebra is generated by the image of comι, with even/odd generators); it is redundant but harmless. Note also that the theorem does not state that `comGrade` is itself a grading of Com.

- **`CommRel`** — *definition (a relation).*
  For a field $K$ and an index type $\iota$: a binary relation on the free associative unital (non-commutative) $K$-algebra $K\langle X_i : i\in\iota\rangle$ (`FreeAlgebra K ι`): $\mathrm{CommRel}(a,b)$ holds iff there are $i,j\in\iota$ with $a=X_iX_j$ and $b=X_jX_i$.

- **`PolyAlg`** — *definition (a type / $K$-algebra).*
  $\mathrm{PolyAlg}(K,\iota):=K\langle X_i:i\in\iota\rangle/\!\sim$, the quotient (`RingQuot`) by the smallest ring congruence containing `CommRel`, i.e. by the two-sided ideal generated by all $X_iX_j-X_jX_i$. Mathematically this is the commutative polynomial algebra $K[x_i : i\in\iota]$. No characteristic assumption.

- **`xgen`** — *definition.*
  $x_j:=\mathrm{xgen}(K,\iota,j)\in\mathrm{PolyAlg}(K,\iota)$ is the image of the generator $X_j$.

- **`polyAlg_mul_comm`** — *theorem.*
  Let $K$ be a field of characteristic $0$ and $\iota$ any type. Then $ab=ba$ for all $a,b\in\mathrm{PolyAlg}(K,\iota)$.
  NOTE: `CharZero K` is superfluous (commutativity holds in every characteristic).

- **`symPowAll_equiv_polyAlg`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V$ a $K$-vector space and $(b_j)_{j\in\iota}$ a basis of $V$ ($\iota$ arbitrary, possibly infinite, no order needed). Then there exists a unique $e$ such that $e(\iota_S(b_j))=x_j$ for all $j\in\iota$.
  (Type of $e$ not displayed; by analogy with `symPowAll_equiv_polyAlg_tprod`, presumably $K$-algebra isomorphisms $\mathrm{SymPowAll}(K,V)\xrightarrow{\sim}\mathrm{PolyAlg}(K,\iota)$.)
  NOTE: the type of $e$ in `∃! e` is hidden; must be confirmed to be `SymPowAll K V ≃ₐ[K] PolyAlg K ι`.

- **`GrassmannRel`** — *definition (a relation).*
  A binary relation on $K\langle X_k:k\in\iota_1\rangle$: $\mathrm{GrassmannRel}(a,b)$ holds iff there are $k,l\in\iota_1$ (possibly $k=l$) with $a=X_kX_l$ and $b=-X_lX_k$.

- **`Grassmann`** — *definition (a type / $K$-algebra).*
  $\mathrm{Grassmann}(K,\iota_1):=K\langle X_k:k\in\iota_1\rangle/(X_kX_l+X_lX_k:\ k,l\in\iota_1)$ (`RingQuot` of `GrassmannRel`). For $k=l$ the relation gives $2X_k^2=0$; so for $\operatorname{char}K\ne2$ the generators square to $0$ and this is the exterior (Grassmann) algebra on $\iota_1$.
  NOTE: no characteristic assumption in the definition; in characteristic $2$ the relations become $X_kX_l=X_lX_k$ and $X_k^2$ is not forced to vanish, so the object is then the commutative polynomial algebra, not an exterior algebra. (All theorems using it assume characteristic 0.)

- **`θ`** — *definition.*
  $\theta_k:=\theta(K,\iota_1,k)\in\mathrm{Grassmann}(K,\iota_1)$ is the image of the generator $X_k$.

- **`altPowAll_equiv_grassmann`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V$ a $K$-vector space and $(f_k)_{k\in\iota_1}$ a basis of $V$ (arbitrary index type). Then there exists a unique $e$ such that $e(\iota_A(f_k))=\theta_k$ for all $k\in\iota_1$.
  (Type of $e$ not displayed; presumably $K$-algebra isomorphisms $\mathrm{AltPowAll}(K,V)\xrightarrow{\sim}\mathrm{Grassmann}(K,\iota_1)$.)
  NOTE: the type of $e$ in `∃! e` is hidden; must be confirmed to be `AltPowAll K V ≃ₐ[K] Grassmann K ι₁`.

- **`com_equiv`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $V_0,V_1$ $K$-vector spaces with bases $(b^0_j)_{j\in\iota_0}$ of $V_0$ and $(b^1_k)_{k\in\iota_1}$ of $V_1$. Then there exists an $e$ such that
  $e(\iota_S(b^0_j)\otimes1)=x_j\otimes1$ for all $j\in\iota_0$, and $e(1\otimes\iota_A(b^1_k))=1\otimes\theta_k$ for all $k\in\iota_1$,
  where the right-hand sides lie in $\mathrm{PolyAlg}(K,\iota_0)\otimes_K\mathrm{Grassmann}(K,\iota_1)$.
  (Type of $e$ not displayed; presumably $K$-algebra isomorphisms $\mathrm{Com}(K,V_0,V_1)\xrightarrow{\sim}\mathrm{PolyAlg}(K,\iota_0)\otimes_K\mathrm{Grassmann}(K,\iota_1)$.)
  NOTE: only existence (`∃`), not uniqueness, is asserted, and the type of $e$ is hidden; if $e$ were only a linear map/equivalence the statement would be much weaker than an algebra isomorphism. Must be confirmed.

- **`symPowBasis`** — *definition.*
  Data: a field $K$ of characteristic $0$, a $K$-vector space $V$, a finite, linearly ordered index type $\iota$, a basis $(b_j)_{j\in\iota}$ of $V$, and $n\in\mathbb N$.
  Value: a basis of $\mathrm{SymPow}(K,V,n)$ indexed by the set of weakly increasing maps $\mu:\{0,\dots,n-1\}\to\iota$ ($\mu(0)\le\mu(1)\le\cdots\le\mu(n-1)$), whose $\mu$-th vector is
  $$P^s_n\big(b_{\mu(0)}\otimes b_{\mu(1)}\otimes\cdots\otimes b_{\mu(n-1)}\big).$$
  (Built with `Basis.mk`; linear independence and spanning are proved in the body.)
  NOTE: restricted to finite $\iota$ (finite-dimensional $V$); no version for infinite bases.

- **`symPowBasis_apply`** — *theorem.*
  Under the hypotheses of `symPowBasis` (characteristic $0$, $\iota$ finite and linearly ordered, $b$ a basis of $V$, $n\in\mathbb N$): for every weakly increasing $\mu:\{0,\dots,n-1\}\to\iota$, the $\mu$-th vector of $\mathrm{symPowBasis}(b,n)$, viewed in $V^{\otimes n}$, equals $P^s_n(b_{\mu(0)}\otimes\cdots\otimes b_{\mu(n-1)})$.

- **`altPowBasis`** — *definition.*
  Data as for `symPowBasis` (characteristic $0$, $\iota$ finite and linearly ordered, basis $b$, $n$).
  Value: a basis of $\mathrm{AltPow}(K,V,n)$ indexed by the strictly increasing maps $\mu:\{0,\dots,n-1\}\to\iota$ ($\mu(0)<\cdots<\mu(n-1)$), whose $\mu$-th vector is $P^a_n(b_{\mu(0)}\otimes\cdots\otimes b_{\mu(n-1)})$ (built with `Basis.mk`).
  NOTE: there is no `altPowBasis_apply` lemma in the list; the description of the basis vectors is visible only in the definition body. Also restricted to finite $\iota$.

- **`symPow_of_tprod`** — *theorem.*
  Let $\operatorname{char}K=0$, $n\in\mathbb N$, $v_0,\dots,v_{n-1}\in V$. Then in $\mathrm{SymPowAll}(K,V)$:
  $$\mathrm{of}_n\big(P^s_n(v_0\otimes\cdots\otimes v_{n-1})\big)=\iota_S(v_0)\,\iota_S(v_1)\cdots\iota_S(v_{n-1}).$$
  (For $n=0$: $\mathrm{of}_0(\text{empty tensor})=1$.)

- **`altPow_of_tprod`** — *theorem.*
  Let $\operatorname{char}K=0$, $n\in\mathbb N$, $v_0,\dots,v_{n-1}\in V$. Then in $\mathrm{AltPowAll}(K,V)$:
  $$\mathrm{of}_n\big(P^a_n(v_0\otimes\cdots\otimes v_{n-1})\big)=\iota_A(v_0)\,\iota_A(v_1)\cdots\iota_A(v_{n-1}).$$

- **`symPowAll_equiv_polyAlg_tprod`** — *theorem.*
  Let $\operatorname{char}K=0$, $(b_j)_{j\in\iota}$ a basis of $V$, and $e:\mathrm{SymPowAll}(K,V)\xrightarrow{\sim}\mathrm{PolyAlg}(K,\iota)$ any $K$-algebra isomorphism with $e(\iota_S(b_j))=x_j$ for all $j$. Then for every $n\in\mathbb N$ and every map $\mu:\{0,\dots,n-1\}\to\iota$ (not necessarily monotone):
  $$e\Big(\mathrm{of}_n\big(P^s_n(b_{\mu(0)}\otimes\cdots\otimes b_{\mu(n-1)})\big)\Big)=x_{\mu(0)}x_{\mu(1)}\cdots x_{\mu(n-1)}.$$

- **`list_prod_xgen`** — *theorem.*
  Let $K$ be a field of characteristic $0$, $\iota$ a finite type with decidable equality, $n\in\mathbb N$, $\mu:\{0,\dots,n-1\}\to\iota$. Then in $\mathrm{PolyAlg}(K,\iota)$:
  $$x_{\mu(0)}x_{\mu(1)}\cdots x_{\mu(n-1)}=\prod_{j\in\iota}x_j^{\,\#\{i\,:\,\mu(i)=j\}} .$$
  NOTE: the right-hand side `∏` needs a commutative-monoid structure on PolyAlg, coming from an instance that is not in the input (it apparently depends on `CharZero K`); mathematically `CharZero K` is superfluous here.

- **`altPowAll_equiv_grassmann_tprod`** — *theorem.*
  Let $\operatorname{char}K=0$, $(b_j)_{j\in\iota}$ a basis of $V$, and $e:\mathrm{AltPowAll}(K,V)\xrightarrow{\sim}\mathrm{Grassmann}(K,\iota)$ any $K$-algebra isomorphism with $e(\iota_A(b_j))=\theta_j$ for all $j$. Then for every $n$ and every $\mu:\{0,\dots,n-1\}\to\iota$:
  $$e\Big(\mathrm{of}_n\big(P^a_n(b_{\mu(0)}\otimes\cdots\otimes b_{\mu(n-1)})\big)\Big)=\theta_{\mu(0)}\theta_{\mu(1)}\cdots\theta_{\mu(n-1)}.$$

- **`thetaForm`** — *definition.*
  The function $\mathbb R^3\times\mathbb R^3\times\mathbb R^3\to\mathbb R$ (vectors are functions $\{0,1,2\}\to\mathbb R$):
  $$\mathrm{thetaForm}(u,v,w)=u_0v_0w_0+\tfrac13\big(u_1v_2w_2+u_2v_1w_2+u_2v_2w_1\big).$$
  (It is trilinear and symmetric; this is not stated in the Lean code.)

- **`thetaForm_diag`** — *theorem.*
  For all $x\in\mathbb R^3$: $\mathrm{thetaForm}(x,x,x)=x_0^3+x_1x_2^2$.

- **`thetaForm_polarization`** — *theorem.*
  Let $p:\mathbb R^3\to\mathbb R$, $p(x)=x_0^3+x_1x_2^2$ (introduced by a local `have`, i.e. just an abbreviation). For all $u,v,w\in\mathbb R^3$:
  $$6\,\mathrm{thetaForm}(u,v,w)=p(u+v+w)-p(u+v)-p(u+w)-p(v+w)+p(u)+p(v)+p(w).$$

- **`R3`** — *definition (a type).*
  $\mathrm{R3}:=\mathbb R^3$, realised as functions $\{0,1,2\}\to\mathbb R$ with componentwise operations.

- **`eDual`** — *definition.*
  The basis $(e^0,e^1,e^2)$ of the dual space $(\mathbb R^3)^*=\mathrm{Hom}_{\mathbb R}(\mathbb R^3,\mathbb R)$ that is dual to the standard basis: $e^j(x)=x_j$.

- **`thetaTensor`** — *definition.*
  The element of $((\mathbb R^3)^*)^{\otimes3}$
  $$\mathrm{thetaTensor}:=P^s_3(e^0\otimes e^0\otimes e^0)+P^s_3(e^1\otimes e^2\otimes e^2)=e^0\otimes e^0\otimes e^0+\tfrac13\big(e^1\otimes e^2\otimes e^2+e^2\otimes e^1\otimes e^2+e^2\otimes e^2\otimes e^1\big).$$

- **`thetaTensor_corresponds`** — *theorem.*
  For every $\mathbb R$-algebra isomorphism $e:\mathrm{SymPowAll}(\mathbb R,(\mathbb R^3)^*)\xrightarrow{\sim}\mathrm{PolyAlg}(\mathbb R,\{0,1,2\})$ with $e(\iota_S(e^j))=x_j$ for $j=0,1,2$:
  $$e^{-1}\big(x_0^3+x_1x_2^2\big)=\mathrm{of}_3(\mathrm{thetaTensor}),$$
  where thetaTensor is regarded as an element of $\mathrm{SymPow}(\mathbb R,(\mathbb R^3)^*,3)$ (membership lemma `thetaTensor_mem`, not shown).
  NOTE: the statement is conditional ("for every such $e$"); it is non-vacuous only together with the existence part of `symPowAll_equiv_polyAlg` (whose $e$-type is hidden, see there).

- **`thetaTensor_form`** — *theorem.*
  For all $u,v,w\in\mathbb R^3$: $\mathrm{dualDistrib}(\mathrm{thetaTensor})(u\otimes v\otimes w)=\mathrm{thetaForm}(u,v,w)$, where $\mathrm{dualDistrib}:((\mathbb R^3)^*)^{\otimes3}\to((\mathbb R^3)^{\otimes3})^*$ is Mathlib's canonical linear map with $(f_0\otimes f_1\otimes f_2)(m_0\otimes m_1\otimes m_2)=f_0(m_0)f_1(m_1)f_2(m_2)$.

- **`Fock`** — *definition (a type).*
  For a field $K$ of characteristic $0$ and $K$-vector spaces $V_0,V_1$: $\mathrm{Fock}(K,V_0,V_1):=\mathrm{Com}(K,V_0,V_1)=\mathrm{SymPowAll}(K,V_0)\otimes_K\mathrm{AltPowAll}(K,V_1)$ (a pure synonym).

- **`fockEquivBosonic`** — *definition.*
  For $\operatorname{char}K=0$ and $V_1=0$ (`Subsingleton V₁`): the $K$-algebra isomorphism
  $$\mathrm{Fock}(K,V_0,V_1)\xrightarrow{\sim}\mathrm{SymPowAll}(K,V_0),\qquad s\otimes a\mapsto \alpha(a)\,s,$$
  obtained as $\mathrm{id}\otimes\alpha$ followed by $\mathrm{SymPowAll}(K,V_0)\otimes_K K\cong\mathrm{SymPowAll}(K,V_0)$ (`Algebra.TensorProduct.rid`), where $\alpha:\mathrm{AltPowAll}(K,V_1)\xrightarrow{\sim}K$ is a $K$-algebra isomorphism named `altPowAll_equiv_of_subsingleton` (not in the input). (Any $K$-algebra isomorphism onto $K$ is unique, so this is canonical.)

- **`fockEquivFermionic`** — *definition.*
  For $\operatorname{char}K=0$ and $V_0=0$ (`Subsingleton V₀`): the $K$-algebra isomorphism
  $$\mathrm{Fock}(K,V_0,V_1)\xrightarrow{\sim}\mathrm{AltPowAll}(K,V_1),\qquad s\otimes a\mapsto\beta(s)\,a,$$
  obtained as $\beta\otimes\mathrm{id}$ followed by $K\otimes_K\mathrm{AltPowAll}(K,V_1)\cong\mathrm{AltPowAll}(K,V_1)$ (`Algebra.TensorProduct.lid`), where $\beta:\mathrm{SymPowAll}(K,V_0)\xrightarrow{\sim}K$ is a $K$-algebra isomorphism named `symPowAll_equiv_of_subsingleton` (not in the input).
