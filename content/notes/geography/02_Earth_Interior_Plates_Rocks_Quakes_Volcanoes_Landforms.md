---
title: "Earth Interior, Plate Tectonics, Rocks, Earthquakes, Volcanoes & Landforms"
subject: "geography"
chapterNumber: 2
lastUpdated: "2026-12-28"
tags: ["Geography", "Plate Tectonics", "Rocks", "Earthquakes", "Volcanoes", "Landforms", "UPSC"]
---

# Chapter 02: Earth's Interior, Plate Tectonics, Rocks, Earthquakes, Volcanoes & Landforms

> **Source PDF(s):**
> - **Primary:** `Geography English Class notes (Structure of the Earth).pdf` (16 pp.) — *Misleading filename:* only pp. 1–3 cover Earth's Structure; pp. 3–16 also cover Tectonic Plates, Rocks, Earthquakes, Volcanoes, Landforms/Mountains, and Atmosphere.
> - **Deduplicated Secondary:** `Geography Atmosphere.pdf` (9 pp.) — *Misleading filename:* pp. 1–5 are nearly verbatim duplicates of PDF 3 pp. 8–12 (Earthquakes, Volcanoes, Landforms/Mountains). All duplicate pages have been cleanly merged with **zero data loss**, preserving PDF 3's **4 extra mountain table rows** (`Cantabrian`, `Alps/Carpathian`, `Southern Alps`, `Scandinavian`), PDF 3's extra earthquake magnitude bullet, and all unique textual notes. *(Atmosphere pp. 5–9 of PDF 1 / pp. 12–16 of PDF 3 are consolidated in [Chapter 03](03_Atmosphere_Winds_Oceans_Tides.md).)*

> [!NOTE]
> **Quick Glance — High-Yield Exam Takeaways**
> - **Earth's Volume vs. Mass:** Crust `~0.5%–1%` vol (`~0.5%` mass) · Mantle **`~83%–84%` vol (`~67%–68%` mass)** · Core **`~16%` vol (`~32%` mass)**. *(Source PDF swapped Mantle/Core volumes and misstated Mantle mass as 52%!)*
> - **5 Discontinuities (top → bottom):** **Conrad** (Upper/Lower Crust) → **Moho** (Crust/Mantle) → **Repetti** (Upper/Lower Mantle) → **Gutenberg** (Mantle/Core) → **Lehmann** (Outer/Inner Core).
> - **Plate Tectonics (1967):** 7 major plates + ~20 minor plates; Convergent (destructive/trenches/arcs), Divergent (constructive/seafloor spreading/ridges), Transform (conservative/faults).
> - **Rocks:** Igneous (primary — Volcanic, Hypabyssal, Plutonic), Sedimentary (mechanically, organically, chemically formed), Metamorphic (heat, compression, solution).
> - **Seismology:** **Moment Magnitude (Mw)** replaces Richter for large quakes; **Mercalli** = intensity; **P** (solid+liquid+gas), **S** (solid only), **L/Surface** (slowest, most destructive). Shadow zones: **P = 103°–142° (105°–145°)**, **S = >103°/105°**.
> - **Volcanoes & Landforms:** Shield, Composite, Caldera (+ Flood Basalt, Mid-Ocean Ridge, Cinder Cone); Mountains (**27%** land, up to **80%** fresh surface water) — Fold, Block (Rhine flows *between* Vosges & Black Forest), Residual, Volcanic — plus Plateaus & Plains overview.

> **Inline Audit Tag Key:** `` `[CORRECTED]` `` = factual error, typo, or contradiction fixed vs. source PDF | `` `[UPDATED]` `` = modern scientific value/standard replacing outdated figure | `` `[ADDED]` `` = essential exam-standard fact omitted from source PDF

---

## 1. Internal Structure of the Earth & Major Discontinuities

The Earth (mean radius **6,371 km**) consists of three concentric layers: **1. Crust**, **2. Mantle**, and **3. Core**.

*(Diagram note from PDF 3, p. 1 — Earth's Interior Cutaway: concentric cutaway showing thin outer `Crust`, thick middle `Mantle`, `Liquid iron outer core`, and `Solid iron inner core`.)*

```mermaid
flowchart TD
    S["Earth Surface (0 km)"] --> UC["Upper Continental Crust: SIAL (~2.7 g/cm3)"]
    UC --> CD["Conrad Discontinuity (Upper / Lower Crust)"]
    CD --> LC["Lower / Oceanic Crust: SIMA (~3.0 g/cm3)"]
    LC --> MOHO["Mohorovicic (Moho) Discontinuity (5-8 km Ocean / 30-40 km Cont.)"]
    MOHO --> UM["Upper Mantle (contains ductile Asthenosphere ~80-400 km)"]
    UM --> REP["Repetti Discontinuity (Upper / Lower Mantle)"]
    REP --> LM["Lower Mantle (solid, dense ~4.7-5.6 g/cm3)"]
    LM --> GUT["Gutenberg Discontinuity (~2,900 km depth)"]
    GUT --> OC["Outer Core: Liquid Fe-Ni (NIFE, molten alloy)"]
    OC --> LEH["Lehmann Discontinuity (~5,150 km depth)"]
    LEH --> IC["Inner Core: Solid Fe-Ni (~5,000-6,000 C, ~13.0-13.1 g/cm3)"]
    IC --> CTR["Earth Center (6,371 km)"]
```

> [!TIP]
> **Mnemonic — 5 Discontinuities (Top → Bottom):**
> **"C**an **M**y **R**ed **G**oat **L**eap?" → **C**onrad · **M**oho (Mohorovičić) · **R**epetti · **G**utenberg · **L**ehmann
> *(Order of boundaries: **C**rust/Crust → **C**rust/**M**antle → **M**antle/Mantle → **M**antle/**C**ore → **C**ore/Core)*

### Table 1.1: Major Seismic Discontinuities

| Discontinuity | Layer Division | Key Exam Notes |
|---|---|---|
| **Conrad Discontinuity** `[CORRECTED]` *(PDF: "Konrad discontinuity")* | Upper Crust / Lower Crust | Primarily found beneath **continental crust** (separates granitic upper crust from basaltic lower crust). |
| **Moho (Mohorovičić) Discontinuity** | Crust / Mantle | Full name: **Mohorovičić discontinuity**. Shallow beneath oceans (~5–8 km), deep beneath continents (~30–40 km). |
| **Repetti Discontinuity** `[CORRECTED]` *(PDF: "Repeti discontinuity")* | Upper Mantle / Lower Mantle | Transition zone inside the mantle (~660–700 km depth). |
| **Gutenberg Discontinuity** `[CORRECTED]` *(PDF: stray Hindi purna viram "core।")* | Mantle / Core | Located at **~2,900 km** depth; S-waves disappear here due to liquid outer core. |
| **Lehmann Discontinuity** `[CORRECTED]` *(PDF: lowercase "lehmann discontinuity")* | Outer Core / Inner Core | Separates **liquid** outer core from **solid** inner core (~5,150 km depth). |

- **Geothermal Gradient:** Moving downward from the surface into Earth's interior, temperature increases at **25–30°C per km**. `[CORRECTED]` *(PDF omits depth limit — true only near the **surface / upper crust**. The geothermal gradient decreases dramatically with depth; if it stayed linear to the center, Earth's core would exceed 150,000°C instead of ~5,000–6,000°C.)*

### 1.1 Layer-by-Layer Comparison Table

| Property | Crust | Mantle | Core |
|---|---|---|---|
| **Position & Thickness / Radius** | Outermost solid shell; **~5–8 km** oceanic, **~30–35 km** continental (overall **8–40 km**) `[CORRECTED]` *(PDF lists 8–40 km, 30 km, and 35 km/5 km in separate bullets)* | Beyond crust to ~2,900 km depth; thickness **~2,900 km** | Innermost shell; radius **~3,480 km** (PDF: ~3,500 km). Earth radius = **6,371 km**. |
| **% of Earth's Volume** | **~0.5%–1%** `[CORRECTED]` *(PDF contradicts itself on the same page: "Nearly 1%" vs "0.5 per cent")* | **~83%–84%** `[CORRECTED]` *(PDF: "16 percent" — SWAPPED with Core!)* | **~16%** `[CORRECTED]` *(PDF: "83 per cent" — SWAPPED with Mantle!)* |
| **% of Earth's Mass** | **~0.5%** | **~67%–68%** `[CORRECTED]` *(PDF: "52% of total earth's mass")* | **~32%** `[ADDED]` *(complements corrected Mantle + Crust mass)* |
| **Density (g/cm³)** | Mean **~3.0 g/cm³** (continental ~2.7 g/cm³, oceanic ~3.0 g/cm³) `[ADDED]` | **~3.0–5.6 g/cm³** `[CORRECTED]` *(PDF: "3.0 to 4.7" missing unit `g/cm³`; lower mantle rises to ~5.5–5.6 g/cm³)* | **9.5–14.5 g/cm³** (center **~13.0–13.1 g/cm³**) `[CORRECTED]` *(PDF: "more than 13" missing unit `g/cm³`)* |
| **Composition** | Upper/Continental: **SIAL** (Silica + Aluminium); Oceanic/Lower: **SIMA** (Silica + Magnesium) `[CORRECTED]` | Ultramafic silicate rocks (rich in iron & magnesium) `[ADDED]` | **NIFE** — Nickel (**Ni**) + Iron (**Fe**) |
| **Physical State** | Solid, brittle | Mostly solid; contains ductile **Asthenosphere** | **Outer core:** Liquid/molten metallic alloy `[CORRECTED]` *(PDF: "or semi-liquid")* · **Inner core:** Solid |
| **Temperature** | Surface to several hundred °C | Increases toward core–mantle boundary | Central temperature **~5,000–6,000°C** (modern ~5,400–5,700°C; PDF: "about 5000°C") `[UPDATED]` |

### Key Layer Nuances
- **Crust & SIAL vs. SIMA:** Thicker beneath continents, thinner beneath ocean floors. `[CORRECTED]` *(PDF: "often termed as SIAL (Sometimes SIAL is used to refer to Lithosphere...)")* — **SIAL** applies mainly to **continental (upper) crust**, while **oceanic (and lower) crust** is dominated by Silica and Magnesium (**SIMA**). SIAL is *not* standardly synonymous with the entire **lithosphere**, because the lithosphere comprises both the crust and the rigid ultramafic **uppermost solid mantle**.
- **Lithosphere Thickness:** Generally **10–200 km** (specifically **5–100 km** in oceanic parts and **~200 km** in continental areas).
- **Asthenosphere:** `[CORRECTED]` *(PDF: "The upper portion of the mantle is called asthenosphere")* — The asthenosphere (~80–400 km depth) is a **ductile, mechanically weak zone *within* the upper mantle** lying just beneath the rigid lithosphere — *not* the entire upper mantle.

> [!TIP]
> **Mnemonic — Chemical Composition (Top → Bottom):**
> **SIAL** (Continental Crust) → **SIMA** (Oceanic/Lower Crust) → **NIFE** (Core). Think **Si-Al → Si-Ma → Ni-Fe**.
> **Volume Ratio Rule:** Mantle is the giant by volume (**~84%**), Core is **~16%**, Crust is paper-thin (**<1%**). *(Do NOT swap 83% and 16%!)*

---

## 2. Plate Tectonics & Plate Boundaries

- **Tectonic (Lithospheric) Plate:** Massive, irregularly shaped slab of solid rock, generally composed of both continental and oceanic lithosphere (crust + uppermost solid mantle: **5–100 km** oceanic, **~200 km** continental).
- **Origin of Concept:** First introduced in **1967** *(by McKenzie & Parker 1967; formalized by W. Jason Morgan 1967/1968)* `[ADDED]`.
- **Classification:** Designated continental or oceanic depending on which occupies the larger portion.
  - **Pacific Plate** → largely oceanic.
  - **Eurasian Plate** → largely continental.
- **Number of Plates:** **7 major** and **~20 minor** plates *(exact minor-plate count varies by classification)*.
- **7 Major Plates:**
  1. African Plate
  2. Antarctic Plate
  3. Eurasian Plate
  4. North American Plate
  5. South American Plate
  6. **Indo-Australian Plate** `[CORRECTED]` *(PDF: "India-Australian")*
  7. Pacific Plate
- **Plate Boundary:** Zone where two tectonic plates meet; classified by relative motion.

```mermaid
flowchart LR
    subgraph PB["Three Types of Tectonic Plate Boundaries"]
        direction TB
        C["Convergent Boundary (Destructive)"] --> C1["Plates collide / move toward each other"]
        C1 --> C2["Subduction zones, deep ocean trenches, volcanic arcs, island arcs (Festoons), fold mountains, deep-focus earthquakes"]

        D["Divergent Boundary (Constructive)"] --> D1["Plates pull apart"]
        D1 --> D2["Seafloor spreading, rift valleys, mid-ocean ridges (e.g., Mid-Atlantic Ridge)"]

        T["Transform Boundary (Conservative)"] --> T1["Plates slide horizontally past each other"]
        T1 --> T2["No crust created or destroyed; faults & shallow earthquakes (e.g., San Andreas Fault)"]
    end
```

### Table 2.1: Comparison of Plate Boundaries

| Feature | Convergent (Destructive) | Divergent (Constructive) | Transform (Conservative) |
|---|---|---|---|
| **Plate Motion** | Move **toward** each other (crash/collide) | Pull **apart** from each other | Slide **horizontally past** each other |
| **Crust Effect** | Destroyed (subducted) or thickened (orogeny) | New oceanic crust **created** | Neither created nor destroyed |
| **Key Landforms & Features** | **Deep trenches**, **volcanic arcs**, **island arcs ("Festoons")** when both plates are oceanic, fold mountains | **Seafloor spreading**, **rift valleys**, **mid-ocean ridges** | **Faults** (breakage/slippage zones where locked stress breaks) |
| **Magmatism / Quakes** | Buoyant magma from descending slab rises → active volcanoes; strong/deep-focus quakes | Mantle convection upwelling → basaltic eruptions; shallow/moderate quakes | Minimal volcanism; intense shallow earthquakes |
| **Examples** | **Indian–Eurasian** collision (Himalayas & N. India quakes); Pacific subduction arcs | **Mid-Atlantic Ridge** (separates American Plates from Eurasian & African Plates) | **San Andreas Fault**, California (Pacific vs. North American Plate) |

- **PDF Diagram Notes (pp. 4–5):**
  - *Convergent diagram:* Two lithospheric slabs collide over the orange mantle; heavier left slab subducts downward, generating a glowing red magma pocket above it that rises into a volcanic mountain ridge.
  - *Divergent diagram:* Two plates pull apart above counter-rotating mantle convection cells; upwelling orange-red magma builds a central ridge/rift.
  - *Transform diagram:* Two adjacent slabs slide horizontally past each other; right cutaway shows vertical order **`Crust` → `Lithosphere` → `Asthenosphere`**.
- **Nuanced Boundary Corrections:**
  - **Northern India Earthquakes:** `[CORRECTED]` *(PDF: "Indo-Australian plate is moving under the Eurasian plate")* — Strictly, the **Indian Plate** is colliding with the **Eurasian Plate** (a **continental–continental collision**, generating the Himalayas and seismicity in northern India).
  - **Global Mid-Ocean Ridge Length:** `[CORRECTED]` *(PDF: "making the ridge the longest mountain range in the world (10,000 miles)")* — The **global connected mid-ocean ridge system** is **~40,000–43,000 miles (~65,000–70,000 km)** long. **10,000 miles (~16,000 km)** is only the length of the **Mid-Atlantic Ridge** alone, not the entire world system.
  - **San Andreas Fault Motion:** `[CORRECTED]` *(PDF: "Pacific Plate moving northward past North American Plate")* — Strictly **northwestward (NW)** relative to the North American Plate; one of the most active transform faults along the Ring of Fire.

---

## 3. Rocks & the Rock Cycle

- **Petrology:** Branch of geology studying the **origin, composition, distribution, and structure** of rocks.
- **Definition of Rock:** Any natural mass of mineral matter forming the solid Earth's crust.
  - `[CORRECTED]` *(PDF: "Rocks are made up of two or more minerals")* — Most rocks are polymineralic, **but some rocks are monomineralic** (composed of a single mineral), e.g., pure **limestone** (calcite), **quartzite** (quartz), **rock salt** (halite), and **dunite** (olivine).
- **Three Main Types:** **Igneous**, **Sedimentary**, **Metamorphic**.

```mermaid
flowchart LR
    M["Magma / Lava"] -->|"Cooling & Solidification"| IG["Igneous Rocks (Primary)"]
    IG -->|"Weathering, Erosion, Deposition & Cementation"| SED["Sedimentary Rocks"]
    IG -->|"Intense Heat, Pressure & Solution"| MET["Metamorphic Rocks"]
    SED -->|"Heat, Pressure & Solution"| MET
    MET -->|"Weathering & Deposition"| SED
    MET -->|"Melting"| M
    IG -->|"Melting"| M
    SED -->|"Melting"| M
```

### 3.1 Igneous Rocks ("Primary Rocks")
- Formed by **cooling and solidification** of hot magma or lava; called **primary rocks** because all other rocks form directly or indirectly from them.
- **Properties:** Hard, granular, crystalline; less affected by chemical weathering; **no layers (unstratified)** *(and no fossils)*.
- **Examples:** **Granite**, **Basalt**, **Gabbro**, **Pegmatite**, **Peridotite**.
- **Two Main Categories:**
  - **Extrusive:** Cool rapidly on Earth's surface from **lava** → fine grains (e.g., **basalt**).
  - **Intrusive:** Cool slowly within the crust from **magma** → large grains (e.g., **granite**).

| Igneous Sub-Type | Formation & Depth | Notes |
|---|---|---|
| **Volcanic rocks** | When **lava** cools and solidifies **on** Earth's surface | Extrusive, fine-grained / glassy (e.g., basalt). |
| **Hypabyssal rocks** | Intrusive igneous rock emplaced at **medium to shallow depths** within the crust | Intermediate grain size (e.g., dykes, sills). |
| **Plutonic rocks** | **Formed** when **magma** cools and solidifies **deep below** Earth's surface `[CORRECTED]` *(PDF typo: "from when magma...")* | Intrusive, coarse-grained (e.g., granite). |

### 3.2 Sedimentary Rocks
- Formed by accumulation/deposition of mineral or organic particles at Earth's surface, followed by **cementation** (lithification).
- **Sedimentation:** Collective name for processes causing particles to settle in place.

| Group (Mode of Formation) | Examples from PDF | Audit Correction / Nuance |
|---|---|---|
| **1. Mechanically formed** (clastic) | Sandstone, conglomerate, **limestone** *(clastic/bioclastic)*, shale, loess | Limestone is primarily organic or chemical, occasionally clastic. |
| **2. Organically formed** (biogenic) | Chalk, **limestone**, coal *(PDF also lists "geyserite")* | `[CORRECTED]` **Geyserite** (siliceous sinter around hot springs/geysers) is **chemically precipitated**, **NOT** organically formed *(an error inherited from older NCERT editions)*. |
| **3. Chemically formed** | Chert, **limestone**, **halite, potash** *(+ geyserite)* | `[CORRECTED]` *(PDF typo: missing comma between `"halite potash"` → `"halite, potash"`.)* Limestone appears across all three groups in the PDF due to multiple formation pathways. |

### 3.3 Metamorphic Rocks
- Formerly igneous or sedimentary rocks altered (**metamorphosed**) by intense **heat and/or pressure** within the crust.
- **Properties:** Crystalline; often display a "squashed" (**foliated or banded**) texture.
- **Agents of Metamorphism:** **Heat**, **compression**, and **solution**.

| Original (Parent) Rock | Metamorphic Rock | Notes |
|---|---|---|
| **Sandstone** | **Quartzite** | Non-foliated; very hard |
| **Limestone** | **Marble** `[CORRECTED]` *(PDF typo: "Marbal")* | Non-foliated; calcite recrystallized |
| **Shale and Mudstone** | **Slate** | Foliated; low-grade metamorphism |
| **Granite** | **Gneiss** | Banded / high-grade foliation |
| **Clay** | **Slate** | Via shale / low-grade metamorphism |

---

## 4. Earthquakes & Seismology

*(Deduplicated merge of PDF 1 pp. 1–2 and PDF 3 pp. 8–9.)*

- **Earthquake:** Sudden shaking of the ground caused by the passage of seismic waves through Earth's rocks (part of the surface moves backward/forward or up/down).
- **Seismology:** Scientific study of earthquakes. **John Michell** is known as the father of seismology *(note: **Robert Mallet** is also widely credited as the father of modern seismology)* `[ADDED]`.
- **Focus (Hypocentre):** The underground point where seismic energy is released. Waves radiate in all directions toward the surface.
- **Epicenter:** The point on the Earth's surface **directly above** (nearest to) the focus; first to experience seismic waves.
- **Infrasonic Waves:** Generated during earthquakes *(infrasound < 20 Hz; however, the primary damaging energy is carried by seismic body and surface waves)*.
- **Seismic Gap:** A section of an active fault that produced earthquakes in the past but is currently quiet (accumulating stress).
- **Homoseismal Lines:** Lines on Earth's surface connecting points where a seismic wave arrives **at the same time**.

### 4.1 Measuring Earthquakes: Magnitude vs. Intensity

| Scale | What It Measures | Key Details |
|---|---|---|
| **Moment Magnitude Scale (`Mw`)** `[UPDATED]` *(replaces PDF's primary reliance on Richter)* | **Magnitude** (total energy released) | Modern standard for medium-to-large and distant earthquakes; **Richter scale (`ML`)** measures local wave amplitude and **saturates above ~M6.5–7.0** *(designed for California quakes)*. |
| **Richter Scale (`ML`)** *(PDF typo: "is expressed by the Richter scale, is a measure...")* | **Local Magnitude** (seismograph amplitude) | **Logarithmic scale:** each **+1** unit increase ≈ **10× wave amplitude** and ≈ **31.6× energy released** `[ADDED]`. |
| **Mercalli Scale** | **Intensity** (observed damage/shaking) | Qualitative/damage-based scale (I–XII). |

- **Magnitude Impact Thresholds** *(unique extra bullet preserved from PDF 3, p. 8; typo stray comma `"from,"` fixed)*:
  - **> 5.0:** Can cause damage from things falling.
  - **≥ 6.0:** Considered **very strong**.
  - **≥ 7.0:** Classified as a **major** earthquake.

### 4.2 Seismic Waves & Shadow Zones

| Wave Type | Category | Medium | Speed & Impact |
|---|---|---|---|
| **P-waves** (Primary) | **Longitudinal** (compressional) body waves | **Solid, liquid, AND gas** `[ADDED]` *(PDF notes solid & liquid)* | Fastest; arrive first; lowest damage. |
| **S-waves** (Secondary) | **Transverse** (shear) body waves | **Solid ONLY** | Slower than P; **blocked by liquid outer core**. |
| **L-waves / Surface waves** | Surface waves — **Love (L)** & **Rayleigh** `[ADDED]` | Earth's **surface** only | **Slowest** wave arrival; **cause maximum destruction** `[ADDED]` *(PDF had redundant text `"L waves or surface waves-Surface waves"` without explanation)*. |

- **Seismic Shadow Zone:** Area of Earth's surface where seismographs cannot detect direct earthquake waves after they pass through Earth's interior:
  - **P-wave shadow zone:** **`103°–142°`** *(commonly rounded to **`105°–145°`**)* from the epicenter — caused by refraction at the mantle–outer core boundary `[ADDED]`.
  - **S-wave shadow zone:** Everywhere **beyond `~103°` / `105°`** from the epicenter — because S-waves cannot travel through the **liquid outer core** `[ADDED]`.

> [!TIP]
> **Quick Exam Recall — Seismic Waves & Shadow Zones:**
> **P** = **P**rimary, **P**ush-pull (Longitudinal), **P**asses through **everything** (solid, liquid, gas).
> **S** = **S**econdary, **S**hear (Transverse), **S**olid **S**trictly (**S**topped by liquid outer core → huge shadow zone >105°).
> **L** = **L**ast to arrive, **L**ethal (most destructive surface waves).

---

## 5. Volcanoes & Volcanic Activity

*(Deduplicated merge of PDF 1 pp. 2–3 and PDF 3 pp. 9–11.)*

- **Volcanism:** All phenomena connected with the movement of heated material from Earth's interior to or toward the surface.
- **Volcanic Eruption:** Pouring out of magma/molten rock through the ground surface; accompanied by **steam, fragments of rock, dust, and gaseous substances** ejected with great force through a pipe-like passage.
- **Vent vs. Crater:** `[CORRECTED]` *(PDF blurs the two: "opening of this pipe... known as the vent, which forms a crater")* — The **vent** is the **opening** itself; the **crater** is the **bowl-shaped depression** surrounding the vent.
- `[CORRECTED]` **Copy-Paste Artifact Removed:** Both source PDFs erroneously pasted two earthquake bullets (*focus* and *epicenter* definitions) directly inside the Volcanic section — relocated solely to [Section 4](#4-earthquakes--seismology) above.

### 5.1 Types of Volcanoes

Classified by **nature of eruption** and **surface form developed**:

| Volcano Type | Lava & Explosivity | Shape / Structure | Key Examples |
|---|---|---|---|
| **Shield Volcanoes** | **Basaltic** (fluid); **low explosivity** *(becomes explosive only if water enters the vent)* | **Largest** volcanoes on Earth; broad, gently sloping (not steep) shields built by effusive lava flows `[CORRECTED]` *(PDF erroneously states they "develop into a cinder cone"; cinder/scoria cones are a distinct smaller, steeper type, though minor spatter cones may form locally on vents)* | Hawaiian volcanoes (Mauna Loa, Kīlauea, Mauna Kea) |
| **Composite Volcanoes (Stratovolcanoes)** | **Cooler, more viscous** than basalt; **numerous explosive eruptions** | Tall, layered cones built from alternating lava flows, **pyroclastic material**, and **ash** accumulating near vent | **Mayon** (Philippines), **Mt. Fuji** (Japan), **Mt. Rainier** (Washington, USA) |
| **Caldera** | **Most explosive** volcanoes on Earth | **Collapse on themselves** during eruption instead of building a cone, leaving huge collapsed depressions | **Yellowstone** (USA), **Lake Toba** (Indonesia), **Crater Lake** (USA), **Krakatoa** (Indonesia) `[ADDED]` |
| **Flood Basalt Provinces** `[ADDED]` | Highly fluid basaltic magma | Vast flat lava plateaus from fissure eruptions over wide areas | **Deccan Traps** (India), Columbia River Plateau (USA) |
| **Mid-Ocean Ridge Volcanoes** `[ADDED]` | Basaltic, effusive | Underwater chains >65,000–70,000 km along divergent plate boundaries | Mid-Atlantic Ridge, East Pacific Rise |
| **Cinder (Scoria) Cones** `[ADDED]` | Gas-rich basaltic/andesitic cinders | Small, steep conical hills around a single vent | Parícutin (Mexico) |

### 5.2 Pacific Ring of Fire
- Major chain of **composite volcanoes** and active subduction belts encircling the Pacific Ocean rim.
- *(Map description from PDF 1 p. 3 / PDF 3 p. 10 — `PACIFIC RING OF FIRE`, scale bar `2000 km`):* Red dashed subduction curves wrap across **Indonesia** (Sumatra/Java into eastern arcs), north past the Philippines and **Japan**, across the Aleutians, down the west coasts of **North America** and **South America**, plus a branch looping east of **Australia** through New Zealand / Melanesia. *(Map also labels `China`.)*

---

## 6. Landforms & Mountains

*(Deduplicated merge of PDF 1 pp. 3–5 and PDF 3 pp. 11–12.)*

- **Three Major Landforms:** **Mountains**, **Plateaus**, and **Plains**. *(Source PDFs announce all three, then completely omit Plateaus & Plains — concise exam summaries are added in [Section 6.3](#63-plateaus--plains-overview-added).)*
- **Global Mountain Facts:**
  - Cover nearly **27%** of Earth's land surface.
  - Supply up to **80%** of the planet's fresh surface water *(UN/FAO typically cites **60%–80%**)* `[ADDED]`.
  - Formed via **faulting, folding, and volcanic activity**.

### 6.1 Four Types of Mountains (by Mode of Formation)

| Type | Formation Mechanism | Examples | Corrections / Nuances |
|---|---|---|---|
| **Fold Mountains** | Folding of rock strata by internal compressional motions; wave-like with numerous **peaks and lows** *(PDF 3 wording)* | **Himalayas**, **Urals**, **Alps**, **Rockies**, **Andes** | **Young fold:** Himalayas, Alps, Rockies, Andes · **Old fold:** Urals `[ADDED]` |
| **Block Mountains** | **Faulting** caused by **tensional OR compressional** stresses `[CORRECTED]` *(PDF oversimplifies: only "two plates move away")*; parallel faults raise **Horsts** (uplifted blocks) and drop **Grabens** (down-dropped blocks/rift valleys) `[ADDED]` | **Vindhya** & **Satpura** (India), **Vosges** (France), **Black Forest** (Germany) | `[CORRECTED]` **Rhine River** flows **BETWEEN** Vosges (west) and Black Forest (east) through the **Upper Rhine Graben**, **NOT** *"through the Black Forest"*! Also: Satpura spans GJ, MH, MP, CG; Vindhya spans GJ, MP, UP, BR *(PDF lists only MP; Vindhya's classification as a true block mountain is debated geologically though standard in Indian exams)*. |
| **Residual Mountains** | Formed by prolonged **weathering & differential erosion** | **Aravalli**, **Nilgiri**, **Parasnath**, **Rajmahal Hills** (India), **Sierra** (Spain) | `[CORRECTED]` *(PDF typo: `"Siera"` → **Sierra**, e.g., *Sierra Nevada* or *Sierra Morena*).* Rajmahal Hills are eroded basaltic/volcanic plateau remnants rather than pure fold remnants. |
| **Volcanic Mountains** | Accumulation of volcanic lava & ejecta | **Mt. Kilimanjaro** (Tanzania, Africa), **Mt. Fujiyama** (Japan) | Also called *mountains of accumulation*. |

### 6.2 Master Table: World Mountains & Countries
*(Preserves every row from PDF 1 p. 5 **plus all 4 extra rows** from PDF 3 p. 12 — typos corrected and duplicates noted.)*

| Mountain Range | Country / Region | Notes & Audit Corrections |
|---|---|---|
| **Atlas** | NW Africa (**Morocco, Algeria, Tunisia**) | Young fold mountains |
| **Andes** | **South America** | Longest continental mountain range *(continent, not single country)* |
| **Alps** | **Switzerland, France, Germany, Austria** *(+ Italy, Slovenia, Liechtenstein, Monaco)* `[ADDED]` | Young fold mountains *(listed **twice** in PDF 3 — once alone and once in `"Alps, Carpathian"`)* |
| **Carpathians** *(NEW in PDF 3)* | **Central & Eastern Europe** | Listed as `"Alps, Carpathian — Europe"` in PDF 3 |
| **Black Forest** | **Germany** | Block mountain east of the Upper Rhine Graben (opposite Vosges in France) |
| **Southern Alps** *(NEW in PDF 3)* | **New Zealand** | `[CORRECTED]` *(PDF typo: `"South alps"` → **Southern Alps**)* |
| **Great Dividing Range** | **Australia** | `[CORRECTED]` *(PDF typo: `"Great Dividing Rang"` → **Range**)* |
| **Pyrenees** | Boundary **between Spain and France** | `[CORRECTED]` *(PDF typo: `"bet/ in"` → **between**)* |
| **Cantabrian Mountains** *(NEW in PDF 3)* | **Spain** | `[CORRECTED]` *(PDF typo: `"Cantbrian"` → **Cantabrian**)* |
| **Ural Mountains** | **Russia** *(+ northern Kazakhstan)* `[ADDED]` | Separates **Asia from Europe** (old fold mountains) |
| **Scandinavian Mountains** *(NEW in PDF 3)* | **Europe** (**Norway, Sweden, Finland**) | Old eroded fold chain |
| **Appalachians** | **Eastern USA** *(+ eastern Canada)* `[ADDED]` | Old fold mountains |

### 6.3 Plateaus & Plains Overview `[ADDED]`
*(Both source PDFs introduce "Mountains, Plateaus, Plains" but omit Plateaus and Plains completely.)*

| Landform | Definition & Elevation | Major Types | Classic Exam Examples |
|---|---|---|---|
| **Plateaus ("Tablelands")** | Elevated flat-topped landforms rising sharply above surrounding terrain | **Intermontane** (between fold mountains), **Piedmont** (at mountain base), **Continental / Volcanic** (lava shields/fissures) | **Tibetan Plateau** (highest, *"Roof of the World"*), **Deccan Plateau** (volcanic), **Colorado Plateau**, **East African Plateau** |
| **Plains** | Broad, flat, gently undulating low-lying areas (typically < 200 m elevation); most densely populated & fertile | **Structural** (uplifted seafloor/flat strata), **Depositional** (alluvial, glacial, loess, coastal), **Erosional** (peneplains) | **Indo-Gangetic Plain** (alluvial), **Great Plains** (USA), **Mississippi Plain**, **North China Plain** (loess/alluvial) |

---

## Audit Log: Corrections, Updates & Additions

| Tag | Source PDF & Page | Original PDF Text / Gap | Corrected / Updated / Added Fact |
|---|---|---|---|
| `` `[CORRECTED]` `` | PDF 3, p. 1 | `Konrad`, `Repeti`, `core।`, `lehmann` | Corrected to **Conrad**, **Repetti**, **core** (removed stray Hindi `।`), **Lehmann**. |
| `` `[CORRECTED]` `` | PDF 3, p. 1 | Geothermal gradient `25–30°C per km` without depth limit | True only near the **surface / upper crust**; decreases sharply with depth (core is ~5,000–6,000°C, not >150,000°C). |
| `` `[CORRECTED]` `` | PDF 3, p. 2 | Crust volume `"Nearly 1%"` vs `"0.5 per cent"` (same page) | Standardized to **~0.5%–1%** of Earth's volume (~0.5% mass). |
| `` `[CORRECTED]` `` | PDF 3, p. 2 | Crust thickness `8–40 km`, `30 km`, and `35 km / 5 km` | Harmonized: **~5–8 km** oceanic, **~30–35 km** continental (overall ~8–40 km). |
| `` `[CORRECTED]` `` | PDF 3, p. 2 | `"SIAL is used to refer to Lithosphere"` | **SIAL** = upper continental crust; **SIMA** = lower/oceanic crust. Not synonymous with entire lithosphere (includes uppermost mantle). |
| `` `[CORRECTED]` `` | PDF 3, p. 2 | `"upper portion of the mantle is called asthenosphere"` | Ductile, mechanically weak zone **within** the upper mantle (~80–400 km), not the whole upper mantle. |
| `` `[CORRECTED]` `` | PDF 3, p. 2 | `"Mantle makes up 52% of total earth's mass"` | Actual Mantle mass is **~67%–68%** (Core **~32%**, Crust **~0.5%**). |
| `` `[CORRECTED]` `` | PDF 3, p. 2 | `"16 percent consists of the mantle and 83 per cent makes the core"` | **SWAPPED!** Actual volumes: **Mantle ~83%–84%**, **Core ~16%**, Crust ~0.5%–1%. |
| `` `[CORRECTED]` `` | PDF 3, p. 2 | Mantle density `"3.0 to 4.7"` (no unit) | Added unit `g/cm³` and noted lower mantle rises to **~5.5–5.6 g/cm³**. |
| `` `[CORRECTED]` `` | PDF 3, pp. 2–3 | Outer core `"or semi-liquid"`; center density `"more than 13"` | Outer core is genuinely **liquid/molten** metallic alloy; center density **~13.0–13.1 g/cm³** (unit added). |
| `` `[CORRECTED]` `` | PDF 3, p. 4 | `"Indo-Australian plate is moving under the Eurasian plate"` | Strictly the **Indian Plate** colliding with the **Eurasian Plate** (continental–continental collision). |
| `` `[CORRECTED]` `` | PDF 3, p. 4 | `"single mid-ocean ridge system... longest mountain range (10,000 miles)"` | Global mid-ocean ridge system is **~40,000–43,000 miles (~65,000–70,000 km)**. **10,000 miles** is only the **Mid-Atlantic Ridge**. |
| `` `[CORRECTED]` `` | PDF 3, p. 5 | `India-Australian`; San Andreas `"northward"` | Standard name **Indo-Australian**; San Andreas motion is strictly **northwestward (NW)**. |
| `` `[CORRECTED]` `` | PDF 3, p. 5 | `"Rocks are made up of two or more minerals"` | Some rocks are **monomineralic** (e.g., pure limestone, quartzite, rock salt, dunite). |
| `` `[CORRECTED]` `` | PDF 3, pp. 6–8 | `from when magma`, `halite potash`, `Marbal` | Corrected to **formed**, **halite, potash**, and **Marble**. |
| `` `[CORRECTED]` `` | PDF 3, p. 7 | **Geyserite** listed under organically formed sedimentary rocks | **Geyserite** (siliceous sinter) is **chemically precipitated**, not organic. Noted limestone overlap across all 3 groups. |
| `` `[CORRECTED]` `` | PDF 1 p. 1 / PDF 3 p. 8 | `"is expressed by the Richter scale, is a measure..."`; `"from,"`; `"These wave"` | Fixed grammar and stray punctuation/typos. |
| `` `[CORRECTED]` `` | PDF 1 p. 2 / PDF 3 pp. 9–10 | Focus & epicenter bullets pasted inside Volcanic section; vent vs. crater blurred | Removed copy-paste artifacts from Volcanic section; distinguished **vent** (opening) from **crater** (depression). |
| `` `[CORRECTED]` `` | PDF 1 p. 2 / PDF 3 p. 10 | Shield volcano `"develops into a cinder cone"` | Shield volcanoes build broad **basaltic shields** via effusive lava, *not* cinder cones. |
| `` `[CORRECTED]` `` | PDF 1 p. 4 / PDF 3 pp. 11–12 | Block mountains only `"move away"`; Rhine `"through Black Forest"` | Block mountains form from **tensional OR compressional faulting**. **Rhine flows *between* Vosges & Black Forest** (Upper Rhine Graben). Expanded Vindhya/Satpura states & Vindhya nuance. |
| `` `[CORRECTED]` `` | PDF 1 p. 4 / PDF 3 p. 12 | `Siera (Spain)`; Rajmahal pure residual | Corrected to **Sierra** (Spain); noted Rajmahal Hills are eroded basaltic plateau remnants. |
| `` `[CORRECTED]` `` | PDF 1 p. 5 / PDF 3 p. 12 | `bet/ in`, `Cantbrian`, `South alps`, `Great Dividing Rang`, duplicate `Alps` | Fixed all typos and noted duplicate Alps entry in PDF 3. |
| `` `[UPDATED]` `` | PDF 3, p. 3 | Core central temp `"about 5000°C"` | Modern estimates place center at **~5,000–6,000°C** (~5,400–5,700°C). |
| `` `[UPDATED]` `` | PDF 1 p. 1 / PDF 3 p. 8 | Richter scale as primary magnitude scale | Modern standard is **Moment Magnitude Scale (`Mw`)**; Richter (`ML`) saturates above ~M6.5–7.0. |
| `` `[ADDED]` `` | PDF 3, pp. 2–3 | Missing Core mass %, oceanic vs continental crust densities, 1967 founders | Added **Core ~32% mass**, **~2.7 vs ~3.0 g/cm³** crust densities, **McKenzie, Parker & Morgan (1967–68)**. |
| `` `[ADDED]` `` | PDF 1 p. 1 / PDF 3 p. 8 | Incomplete P/S/L wave definitions; missing shadow zone angles & Richter math | Added **P-waves travel in gas too**, **Love & Rayleigh** surface waves (slowest/most destructive), **P shadow zone `103°–142°` (`105°–145°`)**, **S >`103°/105°`**, **10× amp / ~31.6× energy**, and **Robert Mallet**. |
| `` `[ADDED]` `` | PDF 1 pp. 2–3 / PDF 3 pp. 9–11 | Missing volcano types & Caldera examples | Added **Flood Basalt Provinces**, **Mid-Ocean Ridge Volcanoes**, **Cinder Cones**, and Caldera examples (**Yellowstone, Lake Toba, Crater Lake, Krakatoa**). |
| `` `[ADDED]` `` | PDF 1 pp. 3–5 / PDF 3 pp. 11–12 | Missing Grabens, young vs old fold distinction, missing mountain countries, **missing Plateaus & Plains** | Added **Grabens**, **Young vs Old fold mountains**, complete country lists (**Alps, Appalachians, Urals**), UN/FAO 60%–80% water note, and full **Plateaus & Plains overview table**. |
