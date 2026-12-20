# Регистър на понятията

Всяко понятие от записките получава ред тук. Редовете се групират по теми
(раздели `##`), а в рамките на темата — в реда, в който се въвеждат в
записките, за да се вижда зависимостта между понятията.

**Колони**

- **ID** — `<тема>.<номер>`, напр. `ALA.03`; не се преизползва. Буквата след номера е латинска
  (`ALA.35a`, `ALA.59b`); до 18.12.2026, 19:00 беше кирилска (`ALA.35а`) — същите понятия.
- **Понятие** — както е в записките (на български).
- **Term** — уговореният английски термин.
- **Записка** — източник и параграф (`§N`).
- **Зависи от** — ID на понятията, нужни за дефиницията.
- **Lean** — имената в `PersonalBasicMath` (пространство `PersonalBasicMath.AdvLinAlg`).
- **Mathlib** — съответните имена в Mathlib v4.37.0 (копие на файловете: `libraries/mathlib4/`).
- **Статус** — `—` не е започнато · `дефинирано` · `в процес` (има `sorry`) · `готово`.

**В blueprint-ите (от 18.12.2026, правило R16 на BlueprintRules).** Номерът на понятието стои в заглавието на
всеки елемент, който го определя или формулира (напр. „Definition 2.3 (ALA.06)“), а редът „Uses“ на елемента
дава колоната „Зависи от“. Приложение D на всеки blueprint е този регистър на английски (понятие, източник,
елементи, зависимости, Mathlib). При промяна тук се променя и `Outputs/blueprint/ids/bp_ids.py`.

**Теми (кодове)**

| Код | Тема | Източник | Lean файлове |
|---|---|---|---|
| ALA | Линейна алгебра за напреднали (конспект) | `sources/personal/NN_Synopsis_of_Advanced_Linear_Algebra_new01` (оригинал: `…_v1_part1/2.pdf`) | `PersonalBasicMath/AdvLinAlg/S01…S13` |
| ALG | Общо понятие за алгебра; обща градуирана комутативност | `sources/personal/NMN-Algebras_new04` (оригинал: `NMN-Algebras_261218_110750.pdf`) | `PersonalBasicMath/Algebras/N01…N10` |
| DIF | Градуирани морфизми, градуирани алгебри на Ли, градуирани диференцирания | `sources/personal/NMM_DifferentialAlgebra_new01` (оригинал: `NMM_DifferentialAlgebra_261218_193221.pdf`) | `PersonalBasicMath/BasicDifferentialAlgebra/D01…D05` |
| POL | Многочлени `𝕂[x⃗]`, `V[x⃗]`, `𝒜[x⃗]`; pullback `A^*` | `sources/personal/Notes_261218_215931_new01` (оригинал: `Notes_261218_215931.pdf`) | `PersonalBasicMath/Polynomials-PowerSeries/P01…P05` |
| PSR | Формални степенни редове `𝕂[[x⃗]]`, `V[[x⃗]]`, `𝒜[[x⃗]]`; `∂_{x_j}`; линейна/формална топология и попълнения | `sources/personal/Notes_261218_221232_new01` (оригинал: `Notes_261218_221232.pdf`) | `PersonalBasicMath/Polynomials-PowerSeries/PowerSeries/Q01…Q07` |
| BDR | `Γ`-градуирани комплекси и кохомологии; комплексът на Шевале–Ейленберг; базисен алгебричен комплекс на Де Рам | `sources/personal/Notes_261218_231557_new01` (оригинал: `Notes_261218_231557.pdf`) | `PersonalBasicMath/BasicAlgebraicDeRhamComplex/B01…B07` |
| PLOC | Полиномиални локализации: дроби по оператор, `𝕂[x⃗]_{r}`, `V[x⃗]_{r}`, `V[[x⃗]]_{r}`, `∂_{x_j}`, `e^{y⃗·∂}` ((Е1), (Е2)), `V[x⃗][y⃗] ≅ V[x⃗,y⃗]`, Тейлър | `sources/personal/Notes_261219_004148_new01`, т. 1)–7) (оригинал: `Notes_261219_004148.pdf`) | `PersonalBasicMath/PolynomialLocalizations/L01…L10` |
| EXPN | Развития `ι_{x⃗⊥} : V[[x⃗]]_{r} → V[[x⃗∥]]_{r∥}[[x⃗⊥]]` | `sources/personal/Notes_261219_004148_new01`, втора част | `PersonalBasicMath/Expansions/E01` |

**Състояние на ALA (2026-12-18, 02:30):** 13 файла; `lake build` минава без грешки;
**0 `sorry`** — всички твърдения са доказани (`#print axioms` за основните теореми: само
стандартните `propext`, `Classical.choice`, `Quot.sound`).

**Принцип:** определенията от конспекта са основните определения в Lean. Стандартната
линейна алгебра на Mathlib (векторни пространства, линейни изображения, базиси, дуални,
фактори, преки суми, тензорни произведения и степени) се използва като основа с разрешението
на автора; съответствието ѝ с учебниците се документира отделно (досие). Там, където конспектът
дава собствено определение, то е основното, а Mathlib служи само като инструмент в
доказателствата (колона „Mathlib“: „инструмент“).

## Понятия — ALA

### §1 Векторни пространства, подпространства, линейни изображения (`S01_VectorSpaces`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.01 | Векторно (линейно) пространство над поле K | vector space | §1 | — | `vectorSpaceOfAxioms`, `vectorSpace_axioms` | `Module K V` | готово |
| ALA.02 | Подпространство; критерий | subspace | §1 | ALA.01 | `subspaceOfCriterion`, `Submodule.criterion` | `Submodule` | готово |
| ALA.03 | Линейно изображение; критерий | linear map | §1 | ALA.01 | `linearMapOfCriterion`, `LinearMap.criterion` | `LinearMap` (`→ₗ[K]`) | готово |

### §2 Производни конструкции (`S02_Constructions`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.04 | Пространство на функциите `V^S` | function space | §2 | ALA.01 | `funSpace_add_apply`, `funSpace_smul_apply` | `Pi.module` | готово |
| ALA.05 | Функции с краен носител | finitely supported functions | §2 | ALA.04 | `finSupp`, `mem_finSupp`, `finSuppEquiv` | `Finsupp` (`S →₀ V`) | готово |
| ALA.06 | `Hom(V, W)` като подпространство на `W^V` | space of linear maps | §2 | ALA.03, ALA.04 | `homSubmodule`, `homSubmoduleEquiv`, `hom_le_finSupp_of_finite`, `not_hom_le_finSupp_rat` | `V →ₗ[K] W` | готово |
| ALA.07 | Дуално пространство `V*` | dual space | §2 | ALA.06 | `dualSpace` | `Module.Dual` | готово |
| ALA.08 | Билинейни изображения `Bil(L₁, L₂; V)` | bilinear maps | §2 | ALA.03 | `IsBilinear`, `biLin`, `biLinEquiv` | `L₁ →ₗ L₂ →ₗ V`, `LinearMap.mk₂` | готово |

### §3 Базиси и матрици (`S03_Bases`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.09 | Базис (Хамелов); `V ≅ K^{(S)}` | (Hamel) basis | §3 | ALA.05 | `basisEquivIso`, `basisEquivIso'`, `basis_repr_self`, `exists_hamelBasis` | `Module.Basis`, `Basis.ofVectorSpace` | готово |
| ALA.10 | Размерност (равномощност на базисите) | dimension | §3 | ALA.09 | `card_basis_eq`, `card_basis_eq_rank` | `Module.rank`, `Module.finrank` | готово |
| ALA.11 | Примери: `K[x]`, `K[[x]] ≅ K[x]*` | polynomials, power series | §3 | ALA.09, ALA.07 | `polynomial_hamelBasis`, `polyEquivFinsupp`, `powerSeriesEquivFun`, `funEquivDualPoly`, `powerSeriesEquivDualPoly`, `powerSeries_exists_hamelBasis` | `Polynomial.basisMonomials`, `PowerSeries` | готово |
| ALA.12 | Матрица на линейно изображение | matrix of a linear map | §3 | ALA.09, ALA.03 | `mat`, `mat_apply`, `apply_basis_eq_sum`, `mat_eq_dualBasis` | `LinearMap.toMatrix` | готово |
| ALA.13 | Координатни функционали, дуален базис (само в крайномерния случай) | coordinate functionals, dual basis | §3 | ALA.07, ALA.09 | `coord_apply`, `dualBasis_apply_basis`, `coord_linearIndependent`, `coord_not_spanning` | `Basis.coord`, `Basis.dualBasis` | готово |

### §4 Дуализация (`S04_Duality`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.14 | Спрегнато изображение `A*`; матрицата му е транспонираната | dual (transpose) map | §4 | ALA.07, ALA.12 | `conj`, `conj_apply`, `conj_comp`, `conj_symm`, `mat_conj` | `LinearMap.dualMap`, `LinearMap.toMatrix_transpose` | готово |
| ALA.15 | Канонично влагане `j_V : V → V**`; изоморфизъм при `dim V < ∞` | canonical map to the double dual | §4 | ALA.07 | `jV`, `jV_injective`, `jV_basis`, `jVEquiv` | `Module.Dual.eval`, `Module.evalEquiv` | готово |
| ALA.16 | Естественост на `j` (функтор `**`, естествена трансформация) | naturality | §4 | ALA.14, ALA.15 | `jV_natural`, `doubleDualFunctor`, `jNatTrans` | `CategoryTheory.NatTrans`, `ModuleCat` | готово |

### §5 Следа (`S05_Trace`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.17 | Следа `tr(A) := e^μ(Ae_μ) = A^μ_μ`; не зависи от базиса | trace | §5 | ALA.12, ALA.13 | `trB` (определение), `trB_eq_matrix_trace`, `trB_indep`, `tr`, `tr_eq_trB` | `LinearMap.trace` (инструмент) | готово |
| ALA.18 | `tr(AB) = tr(BA)`, `tr(1_V) = dim V`, `tr_W(AB) = tr_V(BA)` | trace identities | §5 | ALA.17 | `tr_mul_comm`, `tr_one`, `tr_comp_comm_of_hom` | инструмент | готово |

### §6 Фактор-пространство (`S06_Quotient`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.19 | Фактор-пространство `V/U` (класове на еквивалентност) | quotient space | §6 | ALA.02 | `quotientRel_iff`, `rel_equivalence`, `mk_eq_mk_iff`, `class_eq`, `lincomb_wellDefined`, `mk_lincomb` | `Submodule.Quotient`, `Submodule.mkQ` | готово |
| ALA.20 | Универсално свойство; епиморфизъм с ядро `U` | universal property of the quotient | §6 | ALA.19 | `quotient_universal`, `epiEquiv`, `epiEquiv_comp`, `epiEquiv_unique` | `Submodule.liftQ`, `LinearMap.quotKerEquivOfSurjective` | готово |
| ALA.21 | Анулатор `U^⊥ ⊂ V*`; `(V/U)* ≅ U^⊥` | annihilator | §6 | ALA.07, ALA.19 | `annihilator`, `mem_annihilator`, `dualQuotEquiv`, `dualQuotEquiv_eq` | `Submodule.dualAnnihilator`, `Submodule.dualQuotEquivDualAnnihilator` | готово |

### §7 Пряка сума (`S07_DirectSum`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.22 | Сума на подпространства; вътрешна пряка сума, пряко допълнение | internal direct sum, complement | §7 | ALA.02 | `mem_sup_iff`, `internalDirectSum`, `internalDirectSum_apply` | `IsCompl`, `Submodule.prodEquivOfIsCompl` | готово |
| ALA.23 | Външна пряка сума / произведение; универсални свойства | direct sum / product | §7 | ALA.01, ALA.05 | `prod_universal`, `coprod_universal`, `pi_universal`, `directSum_universal`, `finSuppEquivDirectSum` | `LinearMap.prod`, `LinearMap.coprod`, `LinearMap.pi`, `DirectSum.toModule` | готово |

### §8 Скаларни произведения (`S08_ScalarProducts`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.24 | Скаларно произведение (билинейна форма) | bilinear form | §8 | ALA.08 | `scalarProductEquiv` | `LinearMap.BilinForm` | готово |
| ALA.25 | Симетрично / антисиметрично | symmetric / antisymmetric | §8 | ALA.24 | `isSymm_iff'`, `IsAntisymm`, `isSymm_iff_conj`, `isAntisymm_iff_conj`, `isRefl_of_symm_or_antisymm` | `LinearMap.IsSymm`, `LinearMap.IsRefl` | готово |
| ALA.26 | `ĝ : V → V*`; неизроденост | associated map, nondegenerate | §8 | ALA.24, ALA.07 | `hat`, `check`, `biLinEquivHomDual`, `nondegenerate_iff`, `nondegenerate_iff_bijective`, `hat_coord`, `conj_hat_jV_apply` | `LinearMap.BilinForm.toDual`, `LinearMap.Nondegenerate` | готово |
| ALA.27 | Ядро на формата; индуцирана неизродена форма върху `V/ker g` | radical, quotient form | §8 | ALA.19, ALA.26 | `kerForm`, `mem_kerForm_iff`, `quotForm`, `quotForm_apply`, `quotForm_unique`, `quotForm_nondegenerate` | `Submodule.liftQ` | готово |
| ALA.28 | Неизродени и изотропни подпространства; ортогонално допълнение; `V = W ⊕ W^⊥` при `dim W < ∞` | nondegenerate / isotropic subspace, orthogonal | §8 | ALA.26 | `IsNondegSubspace`, `IsIsotropic`, `orth`, `orth_eq_orthogonal`, `nondeg_iff_inf_eq_bot`, `nondeg_iff_isCompl`, `isotropic_iff` | `LinearMap.BilinForm.orthogonal`, `LinearMap.BilinForm.restrict` | готово |
| ALA.29 | Ортогонален базис (симетрична, `char K ≠ 2`) | orthogonal basis | §8 | ALA.25, ALA.28 | `exists_orthogonal_basis'` | `LinearMap.BilinForm.exists_orthogonal_basis` | готово |
| ALA.30 | Каноничен вид на антисиметрична форма — линейна теорема на Дарбу (`dim V < ∞`, `char K ≠ 2`) | linear Darboux theorem, symplectic basis | §8г | ALA.25, ALA.28 | `darbouxMatrix`, `exists_symplectic_basis` | — | готово |
| ALA.31 | Псевдоортонормиран базис над ℝ; закон за инерцията на Силвестър | pseudo-orthonormal basis, signature | §8 | ALA.29 | `exists_pseudoOrthonormal_basis`, `card_pos_eq_sigPos`, `card_pos_basis_indep` | `QuadraticForm.isometryEquivWeightedSumSquares`, `sigPos`, `sigNeg` | готово |
| ALA.32 | Задача: `(A, B) ↦ tr(AB)` върху `Mat_n(ℝ)` — симетрична, неизродена; сигнатура `(n(n+1)/2, n(n-1)/2)` (броят на `η = ±1` в псевдоортонормиран базис); `M = S + A`, `tr(SA) = 0` | trace form | §8д | ALA.17, ALA.31 | `traceForm`, `traceForm_apply_tr`, `traceForm_isSymm`, `traceForm_nondegenerate`, `symMat`, `skewMat`, `traceForm_symMat_skewMat`, `symMat_sup_skewMat`, `finrank_symMat`, `traceForm_signature` | `sigPos` (инструмент) | готово |

### §9 Тензорно произведение (`S09_TensorProduct`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.33 | Тензорно произведение `V ⊗ W`; универсално свойство | tensor product | §9 | ALA.08 | `tmul_bilinear`, `tensor_universal`, `biLinEquivHomTensor` | `TensorProduct`, `TensorProduct.lift` | готово |
| ALA.34 | Конструкция: свободно пространство / билинейни релации | construction of `V ⊗ W` | §9 | ALA.05, ALA.19 | `bilinGenerators`, `bilinRel`, `TensorConstr`, `tmulC`, `toTensor`, `tensorConstrEquiv` | `TensorProduct` (чрез `AddCon`) | готово |
| ALA.35 | Базис `{eᵢ ⊗ fⱼ}`; характеризация на `V ⊗ W` | basis of `V ⊗ W` | §9 | ALA.09, ALA.33 | `tensorBasis`, `tensor_char`, `tensor_char_any_basis` | `Basis.tensorProduct` | готово |
| ALA.35a | Съответствие с Mathlib (по указание, 18.12.2026): всяко от трите определения а)–в) задава `V ⊗ W` с точност до единствен изоморфизъм, съгласуван с `⊗`, и тензорното произведение на Mathlib е едно от тях | tensor product ↔ Mathlib | §9а–в | ALA.33–ALA.35 | `tensor_unique_of_universal`, `tensorEquivOfUniversal`, `tensorEquivOfUniversal_tmul`, `tensor_lift_unique`, `tensor_char`, `tensorConstrEquiv` | `TensorProduct` | готово |
| ALA.36 | Тензорно произведение на изображения `A ⊗ B` | tensor product of maps | §9 | ALA.33 | `oprTensor`, `oprTensor_tmul`, `oprTensor_unique`, `oprTensor_comp` | `TensorProduct.map` | готово |
| ALA.37 | Зависимост от полето (`ℂ ⊗_ℂ ℂ` vs `ℂ ⊗_ℝ ℂ`); комплексификация | complexification | §9 | ALA.33 | `finrank_tensor_CC`, `finrank_tensor_CR`, `tensor_field_matters`, `complexification`, `complexificationEquivProd` | `Module.finrank_tensorProduct`, `Algebra.TensorProduct` | готово |

### §10 Естествени изоморфизми (`S10_NaturalIsos`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.38 | `K ⊗ V ≅ V`, асоциативност, `τ : V ⊗ W ≅ W ⊗ V` | unitor, associator, braiding | §10 | ALA.33 | `tensorSelf`, `tensorAssoc`, `tau` | `TensorProduct.lid`, `TensorProduct.assoc`, `TensorProduct.comm` | готово |
| ALA.39 | `(V ⊕ W)* ≅ V* ⊕ W*`; `(U ⊕ V) ⊗ W ≅ U⊗W ⊕ V⊗W` | dual of a sum, distributivity | §10 | ALA.23, ALA.33 | `dualProdEquiv`, `tensorProdLeft` | `Module.dualProdDualEquivDual`, `TensorProduct.prodLeft` | готово |
| ALA.40 | `V* ⊗ W ≅ Hom(V, W)` (`dim V < ∞`) | `V* ⊗ W ≅ Hom(V,W)` | §10 | ALA.07, ALA.33 | `dualTensorHom_tmul`, `homEquivDualTensor`, `dualTensorHom_identity`, `dualTensorHom_matrix` | `dualTensorHom`, `dualTensorHomEquiv` | готово |
| ALA.41 | `V* ⊗ W* ≅ (V ⊗ W)*` | dual of a tensor product | §10 | ALA.07, ALA.33 | `oprDual`, `dualDistrib_eq_oprDual`, `dualTensorEquiv` | `TensorProduct.dualDistrib`, `TensorProduct.dualDistribEquiv` | готово |
| ALA.42 | `Hom(V,W) ⊗ Hom(V',W') ≅ Hom(V⊗V', W⊗W')` | | §10 | ALA.36 | `homTensorEquiv`, `homTensorEquiv_tmul` | `homTensorHomEquiv` | готово |
| ALA.43 | Комутативна диаграма: `(φ ⊗ w)* = …` | naturality of `V*⊗W ≅ Hom` | §10 | ALA.14, ALA.40 | `dualMap_dualTensorHom`, `conj_dualTensorHom` | `LinearMap.dualMap` | готово |

### §11 Тензорна алгебра (`S11_TensorAlgebra`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.44 | Тензорна степен `V^{⊗n}`; `V^{⊗0} = K`, `V^{⊗n} ⊗ V^{⊗m} ≅ V^{⊗(n+m)}` (конкатенация) | tensor power | §11 | ALA.33 | `tensorPowerZero`, `tensorPowerMul`, `tensorPowerMul_tprod` | `TensorPower` (`⨂[K]^n V`), `TensorPower.mulEquiv` | готово |
| ALA.44a | Съответствие (по указание, 18.12.2026): итерираното `V ⊗ ⋯ ⊗ V` (`V^{⊗0} = K`, `V^{⊗1} = V`, `V^{⊗(n+1)} = V^{⊗n} ⊗ V`) `≅ ⨂[K]^n V` | iterated tensor power | §11 | ALA.33, ALA.44 | `iterTensorPower`, `iterTmul`, `iterTensorPowerEquiv`, `iterTensorPowerEquiv_tmul` | `PiTensorProduct` | готово |
| ALA.45 | Тензорна алгебра `T(V) := ⊕ₙ V^{⊗n}` (определението на конспекта; умножение — `⊗`, единица `1 ∈ K`); асоциативност; „Теорема.“ (универсално свойство) | tensor algebra | §11 | ALA.23, ALA.44 | `TV`, `TV_of_mul_of`, `TV_one`, `tvι`, `tvι_apply`, `TV_mul_assoc`, `TV_universal` | `TensorAlgebra` (само инструмент: `tensorAlgebraEquivDirectSum`, `tensorAlgebraEquivDirectSum_ι`, `tensorAlgebra_universal`) | готово |

### §12 Симетрична и антисиметрична степен (`S12_SymAntisym`) — `char K = 0`

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.46 | Действие на `𝔖_n` върху `V^{⊗n}`; `sgn`; вгражданията `𝔖_n, 𝔖_m ↪ 𝔖_{n+m}` | permutation action | §12а | ALA.44 | `permAct`, `permAct_tprod`, `permAct_mul`, `sgnK`, `blockL`, `blockR` | инструмент | готово |
| ALA.47 | Проектори `P_s`, `P_a` върху `V^{⊗n}` и върху `T(V) = ⊕V^{⊗n}`; обща рамка `P_χ` | symmetrizer, antisymmetrizer | §12а | ALA.46 | `Ps`, `Pa`, `Ptot`, `IsSymmetrizer`, `isSymmetrizer_s`, `isSymmetrizer_a` | — | готово |
| ALA.47a | „Лема.“: `P_χ² = P_χ`; `P_χ(P_χ(ω₁)⊗⋯⊗P_χ(ωₖ)) = P_χ(ω₁⊗⋯⊗ωₖ)` в `T(V)` | — | §12а | ALA.47 | `Ps_idem`, `Pa_idem`, `IsSymmetrizer.idem`, `IsSymmetrizer.mulEquiv_left/right`, `IsSymmetrizer.Ptot_mul_left/right`, `IsSymmetrizer.Ptot_prod` | — | готово |
| ALA.48 | `S^n(V) := P_s(V^{⊗n})`, `S(V) := ⊕ S^n(V)`; `S⁰(V) = K` | symmetric power / algebra | §12б | ALA.47 | `SymPow`, `SymPowAll`, `mem_symPow_iff`, `symPow_zero` | — | готово |
| ALA.49 | `Λ^n(V) := P_a(V^{⊗n})`, `Λ(V) := ⊕ Λ^n(V)`; `Λ^n = 0` при `n > dim V`; `Λ^{dim V} ≅ K` | exterior power / algebra | §12б, §13е | ALA.47 | `AltPow`, `AltPowAll`, `mem_altPow_iff`, `altPow_eq_bot`, `altPow_zero`, `altPow_finrank_top` | — | готово |
| ALA.49a | Забележка: `S(V) := P_s(T(V)) = ⊕ P_s(V^{⊗n})` — формализацията приема дясната страна за определение и доказва каноничен изоморфизъм с `P_χ(T(V)) ⊆ T(V)` | — | §12б | ALA.48, ALA.49 | `IsSymmetrizer.rangeEquiv`, `IsSymmetrizer.rangeEquiv_apply` | — | готово |
| ALA.50 | `ω₁ ⊙ ω₂ := P_s(ω₁⊗ω₂)`, `ω₁ ∧ ω₂ := P_a(ω₁⊗ω₂)` | symmetric / wedge product | §12б | ALA.47a | `IsSymmetrizer.gsemiring`, `symPow_of_mul_of`, `altPow_of_mul_of`, `symPow_of_tprod`, `altPow_of_tprod` | — | готово |
| ALA.51 | „Теорема.“ а) `S(V)` с `⊙` — комутативна асоциативна градуирана алгебра с 1; б) `Λ(V)` с `∧` — асоциативна градуирана, градуирано-комутативна алгебра с 1 | — | §12б | ALA.50 | `instGCommRingSymPow`, `instGRingAltPow`, `instGAlgebraSymPow`, `instGAlgebraAltPow`, `altPow_gradedComm` | `DirectSum` (инструмент) | готово |
| ALA.52 | Универсални свойства на `S(V)` (в комутативни алгебри) и на `Λ(V)` (при `φ(v)² = 0`) | universal properties | §12б (частни случаи) | ALA.51 | `ιS`, `ιA`, `symPowAll_universal`, `altPowAll_universal`, `IsSymmetrizer.algHom_ext`, `IsSymmetrizer.liftAlg` | — | готово |
| ALA.53 | `Com(V) := S(V₀) ⊗ Λ(V₁)`; `Com(V)` е `ℤ₂`-градуирана, градуирано-комутативна алгебра с 1, `V → Com(V)` е градуирано; „Теорема.“: универсалното свойство спрямо градуирано-комутативни алгебри (еднозначност сред всички морфизми) | supercommutative algebra | §12б | ALA.52 | `Com`, `comι`, `comGrade`, `comGradedAlgebra`, `com_gradedComm`, `comι_mem_zero`, `comι_mem_one`, `com_universal`, `com_algHom_ext` | — | готово |
| ALA.54 | `K[x¹,…,x^N]` — свободната комутативна асоциативна алгебра с 1, породена от `x^j` | free commutative algebra (polynomials) | §12в (определение на автора) | — | `CommRel`, `PolyAlg`, `xgen`, `polyAlg_mul_comm` | `FreeAlgebra`, `RingQuot` (инструмент) | готово |
| ALA.55a | `Λ_K[θ¹,…,θ^M]` — породена от `θ^k` с `θ^kθ^l = -θ^lθ^k` (грасманова алгебра) | Grassmann algebra | §12в | — | `GrassmannRel`, `Grassmann`, `θ`, `θ_anticomm`, `sq_eq_zero_of_θ` | `FreeAlgebra`, `RingQuot` (инструмент) | готово |
| ALA.56a | „Теорема.“: `∃!` изоморфизъм `S(V) ≅ K[x¹,…,x^N]`, `e_j ↦ x^j`; `Λ(V) ≅ Λ_K[θ]`; „Обобщение.“: `∃!` `Com(V) ≅ K[x] ⊗ Λ_K[θ]` | — | §12в | ALA.52–ALA.55a | `symPowAll_equiv_polyAlg`, `altPowAll_equiv_grassmann`, `com_equiv`, `com_algHom_ext_basis` | — | готово |
| ALA.57a | Базиси: `e_{μ₁}⊙⋯⊙e_{μₙ}` (`μ₁ ≤ ⋯ ≤ μₙ`) на `S^n(V)`; `e_{μ₁}∧⋯∧e_{μₙ}` (`μ₁ < ⋯ < μₙ`) на `Λ^n(V)`; съответствия с `x^{μ₁}⋯x^{μₙ} = ∏(x^j)^{r_j}` и `θ^{μ₁}⋯θ^{μₙ}` | bases | §12г | ALA.56a | `symPowBasis`, `altPowBasis`, `symPowAll_equiv_polyAlg_tprod`, `list_prod_xgen`, `altPowAll_equiv_grassmann_tprod` | инструмент | готово |
| ALA.58a | „Задача.“: `x³ + yz²` ↔ `θ = e¹⊙e¹⊙e¹ + e²⊙e³⊙e³ ∈ S³(V^*)`; като 3-линейна форма `θ(u,v,w) = u¹v¹w¹ + (u²v³w³+u³v²w³+u³v³w²)/3`; `θ(x,x,x) = x³+yz²`, поляризация | polarization | §12, Задача | ALA.56a | `thetaTensor`, `thetaTensor_mem`, `thetaTensor_corresponds`, `thetaTensor_form`, `thetaForm`, `thetaForm_diag`, `thetaForm_polarization` | — | готово |
| ALA.59a | `Fock(V) := Com(V)`; бозонно (`V` чисто четно) `≅ S(V₀)`; фермионно (`V` чисто нечетно) `≅ Λ(V₁)` | Fock space | §12д | ALA.53 | `Fock`, `fockEquivBosonic`, `fockEquivFermionic`, `symPowAll_equiv_of_subsingleton`, `altPowAll_equiv_of_subsingleton` | — | готово (без хилбертовите забележки) |
| ALA.59b | Проверими примери: `P_s(v⊗w) = ½(v⊗w + w⊗v)`, `P_a(v⊗w) = ½(v⊗w − w⊗v)`; `v⊙w = w⊙v`, `v∧w = −w∧v`, `v∧v = 0`; `dim S²(ℝ²) = 3`, `dim S³(ℝ²) = 4`, `dim Λ²(ℝ³) = 3`, `dim Λ³(ℝ³) = 1` | examples | §12 (проверка) | ALA.47–ALA.57a | `S12_Examples.lean`: `example_Ps_two`, `example_Pa_two`, `example_odot_comm`, `example_wedge_anticomm`, `example_wedge_self`, `example_dim_S2_R2`, `example_dim_S3_R2`, `example_dim_L2_R3`, `example_dim_L3_R3` | — | готово |

### §13 Индуцирани структури (`S13_Induced`)

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALA.55 | Индуцирано скаларно произведение `g̃` върху `V^*` | induced form on the dual | §13а | ALA.26 | `dualForm`, `dualForm_hat`, `dualForm_nondegenerate`, `dualForm_isSymm`, `dualForm_isAntisymm` | инструмент | готово |
| ALA.56 | `g₁ ⊕ g₂` и `g₁ ⊗ g₂`; (1)–(4) | sum and tensor product of forms | §13б | ALA.24, ALA.33 | `sumForm`, `tensorForm`, `sumForm_nondegenerate`, `tensorForm_nondegenerate`, `sumForm_isSymm`, `tensorForm_isSymm`, `sumForm_isAntisymm`, `tensorForm_isAntisymm`, `tensorForm_isSymm_of_antisymm` | инструмент | готово |
| ALA.57 | Тензори от тип `(r,s)`; `g^{⊗r}`; индуцираното скаларно произведение; `g^{⊗r}` неизродено и симетрично | tensors of type (r,s) | §13в, ж | ALA.44, ALA.55, ALA.56 | `TensorType`, `tensorPowerForm`, `tensorTypeForm`, `tensorPowerForm_nondegenerate`, `tensorPowerForm_isSymm` | инструмент | готово |
| ALA.58 | `A^{⊗r}`, `A^{*⊗s}`, `A^{⊗r}⊗((A⁻¹)^*)^{⊗s}`; `A^{⊙r}`, `A^{∧r}`; комутират с `P_s`, `P_a` | induced maps | §13г, д | ALA.36, ALA.47 | `tensorPowerMap`, `dualTensorPowerMap`, `tensorTypeMap`, `tensorPowerMap_Ps`, `tensorPowerMap_Pa`, `symPowMap`, `altPowMap` | инструмент | готово |
| ALA.59 | `A^{∧n} = det A · 1` при `n = dim V`; „Задача.“: матрицата на `A^{∧r}` в базиса `e_μ∧` — минорите на `A` | determinant, minors | §13е | ALA.49, ALA.58 | `alternating_eq_det_smul`, `altPow_finrank_top`, `altPowMap_top_eq_det`, `altPowBasis_repr`, `altPowMap_matrix` | `LinearMap.det` (инструмент) | готово |
| ALA.60 | ж) Gram-матрици: `g^{⊗r}(e_μ∧,e_ν∧) = δ η_μ/r!`, `g^{⊗r}(e_μ⊙,e_ν⊙) = δ η_μ r₁!⋯r_N!/r!`; `g^{∧r} := r! g^{⊗r}|_Λ`; `g^{⊙r}|_{e_μ⊙}` (за удобство) и инвариантният `g^{⊙r}`; (псевдо)ортонормираност на базисите | normalizations | §13ж | ALA.57, ALA.57a | `gram_tprod`, `gram_wedge`, `gram_odot`, `card_perm_comp_eq`, `norm_wedge_basis`, `wedgeForm`, `wedgeForm_basis`, `odotFormBasis`, `odotFormBasis_basis`, `odotForm`, `odotForm_basis` | инструмент | готово |

## Понятия — ALG

**Състояние на ALG (2026-12-18):** 10 файла + `Duplicates.lean`; `lake build` минава; **0 `sorry`**;
`#print axioms` за 23 основни теореми — само `propext`, `Classical.choice`, `Quot.sound`.
Поле `𝕂` — произволно (авторът: `ℝ` или `ℂ`); `2 ≠ 0` или `char 𝕂 = 0` — изрично, където е нужно.

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| ALG.01 | Алгебра (обща): линейно пространство с „умножение“ `□` и аксиома „билинейност“ | algebra (general) | стр. 1 | ALA.01, ALA.08 | `Alg`, `Alg.equivBilin`, `Alg.axiom_iff_isBilinear` | — (`Alg.ofMul`: Mathlib ⇒ автор) | готово |
| ALG.02 | Примери 1)–5): нулево умножение, `𝕂`, `ℍ`, `Mat_n(𝕂)`, Йордан; комутатор | examples | стр. 1–2 | ALG.01 | `zeroAlg`, `fieldAlg`, `Quat`, `quatAlg`, `matAlg`, `jordanAlg`, `commutatorAlg` | `Matrix` (основа) | готово |
| ALG.03 | (а) реални/комплексни; ограничаване на скаларите | real/complex algebras | стр. 2 | ALG.01 | `Alg.restrictScalars`, `Alg.complexToReal` | `Module.complexToReal` (основа) | готово |
| ALG.04 | (б)–(е) комутативна, антикомутативна, с единица, с деление, асоциативна; „некомутативна“ | types of algebras | стр. 2–3 | ALG.01 | `Alg.IsComm`, `Alg.IsAnticomm`, `Alg.IsUnitElem`, `Alg.HasUnit`, `Alg.IsDivision`, `Alg.IsAssoc`, `Alg.IsNoncomm` | — | готово |
| ALG.05 | (г) i), ii): единицата е единствена; антикомутативна с 1 ⇒ 0 (при `2 ≠ 0`) | unit facts | стр. 2 | ALG.04 | `Alg.unit_unique`, `Alg.anticomm_unit_eq_zero`, `Alg.anticomm_unit_counterexample` | — | готово |
| ALG.06 | Типовете на примерите (вкл. „защо?“) | types of the examples | стр. 2–3 | ALG.02, ALG.04 | `quatAlg_isDivision`, `matAlg_not_isDivision`, `jordanAlg_not_isAssoc`, `commutatorAlg_not_isAssoc`, … | — | готово |
| ALG.07 | Упражнение: обратният е единствен | uniqueness of inverses | стр. 3 | ALG.04 | `Alg.inverse_unique` | — | готово |
| ALG.08 | Морфизъм; морфизъм с единица `π(1)=1` | morphism | стр. 3 | ALG.01 | `Alg.Hom`, `Alg.Hom.IsUnital` | — | готово |
| ALG.09 | Изо/моно/епи/ендо/авто; подалгебра; влагане; Теорема „изо“ = „моно“ и „епи“ | iso, mono, epi | стр. 4 | ALG.08 | `Alg.Hom.IsIso`, `Alg.Hom.isIso_iff`, `Alg.Hom.inv`, `Alg.IsSubalg`, `Alg.inclusion` | `Function.Bijective` (D) | готово |
| ALG.10 | Пример `q ↦ q̂ : ℍ → Mat₂(ℂ)` — мономорфизъм на реални алгебри | q̂ | стр. 4 | ALG.02, ALG.09 | `qhat`, `qhat_isMono`, `qhat_range_not_complex` | — | готово |
| ALG.11 | 1) `Γ`-градуирано пространство/абелева група | graded space/group | стр. 5 | ALA.22, ALA.23 | `IsGraded`, `IsGradedSpace`, `IsGradedGroup` | `DirectSum.IsInternal` (D) | готово |
| ALG.12 | 2) `Γ`-градуирана алгебра (обща), пръстен | graded algebra/ring | стр. 5 | ALG.01, ALG.11 | `IsGradedAlg`, `IsGradedRing` | — | готово |
| ALG.13 | 3) четност, знак `(−1)^{[γ]₂[γ']₂}`, градуирано комутативна алгебра/пръстен | graded commutative | стр. 5 | ALG.12 | `sgn`, `IsGradedCommAlg`, `IsGradedCommRing`, `parZ` | — | готово |
| ALG.14 | 4) градуиран модул над пръстен/алгебра | graded module | стр. 6 | ALG.12 | `IsGradedModule`, `AlgModule`, `IsGradedAlgModule` | — | готово |
| ALG.15 | 5) градуирана `𝒜`-/`ℛ`-алгебра | graded 𝒜-algebra | стр. 6 | ALG.13, ALG.14 | `IsGradedAlgAlgebra`, `IsGradedRingAlgebra` | — | готово |
| ALG.16 | 6)(i) тензорно произведение на градуирани пространства | tensor product of graded spaces | стр. 6 | ALA.33, ALG.11 | `tensorGrading`, `isGraded_tensorGrading` | `TensorProduct` (основа) | готово |
| ALG.17 | 6)(ii) **тензорно произведение на градуирани алгебри** `𝒜 ⊗ ℬ` | tensor product of graded algebras | стр. 6 | ALG.12, ALG.16 | `tensorAlg` | — | готово |
| ALG.18 | 6)(ii) **градуирано-тензорно** (**Кошулево-тензорно**) **произведение на градуирани алгебри** `𝒜 ⊗̂ ℬ` | graded (Koszul) tensor product | стр. 6; указание 18.12 | ALG.13, ALG.16 | `gradedTensorAlg`, `isGradedCommAlg_gradedTensorAlg`, `tensorAlg_not_gradedComm` | — | готово |
| ALG.19 | 6)(iii) `M ⊗_ℛ N` над градуирано комутативен `ℛ`; десен модул `m·r` | tensor product over ℛ | стр. 6 | ALG.13, ALG.14, ALG.16 | `rightAct`, `TensorOver`, `isGradedModule_tensorOver` | — | готово (без `ℬ ⊗̂_𝒜 ℬ'`) |
| ALG.20 | (К1)–(К8) консистентност: `1 ∈ 𝒜₀`, нечетни квадрати = 0, нулева четност, суперкомутативност, пренасяне на `ℕ`-градуировки | consistency | стр. 6 | ALG.11–ALG.19 | `unit_mem_zero`, `one_mem_zero_ring`, `IsGradedCommAlg.mul_self_eq_zero`, `isGradedCommAlg_zero_iff`, `IsSuperCommAlg`, `regradeGr` | — | готово |
| ALG.21 | (К9) интеграция: `T(V)`, `S(V)`, `Λ(V)`, `Com(V)` като алгебри по автора; универсални свойства с морфизми с единица | integration | стр. 6; т. 11–12 | ALA.45, ALA.48, ALA.49, ALA.52, ALA.53, ALG.08, ALG.13 | `TV_universal_alg`, `TV_hom_not_unique`, `altAlg_isGradedCommAlg`, `symAlg_not_isGradedCommAlg_parZ`, `comAlg_isSuperCommAlg` | `Ring`, `Algebra` (инструмент) | готово |

## Понятия — DIF

**Състояние на DIF (2026-12-18):** 5 файла + `Duplicates.lean` в `PersonalBasicMath/BasicDifferentialAlgebra/`
(пространство `PersonalBasicMath.DiffAlg`); `lake build` минава; **0 `sorry`**; `#print axioms` за 23 основни
теореми — само `propext`, `Classical.choice`, `Quot.sound`. `Γ` — произволна адитивна абелева група, `𝕂` —
произволно поле, алгебрата `𝒜` — произволна `Γ`-градуирана (без асоциативност и комутативност, освен където
е казано). Главен раздел в nikipedia: Basic Differential Algebra (DIF.01–DIF.06 са статии в Rings, Algebras,
Gradings; W15, W16).

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| DIF.01 | Градуиран морфизъм от степен `γ`: линейно `X : V → W` с `X(V_γ') ⊆ W_{γ+γ'}`; `Hom^γ(V,W)` | graded morphism of degree γ | стр. 1 | ALA.03, ALA.06, ALG.11 | `homDeg`, `mem_homDeg` | — (`LinearMap` — основа) | готово |
| DIF.02 | `Hom^•(V,W) = ⊕_γ Hom^γ(V,W)` — `Γ`-градуирано пространство (сумата е пряка; външната пряка сума се изобразява изоморфно) | graded Hom space | стр. 1 | DIF.01, ALA.22, ALA.23 | `homGr`, `homGrDeg`, `homDeg_iSupIndep`, `homGr_isGraded`, `homGrEquiv` | `DirectSum.IsInternal` (основа) | готово |
| DIF.03 | `End^•(V)` — `Γ`-градуирана асоциативна алгебра с умножение композицията и единица `id_V ∈ End^0(V)` | graded endomorphism algebra | стр. 1 | DIF.02, ALG.04, ALG.12 | `endAlg`, `endGr`, `endDeg`, `mul_mem_homDeg`, `endAlg_isGradedAlg`, `endAlg_isAssoc`, `endAlg_isUnitElem` | `Module.End`, `Subalgebra` (основа) | готово |
| DIF.04 | Градуиран комутатор `[a,a']_gr = aa' − (−1)^{[γ]₂[γ']₂}a'a`, продължен билинейно; `GrLie(𝒜)` | graded commutator | стр. 1 | ALG.12, ALG.13 | `grBr`, `grLie`, `grBr_homog`, `grBr_unique`, `grLie_mul_mem` | `Ring.lie_def` (неградуиран) | готово |
| DIF.05 | `Γ`-градуирана алгебра на Ли: градуирана антисиметричност и градуирано тъждество на Якоби (изписано); форма „Лайбниц“; `GrLie(𝒜)` за асоциативна `𝒜` | graded Lie algebra | стр. 1 | DIF.04, ALG.12, ALG.13 | `IsGradedLieAlg`, `IsGradedLieAlg.leibniz`, `grLie_isGradedLieAlg` | `LieRing`, `LieAlgebra` (неградуирани) | готово |
| DIF.06 | Градуирана подалгебра на Ли `𝔥 = ⊕_γ (𝔥 ∩ 𝔤_γ)`, `[𝔥,𝔥] ⊆ 𝔥` | graded Lie subalgebra | стр. 1 | DIF.05 | `IsGradedSubspace`, `restrictGr`, `isGradedSubspace_iff`, `IsGradedLieSubalg`, `IsGradedLieSubalg.isGradedLieAlg` | `LieSubalgebra` | готово |
| DIF.07 | Градуирано диференциране от степен `γ`: `X(a□a') = X(a)□a' + (−1)^{[γ]₂[γ']₂} a□X(a')` (`a ∈ 𝒜_γ'`, `a' ∈ 𝒜`); `Der^γ(𝒜)`, `Der^•(𝒜) ⊆ End^•(𝒜)` | graded derivation | стр. 1 | DIF.03, ALG.12, ALG.13 | `derDeg`, `derGr`, `derSub`, `derDeg_iSupIndep`, `derGr_le_homGr`, `derGr_inf_homDeg` | `Derivation`, `LieDerivation` (степен 0) | готово |
| DIF.08 | „Теорема“: `Der^•(𝒜)` е `Γ`-градуирана подалгебра на Ли на `GrLie(End^•(𝒜))` | Der is a graded Lie subalgebra | стр. 1 | DIF.04, DIF.06, DIF.07, DIF.09 | `derSub_isGradedLieSubalg`, `derSub_isGradedLieAlg` | — | готово |
| DIF.09 | „Теорема А.“ за произволна `Γ`-градуирана алгебра: `[X,Y]_gr ∈ Der^{γ+δ}(𝒜)`; градуирана комутативност не е нужна | Theorem A | стр. 2–3 | DIF.07 | `grComm_mem_derDeg` | — | готово |
| DIF.10 | Записките (`Γ = ℤ`): диференциране от степен `t`, `T(α□β) = Tα□β + (−1)^{t|α|}α□Tβ`; „Теорема А.“ с `R = TS − (−1)^{ts}ST`, `r = t + s` | derivation of degree t | стр. 2–3 | DIF.07, DIF.09, ALG.21 | `IsDiffZ`, `sgn_parZ_cast`, `isDiffZ_iff`, `theoremA`, `theoremA_leibniz`, `altGr_neg` | `Derivation` | готово (`Ω(M)` не е формализирано) |
| DIF.11 | Примери: операторът на степента `N ∈ Der^0(𝒜)`; `[N,X] = t·X` за `X ∈ End^t(𝒜)`; `id` не е диференциране | examples | — | DIF.03, DIF.07 | `degOp`, `degOp_mem_derDeg`, `degOp_comm`, `degOp_grComm`, `one_not_mem_derDeg` | — | готово |

## Понятия — POL

**Състояние на POL (2026-12-18):** 5 файла + `Duplicates.lean` в `PersonalBasicMath/Polynomials-PowerSeries/`
(пространство `PersonalBasicMath.Poly`); `lake build` минава; **0 `sorry`**; `#print axioms` за 20 основни
теореми — само `propext`, `Classical.choice`, `Quot.sound`. `Γ` — произволна адитивна абелева група, `𝕂` —
произволно поле, `N` — произволно естествено число. Главен раздел в nikipedia: Polynomials and Power Series.

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| POL.01 | `𝕂[x⃗] := 𝕂[x_1,…,x_N]` — асоциативната `𝕂`-алгебра с `1`, породена от `x_1,…,x_N` със съотношения `x_jx_k = x_kx_j`; свободна комутативна (C7) | polynomial algebra | абзац 2 | ALG.01, ALG.04, ALG.08 | `Rel`, `PolyAlg`, `X`, `X_mul_X`, `polyAlg_mul_comm`, `instCommRing`, `lift`, `lift_X`, `hom_ext`, `existsUnique_lift`, `existsUnique_lift_comm` | `FreeAlgebra`, `RingQuot` (основа); `MvPolynomial` (инструмент) | готово |
| POL.02 | Елементите на `𝕂[x⃗]` са полиноми с коефициенти в `𝕂`: мономите `x⃗^α` образуват базис, `x⃗^αx⃗^β = x⃗^{α+β}` | monomial basis | абзац 2 | POL.01, ALA.09, ALA.11 | `mono`, `mono_zero`, `mono_add`, `mono_single`, `map_mono`, `toMv`, `ofMv`, `equivMv`, `monoBasis`, `monoBasis_apply`, `coeffEquiv`, `sum_coeff_smul_mono`, `coeffEquiv_symm_single`, `coeffEquiv_mono`, `coeffEquiv_X` | `MvPolynomial.basisMonomials` (инструмент) | готово |
| POL.03 | `V[x⃗] := {p | p е полином на (x_1,…,x_N) с коефициенти във V}` | polynomials with coefficients in V | абзац 3 | ALA.05, POL.02 | `PolyV`, `vmono`, `sum_vmono` | `Finsupp` (основа) | готово |
| POL.04 | `V[x⃗]^γ := V^γ[x⃗]`; Теорема `V[x⃗] = ⊕_γ V[x⃗]^γ` | grading of V[x⃗] | абзац 3 | POL.03, ALG.11 | `polyDeg`, `mem_polyDeg`, `vmono_mem_polyDeg`, `polyDeg_induction`, `polyDeg_isGraded` | `DirectSum.IsInternal` (основа) | готово |
| POL.05 | Pullback `A^* : V[x⃗] → V[x⃗]`, `p(x⃗) ↦ p(Ax⃗)` за `A ∈ Mat_N(𝕂)` (`(Ax⃗)_j = Σ_k A_{jk}x_k`, `p(Ax⃗) = Σ_α v_α(Ax⃗)^α`) | pullback | абзац 4 | POL.01, POL.03 | `tensorEquiv`, `tensorEquiv_tmul_apply`, `tensorEquiv_symm_vmono`, `tensorEquiv_mono_tmul`, `evalAt`, `evalAt_apply`, `evalAt_vmono`, `evalAt_eq`, `linSub`, `substAlg`, `pull`, `pull_apply`, `pull_apply_apply`, `pull_eq` | `MvPolynomial.aeval` (несравнено) | готово |
| POL.06 | `A^* ∈ End^0(V[x⃗])`, `(AB)^* = B^*A^*` (`1^* = id`) | pullback is degree-preserving and anti-multiplicative | абзац 4 | POL.04, POL.05, DIF.01 | `substAlg_mul`, `substAlg_one`, `pull_mul`, `pull_one`, `pull_mem_endDeg` | — | готово |
| POL.07 | За `A ∈ GL(N,𝕂)`: `A^{*-1}` е действие върху `V[x⃗]` (`A^{*-1} = (A^*)^{-1} = (A^{-1})^*`, действие отляво) | GL-action | абзац 5 | POL.06 | `pullEquiv`, `pullEquiv_apply`, `pullEquiv_symm_apply`, `glAct`, `glAct_apply`, `glAct_mem_endDeg` | `Matrix.GeneralLinearGroup` (основа) | готово |
| POL.08 | Теорема а): `𝒜[x⃗]` е `Γ`-градуирана алгебра от същия тип като `𝒜` — асоциативна, с единица, градуирано комутативна, градуирана на Ли (умножението `(a x⃗^α)□(b x⃗^β) = (a□b)x⃗^{α+β}`); съгласуваност с `𝕂[x⃗]` | polynomial algebra over a graded algebra | Теорема а) | POL.03, POL.04, ALG.02, ALG.12, ALG.13, DIF.05 | `polyBilinAux`, `polyBilin`, `polyBilin_single`, `polyBilin_mem`, `polyAlgX`, `polyAlgX_mul_single`, `polyAlgX_mul`, `polyAlgX_isGradedAlg`, `polyAlgX_isAssoc`, `polyAlgX_isUnitElem`, `polyAlgX_isGradedCommAlg`, `polyAlgX_isGradedLieAlg`, `coeffEquiv_mul`, `coeffEquiv_one` | `AddMonoidAlgebra`, `MvPolynomial` (несравнени) | готово |
| POL.09 | Градуирано антикомутативна алгебра: `a□a' = −(−1)^{[γ]₂[γ']₂}a'□a`; Теорема а) за нея | graded anticommutative algebra | Теорема а) | ALG.12, ALG.13 | `IsGradedAnticommAlg`, `polyAlgX_anticomm`, `polyAlgX_isGradedAnticommAlg` | — | готово |
| POL.10 | Теорема б): `V` — `Γ`-градуиран `𝒜`-модул (`𝒜` асоциативна, с единица) ⇒ `V[x⃗]` е `Γ`-градуиран `𝒜[x⃗]`-модул | polynomial module | Теорема б) | POL.08, ALG.14 | `polyModule`, `polyModule_act_single`, `polyModule_isGraded` | `PolynomialModule` (несравнен) | готово |

## Понятия — PSR

**Състояние на PSR (2026-12-18):** 7 файла + `Duplicates.lean` в `PersonalBasicMath/Polynomials-PowerSeries/PowerSeries/`
(пространство `PersonalBasicMath.PowSer`); `lake build` минава; **0 `sorry`**; `#print axioms` за 15 основни
теореми — само `propext`, `Classical.choice`, `Quot.sound`. За `V[[x⃗]]` при градуирано `V` — три алтернативи
(I), (II), (III), всички формализирани; правило A11: при всяко приложение се пита в коя се работи. Главен раздел в
nikipedia: Polynomials and Power Series.

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| PSR.01 | `V[[x⃗]]`: формалните редове `Σ_α v_α x⃗^α` — всички фамилии `(v_α)`; `V[x⃗] ⊆ V[[x⃗]]`; отрязване и съвпадение до `γ` | formal power series | т. 1) | ALA.04, POL.03 | `PowV`, `ofPoly`, `ofPoly_apply`, `ofPoly_injective`, `trunc`, `trunc_apply`, `Agree` (+ `.refl/.symm/.trans/.mono/.add/.smul`), `agree_ofPoly_trunc`, `eq_of_agree` | `MvPowerSeries` (несравнено) | готово |
| PSR.02 | Произведение на редове, индуцирано от билинейно изображение; `𝒜[[x⃗]]`, продължаваща `𝒜[x⃗]`, от същия тип като `𝒜` | power series algebra | т. 1) | PSR.01, POL.08, POL.09, ALG.04, DIF.05 | `powBilinFun`, `powBilin`, `powBilin_apply`, `sum_antidiagonal_single`, `polyBilin_apply`, `ofPoly_polyBilin`, `powBilin_agree`, `powBilin_agree_trunc`, `powBilin_mem`, `powAlgX`, `powAlgX_mul`, `powAlgX_mul_apply`, `ofPoly_polyAlgX_mul`, `powAlgX_agree`, `powAlgX_isAssoc`, `powAlgX_isUnitElem`, `powAlgX_mul_mem`, `powAlgX_comm`, `powAlgX_anticomm`, `powAlgX_antisymm`, `powAlgX_jacobi` | `MvPowerSeries.instAlgebra` (несравнено) | готово |
| PSR.03 | `𝕂[[x⃗]]`; влагането `𝕂[x⃗] → 𝕂[[x⃗]]` е морфизъм на алгебри с `1` | K[[x]] | т. 1) | PSR.02, POL.01, POL.02 | `powAlgK`, `polyToPow`, `polyToPow_mul`, `polyToPow_one`, `polyToPow_injective`, `powAlgK_isAssoc`, `powAlgK_isComm`, `powAlgK_isUnitElem` | `MvPowerSeries` (несравнено) | готово |
| PSR.04 | `V[[x⃗]]` като `𝒜[[x⃗]]`-модул | power series module | т. 1) | PSR.02, POL.10, ALG.14 | `powModule`, `powModule_act` | — | готово |
| PSR.05 | Алтернатива (I): `V[[x⃗]]^γ := V^γ[[x⃗]]` за всички редове; сумата е пряка, но може да е по-малка от `V[[x⃗]]` (контрапример) | alternative (I) | т. 1) | PSR.01, POL.04, ALG.11, ALA.22 | `powDeg`, `mem_powDeg`, `ofPoly_mem_powDeg`, `trunc_mem_polyDeg`, `powDeg_iSupIndep`, `powDeg_iSup_ne_top` | `MvPowerSeries.homogeneousComponent` (несравнено) | готово |
| PSR.06 | Алтернатива (II): градуираните редове `V[[x⃗]]_gr = ⊕_γ V^γ[[x⃗]]`; `𝒜[[x⃗]]_gr` от типа на `𝒜`; градуиран модул | alternative (II) | т. 1) | PSR.02, PSR.04, PSR.05, ALG.12, ALG.13, ALG.14, DIF.05 | `powGr`, `powGrDeg`, `restrictFamily`, `isGraded_restrict_iSup`, `powGr_isGraded`, `algRestrict`, `algRestrict_mul_coe`, `powGr_mul_mem`, `powGrAlgX`, `powGrAlgX_isGradedAlg`, `powGrAlgX_isAssoc`, `unit_mem_powGr`, `powGrAlgX_isUnitElem`, `powGrAlgX_isGradedCommAlg`, `powGrAlgX_isGradedAnticommAlg`, `powGrAlgX_isGradedLieAlg`, `powModule_act_mem`, `powGr_act_mem`, `powGrModule`, `powGrModule_isGraded` | `DirectSum.IsInternal` (основа) | готово |
| PSR.07 | Алтернатива (III): крайно много `V^γ ≠ 0` ⇒ `V[[x⃗]] = ⊕_γ V^γ[[x⃗]]`; градуирана алгебра и модул | alternative (III) | т. 1) | PSR.05, PSR.06 | `sum_proj_of_finite`, `powDeg_isGraded_of_finite`, `powGr_eq_top_of_finite`, `powAlgX_isGradedAlg_of_finite`, `powAlgX_isGradedCommAlg_of_finite`, `powAlgX_isGradedAnticommAlg_of_finite`, `powAlgX_isGradedLieAlg_of_finite`, `powModule_isGraded_of_finite` | `DirectSum.IsInternal` (основа) | готово |
| PSR.08 | Pullback `A^*P = P(Ax⃗)` върху `V[[x⃗]]`; `A^* ∈ End^0`, `(AB)^* = B^*A^*`, `1^* = id`; запазва `V[[x⃗]]_gr` | pullback on power series | т. 1) | PSR.01, PSR.05, PSR.06, POL.05, POL.06, DIF.01 | `coeffEquiv_eq_coeff`, `equivMv_X`, `isHomogeneous_linSub_prod`, `pull_single_apply_eq_zero`, `pull_apply_congr`, `powPull`, `powPull_apply`, `powPull_apply_eq`, `powPull_apply_congr`, `powPull_ofPoly`, `apply_le_degree`, `box`, `le_box_of_degree_le`, `le_box_of_degree_lt`, `powPull_mul`, `powPull_one`, `powPull_mem_endDeg`, `powPull_mem_powGr` | `MvPowerSeries.subst` (несравнено); `MvPolynomial.IsHomogeneous` (инструмент) | готово |
| PSR.09 | Действието `A ↦ A^{*-1} = (A^{-1})^*` на `GL(N,𝕂)` върху `V[[x⃗]]` | GL-action on power series | т. 1) | PSR.08, POL.07 | `powPullEquiv`, `powGlAct`, `powGlAct_apply`, `powGlAct_ofPoly`, `powGlAct_mem_endDeg` | `Matrix.GeneralLinearGroup` (основа) | готово |
| PSR.10 | `∂_{x_j}` върху `𝕂[x⃗]`, `V[x⃗]`, `𝒜[x⃗]`: диференцирания от степен 0 | partial derivative on polynomials | т. 2) | POL.02, POL.03, POL.08, DIF.01, DIF.07 | `polyDer`, `polyDer_single`, `polyDer_apply`, `polyDer_single_single`, `sub_single_add_single`, `polyDer_mem`, `polyDer_comm`, `polyDer_polyBilin`, `sgn_zero_left`, `polyDer_mem_derDeg`, `polyAlgDer`, `coeffEquiv_polyAlgDer`, `polyAlgDer_mul`, `polyAlgDer_X`, `polyAlgDer_comm` | `MvPolynomial.pderiv` (несравнено) | готово |
| PSR.11 | `∂_{x_j}` върху `𝕂[[x⃗]]`, `V[[x⃗]]`, `𝒜[[x⃗]]` (в трите алтернативи), продължаващо `∂_{x_j}` от полиномите | partial derivative on power series | т. 2) | PSR.10, PSR.02, PSR.03, PSR.05, PSR.06 | `powDer`, `powDer_apply`, `ofPoly_polyDer`, `powDer_mem`, `powDer_mem_powGr`, `powDer_comm`, `powDer_agree`, `powDer_powBilin`, `powDer_mem_derDeg`, `powGrDer`, `powGrDer_mem_derDeg`, `polyToPow_polyAlgDer`, `powDer_powAlgK_mul` | `PowerSeries.derivative` (несравнено) | готово |
| PSR.12 | Линейна топология върху линейно пространство; отворени множества; отделимост, пълнота; непрекъснати линейни и билинейни изображения; индуцирана топология | linear topology | т. 3) | ALA.02, ALA.03, ALA.08 | `LinTop` (+ `.nhds/.nonempty/.directed/.mk`), `LinTop.IsOpen`, `LinTop.isOpen_univ`, `LinTop.isOpen_empty`, `LinTop.IsOpen.inter`, `LinTop.isOpen_sUnion`, `LinTop.isOpen_of_mem`, `LinTop.IsSeparated`, `LinTop.IsComplete`, `LinTop.IsSeparated.limit_unique`, `IsContLin`, `IsContLin.isOpen_preimage`, `IsContBilin`, `LinTop.induced` | `IsLinearTopology`, `ModuleFilterBasis` (несравнени) | готово |
| PSR.13 | Попълнение; единственост на непрекъснатите (би)линейни продължения | completion | т. 3) | PSR.12 | `IsCompletion` (+ полетата), `ext_of_dense`, `bilin_ext_of_dense` | `UniformSpace.Completion`, `AbstractCompletion` (несравнени) | готово |
| PSR.14 | Формална топология върху `V[[x⃗]]`: `O_n = {P | P_α = 0 при |α| < n}`; отделима и пълна | formal topology | т. 3) | PSR.01, PSR.12 | `ordGe`, `mem_ordGe`, `ordGe_anti`, `formalTop`, `polyTop`, `polyAlgTop`, `formalTop_isSeparated`, `formalTop_isComplete` | `MvPowerSeries.order` (несравнено) | готово |
| PSR.15 | `V[[x⃗]]`, `𝕂[[x⃗]]`, `𝒜[[x⃗]]` са попълнения на `V[x⃗]`, `𝕂[x⃗]`, `𝒜[x⃗]` | completions | т. 3) | PSR.13, PSR.14, PSR.03 | `sub_trunc_mem_ordGe`, `ofPoly_isCompletion`, `polyToPow_isCompletion` | — | готово |
| PSR.16 | Произведенията, `∂_{x_j}` и `A^*` са непрекъснати и са единствените непрекъснати продължения от полиномите | continuity | т. 3) | PSR.02, PSR.04, PSR.08, PSR.11, PSR.13, PSR.15 | `degree_le_of_add_eq`, `powBilin_mem_ordGe_left`, `powBilin_mem_ordGe_right`, `powBilin_isContBilin`, `polyBilin_isContBilin`, `powDer_mem_ordGe`, `powDer_isContLin`, `polyDer_isContLin`, `powPull_mem_ordGe`, `powPull_isContLin`, `pull_isContLin`, `powBilin_unique`, `powDer_unique`, `powPull_unique` | — | готово |

Примери (без идентификатор): `powMono`, `powMono_apply`, `powMono_mem_ordGe`, `powMono_not_mem_ordGe`, `mono_single_pow`,
`powDer_powMono_single`, `geom`, `polyToPow_X_pow_apply`, `geom_agree`, `one_sub_X_mul_geom`, `powPull_mono`.

## Понятия — BDR

**Състояние на BDR (2026-12-19):** 7 файла `B01…B07` + `Duplicates.lean` в `PersonalBasicMath/BasicAlgebraicDeRhamComplex/`
(пространство `PersonalBasicMath.DeRham`); `lake build` минава (18559 задачи); **0 `sorry`**; `#print axioms` за 14 основни
теореми — само `propext`, `Classical.choice`, `Quot.sound`. Знакът е произволен комутационен множител върху `Γ×ℤ₂` с (И1), (И2)
(при `2 ≠ 0` — точно семейството `ε_c`); алтернативи (А) `ε_A`, (В) `ε_B` и общото `ε_c`; правило A12: при всяко приложение се пита
в коя се работи. Главен раздел в nikipedia: Basic Algebraic De Rham Complex.

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| BDR.01 | ε-диференциране, ε-комутативна, ε-антикомутативна и ε-алгебра на Ли за произволен знаков множител; за `ε = sgn` — понятията на автора | ε-derivation; ε-commutative / ε-anticommutative / ε-Lie algebra | общи указания | ALG.12, ALG.13, DIF.01, DIF.05, DIF.07, POL.09 | `IsEpsDer`, `IsEpsCommAlg`, `IsEpsCommAlg.comm`, `IsEpsCommAlg.toIsGradedAlg`, `IsEpsAnticommAlg`, `IsEpsAnticommAlg.anticomm`, `IsEpsAnticommAlg.toIsGradedAlg`, `IsEpsLieAlg`, `IsEpsLieAlg.antisymm`, `IsEpsLieAlg.jacobi`, `IsEpsLieAlg.toIsGradedAlg`, `sgnK`, `sgnK_comm`, `isEpsDer_sgn_iff`, `isEpsCommAlg_sgn_iff`, `isEpsAnticommAlg_sgn_iff`, `isEpsLieAlg_sgn_iff` | — | готово |
| BDR.02 | `G`-градуиран комплекс; `Γ`-градуиран комплекс: `d ∈ End^{(γ_d,1)}(C)`, `d² = 0` | graded complex; Γ-graded complex | т. 1 | ALG.11, DIF.01 | `IsGrComplex`, `IsGrComplex.isGraded`, `IsGrComplex.d_mem`, `IsGrComplex.d_sq`, `IsGammaComplex` | `HomologicalComplex` (несравнено) | готово |
| BDR.03 | коцикли, кограници, `H^g(C)`, `H^•(C) = ⊕_g H^g(C) ≅ Ker d / Im d` | cocycles, coboundaries, cohomology | т. 1 | BDR.02, ALA.19, ALA.22 | `cocycles`, `coboundaries`, `H`, `Htot`, `coboundaries_le`, `cocycles_mem_C`, `cocycles_mem_ker`, `range_le_ker`, `Bd`, `mem_Bd`, `Q`, `iota`, `iota_apply`, `Qg`, `projK`, `projQ`, `projQ_iota_same`, `projQ_iota_ne`, `isGraded_Qg`, `ker_iota`, `Heq`, `Heq_mk`, `Φ`, `Φ_lof`, `Φ_lof_mk` | `HomologicalComplex.homology` (несравнено) | готово |
| BDR.04 | алгебрата на кохомологиите `[a]·[b] = [a□b]`; типът се запазва (Теорема а), б)) | cohomology algebra | т. 1, Теорема | BDR.01, BDR.03, ALG.04, ALG.12 | `mul_mem_ker`, `d_mul_mem_range`, `mul_d_mem_range`, `mulK`, `mulQ`, `algQ`, `algQ_mk`, `mul_mem_cocycles`, `algQ_iota`, `algQ_isGradedAlg`, `algH`, `Φ_algH`, `Hg`, `Hg_eq_map`, `algH_lof_mk`, `algH_mul_eq`, `mem_Hg_iff`, `algH_isGradedAlg`, `algQ_isAssoc`, `algQ_isEpsCommAlg`, `algQ_isEpsAnticommAlg`, `algQ_isEpsLieAlg`, `algH_isAssoc`, `algH_isEpsCommAlg`, `algH_isEpsAnticommAlg`, `algH_isEpsLieAlg` | — | готово |
| BDR.05 | комутационни множители върху `Γ×ℤ₂`; изисквания (И1)–(И3); семейството `ε_c`, класификация, несъвместимост; алтернативите (А), (В), `ε_c` | commutation factor; the family ε_c; alternatives | т. 1 | BDR.01, ALG.13 | `zsign`, `zsign_zero`, `zsign_one`, `zsign_add`, `zsign_mul_self`, `sgnK_eq_zsign`, `parTot`, `parTot_apply`, `parEta`, `parEta_apply`, `par_decomp`, `IsCommFactor`, `IsCommFactor.mul_left`, `IsCommFactor.mul_right`, `IsCommFactor.skew`, `IsCommFactor.right_zero`, `IsCommFactor.left_zero`, `eps_zero_left`, `ReqOrdinary`, `ReqParity`, `ReqDiagonal`, `epsC`, `sgnK_parTot`, `epsC_zero`, `epsC_isCommFactor`, `epsC_reqOrdinary`, `epsC_reqParity`, `eps_expand`, `chi`, `chi_sq`, `chi_cases`, `chi_add`, `chi_zero`, `skew_chi`, `neg_one_ne_one`, `cOf`, `chi_eq_zsign`, `classification`, `eps_diag_odd`, `no_commFactor_all_three`, `parEta_reqOrdinary`, `parEta_reqDiagonal`, `parEta_reqParity_iff`, `parTot_not_reqDiagonal`, `par_gd_of_diagonal`, `parTot_gd`, `parEta_gd`, `zmod2_par_cases`, `super_sign_iff`, `mul_self_eq_zero`, `eps_odd_line`, `epsA`, `epsB`, `epsC_admissible`, `epsA_eq` | — (ср. Scheunert 1979) | готово |
| BDR.06 | `Γ`-градуирано представяне `π: 𝔤 → GrLie(End^•(V))` | graded representation | т. 2 | ALG.08, DIF.03, DIF.04, DIF.05 | `GrRep`, `GrRep.hom`, `GrRep.deg`, `GrRep.ρ`, `IsRepLin`, `IsRepLin.mem`, `IsRepLin.bracket`, `GrRep.isRepLin` | `LieModule` (несравнено) | готово |
| BDR.07 | коверигите на Шевале–Ейленберг: `n`-линейни, хомогенни, ε-алтерниращи; контракцията `ι_x` | Chevalley–Eilenberg cochains; contraction | т. 2 | BDR.05, BDR.06, ALG.11 | `Coch`, `ι1`, `ι1_apply`, `ιs`, `ιs_succ`, `ιs_zero`, `unc`, `ι1_unc`, `unc_ι1`, `ev0`, `const0`, `ev0_const0`, `coch0_ext`, `const0_ev0`, `mkH`, `mkH_of_mem`, `coch_ext`, `homC`, `swapC`, `altC`, `CE`, `mem_homC_zero`, `mem_homC_succ`, `mem_altC_succ`, `mem_CE`, `forall_of_hom`, `ιs_mem_homC`, `ιs_mem_altC`, `ιs_ιs_swap`, `Lop_mem_homC`, `dop_mem_homC`, `Lop_swap`, `Lop_mem_altC`, `dop_swap`, `dop_mem_altC` | `MultilinearMap` (основа); `AlternatingMap` (несравнено) | готово |
| BDR.08 | `L_x` и диференциалът `d`; формулите на Картан; `d² = 0` | Lie derivative; CE differential; Cartan formulas | т. 2 | BDR.07 | `Lop`, `Lop_zero`, `ι1_Lop`, `ιs_Lop`, `dop`, `ι1_dop_zero`, `ι1_dop`, `Lop_comm`, `Lop_dop`, `dop_dop`, `Lop_mem_homC`, `dop_mem_homC`, `Lop_swap`, `Lop_mem_altC`, `dop_swap`, `dop_mem_altC` | `LieModule.Cohomology.d₁₂` (несравнено) | готово |
| BDR.09 | произведението `∪` на коверигите; `ι_x`, `L_x`, `d` са диференцирания на `∪`; типът на `V` се пренася | cup product | т. 2 | BDR.07, BDR.08, ALG.01, ALG.04, DIF.07 | `ev`, `ev_zero_eq`, `cupN`, `ev0_cupN`, `ι1_cupN`, `ι1_cupN_l`, `ι1_cupN_lr`, `ι1_cupN_0l`, `ι1_cupN_0r`, `ι1_cupN_r`, `ιs_cupN`, `cup_mem_homC`, `cup_mem_altC`, `e_s_sq_l`, `par_succ_add_one`, `shift_shift`, `shift_shift'`, `pair_sum`, `DI`, `DI_zero`, `DI_succ`, `ι1_dop'`, `Lop_cup`, `dop_cup_of`, `dop_cup`, `cup_assoc`, `cup_comm`, `cup_jacobi` | — | готово |
| BDR.10 | комплексът на Шевале–Ейленберг `CE = ⊕ C^n_γ` като `Γ`-градуиран комплекс; алгебрата на коверигите | Chevalley–Eilenberg complex | т. 2 | BDR.02, BDR.07, BDR.08, BDR.09 | `CEtot`, `degG`, `CEg`, `CEg_isGraded`, `lof_mem_CEg`, `dop_mem_CE`, `dCE`, `dTot`, `dTot_lof`, `degG_succ`, `ce_isGammaComplex`, `cup_mem_CE`, `cupCE`, `cupCE_val`, `cupL`, `mTot`, `algCE`, `algCE_lof`, `degG_add`, `CEtot.instIsRightCancelAdd`, `algCE_induction₂`, `algCE_isGradedAlg`, `lof_cupN_congr`, `lof_val_congr`, `lof_congr₃`, `cupN_heq`, `dTot_algCE_lof`, `ce_isEpsDer`, `algCE_assoc_lof`, `algCE_isAssoc`, `algCE_comm_lof`, `algCE_comm_gen`, `algCE_isEpsCommAlg`, `algCE_isEpsAnticommAlg`, `algCE_jacobi_lof`, `algCE_isEpsLieAlg`, `dop_zero_explicit`, `dop_one_explicit`, `cup_one_one_explicit`, `cup_zero_one_explicit`, `cup_one_zero_explicit` | — | готово |
| BDR.11 | алгебрата на кохомологиите на Шевале–Ейленберг; типът се запазва | Chevalley–Eilenberg cohomology algebra | т. 2 | BDR.04, BDR.10 | `ceH`, `ceH_isGradedAlg`, `ceH_isAssoc`, `ceH_isEpsCommAlg`, `ceH_isEpsAnticommAlg`, `ceH_isEpsLieAlg` | — | готово |
| BDR.12 | базисен алгебричен комплекс на Де Рам (крайномерна абелева `𝔤`) | basic algebraic de Rham complex | т. 2 | BDR.10, DIF.05 | `isGradedLieAlg_zeroAlg`, `BasicDeRham`, `basicDeRhamD`, `basicDeRham_isGammaComplex` | `IsLieAbelian` (несравнено) | готово |

Помощни (без идентификатор): `d_comp_proj`, `proj_d`, `proj_mem_ker`, `proj_mem_cocycles`, `e_sum_l`, `e_sum_r`, `e_one_l`, `e_one_r`, `e_s_hat`, `e_s_sq`, `e_skew`, `e_ne_zero`, `fiberSub`, `lof_mem_fiberSub`, `isGraded_fiberSub`, `fiberSub_induction`.

## Понятия — PLOC

**Състояние на PLOC (2026-12-19):** 10 файла `L01…L10` + `Duplicates.lean` в `PersonalBasicMath/PolynomialLocalizations/`
(пространство `PersonalBasicMath.PolyLoc`); `lake build` минава (18585 задачи); **0 `sorry`**; `#print axioms` за основните теореми
— само `propext`, `Classical.choice`, `Quot.sound`. Алтернативи (правило A12): (I), (II), (III) за градуировката на `V[[x⃗]]_{r}`;
(Е1) `char 𝕂 = 0`, (Е2) производни на Хасе за `e^{y⃗·∂}` (при `char 𝕂 = 0` съвпадат). Главен раздел в nikipedia: Polynomial Localizations.

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| PLOC.01 | дробите `m/T^n` за линеен оператор `T : M → M`: `m/T^n = m'/T^{n'} ⟺ T^{k+n'}m = T^{k+n}m'`; линейна структура; `m ↦ m/T^n` | fractions m/T^n (localization by an operator) | т. 1) | ALA.01, ALA.03, ALA.19 | `LocRel`, `locRel_equivalence`, `locSetoid`, `Loc`, `mk`, `mk_eq_mk_iff`, `Loc.ind`, `Loc.exists_mk`, `mk_T`, `mk_pow`, `mk_pow'`, `lift`, `lift_mk`, `addFun`, `mk_add_mk`, `neg_mk`, `smul_mk`, `zero_def`, `mk_zero`, `mk_add_mk_same`, `mk_eq_shift`, `mkL`, `mkL_apply`, `mk_sub_mk_same`, `mk_eq_zero_iff`, `ofM`, `ofM_injective_of_injective` | `LocalizedModule` (несравнено) | готово |
| PLOC.02 | `T` обратим върху дробите; пренасяне на линейни и билинейни изображения; градуировката, носена от числителя; алгебри и модули върху дробите — типът се запазва | structures on fractions | т. 1)–4) (общо) | PLOC.01, ALA.08, ALG.12, ALG.14, DIF.05 | `Tloc`, `Tinv`, `Tloc_mk`, `Tinv_mk`, `Tloc_Tinv`, `Tinv_Tloc`, `Tloc_ofM`, `locMap`, `locMap_mk`, `Compat`, `Compat.left_pow`, `locBilinFun`, `locBilinFun_mk`, `locBilin`, `locBilin_mk`, `locFam`, `Preserves`, `Preserves.pow`, `mk_mem_locFam`, `mem_locFam`, `locFam_iSupIndep`, `locFam_isGraded`, `locAlg`, `locAlg_mul`, `locAlg_isAssoc`, `locAlg_isComm`, `locAlg_isUnitElem`, `locAlg_isGradedAlg`, `locAlg_isGradedCommAlg`, `locAlg_isGradedAnticommAlg`, `locAlg_isGradedLieAlg`, `locModule`, `locModule_act`, `locModule_isGraded` | — | готово |
| PLOC.03 | `𝕂[x⃗]_{r(x⃗)}`: комутативна асоциативна алгебра с `1`; `r^{-1} = 1/r`; `p ↦ p/1` влагане при `r ≠ 0` | polynomial localization K[x]_r | т. 1) | PLOC.01, PLOC.02, POL.01 | `mulR`, `mulR_apply`, `KLoc`, `kAlg`, `kAlg_compat`, `kLocAlg`, `kLocAlg_mul`, `kLocAlg_isComm`, `kLocAlg_isAssoc`, `kLocAlg_isUnitElem`, `ofM_mul`, `r_mul_inv`, `mulR_injective`, `kLoc_ofM_injective`, `kLoc_eq_zero_of_r_zero` | `Localization.Away` (несравнено) | готово |
| PLOC.04 | `V[x⃗]_{r}`, `V[[x⃗]]_{r}`; градуировката на числителя; (I), (II), (III) | V[x]_r, V[[x]]_r; grading | т. 2) | PLOC.02, PLOC.03, POL.04, PSR.05, PSR.06, PSR.07 | `mulPV`, `mulPS`, `mulPV_apply`, `mulPS_apply`, `ofPoly_mulPV`, `VPolyLoc`, `VPowLoc`, `asMv`, `mulPS_field_eq`, `polyToPow_ne_zero`, `mulPS_injective`, `mulPV_injective`, `mulPV_preserves`, `mulPS_preserves`, `vPolyLoc_isGraded`, `vPowLoc_iSupIndep`, `vPowLoc_isGraded_of_finite`, `mulPS_mem_powGr`, `mulPSgr`, `VPowGrLoc`, `vPowGrLoc_isGraded` | — | готово |
| PLOC.05 | `𝒜[x⃗]_{r}`, `𝒜[[x⃗]]_{r}` — същият тип (асоциативна, с `1`, градуирано (анти)комутативна, градуирана алгебра на Ли) | localized graded algebras | т. 3) | PLOC.02, PLOC.04, POL.08, PSR.02 | `polyBilin_lsmul_left`, `polyBilin_lsmul_right`, `powBilin_lsmul_left`, `powBilin_lsmul_right`, `polyCompat`, `powCompat`, `locAlg_mul_mem_of`, `locAlg_comm_of`, `locAlg_anticomm_of`, `locAlg_jacobi_of`, `polyAlgX_compat`, `aPolyLocAlg`, `aPolyLoc_isAssoc`, `aPolyLoc_isUnitElem`, `aPolyLoc_isGradedAlg`, `aPolyLoc_isGradedCommAlg`, `aPolyLoc_isGradedAnticommAlg`, `aPolyLoc_isGradedLieAlg`, `powAlgX_compat`, `aPowLocAlg`, `aPowLoc_isAssoc`, `aPowLoc_isUnitElem`, `aPowLoc_mul_mem`, `aPowLoc_comm`, `aPowLoc_anticomm`, `aPowLoc_jacobi`, `aPowLoc_antisymm`, `aPowLoc_isGradedAlg_of_finite`, `aPowLoc_isGradedCommAlg_of_finite`, `aPowLoc_isGradedAnticommAlg_of_finite`, `aPowLoc_isGradedLieAlg_of_finite`, `powGrAlgX_compat`, `aPowGrLocAlg`, `mulPSgr_preserves`, `aPowGrLoc_isGradedAlg`, `aPowGrLoc_isAssoc`, `aPowGrLoc_isUnitElem`, `aPowGrLoc_isGradedCommAlg`, `aPowGrLoc_isGradedAnticommAlg`, `aPowGrLoc_isGradedLieAlg` | — | готово |
| PLOC.06 | действията `𝒜[x⃗]_{r} ↷ V[x⃗]_{r}`, `𝒜[[x⃗]]_{r} ↷ V[[x⃗]]_{r}` — градуирани | localized graded modules | т. 4) | PLOC.05, POL.10, PSR.04 | `polyModule_compat`, `powModule_compat`, `vPolyLocModule`, `vPowLocModule`, `vPolyLocModule_isGraded`, `vPowLocModule_act_mem`, `vPowLocModule_isGraded_of_finite`, `powGrModule_compat`, `vPowGrLocModule`, `vPowGrLocModule_isGraded` | — | готово |
| PLOC.07 | `∂_{x_j}(p/r^n) := (r∂_jp − n(∂_jr)p)/r^{n+1}` — коректно; продължава `∂_{x_j}`; степен `0`; `∂_j∂_k = ∂_k∂_j`; градуирано диференциране от степен `0` | partial derivatives on fractions | т. 5) | PLOC.04, PLOC.05, PLOC.06, PSR.10, PSR.11, DIF.07 | `liftL`, `liftL_mk`, `LeibData`, `locDer`, `locDer_mk`, `locDer_ofM`, `locDer_comm`, `locDer_mem`, `locDer_locBilin`, `locDer_mem_derDeg`, `polyDer_mulPV`, `mulPV_comm`, `polyLeib`, `vPolyDer`, `vPolyDer_mk`, `vPolyDer_ofM`, `vPolyDer_comm`, `vPolyDer_mem`, `aPolyDer_mem_derDeg`, `vPolyDer_act`, `powDer_mulPS`, `mulPS_comm`, `powLeib`, `vPowDer`, `vPowDer_mk`, `vPowDer_ofM`, `vPowDer_comm`, `vPowDer_mem`, `aPowDer_mem_derDeg`, `vPowDer_act`, `powGrLeib`, `vPowGrDer`, `powGrDer_preserves`, `vPowGrDer_ofM`, `vPowGrDer_comm`, `vPowGrDer_mem`, `aPowGrDer_mem_derDeg`, `vPowGrDer_act` | `MvPolynomial.pderiv` (несравнено) | готово |
| PLOC.08 | (Е1) `char 𝕂 = 0`: `y⃗·∂_{x⃗}`, `e^{y⃗·∂} = Σ_k (y⃗·∂)^k/k! = Σ_β y⃗^β ∂^β/β!`; `V[[x⃗]] → V[[x⃗]][[y⃗]]`, `V[x⃗] → V[x⃗][y⃗]`; мултипликативност | exponential of y·∂ (E1) | т. 6) | PLOC.07, PSR.01, PSR.02 | `mdeg`, `mfact`, `mdeg_add`, `mdeg_single`, `mdeg_zero`, `mdeg_eq_zero`, `le_mdeg`, `mdeg_sub_single`, `mfact_pos`, `mfact_zero`, `mfact_eq`, `mi_induction`, `finite_mdeg_le`, `derPow_comm_aux`, `derPow`, `derPow_zero`, `derPow_add_single`, `derPow_add_single_apply`, `derPow_comp`, `derPow_mem`, `coefMap`, `coefMap_apply`, `yMul`, `yMul_apply`, `yMul_coefMap`, `yMul_compat`, `coefMap_leib`, `yOp`, `yOp_apply`, `yOp_leib`, `yOp_iterate_leib`, `cst`, `cst_apply`, `cst_bilin`, `yOp_iterate_cst`, `yOp_iterate_cst_eq_zero`, `yOp_iterate_cst_self`, `expDiv`, `expDiv_apply`, `expDiv_eq_sum`, `expDiv_eq_single`, `expDiv_mem`, `expDiv_comp`, `expDiv_leib`, `vPowDer_commute`, `powDer_commute`, `polyDer_commute`, `expE1`, `expE1Ser`, `expE1PolyFun`, `expE1_ofM`, `expE1Ser_ofPoly`, `DegLE`, `degLE_sup`, `polyDer_degLE`, `polyDer_eq_zero_of_degLE`, `derPow_polyDer_eq_zero`, `expE1PolyFun_finite`, `expE1Poly`, `expE1Poly_apply`, `expE1_ofPoly`, `expE1_mem`, `vPowDer_mul`, `expE1_mul`, `expE1_act`, `vPowGrDer_commute`, `powGrDer_commute`, `expE1Gr`, `expE1SerGr`, `expE1Gr_ofM`, `expE1Gr_mem`, `vPowGrDer_mul`, `expE1Gr_mul`, `expE1Gr_act` | `PowerSeries.exp` (несравнено) | готово |
| PLOC.09 | (Е2) мултииндексни `C(α, β)`, Вандермонд; производни на Хасе `∂^{(β)}`, `τ = Σ_β y⃗^β ∂^{(β)}`, Лайбниц; `τ(V[x⃗]) ⊆ V[x⃗][y⃗]`; `τ = e^{y⃗·∂}` при `char 𝕂 = 0` | Hasse derivatives; Taylor series (E2) | т. 6) | PLOC.08, PSR.02 | `scalarModule`, `mchoose`, `mchoose_eq_zero`, `le_of_mchoose_ne_zero`, `mchoose_zero_right`, `mchoose_vandermonde`, `mchoose_mul_mfact`, `taylor`, `taylor_apply`, `taylor_zero`, `taylor_powBilin`, `hasseFun_finite`, `hasseP`, `hasseP_apply`, `hasseP_finite`, `taylorPoly`, `taylorPoly_apply`, `taylor_ofPoly`, `derPow_powDer_apply`, `expE1Ser_eq_taylor` | `Polynomial.hasseDeriv` (несравнено) | готово |
| PLOC.10 | ред с обратим свободен член: ляв обратен `(Σ_k U^k)□c` | inverse of a series with invertible constant term | т. 6) (за (Е2)), развития | PSR.02, ALG.04 | `powAlgX_mul_apply`, `powAlgX_mul_apply_zero`, `spow`, `spow_eq_zero`, `geomS`, `geomS_mul`, `sinv`, `sinv_mul` | `MvPowerSeries.invOfUnit` (несравнено) | готово |
| PLOC.11 | (Е2) `e^{y⃗·∂}(P/r^n) := τ(r)^{-n}τ(P)` — коректно; продължава `τ`; Лайбниц; единственост; (Е1) = (Е2) при `char 𝕂 = 0` | exponential of y·∂ on fractions (E2) | т. 6) | PLOC.04, PLOC.09, PLOC.10 | `powAlgX_isComm`, `coefLin`, `coefLin_apply`, `fieldAlg_toBilin`, `mulPS_K`, `kPow_isAssoc`, `kPow_isUnitElem`, `kPow_isComm`, `rTaylor`, `rInv`, `rInv_mul`, `rTaylorInv`, `rTaylorInv_mul`, `mul_rTaylorInv`, `locAct`, `serAct`, `coefLin_powBilin`, `serAct_comm`, `serAct_inv`, `serAct_inv'`, `coefLin_taylor_T`, `e2Fam`, `e2Fam_T`, `expGen`, `expGen_mk`, `expGen_ofM`, `locAct_ofM_mk`, `expGen_act_ofM`, `expGen_unique`, `mulPS_eq_act`, `taylor_act`, `expE2`, `hasseLoc`, `expE2_ofM`, `expE2_ofPoly`, `expE2_act_ofM`, `expE1_eq_expE2`, `hasseLoc_eq`, `lsmul_mem_powDeg`, `lsmul_mem_powGr`, `taylor_mem_powGr`, `scalarGr`, `scalarGr_compat`, `taylorGr`, `taylorGr_act`, `mulPSgr_eq_act`, `expE2Gr`, `expE2Gr_ofM`, `vPowGrDer_scalar`, `expE1SerGr_eq`, `expE1Gr_eq_expE2Gr` | — | готово |
| PLOC.12 | `V[x⃗][y⃗] ≅ V[x⃗,y⃗]`, `V[[x⃗]][[y⃗]] ≅ V[[x⃗,y⃗]]` (явни формули); изоморфизмът пренася произведенията | V[x][y] ≅ V[x,y], V[[x]][[y]] ≅ V[[x,y]] | т. 7) | POL.03, PSR.01, PSR.02 | `joinIdx`, `join`, `join_castAdd`, `join_natAdd`, `join_add`, `join_zero`, `join_injective`, `join_split`, `split_join`, `join_single_left`, `join_single_right`, `sum_antidiagonal_join`, `serSplit`, `serSplit_apply`, `serSplit_symm_apply`, `serSplit_powBilin`, `swapIdx`, `polySplit`, `polySplit_apply`, `polySplit_symm_apply`, `serSplit_ofPoly`, `serXY`, `polyXY` | `MvPolynomial.sumAlgEquiv` (несравнено) | готово |
| PLOC.13 | `r(x⃗)`, `s(y⃗)` в `𝕂[x⃗,y⃗]`; влагането `V[[x⃗,y⃗]]_{r(x⃗)s(y⃗)} → V[[x⃗]]_{r(x⃗)}[[y⃗]]_{s(y⃗)}`, инективно при `r, s ≠ 0` | embedding of localizations | т. 7) | PLOC.04, PLOC.12 | `embX`, `embY`, `join_left_injective`, `join_right_injective`, `polyToPow_embX`, `polyToPow_embY`, `serSplit_embX`, `serSplit_embY`, `powBilin_cst_left`, `serSplit_prodXY`, `embFam`, `coefLin_mk_prodXY`, `embXY`, `embXY_mk`, `mulPS_pow_injective`, `embXY_injective` | — | готово |
| PLOC.14 | `p(x⃗+y⃗)`, `(x⃗+y⃗)^α = Σ_{β≤α} C(α,β) x⃗^{α−β}y⃗^β`; `e^{y⃗·∂}p(x⃗) = p(x⃗+y⃗)` при (Е1) и (Е2) | Taylor formula | т. 7) | PLOC.08, PLOC.11, PLOC.12, POL.01 | `taylorK`, `polyToPow_taylorK`, `taylorK_one`, `taylorK_mul`, `taylorHom`, `add_eq_single`, `polyToPow_X`, `mchoose_single_zero`, `mchoose_single_self`, `taylorHom_X`, `substXY`, `taylorHom_eq_subst`, `coeff_subst_mono`, `substV`, `powBilin_cst_right`, `polyBilin_single_zero_apply`, `polySplit_substV`, `expE2_ofPoly_subst`, `expE1_ofPoly_subst` | `Polynomial.taylor` (несравнено) | готово |

Помощни (без идентификатор): `pow_apply_add`, `pow_succ_apply`, `pow_succ_apply'`, `pow_apply_T`, `pow_comm_apply`.

## Понятия — EXPN

**Състояние на EXPN (2026-12-19):** `E01_Expansions.lean` + `Duplicates.lean` в `PersonalBasicMath/Expansions/` (пространство
`PersonalBasicMath.Expansions`); `lake build` минава; **0 `sorry`**; `#print axioms` — само `propext`, `Classical.choice`, `Quot.sound`.
Записът: `N = M + L`. Алтернативи (A12) в б): (Е1), (Е2). Главен раздел в nikipedia: Expansions.

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| EXPN.01 | `r∥(x⃗∥) := r(x⃗∥, x⃗⊥)|_{x⃗⊥=0}`; `ev_{x⃗⊥=0} : 𝕂[[x⃗]]_{r} → 𝕂[[x⃗∥]]_{r∥}` — мултипликативно | restriction to x⊥ = 0 | развития | PLOC.03, PLOC.04, PLOC.12 | `rParFun_finite`, `rPar`, `polyToPow_rPar`, `restr`, `restr_apply`, `restr_powBilin`, `restr_polyToPow`, `restr_mulPS`, `evPar`, `evPar_mk`, `evPar_mul` | — | готово |
| EXPN.02 | а) `ι` върху `V[[x⃗]]`: `V[[x⃗]] ≅ V[[x⃗∥]][[x⃗⊥]] → V[[x⃗∥]]_{r∥}[[x⃗⊥]]`; `ι(F·P) = ι(F)·ι(P)` | expansion on power series | развития, а) | PLOC.12, EXPN.01 | `iota0`, `iota0_apply`, `parAct`, `serA`, `iota0_act`, `iota0_mulPS`, `serA_K`, `iota0_mul` | — | готово |
| EXPN.03 | `ι(r) = Σ_β r_β(x⃗∥)x⃗⊥^β` (`r_0 = r∥`) — обратим; `G := ι(r)^{-1}` | the series ι(r) and its inverse | развития, б) | EXPN.02, PLOC.10 | `iotaR`, `iotaR_zero`, `iotaRInv`, `iotaRInv_mul`, `mul_iotaRInv`, `serA_inv`, `rInv_mul_ofM` | `MvPowerSeries.invOfUnit` (несравнено) | готово |
| EXPN.04 | г) `ι_{x⃗⊥}(P/r^n) := G^n·ι(P)`, `ι(f·X) = ι(f)·ι(X)`; в) морфизъм на алгебри с `1`, единствен с а); при `r∥ = 0` целта е `0` | expansion map ι | развития, в), г) | EXPN.02, EXPN.03, PLOC.05, PLOC.06 | `iotaFam`, `iota`, `iota_mk`, `iota_ofM`, `serA_iterate`, `iota_act`, `iotaK_iterate`, `iota_mul`, `iota_one`, `iota_unique`, `iota_target_trivial`, `scalarAct_eq_mul`, `iterate_mul_left`, `iterate_mul_right`, `act_iterate_left`, `act_iterate_right` | — | готово |
| EXPN.05 | б) `ι = ev_{z⃗⊥=0} ∘ e^{y⃗⊥·∂_{z⃗⊥}}` (`y⃗⊥ := x⃗⊥`) при (Е2) и (Е1); `ι(r^{-n})` | expansion via e^{y⊥·∂} | развития, б) | EXPN.04, PLOC.08, PLOC.11 | `expPerpE2`, `expPerpE1`, `mfact_join_zero`, `mchoose_join`, `expPerpE1_apply`, `restr_taylor_perp`, `evPar_expE2_ofM`, `iota_eq_evPar_expE2`, `iota_rpow_E2`, `iota_eq_evPar_expE1`, `iterate_cancel`, `iotaR_pow_mul_iota` | — | готово |

## Незавършени твърдения

Няма (0 `sorry`).

## Систематизация

Зависимостите следват реда на конспекта: §1 → §2 → (§3, §4, §5) → (§6, §7) → §8 → §9 → §10 →
§11 → §12 → §13. Пълната систематизация на понятията и твърденията е в Приложение Б на `sources/personal/NN_Synopsis_of_Advanced_Linear_Algebra_new01.pdf`.

## Регистър на дублиращите се понятия

Пълният списък на понятията, които съществуват и в конспекта, и в Mathlib (за NMN-Algebras — `PersonalBasicMath/Algebras/Duplicates.lean` и приложение B на `blueprint/Blueprint_Algebras.pdf`; за NMM_DifferentialAlgebra — `PersonalBasicMath/BasicDifferentialAlgebra/Duplicates.lean` и приложение B на `blueprint/Blueprint_DiffAlg.pdf`; за Notes_261218_215931 — `PersonalBasicMath/Polynomials-PowerSeries/Duplicates.lean` и приложение B на `blueprint/Blueprint_Polynomials.pdf`; за Notes_261218_221232 — `PersonalBasicMath/Polynomials-PowerSeries/PowerSeries/Duplicates.lean` и приложение B на `blueprint/Blueprint_PowerSeries.pdf`; за Notes_261218_231557 — `PersonalBasicMath/BasicAlgebraicDeRhamComplex/Duplicates.lean` и приложение B на `blueprint/Blueprint_BADR.pdf`; за Notes_261219_004148 — `PersonalBasicMath/PolynomialLocalizations/Duplicates.lean`, `PersonalBasicMath/Expansions/Duplicates.lean` и приложение B на `blueprint/Blueprint_PLOC.pdf`, `blueprint/Blueprint_EXPN.pdf`), с вида на връзката, е във файла `PersonalBasicMath/AdvLinAlg/Duplicates.lean` (имената се проверяват от Lean при компилация) и в приложение B на `blueprint/Blueprint_AdvLinAlg.pdf`. Собствено определение се сравнява с аналога в Mathlib само по указание на автора.
