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
| JET | Смятане в струйни алгебри; алгебричен подход към вариационното смятане (`K[x]`, `K[[x]]`, свободна диференциална алгебра, вариационен бикомплекс, Ойлер–Лагранж, Ньотер) | `sources/personal/NMN_AlgVariations_new01` (оригинал: ръкописът на автора и наборът `NMN_AlgVariations-v00`) | `PersonalBasicMath/JetCalculus/J01a…J12b` |
| NP12 | Хармонични полиноми, редове по `z` и `1/z²`, върхови алгебри и OPE | N. M. Nikolov, CMP 253 (2005) [Nik05], §§ 1–2 (печатният текст; наборът — части 8–10 на прегледа NMN_FullReview) | `PersonalBasicMath/NPubl-NewFormalizations/N12` |
| NP14 | Формални разпределения, резидуум, полилокални полета, върхови алгебри | B. Bakalov, N. M. Nikolov, JMP 47 (2006) [BN06], §§ II–V.A (печатният текст; наборът — части 8–10 на прегледа NMN_FullReview) | `PersonalBasicMath/NPubl-NewFormalizations/N14` |
| NP37 | Диференциални и полу-диференциални оператори; локализации, попълнения, резидуум | N. M. Nikolov, CMP 384 (2021) [Nik21], §§ 2–6, 9 (печатният текст; наборът — части 8–10 на прегледа NMN_FullReview) | `PersonalBasicMath/NPubl-NewFormalizations/N37` |
| PNG | Петко Николов, лекции „Теория на калибровъчните полета“: линейна и полилинейна алгебра, многообразия, разслоения, форми, симплектична геометрия, свързаности, действието на Янг–Милс–Хигс | `sources/PetkoNikolov/Petko_Nikolov-Gauge_Field_Theory-Lectures_English` (оригинал: `…_002.pdf/.tex` и ръкописът) | `PersonalBasicMath/PNGaugeFieldTheory/G01…G28` |
| PNC | Петко Николов, лекции „Характеристични класове и топологични заряди“: кохомологии, сингулярни хомологии, универсални разслоения, класове на Черн, Черн–Вейл, Понтрягин, Тод, `L`-род | `sources/PetkoNikolov/Petko_Nikolov-Characteristic_Classes_and_Topological_Charges-Lectures_English` (оригинал: `…_002.pdf/.tex` и ръкописът) | `PersonalBasicMath/PNCharacteristicClasses/C01…C33` |

**Състояние на ALA (2026-12-18, 02:30):** 13 файла; `lake build` минава без грешки;
**0 `sorry`** — всички твърдения са доказани (`#print axioms` за основните теореми: само
стандартните `propext`, `Classical.choice`, `Quot.sound`).

**Принцип:** определенията от конспекта са основните определения в Lean. Стандартната
линейна алгебра на Mathlib (векторни пространства, линейни изображения, базиси, дуални,
фактори, преки суми, тензорни произведения и степени) се използва като основа с разрешението
на автора; съответствието ѝ с учебниците се документира отделно (досие). Там, където конспектът
дава собствено определение, то е основното, а Mathlib служи само като инструмент в
доказателствата (колона „Mathlib“: „инструмент“).

**Правило за сумиране.** Където в записките се сумира по индекс, който се повтаря в член веднъж като горен и веднъж като долен (ALA.12, ALA.17, ALA.26, ALA.40, ALA.59, JET.01–JET.56), това е изрично казано в статията, в блупринта и в Lean файла; в Lean сумите са изписани.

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

## Понятия — NP12

**Състояние на NP12 (2026-12-21):** blueprint `blueprint/np12/Blueprint_NP12.tex` (вариант на оригиналните, правило W32 на nikipedia); Lean — пространство `PersonalBasicMath.NPubl`, `lake build` минава, **0 `sorry`**. Източникът е печатният текст на публикацията (N. M. Nikolov, CMP 253 (2005) [Nik05], §§ 1–2).

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| NP12.01 | `z²`, операторите на Лаплас `∂²_z` и на Ойлер `z·∂_z` | `z^2`, the Laplace operator `\pd_z^2`, the Euler operator `z\cdot\pd_z` | [Nik05, (1.1)–(1.4)] | POL.01, PSR.10 | `HarmP.r2`, `HarmP.lap`, `HarmP.eul` | — | готово |
| NP12.02 | хомогенни и хармонични полиноми `𝕂_m[z⃗]`, `𝕂_m^harm[z⃗]` | homogeneous and harmonic polynomials `\K_m[\vz]`, `\K^{harm}_m[\vz]` | [Nik05, Sect. 1] | NP12.01, POL.02 | `HarmP.IsHomog`, `HarmP.homog`, `HarmP.Harm`, `HarmP.mem_Harm` | — | готово |
| NP12.03 | хармонично разлагане (Лема 1.1, (1.6)) | harmonic decomposition; `\K_m=\K^{harm}_m\oplus z^2\K_{m-2}` | [Nik05, Lemma 1.1, (1.6)] | NP12.01, NP12.02 | `HarmP.IsHarmDecomp`, `HarmP.isHarmDecomp_iff`, `HarmP.lemma_1_1`, `HarmP.lemma_1_1_recursion`, `HarmP.harm_sup_eq`, `HarmP.harm_disjoint`, `HarmP.map_mulR_r2` | — | готово |
| NP12.04 | размерността `𝔥_m` ((1.7), (1.8)) | the dimension `\mathfrak h_m` of `\K^{harm}_m[\vz]` | [Nik05, (1.7), (1.8)] | NP12.03, ALA.10 | `HarmP.finrank_harm`, `N12.hDim`, `N12.finrank_harm_eq_hDim`, `N12.hDim_eq_of_two_le`, `N12.hDim_one_zero`, `N12.hDim_one_one`, `N12.hDim_one_succ_succ` | Module.\allowbreak{finrank} (foundation) | готово |
| NP12.05 | базиси `h^{(m)}_σ` на хармоничните полиноми | bases `h^{(m)}_\sigma` of the harmonic polynomials | [Nik05, (1.9)] | NP12.02, NP12.04, ALA.09 | `HarmP.hBasisP`, `HarmP.hBasisP_apply`, `HarmP.hBasisP_zero`, `N12Port.hBasis`, `N12Port.hPoly_zero` | Basis (foundation) | готово |
| NP12.06 | `P(∂_z)` върху степенни редове и стойността при `z = 0` | `P(\pd_z)` on power series and its value at `z=0` | [Nik05, (1.11)] | POL.01, PSR.01, PSR.11 | `HarmP.pdo`, `HarmP.pdo_X`, `HarmP.pdo_mono_apply`, `HarmP.pdo_mono_apply_zero`, `HarmP.pdo_apply_zero` | — | готово |
| NP12.07 | хармонично развитие на степенен ред (1.10) | harmonic expansion of a power series (1.10) | [Nik05, (1.10)] | NP12.03, NP12.05, PSR.01 | `HarmP.equation_1_10`, `HarmP.synthP`, `HarmP.synthP_apply`, `HarmP.equation_1_10_synth`, `HarmP.equation_1_10_unique`, `N12Port.harmonicTaylorEquiv` | — | готово |
| NP12.08 | дуалните полиноми `P_{n,m,σ}`; `K_n` | the dual polynomials `P_{\{n,m,\sigma\}}`; `K_n` | [Nik05, (1.11), (1.12)] | NP12.06, NP12.07, NP12.01 | `HarmP.dualP`, `HarmP.dualP_isHomog`, `HarmP.equation_1_11`, `HarmP.equation_1_11_unique`, `N12Port.dualPolynomial`, `N12Port.equation_1_11`, `HarmP.Kn`, `HarmP.equation_1_12` | — | готово |
| NP12.09 | `V[[z,1/z²]]`, `V[z,1/z²]`, `V[[z]]_{z²}` | `V\ps{z,1/z^2}`, `V[z,1/z^2]`, `V\ps{z}_{z^2}` | [Nik05, (1.13)] | NP12.05, NP12.07, PLOC.04 | `N12Port.FormalSeries.Distribution`, `N12Port.FormalSeries.radial`, `N12Port.FormalSeries.radial_add`, `N12Port.FormalSeries.Regular`, `N12Port.FormalSeries.PoleBounded`, `N12Port.FormalSeries.bounded_iff_regular_clearing` | — | готово |
| NP12.10 | модулните структури и производните върху `V[[z,1/z²]]` | the module structures and the derivations on `V\ps{z,1/z^2}` | [Nik05, (1.14)] | NP12.09, NP12.13, PLOC.06, PLOC.07 | `N12Port.Series.A_expand`, `N12Port.Series.equation_1_14`, `N12Port.Series.distributionModule`, `N12Port.Series.derivative_apply` | — | готово |
| NP12.11 | редове на няколко променливи (1.15), (1.16) | series in several variables (1.15), (1.16) | [Nik05, (1.15), (1.16)] | NP12.09 | `N12Port.FormalSeries.equation_1_15`, `N12Port.FormalSeries.equation_1_16`, `N12Port.FormalSeries.twoVariableEquiv`, `N12Port.FormalSeries.twoPolynomialEquiv` | — | готово |
| NP12.12 | инверсията `J` | the inversion `J` | [Nik05, (1.17)] | NP12.09, NP12.10 | `N12Port.FormalSeries.inversion`, `N12Port.FormalSeries.inversion_involution`, `N12Port.FormalSeries.inversion_radial`, `N12Port.Series.inversion_laurent` | — | готово |
| NP12.13 | `A_μ`; константите `A^{(m)}`, `B^{(m)}` | `A_\mu`; the constants `A^{(m)}`, `B^{(m)}` | [Nik05, (1.14)] | NP12.01, NP12.02, PSR.10, NP12.05 | `HarmP.HarmZ`, `HarmP.cc`, `HarmP.Aop`, `HarmP.X_mul_eq`, `HarmP.mid`, `HarmP.polyAlgDer_mem_HarmZ`, `HarmP.eq_1_14` | — | готово |
| NP12.14 | върхова алгебра над `ℂ^D`; модовете | vertex algebra over `\CC^D`; the modes `a_{\{n,m,\sigma\}}` | [Nik05, Definition 2.1, (2.1), (2.2)] | NP12.09, NP12.15, NP12.16, ALG.13, DIF.04, NP12.08 | `N12Port.FormalFields.VertexAlgebra`, `N12Port.FormalFields.Grading`, `N12Port.EuclideanVertexAlgebra`, `N12Port.FormalFields.identitySeries`, `N12Port.FormalFields.RegularOn`, `N12Port.state_field_series_bounded`, `N12Port.equation_2_2`, `N12Port.FormalFields.VertexAlgebra.modeProduct` | — | готово |
| NP12.15 | поле (на една и няколко променливи) | field (in one and several variables) | [Nik05, Definition 2.2] | NP12.09, NP12.11 | `N12Port.FormalFields.OperatorSeries`, `N12Port.FormalFields.IsField`, `N12Port.FormalFields.IsJointField`, `N12Port.FormalFields.IsPairField`, `N12Port.FormalFields.field_derivativeSlot` | — | готово |
| NP12.16 | взаимна локалност | mutual locality | [Nik05, Definition 2.3] | NP12.15, DIF.04 | `N12Port.FormalFields.LocalAt`, `N12Port.FormalFields.MutuallyLocal`, `N12Port.FormalFields.MutuallyLocal.symm`, `N12Port.FormalFields.mutuallyLocal_cleared_is_field` | — | готово |
| NP12.17 | ограничение на поле върху диагонала | restriction of a field to the diagonal | [Nik05, (2.3)] | NP12.15 | `N12Port.FieldDiagonal.equation_2_3_on_modes`, `N12Port.FieldDiagonal.diagonalField_isField` | — | готово |
| NP12.18 | операторно произведение; произведенията `a(z)_{n,m,σ}b(z)` | operator product expansion; the products `a(z)_{\{n,m,\sigma\}}b(z)` | [Nik05, Thm. 2.1, Lem. 2.2] | NP12.08, NP12.16, NP12.17, NP12.07, NP12.11 | `N12Port.Products.theorem_2_1`, `N12Port.Products.fieldProduct_independent`, `N12Port.Products.equation_2_4_operator_fields`, `N12Port.Products.productJet_unique`, `N12Port.Dong.locality_fieldProduct`, `N12Port.Dong.theorem_2_1_mutual_locality`, `N12Port.Diagonal.equation_2_6`, `N12Port.Diagonal.equation_2_6_regular` | — | готово |
| NP12.19 | нормално произведение | normal product | [Nik05, (2.10), (2.11)] | NP12.08, NP12.18 | `N12Port.Products.normalField`, `N12Port.Products.normalField_isField`, `N12Port.Products.equation_2_11_field_state` | — | готово |

## Понятия — NP14

**Състояние на NP14 (2026-12-21):** blueprint `blueprint/np14/Blueprint_NP14.tex` (вариант на оригиналните, правило W32 на nikipedia); Lean — пространство `PersonalBasicMath.NPubl`, `lake build` минава, **0 `sorry`**. Източникът е печатният текст на публикацията (B. Bakalov, N. M. Nikolov, JMP 47 (2006) [BN06], §§ II–V.A).

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| NP14.01 | `𝕂[z⃗]_{z²}`, `V[z⃗]_{z²}`, `V[[z⃗]]_{z²}` и производните | `\K[\vz]_{z^2}`, `V[\vz]_{z^2}`, `V\ps{\vz}_{z^2}` and the derivatives on them | [BN06, Sect. II A] | PLOC.03, PLOC.04, PLOC.06, PLOC.07, NP12.01 | `N14P.KZ2`, `N14P.VPolZ2`, `N14P.VSerZ2`, `N14P.serZ2Module`, `N14P.derSerZ2`, `N14P.derSerZ2_ofM` | — | готово |
| NP14.02 | действия на `𝕂[z⃗]_r` | actions of `\K[\vz]_r` (a module on which `r` acts invertibly) | [BN06, Sect. II C] | NP14.01, PLOC.06 | `N14P.vInv`, `N14P.phi_comm`, `N14P.phi_r_mul_vInv`, `N14P.comm_vInv`, `N14P.phi_rpow_mul_vInv_pow`, `N14P.locActFun` | — | готово |
| NP14.03 | формални разпределения `V[[z⃗,1/z²]]` | formal distributions `V\ps{\vz,1/z^2}` as harmonic series with Laurent coefficients | [BN06, (2.9)–(2.11)] | NP12.04, NP12.09, NP14.04, NP14.05 | `N14P.zetaL`, `N14P.zetaInvL`, `N14P.derL`, `N14P.laurent_leib`, `N14P.zeta_zetaInv`, `N14P.zetaInv_zeta` | — | готово |
| NP14.04 | диференциални `𝕂[ζ]`-модули; хармонични редове | differential `\K[\zeta]`-modules; harmonic series `R\ps{\vz}^{har}` | [BN06, Sect. II C] | PLOC.01, NP12.01, NP12.02, PSR.01 | `N14P.diffModOf`, `N14P.coefOp`, `N14P.lapS`, `N14P.sLap_eq_lapS`, `N14P.HSer`, `N14P.mem_HSer` | — | готово |
| NP14.05 | диференциалната модулна структура (2.13), (2.14); Тв. 2.1 | the differential module structure (2.13), (2.14); Proposition 2.1 | [BN06, (2.13), (2.14)] | NP12.13, NP14.04, PLOC.06, PSR.11 | `N14P.sP_eq_powDer`, `N14P.polyToPow_X_apply`, `N14P.sX_eq_mulPS`, `N14P.sys`, `N14P.sys_Z`, `N14P.sys_Dop`, `N14P.actSer`, `N14P.actPol` | — | готово |
| NP14.06 | `V[[z⃗]] ≅ V[[ϱ]][[z⃗]]^har` (2.11) | `V\ps{\vz}\cong V\ps{\varrho}\ps{\vz}^{har}` (2.11) | [BN06, (2.11)] | NP12.07, NP14.04, PSR.01 | `N14Port.powerSeriesEquiv`, `N14Port.Z_mulPower`, `N14Port.Dop_mulPower` | — | готово |
| NP14.07 | обобщени формални разпределения `V[[z⃗,(z²)^Γ]]` | generalized formal distributions `V\ps{\vz,(z^2)^\Gamma}` | [BN06, (2.15)–(2.18)] | NP14.04, NP14.05 | `N14Port.formalDistributions_invariant`, `N14Port.Dop_rhoShift` | — | готово |
| NP14.08 | `Γ`-локализация | `\Gamma`-localization; `V\ps{\vz}_{(z^2)^\Gamma}` | [BN06, Sect. II E] | NP14.01, NP14.07 | `N14Port.localizedSeries`, `N14Port.localizedSeries_invariant`, `N14Port.mem_localizedSeries_iff`, `N14Port.mulDist`, `N14Port.Dop_mulDist` | — | готово |
| NP14.09 | развитието `ι_{z,w}` | the expansion `\iota_{z,w}`; `\iota_{z,w}((z-w)^2)^\gamma` | [BN06, Sect. II F] | EXPN.02, EXPN.04, EXPN.05, NP14.01, NP14.08 | `N14P.zv`, `N14P.wv`, `N14P.sqDiff`, `N14P.rPar_add`, `N14P.rPar_sub`, `N14P.rPar_mul`, `N14Port.iotaPower`, `N14Port.iotaPower_eq_mulPower` | — | готово |
| NP14.10 | резидуумът `Res_z` | the residue `Res_z` | [BN06, (3.2), Thm. 3.1] | NP14.07, NP12.13 | `N14Port.residue_Dop`, `N14Port.pairing_nondegenerate_finite`, `N14Port.resPairing_eq_zero_of_degree_ne`, `N14Port.resPairing_eq_fischer`, `N14Port.fischer_monomial`, `N14Port.resPairing_nondegenerate` | — | готово |
| NP14.11 | дуалност чрез резидуума | residue duality | [BN06, Cor. 3.2] | NP14.07, NP14.10 | `N14Port.residueDuality`, `N14Port.residueDuality_apply`, `N14Port.residueDuality_symm_apply`, `N14Port.eq_zero_of_resTest`, `N14Port.resTest_Z`, `N14Port.resTest_rho` | — | готово |
| NP14.12 | формулата на Коши | the Cauchy formula | [BN06, Prop. 3.6] | NP14.09, NP14.10 | `N14Port.cauchy_formula` | — | готово |
| NP14.13 | ядрата `H_m`; хармоничното разлагане на `ι_{z,w}((z−w)²)^γ` | the kernels `H_m`; harmonic decomposition of `\iota_{z,w}((z-w)^2)^\gamma` | [BN06, Sect. III C] | NP14.10, NP12.05, NP14.09, NP14.12 | `N14Port.residue_zPoly_harmonic`, `N14Port.residue_zPoly_Hm`, `N14Port.mode_eq_residue`, `N14Port.Hm`, `N14Port.HmW`, `N14Port.Hm_mem`, `N14Port.iotaPower_cauchy_expansion`, `N14Port.cauchyPoly_eq_sum_Hm` | — | готово |
| NP14.14 | формалната делта-функция | the formal delta function | [BN06, Prop. 3.8] | NP14.11, NP14.13 | `N14Port.deltaInt`, `N14Port.deltaInt_unique`, `N14Port.deltaDist`, `N14Port.deltaDist_unique`, `N14Port.Dop_deltaDist`, `N14Port.swapVars_deltaDist` | — | готово |
| NP14.15 | частите `φ_+`, `φ_−`, `φ_~` | the parts `\phi_+`, `\phi_-`, `\phi_\sim`, `\phi_{s.p.}` | [BN06, (3.36)–(3.38)] | NP14.03, NP14.14 | `N14Port.partPlus_add_partMinus_add_partTilde`, `N14Port.Dop_partPlus`, `N14Port.Dop_partMinus`, `N14Port.Dop_partTilde`, `N14Port.Dop_partNeg` | — | готово |
| NP14.16 | инверсия и отражение | inversion `z\mapsto z/z^2` and reflection `z\mapsto-z` | [BN06, Sect. III E] | NP14.07, NP14.10, NP12.12 | `N14Port.inversion`, `N14Port.inversion_inversion`, `N14Port.inversion_mem_formalDistributions`, `N14Port.inversion_Z`, `N14Port.inversion_rho`, `N14Port.residue_inversion` | — | готово |
| NP14.17 | `m`-полета; ограничения; транслационна инвариантност | `m`-fields; restrictions; translation invariance | [BN06, (4.2)–(4.7)] | NP14.01, NP14.03, ALG.13 | `N14Port.endDistEquiv`, `N14Port.locSeries`, `N14Port.IsField` | — | готово |
| NP14.18 | взаимна локалност; полилокални полета | mutual locality of fields; local, bilocal, polylocal | [BN06, (4.9)] | NP14.17, DIF.04 | `N14Port.fieldMul`, `N14Port.fieldMulSwap`, `N14Port.sqDist`, `N14Port.IsLocalPair`, `N14Port.IsLocalPair.symm`, `N14Port.sqDist_pow_eq_zero_imp` | — | готово |
| NP14.19 | операторно развитие и OPE | operator expansion and OPE of fields | [BN06, Thm. 4.1, (4.11)] | NP14.09, NP14.17, NP14.18 | `N14Port.IsField2.restrField`, `N14Port.IsLocal2.restrField`, `N14Port.restrField`, `N14Port.field2Deriv`, `N14Port.restrField_vacuum` | — | готово |
| NP14.20 | пълни системи от полета; съответствие състояние–поле | complete systems of fields; state–field correspondence | [BN06, Sect. IV B, Thm. 4.2] | NP14.17, NP14.18, NP14.19, NP14.21 | `N14Port.FieldSystem`, `N14Port.FieldSystem.existsUnique_field`, `N14Port.FieldSystem.exists_field`, `N14Port.FieldSystem.field_unique`, `N14Port.FieldSystem.Y`, `N14Port.FieldSystem.eq_Y`, `N14Port.FieldSystem.good_local`, `N14Port.VertexAlgebra.field_unique` | — | готово |
| NP14.21 | върхова алгебра (Деф. 4.1) | vertex algebra over `\K^D` (Definition 4.1) | [BN06, Def. 4.1] | NP14.17, NP14.18, NP12.14 | `N14Port.VertexAlgebra`, `N14Port.superSign`, `N14Port.VertexAlgebra.parity_decomp`, `N14Port.VertexAlgebra.Y_apply_parity` | — | готово |
| NP14.22 | порядък на локалността `N(a,b)` | the order of locality `N(a,b)` | [BN06, (4.18)] | NP14.18, NP14.21 | `N14Port.IsLocalPair.order`, `N14Port.IsLocalPair.order_spec`, `N14Port.IsLocalPair.order_le_iff`, `N14Port.VertexAlgebra.locOrder` | — | готово |
| NP14.23 | холоморфни върхови алгебри | holomorphic vertex algebras | [BN06, Prop. 4.5] | NP14.21, ALG.13, DIF.07 | `N14Port.VertexAlgebra.IsHolomorphic`, `N14Port.VertexAlgebra.star`, `N14Port.SuperCommDiffAlgebra`, `N14Port.SuperCommDiffAlgebra.toVertexAlgebra`, `N14Port.VertexAlgebra.Y_eq_holoY` | — | готово |
| NP14.24 | формална комутативност и асоциативност | formal commutativity and associativity | [BN06, Thm. 5.1] | NP14.09, NP14.21, NP14.22 | `N14Port.VertexAlgebra.prodF_eq_psi`, `N14Port.VertexAlgebra.psi_swap`, `N14Port.VertexAlgebra.ope_coeff`, `N14Port.VertexAlgebra.assoc_series` | — | готово |
| NP14.25 | квазисиметрия | quasisymmetry | [BN06, (5.8)] | NP14.21 | `N14Port.VertexAlgebra.quasi_symmetry` | — | готово |

## Понятия — NP37

**Състояние на NP37 (2026-12-21):** blueprint `blueprint/np37/Blueprint_NP37.tex` (вариант на оригиналните, правило W32 на nikipedia); Lean — пространство `PersonalBasicMath.NPubl`, `lake build` минава, **0 `sorry`**. Източникът е печатният текст на публикацията (N. M. Nikolov, CMP 384 (2021) [Nik21], §§ 2–6, 9).

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| NP37.01 | диференциални оператори `D^k_A(M,N)`; `u^{a}` | differential operators `\mathrm D^k_A(M,N)`, `\mathrm D_A(M,N)`; `u^{\{a\}}` | [Nik21, Sect. 2] | ALG.01, ALG.04, ALG.14, ALA.03 | `AlgBridge.CAlg`, `AlgBridge.brkA`, `AlgBridge.brkA_apply`, `AlgBridge.DOA`, `AlgBridge.mem_DOA_zero`, `AlgBridge.mem_DOA_succ`, `N37P.brkA_comm`, `N37P.brkA_mul` | — | готово |
| NP37.02 | тензорни произведения на диференциални оператори | tensor products of differential operators | [Nik21, Prop. 2.1b] | NP37.01, ALA.33, ALA.36 | `N37Port.tensorActionHom`, `N37Port.tensorModule_smul_tmul`, `N37Port.ad_tmul_map`, `N37Port.map_mem_diffOps`, `N37.homTensorHomMap_injective`, `N37.map_mem_DO` | — | готово |
| NP37.03 | видът (2.7) на диференциалните оператори върху полиноми | the form (2.7) of differential operators on polynomials | [Nik21, Example 2.1] | NP37.01, POL.01, PSR.10 | `N37P.kCAlg`, `N37P.tX`, `N37P.kCAlg_mul`, `N37P.kCAlg_add`, `N37P.kCAlg_one`, `N37P.kCAlg_algebraMap` | — | готово |
| NP37.04 | струи `J_kA`, `j_k` | jets `J_kA`, `j_k` | [Nik21, Remark 2.1] | NP37.01, NP37.03 | `N37P.selfMod`, `N37P.DOA_self_eq`, `N37P.jetRepr`, `N37.Jet`, `N37.jet`, `N37.jet_mem_DO` | — | готово |
| NP37.05 | локализацията `M[1/r]` | the localization `M[1/r]` | [Nik21, Sect. 3] | PLOC.01, PLOC.02, NP37.01 | `N37P.act_comm`, `N37P.act_pow`, `N37P.locActL`, `N37P.locActL_mk`, `N37P.locMod`, `N37P.locMod_act_mk` | — | готово |
| NP37.06 | продължението `u^ext` върху локализации | the extension `u^{ext}` to localizations | [Nik21, Thm. 3.1] | NP37.01, NP37.05 | `N37P.theorem_3_1_exists`, `N37P.theorem_3_1_unique`, `N37P.lemma_3_2`, `N37.exists_isExt`, `N37.locExt`, `N37.eq_locExt` | — | готово |
| NP37.07 | обратни образи `ϑ*N`; `ϑ`-диференциални оператори; аугментации | pullbacks `\vartheta^*N`; `\vartheta`-differential operators; augmentations | [Nik21, Def. 3.1] | NP37.01, ALG.08 | `N37Port.pullbackModule`, `N37Port.pullback_isScalarTower`, `N37Port.diffLT_pullback`, `N37Port.diffLT_comp_pullback`, `N37Port.mem_diffOps_zero_augmentation`, `N37.PB` | — | готово |
| NP37.08 | `J`-адична топология и попълнение | `J`-adic topology and completion | [Nik21, (4.1), (4.2)] | PSR.12, PSR.13, ALG.01, PSR.01, PSR.15 | `N37P.adicNbhd`, `N37P.adicNbhd_anti`, `N37P.adicTop`, `N37P.example_4_1`, `N37P.example_4_1_V`, `N37.example_4_1_equiv`, `N37.example_4_1_tendsto_iff`, `N37.example_4_1_literal_false` | Adic\allowbreak{Completion} (tool) | готово |
| NP37.09 | продължението `û` върху попълненията | the extension `\widehat u` to completions | [Nik21, Thm. 4.1] | NP37.01, NP37.08, PSR.13 | `N37P.theorem_4_1`, `N37Port.map_pow_smul_top`, `N37Port.apply_mem_pow_smul_top`, `N37Port.IsAdicDense`, `N37Port.complExt`, `N37Port.complExt_mem_diffLT` | — | готово |
| NP37.10 | полу-диференциални оператори `D̃_A(M,N)` | semi-differential operators `\widetilde{\mathrm D}_A(M,N)` | [Nik21, Def. 5.1] | NP37.01, NP37.02, NP37.03, NP37.07 | `N37P.mAppA`, `N37P.mAppA_apply`, `N37P.mAppA_eq`, `N37P.DOAall_self_eq`, `N37P.SDOA`, `N37P.mem_SDOA`, `N37Port.curryAt`, `N37Port.mem_diffOpsAll_iff_exists_forall_curry` | — | готово |
| NP37.11 | продължение на полу-диференциалните оператори върху локализации | the extension of semi-differential operators to localizations | [Nik21, Thm. 5.6] | NP37.05, NP37.06, NP37.10 | `N37P.sdo_conj_mem`, `N37P.theorem_5_6_exists`, `N37P.theorem_5_6_unique`, `N37Port.extSemi`, `N37Port.extSemi_mem`, `N37Port.extSemi_unique` | — | готово |
| NP37.12 | резидуумът като полу-диференциален оператор | the residue as a semi-differential operator | [Nik21, Thm. 6.1] | NP37.01, NP37.10, PSR.01 | `N37Port.diffOpsAll_laurent_eq_bot`, `N37Port.kernelEquiv`, `N37Port.mem_semiDiff_iff_kernelSeries`, `N37Port.res`, `N37Port.res_mem_semiDiff`, `N37Port.theorem_6_1` | — | готово |
| NP37.13 | разделяне на транслациите (абстрактен вид) | separation of translations (abstract form) | [Nik21, (9.9), (9.13)] | NP37.01, NP37.07, ALA.33 | `N37Port.mem_diffLT_augmentation_iff`, `N37Port.mem_diffOpsAll_epsId_iff`, `N37Port.exists_rmul_eq_of_augmentation`, `N37Port.exists_rmul_tmul_eq` | — | готово |

## Понятия — JET

**Състояние на JET (2026-12-22):** 41 файла `J01a…J12b` + `Duplicates.lean` в `PersonalBasicMath/JetCalculus/` (пространство
`PersonalBasicMath.JetCalculus`), 1068 декларации; `lake build` минава (19045 задачи); **0 `sorry`**; `#print axioms` за всички
имена от блупринта — само `propext`, `Classical.choice`, `Quot.sound`. Източник: записките [NJ] „Algebraic approach to the variational
calculus“ (ръкопис и LaTeX набор на автора), пренесени в алгебрична постановка (`sources/personal/NMN_AlgVariations_new01`): функциите на
`x` са `K[x]` или `K[[x]]`, функциите на полетата и производните им — свободната диференциална алгебра над тях. Главен раздел в
nikipedia: Jet Calculus; блупринт `Blueprint_JET`. Правило за сумиране: по индекс, който се повтаря в член веднъж горе и веднъж долу
(`μ,ν = 1…D`, `A,B = 1…N`, мултииндексите `σ̲` — всеки симетричен веднъж); в Lean сумите са изписани. Алтернативи (правило A12): прочити (A) и
(B) на „действието е стационарно“ (JET.51) — доказано, че са еквивалентни.

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| JET.01 | алгебрата `𝒪` на функциите на `x`: `K[x]` или `K[[x]]`, с частните производни `∂_{x^μ}` („алгебра с координати“) | algebra of functions of `x`: `K[x]` or `K[[x]]`; `∂_{x^μ}` | [NJ, §1] | POL.01, PSR.03, PSR.10, PSR.11 | `Coord`, `Coord.pd_comm`, `Coord.pd_y`, `polyCoord`, `powCoord`, `polyAlgCoord`, `coe_isChain`, `powDer_eq_pd` | `MvPolynomial`, `MvPowerSeries` (основа) | готово |
| JET.02 | векторно поле `X = X^μ∂_{x^μ}` като диференциране на `𝒪`; комутатор | vector field as a derivation; commutator | [NJ, §1] | JET.01 | `Coord.act`, `Coord.act_y`, `Coord.act_comp`, `Coord.vfEquiv`, `Coord.vfLinEquiv`, `Coord.derBasis`, `Coord.derBasis_apply`, `Coord.der_eq_sum`, `phiDer_eq_zero`, `Coord.br`, … | `Derivation` (основа) | готово |
| JET.03 | формалният поток `e^{εX}` | formal flow `e^{εX}` | [NJ, §1] | JET.02, PSR.01 | `IsDer`, `IsDer.iterate`, `act_isDer`, `flowL`, `flow`, `coeff_zero_flowL`, `coeff_one_flowL`, `flowL_mul`, `flowL_ode`, `flowL_unique`, … | — | готово |
| JET.04 | диференциалните форми `Ω^•(𝒪) = 𝒪 ⊗ Λ^•[dx^μ]` | differential forms `Ω^•(𝒪)` | [NJ, §1] | JET.01, ALG.11, ALG.13 | `Form`, `ofB`, `dy`, `dy_mul_dy`, `ofB_comm`, `gr`, `gr_isInternal`, `gr_eq_span`, `mul_mem_gr`, `gr_comm`, … | `ExteriorAlgebra`, `TensorProduct` (инструмент) | готово |
| JET.05 | външният диференциал `d` | exterior differential `d` | [NJ, §1] | JET.04 | `Coord.d`, `Coord.d_ofB`, `Coord.d_dy`, `Coord.d_y`, `Coord.d_ofB_mul_dys`, `Coord.d_mem_gr`, `Coord.d_mul`, `Coord.d_d`, `d_isDiffZ`, `Coord.d_eq_sum_lie` | — | готово |
| JET.06 | диференциране от степен `p` на формите; градуиран комутатор | derivation of degree `p` of the forms; graded commutator | [NJ, §1] | JET.04, DIF.07, DIF.09 | `IsOddDer`, `IsEvenDer`, `IsOddDer.ext`, `IsEvenDer.ext`, `IsOddDer.mul_self`, `IsOddDer.anticomm`, `IsEvenDer.comm_odd`, `IsEvenDer.comm` | — | готово |
| JET.07 | йота-операцията `ι_X` | iota operation `ι_X` | [NJ, §1] | JET.02, JET.06 | `iot`, `iot_ofB`, `iot_dy`, `iot_isOddDer`, `iot_mem_gr`, `iot_dys`, `iot_smul`, `iot_add`, `iot_anticomm`, `iot_isDiffZ` | — | готово |
| JET.08 | производната на Ли `L_X = dι_X + ι_Xd`; формулите на Картан; връзка с потока | Lie derivative `L_X`; Cartan's formulas | [NJ, §1] | JET.02, JET.03, JET.05, JET.06, JET.07 | `Coord.lie`, `Coord.lie_isEvenDer`, `lie_isDiffZ`, `cartan_grComm`, `Coord.lie_ofB`, `Coord.lie_dy`, `Coord.lie_mem_gr`, `Coord.lie_dys`, `Coord.lie_ofB_mul_dys`, `Coord.lie_d`, … | — | готово |
| JET.09 | обратно изтегляне на форми по хомоморфизъм; верижно правило | pullback of forms | [NJ, §1] | JET.04, JET.05, JET.11 | `pull`, `pull_ofB`, `pull_dy`, `pull_ofB_mul_dys`, `IsChain`, `pull_d`, `isChain_of_comp`, `pull_comp`, `pull_id`, `polyCoord_isChain`, … | — | готово |
| JET.10 | полиномиални и формални дифеоморфизми (автоморфизми на `𝒪`); формална теорема за обратната функция | polynomial and formal diffeomorphisms | [NJ, §1] | JET.01, JET.09, PSR.03 | `constantCoeff_hom_X`, `powHom_ext`, `existsUnique_powHom`, `linPart`, `linPart_comp`, `linPart_id`, `formalDiffeo_iff`, `existsUnique_formalDiffeo` | — | готово |
| JET.11 | полеви променливи `u^A`; алгебрата `𝒪[u]` | field variables; `𝒪[u]` | [NJ, §2] | JET.01, JET.02, JET.03 | `Fld`, `FIdx`, `polyExt`, `fldCoord`, `fld_act_X`, `fld_act_C`, `fldHom_ext` | `MvPolynomial` (основа) | готово |
| JET.12 | вертикални и вертикално съгласувани векторни полета и потоци | vertical and vertically consistent vector fields and flows | [NJ, §2] | JET.03, JET.11 | `IsVert`, `IsVertCons`, `IsVert.isVertCons`, `isVert_iff`, `isVertCons_iff`, `flow_isVert_iff`, `flow_isVertCons_iff`, `br_base`, `IsVert.br`, `IsVertCons.br` | — | готово |
| JET.13 | вертикално съгласувани изображения; повдигания | vertically consistent maps; lifts | [NJ, §2] | JET.09, JET.11 | `fldMap`, `fldMap_C`, `fldMap_X`, `IsVertConsMap`, `IsVertMap`, `isVertConsMap_iff`, `IsVertConsMap.comp`, `IsVertMap.comp`, `fldMap_comp`, `fldHom_isVertCons_pow` | — | готово |
| JET.14 | тангенциалното повдигане `X^{(τ)}` | tangential lift | [NJ, §2] | JET.02, JET.03, JET.10, JET.12, JET.13 | `tanLift`, `tanLift_isVertCons`, `tanMap`, `tanMap_dt`, `tanMap_comp`, `act_tanLift_dt`, `br_tanLift`, `flow_tanLift` | — | готово |
| JET.15 | повдигане чрез линейна свързаност `Γ^A_{ρB}`; кривина | lift by a linear connection; curvature | [NJ, §2] | JET.02, JET.12 | `conM`, `nabLift`, `nabLift_isVertCons`, `curv`, `curvF`, `br_nabLift` | — | готово |
| JET.16 | поле `ψ ∈ 𝒪^{×N}`; хомоморфизмът `ψ̂^*` | field `ψ`; the homomorphism `ψ̂^*` | [NJ, §2] | JET.11 | `sec0`, `sec0_C`, `sec0_X`, `secEquiv` | — | готово |
| JET.17 | трансформация на полетата при вертикално съгласувани изображения | transformation of fields under vertically consistent maps | [NJ, §2 a)] | JET.10, JET.13, JET.16 | `transf`, `eq_transf_iff`, `transf_spec`, `transf_transf` | — | готово |
| JET.18 | обобщени трансформации на полетата (смесващи `x` и `u`), формален поток; `δ_Zψ` | generalized transformations of fields; `δ_Zψ` | [NJ, §2 b)] | JET.03, JET.11, JET.16, JET.17 | `baseAt`, `delta`, `delta_eq_sum`, `delta_iff`, `sec0_act`, `epsExt`, `epsEquiv`, `baseFlow`, `flowField`, `baseFlow_fld`, … | — | готово |
| JET.19 | хоризонтална и вертикална част `Z^{h,ψ}`, `Z^{v,ψ}` при поле `ψ`; допирателно векторно поле | `Z^{h,ψ}`, `Z^{v,ψ}`; tangential vector field | [NJ, §2 b)] | JET.07, JET.16, JET.18 | `horAt`, `verAt`, `horAt_add_verAt`, `verAt_isVert`, `IsTangent`, `isTangent_iff`, `sec0_verAt`, `horAt_isTangent`, `dvuAt`, `iot_dvuAt`, … | — | готово |
| JET.20 | вариация на поле | variation of a field | [NJ, §2 c)] | JET.12, JET.16 | `IsVariation`, `variation_of_vert`, `variation_exists_vert` | — | готово |
| JET.21 | симетрични и несиметрични мултииндекси | symmetric and non-symmetric multi-indices | [NJ, §3 a), b)] | JET.01, PLOC.08, PLOC.09, POL.02 | `SymIdx`, `mpow`, `mpow_zero`, `mpow_add`, `mpow_single`, `dPow`, `dPow_zero`, `dPow_add_single`, `dPow_add` | `Multiset` (инструмент) | готово |
| JET.22 | съответствието `μ̲ ≡ r̲` и кратността `m(μ̲) = |μ̲|!/r̲!`; броят `D_n = C(D+n−1,n)`; връзка с другите раздели | correspondence and multiplicity of multi-indices; `D_n` | [NJ, §3 c), f)] | JET.21, JET.23, EXPN.05, NP37.03, PLOC.09, PLOC.14, POL.02, PSR.01 | `symEquiv`, `symEquiv_apply`, `symEquiv_cons`, `symEquiv_erase`, `mem_symIdx_iff`, `card_symIdx`, `symMult`, `symMult_mul_mfact`, `orderings`, `mem_orderings`, … | — | готово |
| JET.23 | `∂_{r̲}x^{s̲}`; формула на Тейлър | `∂_{r̲}x^{s̲}`; Taylor's formula | [NJ, §3 a), b), d)] | JET.21, JET.22, PLOC.09, PLOC.14, PSR.11 | `dPow_mpow`, `mfact_mul_mchoose`, `dPow_mpow_eq_zero`, `taylor_pow`, `taylor_pow_coeff`, `coeff_dPow_poly_zero`, `shiftHom`, `taylor_poly`, `symMult_div`, `asMv_derPow` | — | готово |
| JET.24 | биномна формула на Нютон и биномно правило на Лайбниц; интегриране по части | binomial Leibniz rule; integration by parts | [NJ, §3 e)] | JET.21, PLOC.09 | `mpow_add_pow`, `sum_mchoose_add_single`, `derPow_leibniz`, `derPow_by_parts` | — | готово |
| JET.25 | струйната алгебра `𝒜 = 𝒪[u^A_σ̲]` | jet algebra `𝒜` | [NJ, §4] | JET.01, JET.11, JET.21 | `JVar`, `JIdx`, `Jet`, `u`, `jetCoord`, `jetCoord_y_inl`, `jetCoord_y_inr`, `jetCoord_pd_inl`, `jetCoord_pd_inr`, `Dtot`, … | `MvPolynomial` (инструмент) | готово |
| JET.26 | пълните производни `𝒟_{x^μ}` | total derivatives `𝒟_{x^μ}` | [NJ, §5 b), §6] | JET.01, JET.11, JET.21, JET.28, JET.29, JET.33 | `JVar`, `JIdx`, `Jet`, `u`, `jetCoord`, `jetCoord_y_inl`, `jetCoord_y_inr`, `jetCoord_pd_inl`, `jetCoord_pd_inr`, `Dtot`, … | — | готово |
| JET.27 | свободната диференциална алгебра (универсално свойство на `𝒜`) | free differential algebra | [NJ, §4] | JET.25, JET.26 | `jetLift`, `jetLift_C`, `jetLift_X`, `jetLift_Dtot`, `jetLift_unique`, `jet_universal`, `DPow`, `DPow_X` | — | готово |
| JET.28 | редът; `𝒜^{(n)}` | order; `𝒜^{(n)}` | [NJ, §4] | JET.25, JET.26 | `jetOrd`, `jetOrd_mono`, `X_mem_jetOrd`, `exists_mem_jetOrd`, `Dtot_mem_jetOrd`, `fldToJet`, `range_fldToJet`, `fldToJet_injective` | — | готово |
| JET.29 | струйно продължение на поле; полетата разделят елементите на `𝒜` | jet prolongation of a field | [NJ, §5 a)] | JET.16, JET.23, JET.25, JET.26, JET.27, JET.28 | `sec`, `sec_C`, `sec_X`, `sec_Dtot`, `sec_fldToJet`, `HasJets`, `hasJets_poly`, `hasJets_pow`, `const_of_pd_eq_zero`, `sec_separates`, … | — | готово |
| JET.30 | струйно продължение на вертикално съгласувано изображение | jet prolongation of a vertically consistent map | [NJ, §5 b)] | JET.10, JET.13, JET.17, JET.26, JET.28, JET.29 | `chain_aut`, `invJac`, `jac_mul_invJac`, `prolMap`, `prolMap_C`, `prolMap_X_zero`, `Dtot_prolMap`, `prolMap_existsUnique`, `prolMap_mem_jetOrd`, `sec_prolMap`, … | — | готово |
| JET.31 | струйно продължение `Z^{(∞)}` на векторно поле | jet prolongation `Z^{(∞)}` of a vector field | [NJ, §5 b), §7] | JET.11, JET.18, JET.25, JET.26, JET.28, JET.29, JET.35, JET.50 | `prol`, `prol_inl`, `prol_inr`, `prol_zero`, `prol_rec`, `prol_br`, `prol_unique`, `prolF0`, `prolF0_preserves`, `prolF0_fldToJet`, … | — | готово |
| JET.32 | струйно продължение на поток | jet prolongation of a flow | [NJ, §5 b)] | JET.03, JET.18, JET.29, JET.31 | `jetFlow`, `jetFlow_apply`, `derivative_jetFlow`, `jetFlow_chain`, `flowAt`, `secE`, `epsExt_flowField`, `eq_flowField_iff`, `epsExt_secE_flowField`, `jetFlow_unique` | — | готово |
| JET.33 | обобщено векторно поле (диференциране на `𝒜`) | generalized vector field | [NJ, §6 a)] | JET.02, JET.25 | `jet_act_C` | — | готово |
| JET.34 | темперирано обобщено векторно поле | tempered generalized vector field | [NJ, §6 c)] | JET.03, JET.28, JET.31, JET.33 | `IsTempered`, `isTempered_iff`, `IsTempered.br`, `IsTempered.flow_mem`, `prol_mem_jetOrd`, `prol_preserves`, `prol_isTempered`, `Dtot_not_isTempered` | — | готово |
| JET.35 | хоризонтално-вертикално разлагане; характеристика | horizontal–vertical decomposition; characteristic | [NJ, §7] | JET.18, JET.26, JET.28, JET.31, JET.33, JET.34, JET.36 | `IsVertical`, `hor`, `ver`, `hor_inl`, `hor_inr`, `ver_isVertical`, `hor_add_ver`, `act_hor`, `charOf`, `ver_prol`, … | — | готово |
| JET.36 | еволюционно (хоризонтално постоянно) векторно поле | evolutionary (horizontally constant) vector field | [NJ, §7] | JET.26, JET.33, JET.35, JET.38, JET.39, JET.42 | `IsHorConst`, `isHorConst_iff`, `evo`, `evo_inl`, `evo_inr`, `evo_isVertical`, `evo_isHorConst`, `isHorConst_iff_evo`, `br_evo`, `theoremB_ab`, … | — | готово |
| JET.37 | еволюционни уравнения — съществуване и единственост на формалното решение | evolutionary equations | [NJ, §7] | JET.03, JET.29, JET.32, JET.36 | `baseFlow_zero`, `secE_evolution`, `derivative_secE_evolution`, `derivative_secE_evolution_X`, `evolution_eq`, `evolution_unique` | — | готово |
| JET.38 | диференциалните форми `Ω^•(𝒜)` над струйната алгебра | differential forms `Ω^•(𝒜)` | [NJ, §8 a)] | JET.04, JET.05, JET.07, JET.08, JET.25, JET.33 | `JForm`, `dx`, `du`, `d_ofB_x`, `d_ofB_X`, `d_dx`, `d_du`, `LD`, `iD`, `LD_ofB`, … | `ExteriorAlgebra`, `TensorProduct` (инструмент) | готово |
| JET.39 | хоризонталният диференциал `d^h = dx^μ∘L_{𝒟_μ}` | horizontal differential `d^h` | [NJ, §8 b)] | JET.06, JET.26, JET.38 | `dh`, `dh_apply`, `dh_isOddDer`, `dh_ofB`, `dh_dx`, `dh_du`, `dh_d`, `dh_dh`, `dh_unique` | — | готово |
| JET.40 | вертикалният диференциал `d^v = d − d^h`; `d^vu^A_σ̲`; Теорема A | vertical differential `d^v`; `d^vu^A_σ̲` | [NJ, §8 c)] | JET.26, JET.38, JET.39 | `dv`, `dv_apply`, `d_eq_dh_add_dv`, `dv_isOddDer`, `dv_dv`, `dv_dh`, `dv_d`, `dv_dx`, `th`, `th_eq`, … | — | готово |
| JET.41 | биградуировката `Ω^{(p,q)}` | bigrading `Ω^{(p,q)}` | [NJ, §8 d)] | JET.28, JET.39, JET.40 | `dxs`, `ths`, `biN`, `biN_mono`, `mul_mem_biN`, `dh_mem_biN`, `dv_mem_biN`, `biN_eq_bot`, `bi`, `mem_bi`, … | — | готово |
| JET.42 | вертикалната производна на Ли `L^v_Ṽ` | vertical Lie derivative `L^v_Ṽ` | [NJ, §8 e)] | JET.38, JET.40 | `lieV`, `lieV_apply`, `lieV_isEvenDer`, `lie_eq_lieV_add`, `lieV_ofB`, `lieV_dx`, `lieV_th`, `duC`, `Lv`, `Lv_ofB`, … | — | готово |
| JET.43 | обратните изтегляния `ℋ^*` и `(ψ̂^{(∞)})^*` на форми над `𝒜`; Теорема C | pullbacks `ℋ^*`, `(ψ̂^{(∞)})^*` of forms over `𝒜` | [NJ, §8 f)] | JET.09, JET.29, JET.30, JET.39, JET.40 | `isChain_jet`, `prolF`, `prolF_ofB`, `prolF_dx`, `prolF_isChain`, `prolF_d`, `prolF_dh_ofB`, `theoremC_dh`, `theoremC_dv`, `prolF_th_zero`, … | — | готово |
| JET.44 | форми без струйни мултииндекси `Ω_0^{(p,q)}` | forms without jet multi-indices `Ω_0^{(p,q)}` | [NJ, §9 a)] | JET.40, JET.41 | `bi0`, `bi0_le_bi`, `bi0_zero` | — | готово |
| JET.45 | вариационният диференциал `δ`; пред-токът на Ньотер `𝒩`; основното тъждество `dγ = δγ + d^h𝒩γ` | variational differential `δ`; pre-Noether current `𝒩` | [NJ, §9 b)] | JET.24, JET.39, JET.40, JET.41, JET.42, JET.44, JET.46 | `LDp`, `LDn`, `LDp_th`, `LDp_top`, `th_mul_by_parts`, `del`, `del_eq_sum`, `cur`, `cur_eq_sum`, `main_identity`, … | — | готово |
| JET.46 | операторите `F_A`; лемата за единственост | operators `F_A`; uniqueness | [NJ, §9 a)] | JET.39, JET.44 | `FA`, `FA_eq_sum`, `FA_dh`, `FA_bi0`, `bi0_dh_exact_eq_zero`, `lemma_unique_of_ne`, `lemma_unique`, `del_unique` | — | готово |
| JET.47 | операторът на Ойлер–Лагранж `ℰ_A` | Euler–Lagrange operator `ℰ_A` | [NJ, §11 e)] | JET.26, JET.44, JET.45, JET.46, JET.52 | `vol`, `mem_bi_top_zero`, `ofB_mul_vol_injective`, `EL`, `EL_eq_sum`, `del_lagr`, `del_lagr_mem_bi0`, `EL_Dtot`, `EL_first_order`, `cur_first_order`, … | — | готово |
| JET.48 | факторпространството `𝒱^q` и `δ̄`, `δ̄² = 0` | quotient `𝒱^q` and `δ̄` | [NJ, §9 b)] | JET.41, JET.43, JET.45, JET.46 | `exTop`, `dv_sub_del_mem`, `VarQ`, `delBar`, `delBar_mk_dv`, `delBar_mk`, `delBar_delBar`, `prolF_mem_bi`, `prolBar`, `prolBar_delBar`, … | — | готово |
| JET.49 | лагранжева форма `Λ = ℒ d^Dx`; локално действие `S{ψ}`; липса на интеграл | Lagrangian form; local action | [NJ, §10 a)] | JET.01, JET.29, JET.41, JET.43 | `lagr`, `lagr_mem_bi`, `vol0`, `secF_vol`, `secF_lagr`, `ofB_mul_vol0_injective`, `poly_pd_surjective`, `pow_pd_surjective`, `no_integral`, `top_form_exact` | — | готово |
| JET.50 | първа вариация; граничен член | first variation; boundary term | [NJ, §10 c)] | JET.20, JET.31, JET.36, JET.45, JET.47, JET.49 | `varF`, `act_varF_C`, `act_varF_X`, `secEps`, `secEps_eq`, `coeff_zero_secE`, `coeff_one_secE`, `iot_lagr_of_vertical`, `iot_del_lagr`, `first_variation`, … | — | готово |
| JET.51 | стационарно поле — прочити (A) „с точност до граничния член“ и (B) „с пробни функционали“ | stationary field, readings (A) and (B) | [NJ, §10 b)] | JET.24, JET.49, JET.50 | `IsSol`, `IsStatA`, `testD`, `testD_apply`, `testD_single`, `testD_add_single`, `varS`, `IsStatB` | — | готово |
| JET.52 | уравненията на Ойлер–Лагранж; (A) ⟺ (B) ⟺ уравненията | Euler–Lagrange equations | [NJ, §10 c)] | JET.29, JET.47, JET.50, JET.51 | `euler_lagrange_A`, `varS_eq`, `euler_lagrange_B`, `isStatA_iff_isStatB`, `isSol_add_div`, `forall_isSol_iff` | — | готово |
| JET.53 | инвариантност на локално действие; `L_{Z̃}Λ = 0` | invariance of a local action | [NJ, §11 a)] | JET.08, JET.31, JET.32, JET.35, JET.38, JET.39, JET.49 | `prolZ`, `charZ`, `IsInvariant`, `isInvariant_iff_flow`, `baseFlowF`, `actE`, `baseFlowF_actE`, `IsActionInvariant`, `isActionInvariant_iff`, `isInvariant_iff_fields`, … | — | готово |
| JET.54 | токът на Ньотер `𝒥` на инвариантност; първата теорема на Ньотер | Noether current `𝒥` of an invariance | [NJ, §11 b)] | JET.45, JET.52, JET.53, JET.56 | `IsInvariant.isSymPair`, `noether_theorem`, `oscL`, `oscL_mem`, `osc_EL`, `osc_isSol_iff`, `osc_current`, `osc_energy_pd`, `osc_energy`, `osc_energy_const`, … | — | готово |
| JET.55 | симетрийна двойка `(Ṽ,γ)`; обобщено симетрийно поле; алгебра на Ли на симетриите | symmetry pair; generalized symmetry field | [NJ, §11 c)] | JET.36, JET.39, JET.45, JET.47, JET.52, JET.54 | `curSpace`, `mem_curSpace`, `IsSymPair`, `noether`, `dh_noether`, `noether_conserved`, `lie_evo_mem_bi`, `lie_evo_mem_curSpace`, `brQ`, `IsSymPair.bracket`, … | — | готово |
| JET.56 | тензорът енергия–импулс `T^μ_ν` | energy–momentum tensor | [NJ, §11] | JET.45, JET.53, JET.54 | `prolZ_const`, `translation_invariant_of_sum`, `translation_invariant`, `energy_momentum` | — | готово |

## Понятия — PNG

**Състояние на PNG (2026-12-23):** 85 файла в `PersonalBasicMath/PNGaugeFieldTheory` (пространство `PersonalBasicMath.PNG`), 2452 декларации; **0 `sorry`**; само аксиомите `propext`,
`Classical.choice`, `Quot.sound`. Източник: лекциите на Петко Николов (набор и ръкопис в `sources/PetkoNikolov`). Главен раздел в nikipedia: Petko Nikolov Lectures: Gauge Field Theory; блупринт `Blueprint_PNG`.
Разделът е самостоятелен: няма връзки с другите формализации, затова понятията тук не са включени в регистъра на базисните понятия (W28) и могат да съвпадат по
съдържание с понятия от другите текстове. Статус „само формулирано“: лекциите дават теоремата без доказателство и в Lean е точното ѝ твърдение; „отчасти“: виж реда „Status“ в
блупринта. Правило за сумиране: по индекс, който се повтаря в член веднъж горе и веднъж долу; в Lean сумите са изписани.

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| PNG.01 | морфизми и изоморфизми | morphisms and isomorphisms | [PNG, Article 1.1] | — | `isoSet`, `mem_isoSet_iff_bijective`, `mem_isoSet_iff_equiv`, `finrank_hom` | `LinearMap`, `LinearEquiv` | готово |
| PNG.02 | векторно пространство, породено от множество | the vector space generated by a set | [PNG, Article 1.8] | — | `freeSpace`, `fw`, `fw_apply`, `freeSpace_eq_sum`, `fw_isBasis` | `Finsupp` | готово |
| PNG.03 | дуално пространство | the dual space | [PNG, Article 2.1] | PNG.01 | `finrank_dual`, `dual_iso`, `no_natural_dual`, `no_natural_dual_real` | `Module.Dual` | готово |
| PNG.04 | реализация на пряката сума | a realization of the direct sum | [PNG, Article 2.5] | PNG.01 | `prod_isDirectSum`, `prod_isDirectProduct`, `finrank_sum`, `prod_sum_formula` | `Prod` | готово |
| PNG.05 | категорно определение на пряката сума | the categorical definition of the direct sum | [PNG, Article 2.6] | PNG.04 | `IsDirectSum` | `CategoryTheory.Limits.IsColimit` | готово |
| PNG.06 | пряко произведение | the direct product | [PNG, Article 2.9] | PNG.05 | `IsDirectProduct` | `CategoryTheory.Limits.IsLimit` | готово |
| PNG.07 | факторпространство | the quotient space | [PNG, Article 2.13] | PNG.01 | `quot_eq_iff`, `ker_proj`, `finrank_quot`, `lineL`, `lineL_equiv` | `Submodule.mkQ` | готово |
| PNG.08 | построяване на тензорното произведение | the construction of the tensor product | [PNG, Article 3.1] | — | `TensorBasisProp`, `theta_expand`, `tensorBasisProp_indep`, `IsTensorProd.finrank_eq`, `exists_theta` | — | готово |
| PNG.09 | главно свойство на тензорното произведение | the main property of the tensor product | [PNG, Article 3.2] | PNG.08 | `isTensorProd_of_basis`, `bilinEquiv` | `TensorProduct.lift` | готово |
| PNG.10 | определение чрез универсалното свойство | the definition by the universal property | [PNG, Article 3.3] | PNG.09 | `IsTensorProd`, `IsTensorProd.unique`, `IsTensorProd.basis`, `mathlib_isTensorProd` | `IsTensorProduct` | готово |
| PNG.11 | абстрактна конструкция на тензорното произведение | the abstract construction | [PNG, Article 3.4] | PNG.10, PNG.02, PNG.07 | `eN`, `tensRel`, `TensQuot`, `cl`, `thetaQ`, `cl_left`, `cl_right`, `thetaQ_isTensorProd`, `thetaQ_basis`, `cl_expand` | — | готово |
| PNG.12 | спрегнато изображение | the conjugate map | [PNG, Article 4.1] | PNG.03 | `conj`, `conj_apply`, `conj_conj` | `Module.Dual.transpose` | готово |
| PNG.13 | линейните изображения като тензори | linear maps as tensors | [PNG, Article 4.7] | PNG.10, PNG.03 | `homTensor`, `homTensor'`, `homTensor_tmul`, `homTensor_symm_eq` | `dualTensorHomEquiv` | готово |
| PNG.14 | дуално на тензорно произведение | the dual of a tensor product | [PNG, Article 4.8] | PNG.03 | `dualTensor`, `dualTensor_tprod` | `PiTensorProduct.dualDistribEquiv` | готово |
| PNG.15 | изоморфизмът `Hom(L₁,Hom(L₂,M)) = Hom(L₁×L₂,M)` | the isomorphism Hom(L1,Hom(L2,M)) = Hom(L1 x L2,M) | [PNG, Article 4.9] | PNG.10, PNG.13 | `homHom_unique` | `TensorProduct.lift.equiv` | готово |
| PNG.16 | полилинейни функции | multilinear functions | [PNG, Article 4.10] | PNG.14, PNG.13 | `multilinHom`, `multilinTensor`, `multilinTensor_tprod` | `MultilinearMap` | готово |
| PNG.17 | следа | the trace | [PNG, Article 4.11] | PNG.13 | `trT`, `trT_tmul`, `trT_eq_sum`, `trace_indep`, `trT_eq_trace` | `LinearMap.trace` | готово |
| PNG.18 | дистрибутивност | distributivity | [PNG, Article 4.12] | PNG.05, PNG.10 | `distribEquiv`, `distribEquiv_tmul`, `IsDirectSum.tensor` | `TensorProduct.prodLeft` | готово |
| PNG.19 | тензорна алгебра | the tensor algebra | [PNG, Article 5.1] | — | `tensorAlgEquiv`, `tensorAlgEquiv_symm_tprod`, `tensor_mul_tprod` | `TensorAlgebra` | готово |
| PNG.20 | универсално свойство на тензорната алгебра | the universal property of the tensor algebra | [PNG, Article 5.2] | PNG.19 | `tensorAlg_universal`, `tensorAlg_theta_injective` | `TensorAlgebra.lift` | готово |
| PNG.21 | проекторите `Sym` и `Alt` | the projections Sym and Alt | [PNG, Article 5.3] | — | `chr`, `chr_one`, `chr_mul`, `chr_mul_self`, `chr_inv`, `proj`, `proj_apply`, `symT`, `altT`, `symT_apply`, `altT_apply`, `symT_two`, … | — | готово |
| PNG.22 | симетрично умножение | the symmetric multiplication | [PNG, Article 5.6] | PNG.21 | `tm`, `tm_eq`, `tm_tprod`, `prodA`, `prodA_apply`, `prodA_eq_sum`, `prodA_mem`, `symMul` | `SymmetricPower` | готово |
| PNG.23 | симетрична алгебра | the symmetric algebra | [PNG, Article 5.9] | — | `AlgA`, `gMulA`, `gMulA_coe`, `gRingA`, `AlgA_mul`, `symAlg_comm`, `not_subalgebra` | `SymmetricAlgebra` | готово |
| PNG.24 | външно умножение | the exterior multiplication | [PNG, Article 5.10] | PNG.21 | `wedgeMul`, `prodA_eq_sum` | `ExteriorAlgebra` | готово |
| PNG.25 | външна алгебра | the exterior algebra | [PNG, Article 5.13] | — | `AlgA`, `AlgA_mul`, `finrank_exterior_total`, `not_subalgebra` | `ExteriorAlgebra` | готово |
| PNG.26 | хомогенни полиноми и поляризация | homogeneous polynomials and their polarization | [PNG, Article 5.16] | — | `IsSymm`, `IsHomPoly`, `homPoly_coord`, `isHomPoly_of_coord`, `symmetrize`, `symmetrize_isSymm`, `polar_two`, `polar_deriv`, `polarization`, `polarEquiv`, `multilinear_continuous` | `MvPolynomial.IsHomogeneous` | готово |
| PNG.27 | метрика | the metric | [PNG, Article 6.1] | PNG.26 | `IsSymmB`, `IsAntisymmB`, `NonDeg`, `IsMetric`, `gram`, `gram_expand`, `nonDeg_iff_det` | `LinearMap.BilinForm.Nondegenerate` | готово |
| PNG.28 | каноничен вид на метрика | the canonical form of a metric | [PNG, Article 6.3] | PNG.27 | `IsCanon`, `nPlus`, `nMinus`, `qf`, `exists_scale`, `exists_canon`, `canon_equiv`, `inertia`, `canon_nonDeg`, `metric_type_sum`, `exists_metric_type` | `QuadraticForm.equivalent_sign_ne_zero_weighted_sum_squared` | готово |
| PNG.29 | група на инвариантност на метрика | the group of invariance of a metric | [PNG, Article 6.4] | PNG.27 | `actB`, `actB_apply`, `actB_mul`, `invGroup`, `mem_invGroup`, `actB_eq_iff`, `mem_invGroup_iff_coord` | `QuadraticMap.Isometry` | готово |
| PNG.30 | орбити на метриките | the orbits of the metrics | [PNG, Article 6.5] | PNG.28, PNG.29 | `Equivalent2`, `nPlus_actB`, `orbits_iff` | — | готово |
| PNG.31 | симплектична форма | the symplectic form | [PNG, Article 6.9] | PNG.27 | `IsSympl`, `IsSympl.antisymm`, `isSympl_iff`, `gram`, `nonDeg_iff_det` | `LinearMap.BilinForm.IsAlt` | готово |
| PNG.32 | каноничен вид на симплектична форма | the canonical form of a symplectic form | [PNG, Article 6.10] | PNG.31 | `IsCanonS`, `IsCanonS.linearIndependent`, `sympl_step`, `sympl_extend`, `exists_canonS`, `sympl_even`, `canonS_with`, `canonS_gram` | — | готово |
| PNG.33 | симплектична група | the symplectic group | [PNG, Article 6.12] | PNG.32, PNG.29 | `invGroup`, `mem_Sp_iff`, `sympl_equivalent` | `Matrix.symplecticGroup` | готово |
| PNG.34 | комплексна структура | the complex structure | [PNG, Article 6.13] | PNG.01 | `IsCplx`, `IsCplx.apply`, `IsCplx.equiv`, `cmod`, `cmod_I_smul` | `Module.complexToReal` | готово |
| PNG.35 | каноничен вид на комплексна структура | the canonical form of a complex structure | [PNG, Article 6.14] | PNG.34 | `exists_canonJ`, `cplx_even` | — | готово |
| PNG.36 | групата `GL(n,ℂ)` | the group GL(n,C) | [PNG, Article 6.15] | PNG.34 | `actJ`, `actJ_isCplx`, `actJ_eq_iff`, `commJ`, `mem_commJ_iff`, `J0`, `comm_J0_iff`, `realForm`, `realForm_injective`, `range_realForm`, `complex_mul_matrix` | `Matrix.GeneralLinearGroup` | готово |
| PNG.37 | съгласувани структури | compatible structures | [PNG, Article 6.16] | PNG.27, PNG.31, PNG.34 | `Preserves` | — | готово |
| PNG.38 | всеки две от `g`, `ω`, `J` определят третата | every two of g, omega, J determine the third | [PNG, Article 6.17] | PNG.37 | `gJ_to_omega`, `omegaJ_to_g`, `gomega_to_J` | — | готово |
| PNG.39 | изоморфизмът, породен от метрика | the isomorphism generated by a metric | [PNG, Article 7.1] | PNG.27, PNG.03 | `SB`, `SB_apply` | `LinearMap.BilinForm.toDual` | готово |
| PNG.40 | изоморфизмът, породен от симплектична форма | the isomorphism generated by a symplectic form | [PNG, Article 7.3] | PNG.31, PNG.03 | `SB`, `SB_apply` | — | готово |
| PNG.41 | метрики в суми и тензорни произведения | metrics in sums and tensor products | [PNG, Article 7.5] | PNG.27, PNG.04 | `gsum`, `gsum_apply`, `gsum_metric`, `gtens`, `gtens_tmul`, `gtens_metric`, `gk`, `gk_tprod`, `gk_metric` | — | готово |
| PNG.42 | суми и тензорни произведения на изображения | sums and tensor products of maps | [PNG, Article 7.7] | PNG.04 | `sum_map`, `tens_map` | `PiTensorProduct.map` | готово |
| PNG.43 | тензорно произведение на две алгебри | the tensor product of two algebras | [PNG, Article 8.1] | PNG.10 | `tensMul`, `tensMul_tmul` | `Algebra.TensorProduct.includeLeft` | готово |
| PNG.44 | алгебра на Ли на асоциативна алгебра | the Lie algebra of an associative algebra | [PNG, Article 8.3] | PNG.43 | `commMul`, `commMul_apply`, `commMul_isLie`, `supComm`, `supComm_tmul` | `LieRing.ofAssociativeRing` | готово |
| PNG.45 | форми с коефициенти в алгебра | forms with coefficients in an algebra | [PNG, Article 8.4] | PNG.44, PNG.25 | `FormsB`, `formsB_mul`, `homog`, `extDeg`, `extAlg_comm`, `supComm_eq`, `supercommutator`, `lie_ne` | — | готово |
| PNG.46 | форми на обема и ориентации | volume forms and orientations | [PNG, Article 9.1] | — | `volB`, `volB_mem`, `volB_ne_zero`, `ev_vprod`, `ev_volB`, `ev_volB_self`, `top_form_eq`, `finrank_top`, `SameOr`, `sameOr_refl`, `sameOr_symm`, `sameOr_trans`, … | `Orientation` | готово |
| PNG.47 | дуалности | dualities | [PNG, Article 9.5] | PNG.03 | `IsDuality`, `IsDuality.toDual`, `IsDuality.toDual_apply`, `IsDuality.finrank_eq` | `LinearMap.IsPerfPair` | готово |
| PNG.48 | абстрактен оператор на Ходж | the abstract Hodge operator | [PNG, Article 9.7] | PNG.47 | `abstract_hodge` | — | готово |
| PNG.49 | оператор на Ходж | the Hodge operator | [PNG, Article 9.8] | PNG.48 | `normg`, `normg_vprod`, `IsHodge`, `hodge_exists_unique`, `hodge_surjective` | — | готово |
| PNG.50 | операторът на Ходж в ортонормиран базис | the Hodge operator in an orthonormal basis | [PNG, Article 9.9] | PNG.49 | `hodge_orthonormal`, `hodge_basis` | — | готово |
| PNG.51 | операторът на Ходж в произволен репер | the Hodge operator in an arbitrary frame | [PNG, Article 9.10] | PNG.49 | `raised`, `raised_eq`, `eps_sum`, `hodge_components` | — | готово |
| PNG.52 | операторът на Ходж в пространството на Минковски | the Hodge operator in the Minkowski space | [PNG, Article 9.12] | PNG.50, PNG.34 | `etaM`, `w`, `star_w`, `star_table`, `fE`, `fB`, `star_f`, `normg_w`, `f_orthonormal`, `Fld`, `star_Fld`, `star_star_Fld`, … | — | готово |
| PNG.53 | двата инварианта на полето | the two invariants of the field | [PNG, Article 9.13] | PNG.52 | `extMap`, `hodge_natural`, `F_sq`, `F_wedge_F` | — | готово |
| PNG.54 | групата на Лоренц и `SO(3,ℂ)` | the Lorentz group and SO(3,C) | [PNG, Article 9.14] | PNG.53 | `complex_form`, `Fld_bijective`, `ActsBy`, `lorentz_orthogonal`, `orth_iff`, `orth_block`, `LorentzIso`, `lorentzIso` | — | готово |
| PNG.55 | универсална обвиваща алгебра | the universal enveloping algebra | [PNG, Article 10.2] | PNG.19 | `AlgQuot`, `qmk`, `qmk_eq_zero`, `qmk_surjective`, `relU`, `Ug`, `Ug_equiv_mathlib` | `UniversalEnvelopingAlgebra` | готово |
| PNG.56 | теорема на Поанкаре–Биркхоф–Вит | the theorem of Poincaré, Birkhoff and Witt | [PNG, Article 10.3] | PNG.55 | `mon`, `mon_perm`, `ordered_span`, `pbw_span`, `PBW`, `rho`, `rh_rec`, `rR`, `rR_comm`, `pbw` | — | готово |
| PNG.57 | универсално свойство на `U(𝔤)` | the universal property of U(g) | [PNG, Article 10.5] | PNG.20 | `qmk_universal`, `Ug_universal`, `Ug_rep` | `UniversalEnvelopingAlgebra.lift` | готово |
| PNG.58 | алгебра на Клифорд | the Clifford algebra | [PNG, Article 10.6] | PNG.19, PNG.27 | `relCl`, `Cl`, `qK`, `Cl_equiv_mathlib`, `Cl_zero` | `CliffordAlgebra` | готово |
| PNG.59 | базис в алгебрата на Клифорд | a basis in the Clifford algebra | [PNG, Article 10.8] | PNG.58 | `strict_span`, `cliff_span`, `cliff_basis` | — | готово |
| PNG.60 | универсално свойство на алгебрата на Клифорд | the universal property of the Clifford algebra | [PNG, Article 10.11] | PNG.20 | `qmk_universal`, `Cl_universal` | `CliffordAlgebra.lift` | готово |
| PNG.61 | комплекси и точни редици | complexes and exact sequences | [PNG, Article 11.1] | PNG.01 | `IsComplex`, `isComplex_iff`, `ExactAt`, `isComplex_of_exact`, `exact_two` | `Function.Exact` | готово |
| PNG.62 | разцепвания | splittings | [PNG, Article 11.3] | PNG.05 | `IsSplitS`, `isSplitS_iff`, `IsSplitS.injective`, `ShortExact.exists_split`, `ShortExact.isCompl_S`, `ShortExact.decomp`, `ShortExact.directSum`, `ShortExact.S_of_compl` | `CategoryTheory.ShortComplex.Splitting` | готово |
| PNG.63 | афинното пространство на разцепванията | the affine space of the splittings | [PNG, Article 11.5] | PNG.62 | `ShortExact.affine_S`, `ShortExact.affine_S'`, `ShortExact.affine_F`, `ShortExact.affine_F_indep`, `ShortExact.affine_F'` | `AddTorsor` | готово |
| PNG.64 | вътрешно произведение | the interior product | [PNG, Article 11.7] | — | `inn`, `ev_inn`, `inn_tprod`, `inn_mem` | `AlternatingMap.curryLeft` | готово |
| PNG.65 | топологични многообразия | topological manifolds | [PNG, Article 13.1] | — | `RR`, `IsTopMan` | `ChartedSpace` | готово |
| PNG.66 | атласи | atlases | [PNG, Article 13.3] | PNG.65 | `IsAtlas`, `isTopMan_iff_atlas`, `maximal_atlas` | `ChartedSpace` | готово |
| PNG.67 | функции на преход | transition functions | [PNG, Article 13.6] | PNG.66 | `Vab`, `Vab_open`, `transF`, `transF_apply`, `transF_source`, `transF_target` | `ChartedSpace` | готово |
| PNG.68 | производна | the derivative | [PNG, Article 13.8] | PNG.01 | `IsDeriv`, `isDeriv_iff`, `IsDeriv.unique`, `deriv_partial` | `HasFDerivAt` | готово |
| PNG.69 | струи | jets | [PNG, Article 13.10] | PNG.68, PNG.26 | `polyMap`, `IsJet`, `isJet_iff`, `tendsto_smul_iff`, `coeff_eq_zero`, `poly_eq_zero`, `IsJet.unique`, `isJet_one` | `HasFTaylorSeriesUpTo` | готово |
| PNG.70 | дифеоморфизми | diffeomorphisms | [PNG, Article 13.13] | PNG.68 | `Diffeo`, `Diffeo.deriv_bijective` | `Diffeomorph` | готово |
| PNG.71 | гладки многообразия | smooth manifolds | [PNG, Article 14.1] | PNG.66, PNG.67, PNG.70 | — | `IsManifold` | готово |
| PNG.72 | диференцируеми изображения | differentiable maps | [PNG, Article 14.2] | PNG.71 | `IsSmoothIn`, `smooth_change`, `smooth_iff_chart`, `smooth_mathlib` | `ContMDiff` | готово |
| PNG.73 | изоморфизми на гладки многообразия | isomorphisms of smooth manifolds | [PNG, Article 14.3] | PNG.72 | — | `Diffeomorph` | готово |
| PNG.74 | многообразия, зададени с уравнения | manifolds given by equations | [PNG, Article 14.4] | PNG.71, PNG.68 | `implicit_graph`, `implicit_dim` | `ImplicitFunctionData` | готово |
| PNG.75 | теорема за слепване | the gluing theorem | [PNG, Article 14.9] | PNG.71 | `Gluing`, `Gluing.Pre`, `Gluing.Rel`, `Gluing.rel_equiv`, `Gluing.Glued`, `Gluing.cls`, `Gluing.cls_open`, `Gluing.chart`, `Gluing.chart_cls`, `Gluing.chart_symm`, `Gluing.chart_cover`, `Gluing.chart_transition`, … | `TopCat.GlueData` | готово |
| PNG.76 | координатно разслоение | the coordinate bundle | [PNG, Article 15.1] | PNG.71 | `trivialAtlas`, `coord_fibre` | `Bundle.Trivial` | готово |
| PNG.77 | векторни разслоения | vector bundles | [PNG, Article 15.2] | PNG.76 | `BAtlas`, `BAtlas.triv`, `iUnion_cover` | `VectorBundle` | готово |
| PNG.78 | функции на преход на разслоение | the transition functions of a bundle | [PNG, Article 15.3] | PNG.77 | `BAtlas.tr`, `BAtlas.tr_apply`, `BAtlas.tr_self`, `BAtlas.tr_symm`, `BAtlas.tr_comp`, `Cocycle`, `BAtlas.cocycle` | `VectorBundleCore` | готово |
| PNG.79 | теорема за възстановяване | the reconstruction theorem | [PNG, Article 15.5] | PNG.78 | `Cocycle.Rel`, `Cocycle.rel_equiv`, `Cocycle.Fib`, `Cocycle.bundle`, `Cocycle.bundle_tr`, `Cocycle.class_eq_iff`, `Cocycle.total_equiv`, `Cocycle.smooth_total`, `reconstruction_unique` | `VectorBundleCore.toFiberBundleCore` | готово |
| PNG.80 | сечения | sections | [PNG, Article 16.1] | PNG.77, PNG.72 | `Cinf`, `IsSec`, `Sec`, `mem_Sec` | `ContMDiffSection` | готово |
| PNG.81 | морфизми на разслоения | morphisms | [PNG, Article 16.5] | PNG.77, PNG.72 | `morLoc`, `IsMor`, `fibrewise_base`, `VMor`, `VMor.id`, `VMor.comp`, `VMor.sec`, `VIso`, `VIso.symm`, `AutTot`, `AutV`, `isMor_comp`, … | — | готово |
| PNG.82 | критерий за изоморфизъм | the criterion for isomorphism | [PNG, Article 16.9] | — | `BIso`, `BIso.symm`, `iso_criterion` | — | готово |
| PNG.83 | сума на Уитни | the Whitney sum | [PNG, Article 17.1] | PNG.79, PNG.04, PNG.81 | `BAtlas.refine`, `BAtlas.refine_iso`, `BAtlas.sum`, `sum_tr`, `sum_inclusions` | `FiberBundle.prod` | готово |
| PNG.84 | тензорно произведение на разслоения | the tensor product of bundles | [PNG, Article 17.2] | PNG.79, PNG.10 | `BAtlas.tens`, `tens_tr` | — | готово |
| PNG.85 | дуално разслоение | the dual bundle | [PNG, Article 17.3] | PNG.79, PNG.12 | `BAtlas.dual`, `dual_tr` | — | готово |
| PNG.86 | индуцирано разслоение | the induced bundle | [PNG, Article 17.5] | PNG.79, PNG.72 | `BAtlas.pullback`, `pullback_tr`, `pullback_realization` | `Bundle.Pullback` | готово |
| PNG.87 | асоциирани разслоения | associated bundles | [PNG, Article 17.9] | PNG.78, PNG.79 | `SmRep`, `Cocycle.bijective`, `Cocycle.assoc`, `detRep`, `tensRep` | — | готово |
| PNG.88 | подразслоения | subbundles | [PNG, Article 17.10] | PNG.77 | `hullAtlas`, `hull_subbundle`, `pullback_trivial` | — | готово |
| PNG.89 | допирателно разслоение | the tangent bundle | [PNG, Article 17.14] | PNG.71, PNG.79 | `transF_contDiffOn`, `tangentCocycle`, `tangent_inverse` | `TangentBundle` | готово |
| PNG.90 | детерминантно разслоение | the determinant bundle | [PNG, Article 17.15] | PNG.87, PNG.89 | `detCocycle`, `detCocycle_apply`, `volume_bundle` | — | готово |
| PNG.91 | метрики в разслоение | metrics in a bundle | [PNG, Article 18.6] | PNG.27, PNG.80 | `SmForm`, `BMet`, `SmForm.apply` | `Bundle.ContMDiffRiemannianMetric` | готово |
| PNG.92 | структурна група | the structure group | [PNG, Article 18.8] | PNG.29, PNG.36 | `metric_of_structure_group`, `complex_of_structure_group` | — | готово |
| PNG.93 | допирателно изображение | the tangent map | [PNG, Article 19.2] | PNG.89, PNG.81 | `fTloc`, `fTloc_apply`, `fTloc_transform`, `fTloc_smooth`, `fTloc_comp`, `fTloc_id`, `fT`, `fT_chart`, `fT_isMor`, `fT_comp`, `fT_id` | `mfderiv` | готово |
| PNG.94 | скорост на крива | the velocity of a curve | [PNG, Article 19.3] | PNG.93 | `vel`, `vel_chart`, `velLoc_map`, `df_vel` | `mfderiv` | готово |
| PNG.95 | диференциал | the differential | [PNG, Article 19.4] | PNG.93 | `dloc`, `dloc_apply`, `dloc_smooth`, `df`, `df_chart`, `df_fT`, `dloc_coord` | `mfderiv` | готово |
| PNG.96 | производна по поле | the derivative along a field | [PNG, Article 19.7] | PNG.95, PNG.80 | `VF`, `vf_app_smooth`, `vfDer`, `vfDer_apply`, `vfDer_chart` | `ContMDiffSection` | готово |
| PNG.97 | векторните полета са диференцирания | vector fields are derivations | [PNG, Article 19.8] | PNG.96 | `hadamard`, `der_local`, `exists_coordFn`, `der_formula`, `vfDer_injective`, `vfDer_surjective`, `derEquiv`, `derEquiv_apply` | `Derivation` | готово |
| PNG.98 | диференциални форми | differential forms | [PNG, Article 20.5] | PNG.89 | `Coch`, `IsForm`, `Homog`, `atx`, `atx_apply`, `atx_form`, `form_val_congr`, `forms_equiv` | `AlternatingMap` | готово |
| PNG.99 | действието запазва комутатора | the action preserves the commutator | [PNG, Article 20.11] | — | `push_hrel`, `push_comm` | `VectorField.mpullback_mlieBracket` | готово |
| PNG.100 | външен диференциал | the exterior differential | [PNG, Article 21.1] | PNG.98 | `dn`, `dD`, `IsForm.move_front`, `koszul`, `IsForm.dn_form`, `Homog.Lx` | `extDeriv` | готово |
| PNG.101 | лема на Поанкаре | the Poincaré lemma | [PNG, Article 21.6] | PNG.100 | `homot`, `homot_smooth`, `homotopy_formula`, `poincare` | — | готово |
| PNG.102 | комплекс на де Рам | the de Rham complex | [PNG, Article 21.7] | PNG.61 | `Frm`, `Frm.d`, `Frm.d_d`, `Zr`, `Br`, `HdR`, `clR`, `clR_eq_iff`, `exact_closed` | — | готово |
| PNG.103 | естественост на диференциала | naturality of the differential | [PNG, Article 21.8] | PNG.100 | `pb_d`, `pb_d'` | `extDeriv_pullback` | готово |
| PNG.104 | оператори, инвариантни относно дифеоморфизми | operators invariant under diffeomorphisms | [PNG, Article 21.9] | PNG.103, PNG.70 | `d_invariant` | — | отчасти |
| PNG.105 | теорема за барабана | the drum theorem | [PNG, Article 21.12] | PNG.101, PNG.103 | `drum` | — | готово |
| PNG.106 | интегрални криви | integral curves | [PNG, Article 22.1] | PNG.96, PNG.94 | `IsIC`, `ic_chart`, `ic_iff_ml` | `IsMIntegralCurve` | готово |
| PNG.107 | съществуване и единственост | existence and uniqueness | [PNG, Article 22.2] | PNG.106 | `ic_unique`, `ic_unique_on`, `ic_exists`, `IsCompl`, `complete_of_compact`, `exists_complete_multiple` | `IsMIntegralCurve` | готово |
| PNG.108 | локален поток | the local flow | [PNG, Article 22.5] | — | `LocFlw`, `Jm`, `Fl`, `Fl_ic`, `Fl_add`, `Fl_smooth` | — | готово |
| PNG.109 | полета и потоци | fields and flows | [PNG, Article 22.6] | PNG.108, PNG.96 | `flow_vector_space`, `local_flow`, `LocFlw.GenBy`, `flowOf`, `field_determines_flow`, `LocFlw.dAt`, `LocFlw.gen`, `LocFlw.determines_field`, `flowOf_injective` | — | готово |
| PNG.110 | комутиращи потоци | commuting flows | [PNG, Article 22.8] | — | `Flw.pullV`, `Flw.pullV_apply`, `Flw.deriv_pullV`, `Flw.flows_commute` | — | готово |
| PNG.111 | диференциални системи | differential systems | [PNG, Article 22.9] | PNG.89, PNG.88 | `Distr`, `Distr.Mem`, `Distr.Invol` | — | готово |
| PNG.112 | интегрални подмногообразия | integral submanifolds | [PNG, Article 22.10] | PNG.111, PNG.93 | `Distr.IsIntSub` | — | готово |
| PNG.113 | теорема на Фробениус | the Frobenius theorem | [PNG, Article 22.13] | — | `Distr.exists_restrict`, `Distr.frobenius_necessary`, `Distr.Frobenius`, `one_dim_invol`, `frobenius_analytic`, `normalized_frame`, `Distr.frobenius_sufficient`, `Distr.frobenius` | — | готово |
| PNG.114 | слоения | foliations | [PNG, Article 22.15] | PNG.112 | `IsFoliation`, `product_foliation` | — | готово |
| PNG.115 | системи и слоения | systems and foliations | [PNG, Article 22.16] | PNG.114, PNG.113 | `FoliationThm`, `Fol.foliationThm` | — | готово |
| PNG.116 | интеграл на форма | the integral of a form | [PNG, Article 23.1] | PNG.98, PNG.46 | `OrCh`, `cmp`, `intC`, `IsPart`, `exists_part_nonneg`, `exists_part`, `intP`, `integ`, `integ_chart`, `integ_add`, `integ_smul`, `integ_nonneg` | `MeasureTheory.integral` | готово |
| PNG.117 | независимост от картата | independence of the chart | [PNG, Article 23.2] | PNG.116 | `top_det`, `cmp_change`, `intC_indep`, `intP_indep`, `integ_eq` | `MeasureTheory.integral_image_eq_integral_abs_det_fderiv_smul` | готово |
| PNG.118 | интегриране върху подмногообразия | integration over submanifolds | [PNG, Article 23.3] | PNG.116 | `integSub` | — | готово |
| PNG.119 | теорема на Стокс | the Stokes theorem | [PNG, Article 23.4] | PNG.116, PNG.100, PNG.118 | `halfspace`, `cmp_d`, `IsDom`, `boundary_orientation`, `binteg`, `binteg_eq`, `stokes_local`, `stokes_part`, `stokes`, `stokes_compact`, `stokes_closed`, `stokes_submanifold` | — | готово |
| PNG.120 | производна на Ли на функция | the Lie derivative of a function | [PNG, Article 24.2] | PNG.96 | `Flw.gen_apply`, `Flw.deriv_flow` | — | готово |
| PNG.121 | формула на Картан | the Cartan formula | [PNG, Article 24.10] | PNG.100, PNG.64 | `ins_dn`, `lie_form` | — | готово |
| PNG.122 | полета на Килинг | Killing fields | [PNG, Article 24.13] | PNG.91 | `lie_zero_iff`, `killing_coord` | — | готово |
| PNG.123 | симплектична структура | a symplectic structure | [PNG, Article 25.1] | PNG.31, PNG.100 | `IsSymplF`, `SymplM`, `atB`, `atB_val`, `SymplM.even`, `symplM_iff` | — | готово |
| PNG.124 | лема на Дарбу | the Darboux lemma | [PNG, Article 25.2] | PNG.123 | `Darboux`, `darboux` | — | готово |
| PNG.125 | канонични преобразувания | canonical transformations | [PNG, Article 25.4] | PNG.123, PNG.70 | — | — | готово |
| PNG.126 | хамилтонови полета | Hamiltonian fields | [PNG, Article 25.5] | — | `IsSymplF.Xh`, `IsSymplF.Xh_apply`, `IsSymplF.eq_Xh_iff`, `IsSymplF.ins_Xh` | — | готово |
| PNG.127 | скобка на Поасон | the Poisson bracket | [PNG, Article 25.8] | PNG.126 | `IsSymplF.pois`, `IsSymplF.pois_eq`, `IsSymplF.pois_canonical` | — | готово |
| PNG.128 | теорема на Ньотер | the Noether theorem | [PNG, Article 25.10] | — | `IsSymplF.noether`, `IsSymplF.noether_converse`, `IsSymplF.integrals_closed` | — | готово |
| PNG.129 | скобки на Лагранж | the Lagrange brackets | [PNG, Article 25.11] | PNG.123 | — | — | готово |
| PNG.130 | напълно интегруеми системи | completely integrable systems | [PNG, Article 25.13] | — | `LiouvilleArnold`, `actA`, `stabA`, `liouville_arnold` | — | готово |
| PNG.131 | форма на Лиувил | the Liouville form | [PNG, Article 25.14] | PNG.85, PNG.98 | `thL`, `thL_apply`, `dthL`, `dthL_nondeg` | — | готово |
| PNG.132 | запазване на фазовия обем | preservation of the phase volume | [PNG, Article 25.17] | — | `wpow`, `wpow_eval`, `ins_wpow`, `IsSymplF.Lx_wpow`, `symplectic_volume`, `volume_form_orientable` | — | готово |
| PNG.133 | форми с коефициенти в разслоение | forms with coefficients in a bundle | [PNG, Article 26.1] | PNG.98, PNG.84, PNG.80 | `Coch`, `IsForm` | — | готово |
| PNG.134 | линейна свързаност | a linear connection | [PNG, Article 26.2] | PNG.133, PNG.95 | `Conn`, `Conn.nabla`, `Conn.nabla_apply`, `Conn.nabla_form`, `Conn.nabla_rules`, `Conn.equiv_def` | `CovariantDerivative` | готово |
| PNG.135 | съществуване на свързаност | existence of a connection | [PNG, Article 26.7] | — | `exists_cut`, `isSec_of_local`, `exists_connection` | — | готово |
| PNG.136 | паралелен пренос | the parallel transport | [PNG, Article 27.1] | PNG.94 | `picJ`, `picJ_bound`, `evo`, `evo_deriv`, `evo_inverse`, `evo_unique`, `trB`, `ptr`, `ptr_spec`, `ptr_bijective`, `ptr_gauge` | `ODE_solution_unique` | готово |
| PNG.137 | група на холономия | the holonomy group | [PNG, Article 27.3] | — | `Hol`, `hol_conj` | — | готово |
| PNG.138 | свързаност в пряката сума | the direct sum | [PNG, Article 27.4] | PNG.134, PNG.83 | `Conn.sum`, `Conn.sum_coef`, `ptr_sum` | — | готово |
| PNG.139 | свързаност в тензорното произведение | the tensor product | [PNG, Article 27.5] | PNG.134, PNG.84 | `Conn.tens`, `Conn.tens_tmul`, `Conn.tens_unique`, `Conn.tens_coef`, `Conn.tens_coord`, `ptr_bilinear` | — | готово |
| PNG.140 | свързаност в дуалното разслоение | the dual bundle | [PNG, Article 27.6] | PNG.134, PNG.85 | `Conn.dual`, `Conn.dual_apply`, `Conn.dual_leibniz`, `Conn.dual_unique`, `ptr_dual`, `Conn.hom`, `Conn.hom_apply`, `Conn.hom_compat`, `Conn.dual_tens_hom` | — | готово |
| PNG.141 | свързаност в индуцираното разслоение | the induced bundle | [PNG, Article 27.8] | PNG.134, PNG.86 | `pb1`, `pb1_d`, `pbSec`, `nabComp`, `pullback_connection`, `ptr_pullback` | — | готово |
| PNG.142 | ковариантно постоянно сечение | a covariantly constant section | [PNG, Article 27.9] | PNG.134, PNG.136 | `Conn.Const`, `Conn.const_iff`, `ptr_const_section` | — | готово |
| PNG.143 | ковариантен диференциал | the covariant differential | [PNG, Article 28.1] | PNG.134, PNG.100, PNG.133 | `dn`, `dnabla_decomp` | — | готово |
| PNG.144 | кривина | the curvature | [PNG, Article 28.6] | — | `curvForm`, `curvL`, `curvForm_form`, `dn_dn` | — | готово |
| PNG.145 | сдвоявания | pairings | [PNG, Article 28.12] | PNG.133 | `wed`, `ev'`, `evE`, `ev_ofC` | — | готово |
| PNG.146 | деформация на свързаност | the deformation of a connection | [PNG, Article 29.1] | PNG.140, PNG.139 | `Conn.addForm`, `Conn.til`, `til_apply`, `til_mul` | — | готово |
| PNG.147 | тъждество на Бианки | the Bianchi identity | [PNG, Article 29.4] | PNG.144 | `bianchi` | — | готово |
| PNG.148 | операторът `D^*∧` | the operator D*∧ | [PNG, Article 30.1] | PNG.140, PNG.139, PNG.89 | `nhat`, `hatw`, `hatw_explicit`, `hatw_ofC` | — | готово |
| PNG.149 | симетрична свързаност | a symmetric connection | [PNG, Article 30.2] | PNG.148, PNG.100 | `IsSymConn`, `symConn_of`, `symConn_iff`, `symConn_coord` | `CovariantDerivative.torsion` | готово |
| PNG.150 | свързаност на риманово многообразие | the connection of a Riemannian manifold | [PNG, Article 30.5] | PNG.149 | `kosz`, `kosz_rules`, `LC`, `LC_apply`, `levi_civita`, `levi_civita_manifold`, `christoffel` | — | готово |
| PNG.151 | операторът `∇̂∧` | the operator ∇∧ | [PNG, Article 30.6] | PNG.148, PNG.133 | `nhat`, `hatw`, `hatw_explicit` | — | готово |
| PNG.152 | скаларно произведение на форми | the scalar product of forms | [PNG, Article 31.1] | PNG.49, PNG.116, PNG.100 | `RMet`, `MetD`, `star`, `prm`, `star_form`, `star_star`, `wed_star`, `top_zero`, `intM`, `scal` | — | готово |
| PNG.153 | структурна група `U(n)` | the structure group U(n) | [PNG, Article 31.4] | PNG.77, PNG.92 | `uLie`, `uLie_conj`, `unitary_iff`, `Preserves'` | `Matrix.unitaryGroup` | готово |
| PNG.154 | свързаности, запазващи метриката | the connections which preserve the metric | [PNG, Article 31.5] | PNG.153 | `hermitian_connections` | — | готово |
| PNG.155 | скаларно произведение в `Ω^p(ξ)` | the scalar product in \Omegaᵖ(ξ) | [PNG, Article 31.6] | PNG.152, PNG.153, PNG.91 | `scal`, `prm`, `wed_star` | — | готово |
| PNG.156 | ковариантна дивергенция | the covariant divergence | [PNG, Article 31.8] | — | `delta_div`, `nhat_star`, `adjoint_on_manifold` | — | готово |
| PNG.157 | действие на Янг–Милс–Хигс | the action | [PNG, Article 32.1] | PNG.144, PNG.146, PNG.155, PNG.154 | `YMH`, `scalPM`, `scal_eq`, `MetE.kap`, `MetE.uE`, `MetE.uE_til`, `MetE.uE_curv`, `trace_real` | — | готово |
| PNG.158 | уравнения на Янг–Милс–Хигс | the Yang–Mills–Higgs equations | [PNG, Article 32.3] | PNG.147 | `Stationary`, `YMHEq`, `scal_nondeg_one`, `scal_nondeg_zero`, `YMH_equations`, `ymh_module`, `yang_mills_higgs` | — | готово |

## Понятия — PNC

**Състояние на PNC (2026-12-23):** 135 файла в `PersonalBasicMath/PNCharacteristicClasses` (пространство `PersonalBasicMath.PNC`), 4423 декларации; **0 `sorry`**; само аксиомите `propext`,
`Classical.choice`, `Quot.sound`. Източник: лекциите на Петко Николов (набор и ръкопис в `sources/PetkoNikolov`). Главен раздел в nikipedia: Petko Nikolov Lectures: Characteristic Classes; блупринт `Blueprint_PNC`.
Разделът е самостоятелен: няма връзки с другите формализации, затова понятията тук не са включени в регистъра на базисните понятия (W28) и могат да съвпадат по
съдържание с понятия от другите текстове. Статус „само формулирано“: лекциите дават теоремата без доказателство и в Lean е точното ѝ твърдение; „отчасти“: виж реда „Status“ в
блупринта. Правило за сумиране: по индекс, който се повтаря в член веднъж горе и веднъж долу; в Lean сумите са изписани.

| ID | Понятие | Term | Записка | Зависи от | Lean | Mathlib | Статус |
|---|---|---|---|---|---|---|---|
| PNC.01 | топологични пространства | topological spaces | [PNC, Article 1.1] | — | `open_axioms` | `TopologicalSpace` | готово |
| PNC.02 | хомеоморфизми | homeomorphisms | [PNC, Article 1.3] | PNC.01 | `ioiHomeo`, `iioHomeo`, `iooHomeo`, `intervals_homeo`, `convex_boundaries` | `Homeomorph` | готово |
| PNC.03 | алгебрични инварианти | algebraic invariants | [PNC, Article 1.4] | PNC.02 | — | `CategoryTheory.Functor` | готово |
| PNC.04 | комплекс на де Рам | the complex of de Rham | [PNC, Article 2.1] | — | `Coch`, `IsForm`, `atx`, `forms_equiv`, `local_frame`, `Frm`, `Frm.d` | `extDeriv` | готово |
| PNC.05 | кохомологични групи | the cohomology groups | [PNC, Article 2.3] | — | `d_d`, `exact_closed`, `Zr`, `Br`, `HdR`, `clR`, `clR_eq_iff` | — | готово |
| PNC.06 | кохомологичен пръстен | the cohomology ring | [PNC, Article 2.6] | PNC.05 | `HdR`, `clR_mul` | — | готово |
| PNC.07 | теорема за барабана | the theorem about the drum | [PNC, Article 2.10] | — | `drum` | — | готово |
| PNC.08 | означения за разслоения и свързаности | notation | [PNC, Article 3.1] | PNC.04 | `BAtlas`, `BAtlas.tr`, `SecC`, `FrmA` | `VectorBundle` | готово |
| PNC.09 | 2-формата на следата | the 2-form of the trace | [PNC, Article 3.3] | PNC.05 | `DualSys`, `DualSys.tr`, `trace_closed`, `trace_transgression`, `c_one`, `intH`, `ChernIntegrality` | — | отчасти |
| PNC.10 | 4-формата на следата на квадрата | the 4-form of the trace of the square | [PNC, Article 3.5] | PNC.09 | `trace_closed`, `trace_transgression`, `trace_FF_components`, `S_by_c`, `ChernIntegrality` | — | отчасти |
| PNC.11 | комплекси и точни редици | complexes and exact sequences | [PNC, Article 4.1] | — | `Cx`, `Cx.up`, `Cx.down`, `Cx.ExactAt` | `HomologicalComplex` | готово |
| PNC.12 | кохомологии на комплекс | the cohomology of a complex | [PNC, Article 4.2] | PNC.11 | `Cx.Z`, `Cx.B`, `Cx.B_le_Z`, `Cx.H`, `Cx.cl`, `Cx.cl_add_d`, `Cx.exactAt_iff`, `Cx.HZero` | `HomologicalComplex.homology` | готово |
| PNC.13 | морфизми на комплекси | morphisms between complexes | [PNC, Article 4.3] | PNC.11 | `Mor`, `Mor.id`, `Mor.zero`, `Mor.comp` | `HomologicalComplex.Hom` | готово |
| PNC.14 | верижна хомотопия | chain homotopy | [PNC, Article 4.5] | PNC.13 | `HomotUp`, `HomotDown` | `Homotopy` | готово |
| PNC.15 | свързващ морфизъм | the connecting morphism | [PNC, Article 5.1] | PNC.12, PNC.13 | `ShortEx`, `IsBock`, `ShortEx.exists_bock`, `ShortEx.bock_Z`, `ShortEx.ΔZ`, `ShortEx.Δ`, `ShortEx.Δ_cl` | `CategoryTheory.ShortComplex.ShortExact.δ` | готово |
| PNC.16 | дълга точна редица | the long exact sequence | [PNC, Article 5.3] | — | `ShortEx.exact_E`, `ShortEx.exact_F`, `ShortEx.exact_C`, `ShortEx.inj_left`, `ShortEx.ΔEquiv`, `five_lemma` | `CategoryTheory.ShortComplex.ShortExact.homology_exact₁` | готово |
| PNC.17 | хомологични групи | homology groups | [PNC, Article 5.4] | PNC.12, PNC.16 | `Cx.down`, `ShortEx.exact_E`, `ShortEx.exact_F`, `ShortEx.exact_C`, `ShortEx.surj_right` | `HomologicalComplex.homology` | готово |
| PNC.18 | предснопове | presheaves | [PNC, Article 6.1] | PNC.01 | `PreSh` | `TopCat.Presheaf` | готово |
| PNC.19 | морфизми на предснопове | morphisms of presheaves | [PNC, Article 6.3] | PNC.18 | `PreMor`, `PreSh.sub`, `PreSh.quot` | `CategoryTheory.NatTrans` | готово |
| PNC.20 | снопове | sheaves | [PNC, Article 6.4] | PNC.18 | `PreSh.IsSheaf` | `TopCat.Sheaf` | готово |
| PNC.21 | ковериги на покритие | cochains of a covering | [PNC, Article 6.6] | PNC.20 | `capU`, `CC`, `cechD`, `cechD_apply`, `cechD_zero`, `cechD_one` | — | готово |
| PNC.22 | продребняване на покритие | refinement of a covering | [PNC, Article 6.8] | — | `refMor`, `refMor_apply` | — | готово |
| PNC.23 | тънки снопове | fine sheaves | [PNC, Article 7.1] | PNC.20, PNC.19 | `PreMor.supp`, `FinePart`, `PreSh.IsFine` | `SmoothPartitionOfUnity` | готово |
| PNC.24 | кохомологии на тънък сноп | the cohomology of a fine sheaf | [PNC, Article 7.2] | PNC.23 | `FinePart.exists_small`, `FinePart.exists_K`, `FinePart.Kop`, `FinePart.Kop_identity`, `FinePart.vanish`, `fine_vanish`, `smooth_isFine`, `sections_isFine`, `locSh_isFine` | — | готово |
| PNC.25 | точна редица на снопове | the exact sequence of sheaves | [PNC, Article 7.3] | PNC.16 | `cechMor`, `cech_shortEx`, `ShortEx.exact_E`, `ShortEx.exact_F`, `ShortEx.exact_C` | — | готово |
| PNC.26 | линейните разслоения като кохомологична група | line bundles as a cohomology group | [PNC, Article 8.4] | PNC.08 | `BAtlas.CLin`, `lineVal`, `lineVal_comp`, `lineCoch`, `lineCoch_cocycle`, `lineCl`, `line_iso_iff`, `line_surj`, `line_tensor` | — | готово |
| PNC.27 | неабелевият случай | the non-Abelian case | [PNC, Article 8.5] | PNC.26 | `reconstruction_unique`, `iso_criterion`, `iso_of_local`, `Cocycle.bundle` | — | готово |
| PNC.28 | теорема за класификация на линейните разслоения | the classification theorem | [PNC, Article 8.7] | PNC.24, PNC.26 | `cplx_isFine`, `lineClass` | — | готово |
| PNC.29 | стандартен симплекс | the standard simplex | [PNC, Article 9.1] | — | `Smp` | `stdSimplex` | готово |
| PNC.30 | върхове и стени | vertices and faces | [PNC, Article 9.2] | PNC.29 | `Smp.vtx`, `Smp.smap`, `Smp.smap_comp`, `Smp.face`, `Smp.face_apply`, `Smp.range_face`, `Smp.face_face` | `SimplexCategory.δ` | готово |
| PNC.31 | сингулярни симплекси и вериги | singular simplices and chains | [PNC, Article 9.3] | PNC.29 | `SC` | `AlgebraicTopology.singularChainComplexFunctor` | готово |
| PNC.32 | граничен оператор | the boundary operator | [PNC, Article 9.4] | PNC.31, PNC.30 | `bd`, `bd_single` | `AlgebraicTopology.AlternatingFaceMapComplex.objD` | готово |
| PNC.33 | сингулярни хомологични групи | singular homology groups | [PNC, Article 9.6] | PNC.17 | `singCx`, `Hs` | `AlgebraicTopology.singularHomologyFunctor` | готово |
| PNC.34 | сингулярни ковериги | singular cochains | [PNC, Article 10.1] | PNC.31 | `cosing`, `kap`, `kap_cl` | `Module.Dual` | готово |
| PNC.35 | кограничен оператор | the coboundary operator | [PNC, Article 10.2] | PNC.34, PNC.32 | `dualD`, `dualD_apply`, `cosing_d` | — | готово |
| PNC.36 | сингулярни кохомологични групи | singular cohomology groups | [PNC, Article 10.4] | PNC.12 | `dualCx`, `cosing`, `HsUp`, `cocycle_B`, `coboundary_Z` | — | готово |
| PNC.37 | изображението между веригите | the map between the chains | [PNC, Article 10.5] | PNC.31 | `pushC`, `pushC_single` | `AlgebraicTopology.singularChainComplexFunctor` | готово |
| PNC.38 | изображението между коверигите | the map between the cochains | [PNC, Article 10.8] | PNC.37, PNC.34 | `pull`, `pull_apply` | — | готово |
| PNC.39 | крайно породени абелеви групи | finitely generated Abelian groups | [PNC, Article 11.1] | — | `fg_abelian` | `AddGroup.FG` | готово |
| PNC.40 | теорема за класификация на абелевите групи | the classification theorem for Abelian groups | [PNC, Article 11.2] | PNC.39 | `fg_abelian`, `z2_z3`, `z2_z2_z4`, `fg_abelian_invariant`, `fg_abelian_invariant_unique`, `invariant_numbers_unique`, `inv_factors_aux`, `kerCount_pi` | `AddCommGroup.equiv_free_prod_directSum_zmod` | готово |
| PNC.41 | индекс на Кронекер | the Kronecker index | [PNC, Article 11.4] | PNC.36 | `kap_cl`, `kap_natural`, `kronecker_push`, `cocycle_B`, `coboundary_Z` | — | готово |
| PNC.42 | морфизмът `κ` | the morphism κ | [PNC, Article 11.5] | PNC.41 | `kap`, `kap_bijective_of_projective`, `uct_space_co` | — | готово |
| PNC.43 | относителни хомологии | relative homology | [PNC, Article 11.6] | PNC.33 | `Cx.coker`, `incl`, `retr`, `incl_injective`, `relCx`, `Hrel`, `relBasis`, `HrelUp`, `coRel` | — | готово |
| PNC.44 | точна редица на двойка | the exact sequence of a pair | [PNC, Article 11.7] | PNC.43, PNC.16 | `pair_shortEx`, `ΔPair`, `ΔPair_cl`, `pair_exact`, `ΔPair_natural`, `pushRel` | — | готово |
| PNC.45 | точна редица на двойка в кохомологиите | the exact sequence of a pair in the cohomology | [PNC, Article 11.8] | PNC.44, PNC.35 | `dual_shortEx`, `copair_shortEx`, `ΔCopair`, `copair_exact` | — | готово |
| PNC.46 | хомеоморфни пространства | homeomorphic spaces | [PNC, Article 12.1] | — | `homeoH`, `homeoHUp` | `HomologicalComplex.homologyMapIso` | готово |
| PNC.47 | хомотопни изображения | homotopic maps | [PNC, Article 12.2] | PNC.33 | `exists_homot`, `pushH_homotopic`, `pullH_homotopic`, `pushRel_homotopic` | `ContinuousMap.Homotopy` | готово |
| PNC.48 | предна и задна стена | the front and the back face | [PNC, Article 13.1] | PNC.29 | `fr`, `bk`, `front_apply`, `back_apply` | — | готово |
| PNC.49 | произведение на ковериги | the product of cochains | [PNC, Article 13.2] | PNC.48, PNC.34 | `cup`, `cup_apply` | — | готово |
| PNC.50 | произведение на кохомологични класове | the product of cohomology classes | [PNC, Article 13.5] | — | `cup_Z`, `cup_B_left`, `cup_B_right`, `cupH`, `cupH_cl`, `cupH_assoc`, `unitH`, `cupH_one`, `one_cupH` | — | готово |
| PNC.51 | суперкомутативност | supercommutativity | [PNC, Article 13.6] | PNC.50 | `eps`, `rev_sum`, `revP`, `rho`, `rhoHomot`, `rho_cup`, `cupH_comm` | — | готово |
| PNC.52 | приведени хомологии | reduced homology | [PNC, Article 14.1] | PNC.33 | `augC`, `augC_bd`, `augH`, `Hred0`, `mem_Hred0`, `H0_split`, `augH_push` | — | готово |
| PNC.53 | двойка на Борсук | the pair of Borsuk | [PNC, Article 14.2] | PNC.01 | `IsBorsuk`, `Col`, `colq`, `colq_embedding` | — | готово |
| PNC.54 | относителни хомологии и факторпространство | relative homology and the quotient space | [PNC, Article 14.3] | PNC.53, PNC.44, PNC.52 | `SdL`, `TL`, `dL_TL`, `SdL_near`, `SdS`, `TS`, `sd`, `sdHomot`, `exists_iter`, `IsBorsuk.deform`, `Defo`, `Defo.Phi_small`, … | — | готово |
| PNC.55 | хомологии на сферите | the homology of the spheres | [PNC, Article 14.8] | PNC.44 | `sphere_step`, `sphere_step_one`, `sn_step`, `sn_step_one`, `sn_path`, `sphere_homology`, `sphere_H0`, `sphereTop` | — | готово |
| PNC.56 | фундаментален клас | the fundamental class | [PNC, Article 14.9] | PNC.33 | `FundClass`, `fundClass` | — | готово |
| PNC.57 | степен на изображение | the degree of a map | [PNC, Article 14.10] | PNC.56, PNC.55 | `deg`, `deg_spec`, `deg_comp`, `deg_homotopic`, `deg_indep`, `deg_id`, `exists_angle`, `wnd`, `WndH`, `loopH_ne`, `circleH1`, `deg_pow` | — | готово |
| PNC.58 | клетъчни пространства | cell spaces | [PNC, Article 15.1] | PNC.01, PNC.43 | `CellSpace`, `CellSpace.skel` | `Topology.CWComplex` | готово |
| PNC.59 | клетъчен комплекс | the cell complex | [PNC, Article 15.3] | PNC.44 | `HrelJ`, `cellE`, `cellΔ`, `cellJ`, `cellD`, `cellCx`, `empty_vanish` | — | готово |
| PNC.60 | клетъчни и сингулярни хомологии | cell homology and singular homology | [PNC, Article 15.5] | PNC.59, PNC.16 | `skel_vanish`, `skel_iso`, `cellJ_injective`, `mem_cell_Z`, `cellMain`, `cellMain_skel`, `H_equiv`, `compact_in_skel`, `cellularCx`, `cell_chain`, `skel_total`, `cell_homology` | — | готово |
| PNC.61 | коефициенти на инцидентност | the incidence coefficients | [PNC, Article 15.6] | PNC.59, PNC.57 | `cellN`, `matD`, `matCx`, `matH0`, `matH1`, `matH2`, `matH3` | — | отчасти |
| PNC.62 | комплексни проективни пространства | the complex projective spaces | [PNC, Article 16.1] | PNC.50 | `CPn`, `powH`, `TruncPoly`, `CPnRing`, `cpnRing` | — | готово |
| PNC.63 | реални проективни пространства | the real projective spaces | [PNC, Article 16.2] | PNC.50 | `RPnHomology`, `RPnRing`, `rpnHomology`, `rpnRing` | — | готово |
| PNC.64 | унитарни групи | the unitary groups | [PNC, Article 16.3] | PNC.50 | `prodH`, `UnRing`, `unRing` | — | готово |
| PNC.65 | произведение на коверига и верига | the product of a cochain and a chain | [PNC, Article 16.4] | PNC.49 | `cap`, `cap_single`, `cap_adj`, `cap_unique`, `chain_ext` | — | готово |
| PNC.66 | произведение на кохомологичен и хомологичен клас | the product of a cohomology and a homology class | [PNC, Article 16.7] | — | `cap_Z`, `cap_B_left`, `cap_B_right`, `capH`, `capH_assoc`, `augH_cap` | — | готово |
| PNC.67 | изоморфизъм на Поанкаре | the isomorphism of Poincaré | [PNC, Article 16.8] | PNC.66, PNC.56 | `IsFund`, `IsClosedMan`, `IsOrientable`, `PoincareDuality`, `pdE`, `poincareDuality` | — | готово |
| PNC.68 | умножение в хомологиите | the multiplication in the homology | [PNC, Article 16.9] | PNC.67 | `homProd`, `homProd_D` | — | готово |
| PNC.69 | форма на пресичанията | the intersection form | [PNC, Article 16.10] | PNC.68, PNC.51 | `interForm`, `interForm_eq`, `interForm_symm` | — | отчасти |
| PNC.70 | тензорно произведение на абелеви групи | the tensor product | [PNC, Article 17.1] | — | `tensor_rules`, `zTensor` | `TensorProduct` | готово |
| PNC.71 | произведението `tor` | the product tor | [PNC, Article 17.6] | PNC.70 | `IsRes`, `TorM`, `Fr`, `stdP`, `stdI`, `Tor'` | `CategoryTheory.Tor` | готово |
| PNC.72 | произведението `ext` | the product ext | [PNC, Article 17.11] | — | `resL`, `ExtM`, `Ext'`, `hom_res_exact` | `CategoryTheory.Abelian.Ext` | готово |
| PNC.73 | точна редица на коефициентите | the exact sequence of the coefficients | [PNC, Article 18.1] | PNC.16 | `coef_shortEx`, `coef_exact` | — | готово |
| PNC.74 | универсални коефициенти за хомологиите | the universal coefficients for the homology | [PNC, Article 18.3] | PNC.73, PNC.71 | `exists_retr`, `Z_rT_inj`, `inclB`, `homRes`, `exists_rho`, `exists_Phi`, `uct`, `uct_end`, `HsB`, `uct_space`, `rp2_mod2` | — | готово |
| PNC.75 | универсални коефициенти за кохомологиите | the universal coefficients for the cohomology | [PNC, Article 18.4] | PNC.74, PNC.72 | `mem_dual_Z`, `mem_dual_B`, `kap_section`, `exists_Psi`, `uct_co`, `uct_coco`, `kap_zero_bijective`, `kap_bijective_of_projective`, `uct_space_co` | — | готово |
| PNC.76 | теорема на Кюнет | the theorem of Künneth | [PNC, Article 18.5] | PNC.71, PNC.33 | `KunA`, `KunT`, `KunnethThm`, `kunneth` | — | готово |
| PNC.77 | първата хомология и фундаменталната група | the first homology and the fundamental group | [PNC, Article 18.6] | PNC.33 | `HurewiczThm`, `hurewicz` | — | готово |
| PNC.78 | теорема на Фридман | the theorem of Freedman | [PNC, Article 18.10] | PNC.79 | `Realizes`, `FreedmanThm` | — | само формулирано |
| PNC.79 | ранг, сигнатура, тип | rank, signature, type | [PNC, Article 18.11] | — | `qf`, `IsEvenForm`, `even_iff`, `HasSig`, `EquivForm`, `EquivForm.even`, `Hyp`, `hyp_real`, `hyp_not_equiv` | — | готово |
| PNC.80 | неопределени и определени форми | indefinite and definite forms | [PNC, Article 18.12] | PNC.79 | `IsPosForm`, `Dg`, `hyp_sig`, `hyp_not_equiv`, `IndefiniteClassification`, `EvenSignature`, `DefiniteForms`, `indefiniteClassification`, `evenSignature`, `definiteFinite` | — | отчасти |
| PNC.81 | Грасманови многообразия | Grassmann manifolds | [PNC, Article 19.1] | PNC.02 | `Gr`, `rowSp`, `exists_rowSp` | — | готово |
| PNC.82 | тавтологично разслоение | the tautological bundle | [PNC, Article 19.4] | PNC.81, PNC.08 | `tautPull` | — | готово |
| PNC.83 | пространството `ℝ^∞` | the space ℝ∞ | [PNC, Article 19.7] | — | `KInf`, `KInf.co`, `embK`, `embK_of`, `KInf.exists_bound`, `KInf.isOpen_iff`, `KInf.tendsto_iff` | — | готово |
| PNC.84 | универсално тавтологично разслоение | the universal tautological bundle | [PNC, Article 19.8] | PNC.83 | `GrInf`, `embGr`, `GrInf.exists_stage`, `GrInf.isOpen_iff`, `extM`, `taut_restrict` | — | готово |
| PNC.85 | уравнение на Плюкер | the equation of Plücker | [PNC, Article 19.10] | — | `IsDec`, `PluckerEq`, `cramer_rel`, `plucker_of_dec`, `cmp_move`, `plucker_equation`, `cmp_two_symm`, `klein_quadric` | — | готово |
| PNC.86 | разслоения над компактна база | bundles over a compact base | [PNC, Article 20.3] | — | `classify_compact` | — | готово |
| PNC.87 | универсално разслоение | the universal bundle | [PNC, Article 20.4] | PNC.86, PNC.84 | `universal_compact`, `GrInf.continuousAt_of_frame`, `UniversalNoncompact`, `universal_noncompact` | — | готово |
| PNC.88 | хомотопна класификация | homotopy classification | [PNC, Article 20.5] | PNC.87, PNC.47 | `TautIso`, `prG`, `continuous_prG`, `stage_local`, `local_basis`, `shiftGr`, `id_homotopic_shift`, `homotopic_of_tautIso`, `tautIso_of_operator`, `tautIso_of_homotopic`, `HomotopyClassification`, `homotopy_classification` | — | готово |
| PNC.89 | кохомологичен пръстен на Грасмановото многообразие | the cohomology ring of the Grassmann manifold | [PNC, Article 20.7] | PNC.84, PNC.50 | `mlist`, `IsPolyRing`, `HCGn`, `hCGn` | — | готово |
| PNC.90 | характеристични класове на Черн | the characteristic classes of Chern | [PNC, Article 20.9] | PNC.87 | `charCl`, `charCl_natural`, `chern_well_defined`, `chern_unique_of_iso` | — | готово |
| PNC.91 | характеристични класове на Щифел–Уитни | the characteristic classes of Stiefel–Whitney | [PNC, Article 20.10] | PNC.90 | `HRGn`, `sw_unique_of_iso`, `hRGn` | — | готово |
| PNC.92 | аксиоми за класовете на Черн | the axioms for the classes of Chern | [PNC, Article 21.1] | PNC.90, PNC.50 | `H2`, `Hev`, `evOf`, `evMap`, `sig_cup`, `CBun`, `CIso`, `CBun.pull`, `CBun.sum`, `GrInf.mk`, `cA`, `co_embK_vecMul`, … | — | готово |
| PNC.93 | стационарна еквивалентност | stationary equivalence | [PNC, Article 21.4] | PNC.92 | `Stable` | — | готово |
| PNC.94 | елементарни симетрични полиноми | the elementary symmetric polynomials | [PNC, Article 22.3] | — | `sg`, `sg_gen`, `sg_perm`, `sg_smul`, `vieta` | `MvPolynomial.esymm` | готово |
| PNC.95 | принцип на разцепването | the splitting principle | [PNC, Article 22.4] | — | `SplitData`, `chern_unique`, `SplittingPrinciple`, `chern_unique_manifold`, `evMap_injective`, `splittingPrinciple`, `splitData_all`, `chern_unique_all` | — | готово |
| PNC.96 | съществуване на класовете на Черн | the existence of the classes of Chern | [PNC, Article 22.5] | PNC.90, PNC.92 | `ChernExistence`, `chernExistence` | — | готово |
| PNC.97 | симетрични полиноми | symmetric polynomials | [PNC, Article 23.1] | PNC.94 | `sg_aeval`, `sg_perm` | `MvPolynomial.IsSymmetric` | готово |
| PNC.98 | основна теорема за симетричните полиноми | the basic theorem on the symmetric polynomials | [PNC, Article 23.2] | PNC.97 | `symmetric_fundamental`, `symmetric_value` | `MvPolynomial.esymmAlgEquiv` | готово |
| PNC.99 | формули на Нютон | the formulas of Newton | [PNC, Article 23.4] | — | `ak`, `root_eq`, `newton`, `newton_high` | `MvPolynomial.psum_eq_mul_esymm_sub_sum` | готово |
| PNC.100 | инвариантни функции на матрица | invariant functions of a matrix | [PNC, Article 24.1] | — | `IsInv`, `orbS`, `invEquiv` | — | готово |
| PNC.101 | жорданов каноничен вид | the canonical form of Jordan | [PNC, Article 24.2] | PNC.100 | `exists_first_col`, `exists_triangular`, `IsJordan`, `JordanThm`, `jVec`, `jBasis`, `jordan` | — | готово |
| PNC.102 | непрекъснати инвариантни функции | the continuous invariant functions | [PNC, Article 24.4] | PNC.100, PNC.101 | `EigL`, `charpoly_conj`, `perm_of_multiset`, `eigL_perm`, `diag_perm`, `inv_eigen`, `symm_gives_inv`, `inv_ext` | — | готово |
| PNC.103 | основни инвариантни полиноми `Φ_k` | the basic invariant polynomials \Phiₖ | [PNC, Article 24.6] | PNC.100 | `dP`, `Phi`, `Phi_gen`, `dP_map`, `Phi_conj`, `Phi_smul`, `Phi_isInv`, `Phi_poly` | `Matrix.charpolyRev` | готово |
| PNC.104 | `Φ_k` и собствените стойности | \Phiₖ and the eigenvalues | [PNC, Article 24.7] | PNC.103, PNC.94, PNC.101 | `Phi_triangular`, `pow_triangular`, `Phi_eigen` | — | готово |
| PNC.105 | всички инвариантни полиноми | all invariant polynomials | [PNC, Article 24.8] | PNC.104, PNC.98, PNC.102 | `newtN`, `newton_matrix`, `Phi_mem`, `invariant_polynomials` | — | готово |
| PNC.106 | инвариантни полиноми на форми | invariant polynomials of forms | [PNC, Article 25.2] | — | `DGA`, `Eu`, `entM`, `Pf`, `Tm`, `Pf_dec`, `Pf_sum` | — | готово |
| PNC.107 | теорема на Черн–Вейл | the theorem of Chern and Weil | [PNC, Article 25.4] | PNC.92, PNC.103, PNC.106, PNC.108, PNC.109 | `CinfC`, `SecC`, `derC_exists_unique`, `DualSys.cx`, `exists_dualSysC`, `sysC`, `zpi`, `chernK`, `chernK_eq`, `chernK_iso`, `tr_one_rank`, `chernK_above`, … | — | отчасти |
| PNC.108 | `P(F^∇)` е затворена | P(F^∇) is closed | [PNC, Article 26.3] | — | `CurvedAlg`, `TraceOn`, `CurvedAlg.δ_pow`, `CurvedAlg.closed_pow`, `formDGA`, `adL`, `curv_til`, `curvedOf`, `trMul`, `traceOf`, `trace_closed`, `P_closed`, … | — | готово |
| PNC.109 | независимост от свързаността | independence of the connection | [PNC, Article 26.5] | PNC.108 | `newtE`, `newtE_unique`, `newtE_add`, `newtE_scale`, `newtE_map`, `Phi_newtE`, `DGA.Zev`, `DGA.Bev`, `DGA.H`, `DGA.cls`, `TraceOn.S`, `TraceOn.c`, … | — | готово |
| PNC.110 | форма на Черн–Саймънс | the form of Chern–Simons | [PNC, Article 26.9] | — | `chern_simons`, `DGA.chern_simons_mat` | — | готово |
| PNC.111 | първи клас на Черн | the first class of Chern | [PNC, Article 27.1] | PNC.107 | `c_one` | — | готово |
| PNC.112 | втори клас на Черн | the second class of Chern | [PNC, Article 27.4] | PNC.107 | `newtE_two`, `newtE_three`, `newtE_four`, `power_by_newtE`, `Phi_two`, `c_two` | — | готово |
| PNC.113 | комплексно спрегнато разслоение | the complex conjugate bundle | [PNC, Article 27.6] | PNC.08 | `CjM`, `toCj`, `Cj`, `BAtlas.cj` | — | готово |
| PNC.114 | класовете на спрегнатото разслоение | the classes of the conjugate bundle | [PNC, Article 27.7] | PNC.113, PNC.107 | `DualSys.P`, `DualSys.G`, `DualSys.psi`, `DualSys.psi_bijective`, `DualSys.hermIso`, `isUnit_of_ne`, `gram_det_ne`, `cjSec`, `dualCj`, `chernK_cj`, `chernK_odd`, `F_dual`, … | — | готово |
| PNC.115 | характер на Черн | the character of Chern | [PNC, Article 28.1] | PNC.107, PNC.95 | `chK`, `ch_roots` | — | готово |
| PNC.116 | естествени класове | natural classes | [PNC, Article 28.3] | PNC.95 | `natural_principle`, `cEv`, `natural_class`, `natural_class_all`, `splitData_all` | — | готово |
| PNC.117 | характер на пряка сума | the character of a direct sum | [PNC, Article 28.4] | PNC.115 | `ch_sum`, `S_zero`, `chK_sum` | — | готово |
| PNC.118 | характер на тензорно произведение | the character of a tensor product | [PNC, Article 28.5] | PNC.115 | `DualSys.tens`, `tl`, `tau_tens`, `comm_tens`, `S_tens`, `ch_tens`, `chK_tens` | — | готово |
| PNC.119 | комплексификация | complexification | [PNC, Article 29.2] | PNC.08 | `Cp`, `BAtlas.cp` | — | готово |
| PNC.120 | класове на Понтрягин | the classes of Pontryagin | [PNC, Article 29.5] | PNC.119 | `pontK` | — | готово |
| PNC.121 | реалното разслоение на комплексно разслоение | the real bundle of a complex bundle | [PNC, Article 29.6] | PNC.120 | `pontK_zero` | — | готово |
| PNC.122 | класовете на Понтрягин чрез класовете на Черн | Pontryagin classes by Chern classes | [PNC, Article 29.8] | PNC.114 | `chernK_real`, `pontK_list` | — | готово |
| PNC.123 | клас на Тод | the class of Todd | [PNC, Article 30.1] | PNC.116 | `lamT`, `toddS`, `todd_roots`, `toddK` | — | готово |
| PNC.124 | `L`-род | the L-genus | [PNC, Article 30.4] | PNC.120 | `lamL`, `LS`, `L_roots`, `lK` | — | готово |
| PNC.125 | теорема на Хирцебрух | the theorem of Hirzebruch | [PNC, Article 30.6] | PNC.69 | `IsSignature`, `signature_independent`, `tangentL`, `HirzebruchThm`, `hirzebruch_integer` | — | само формулирано |
| PNC.126 | пръстен на симетричните полиноми | the ring of the symmetric polynomials | [PNC, Article 31.1] | PNC.94, PNC.98 | `symmetric_fundamental` | `MvPolynomial.symmetricSubalgebra` | готово |
| PNC.127 | базис от суми по орбити | the basis of the orbit sums | [PNC, Article 31.2] | PNC.126 | `tpI`, `expI`, `orbSum`, `symHom`, `orbSum_basis`, `orbSum_linearIndependent` | — | готово |
| PNC.128 | базис от произведенията `σ_I` | the basis of the products σ_I | [PNC, Article 31.3] | PNC.126 | — | — | отчасти |
| PNC.129 | полиномите `S_I` | the polynomials S_I | [PNC, Article 31.4] | PNC.127 | `SI` | `MvPolynomial.msymm` | готово |
| PNC.130 | групата `Ã` | the group A | [PNC, Article 31.7] | — | `cau`, `cau_zero` | — | готово |
| PNC.131 | мултипликативни редици | multiplicative sequences | [PNC, Article 31.8] | PNC.130 | `evK`, `IsMultSeq` | — | готово |
| PNC.132 | суми от степени | the sums of powers | [PNC, Article 32.1] | — | `Sm'`, `Sm_first` | — | готово |
| PNC.133 | формула на Бернули | the formula of Bernoulli | [PNC, Article 32.2] | PNC.132, PNC.134 | `Sm_gen`, `Sm_gen_mul`, `Sm_formula` | `sum_range_pow` | готово |
| PNC.134 | пораждаща функция на числата на Бернули | the generating series of the numbers of Bernoulli | [PNC, Article 32.3] | — | `serB`, `serB_mul` | `bernoulliPowerSeries` | готово |
| PNC.135 | формула на Ойлер за `ζ(2k)` | the formula of Euler for \zeta(2k) | [PNC, Article 32.6] | — | `cot_expansion`, `cot_exp_form`, `euler_zeta`, `zeta_two_four`, `bernoulli_sign` | `hasSum_zeta_nat` | готово |
| PNC.136 | редовете на класа на Тод и на `L`-рода | the series of the class of Todd and of the L-genus | [PNC, Article 32.8] | — | `serT`, `serT_mul`, `serT_coeff`, `serL`, `serL_mul`, `serL_coeff`, `serL_even`, `pont_series` | — | готово |

## Незавършени твърдения

Няма (0 `sorry`).

## Систематизация

Зависимостите следват реда на конспекта: §1 → §2 → (§3, §4, §5) → (§6, §7) → §8 → §9 → §10 →
§11 → §12 → §13. Пълната систематизация на понятията и твърденията е в Приложение Б на `sources/personal/NN_Synopsis_of_Advanced_Linear_Algebra_new01.pdf`.

## Регистър на дублиращите се понятия

Пълният списък на понятията, които съществуват и в конспекта, и в Mathlib (за NMN-Algebras — `PersonalBasicMath/Algebras/Duplicates.lean` и приложение B на `blueprint/Blueprint_Algebras.pdf`; за NMM_DifferentialAlgebra — `PersonalBasicMath/BasicDifferentialAlgebra/Duplicates.lean` и приложение B на `blueprint/Blueprint_DiffAlg.pdf`; за Notes_261218_215931 — `PersonalBasicMath/Polynomials-PowerSeries/Duplicates.lean` и приложение B на `blueprint/Blueprint_Polynomials.pdf`; за Notes_261218_221232 — `PersonalBasicMath/Polynomials-PowerSeries/PowerSeries/Duplicates.lean` и приложение B на `blueprint/Blueprint_PowerSeries.pdf`; за Notes_261218_231557 — `PersonalBasicMath/BasicAlgebraicDeRhamComplex/Duplicates.lean` и приложение B на `blueprint/Blueprint_BADR.pdf`; за Notes_261219_004148 — `PersonalBasicMath/PolynomialLocalizations/Duplicates.lean`, `PersonalBasicMath/Expansions/Duplicates.lean` и приложение B на `blueprint/Blueprint_PLOC.pdf`, `blueprint/Blueprint_EXPN.pdf`), с вида на връзката, е във файла `PersonalBasicMath/AdvLinAlg/Duplicates.lean` (имената се проверяват от Lean при компилация) и в приложение B на `blueprint/Blueprint_AdvLinAlg.pdf`. Собствено определение се сравнява с аналога в Mathlib само по указание на автора.
