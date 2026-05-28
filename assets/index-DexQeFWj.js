(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){return`
    <aside class="sidebar">
      <div class="sidebar-title">
        POE2 Regex
      </div>

      <nav class="sidebar-nav">

        <button class="sidebar-item active">
          <div class="sidebar-icon"></div>
          <span>Торговец</span>
        </button>

      </nav>
    </aside>
  `}var t=[{id:`jewelry`,title:`Бижутерия`,options:[{id:`amulet`,label:`Амулеты`},{id:`ring`,label:`Кольца`},{id:`belt`,label:`Пояса`}]},{id:`one-hand`,title:`Одноручное оружие`,options:[{id:`wand`,label:`Жезлы`},{id:`mace1`,label:`Одноручные булавы`},{id:`scepter`,label:`Скипетры`},{id:`spear`,label:`Копья`}]},{id:`two-hand`,title:`Двуручное оружие`,options:[{id:`bow`,label:`Луки`},{id:`staff`,label:`Посохи`},{id:`mace2`,label:`Двуручные булавы`},{id:`warstaff`,label:`Боевые посохи`},{id:`crossbow`,label:`Самострелы`},{id:`talisman`,label:`Талисманы`}]},{id:`offhand`,title:`Для левой руки`,options:[{id:`quiver`,label:`Колчаны`},{id:`shield`,label:`Щиты`},{id:`buckler`,label:`Баклеры`},{id:`focus`,label:`Фокусы`}]},{id:`armor`,title:`Броня`,options:[{id:`gloves`,label:`Перчатки`},{id:`boots`,label:`Обувь`},{id:`body`,label:`Нательные доспехи`},{id:`helmet`,label:`Шлемы`}]}],n=[{id:`rarity`,title:`Редкость`,options:[{id:`normal`,label:`Обычный`},{id:`magic`,label:`Волшебный`},{id:`rare`,label:`Редкий`}]}],r=[{id:`attributes`,title:`Атрибуты`,options:[{id:`strength`,label:`Сила`},{id:`dexterity`,label:`Ловкость`},{id:`intelligence`,label:`Интеллект`}]}],i=[{id:`properties`,title:`Характеристики`,options:[{id:`quality`,label:`Качество`},{id:`sockets`,label:`Гнезда`}]}],a=[{id:`prefixes`,title:`Префиксы`,options:[{id:`move-speed`,label:`#% повышение скорости передвижения`},{id:`flat-phys`,label:`Добавляет от # до # физического урона`},{id:`phys-percent`,label:`#% увеличение физического урона`},{id:`life`,label:`# к максимуму здоровья`},{id:`mana`,label:`# к максимуму маны`}]}],o=[{id:`suffixes`,title:`Суффиксы`,options:[{id:`attack-speed`,label:`#% повышение скорости атаки`},{id:`cast-speed`,label:`#% повышение скорости сотворения чар`},{id:`gem-level`,label:`# к уровню всех камней умений`},{id:`intelligence`,label:`# к интеллекту`},{id:`strength`,label:`# к силе`},{id:`dexterity`,label:`# к ловкости`},{id:`fire-res`,label:`#% к сопротивлению огню`},{id:`cold-res`,label:`#% к сопротивлению холоду`},{id:`lightning-res`,label:`#% к сопротивлению молнии`},{id:`chaos-res`,label:`#% к сопротивлению хаосу`},{id:`rarity`,label:`#% повышение редкости найденных предметов`}]}];function s(e){return`
    <div class="options-group">

      <h2>${e.title}</h2>

      <div class="options-list">

        ${e.options.map(e=>`
              <label class="option-item">

                <input
                  type="checkbox"
                  data-option-id="${e.id}"
                  data-option-label="${e.label}"
                />

                <span>${e.label}</span>

              </label>
            `).join(``)}

      </div>

    </div>
  `}function c(){return`
    <section class="items-page">

      <div class="regex-panel">

        <div class="regex-header">

          <span>Regex</span>

          <span id="regex-length">
            0 / 250
          </span>

        </div>

        <textarea
          id="regex-output"
          readonly
        ></textarea>

      </div>

      <div class="items-grid">

        <div class="items-column">

          <div class="column-title">
            Предметы
          </div>

          ${t.map(s).join(``)}

        </div>

        <div class="items-column">

          <div class="column-title">
            Свойства
          </div>

          <div class="options-group">

            <h2>Уровень предмета</h2>

            <div class="range-inputs">

              <input
                type="number"
                placeholder="min"
                min="0"
                max="100"
              />

              <input
                type="number"
                placeholder="max"
                min="0"
                max="100"
              />

            </div>

          </div>

          <div class="options-group">

            <h2>Уровень персонажа</h2>

            <div class="range-inputs">

              <input
                type="number"
                placeholder="min"
                min="0"
                max="100"
              />

              <input
                type="number"
                placeholder="max"
                min="0"
                max="100"
              />

            </div>

          </div>

          ${n.map(s).join(``)}

          ${r.map(s).join(``)}

          ${i.map(s).join(``)}

        </div>

        <div class="items-column">

          <div class="column-title">
            Префиксы
          </div>

          ${a.map(s).join(``)}

        </div>

        <div class="items-column">

          <div class="column-title">
            Суффиксы
          </div>

          ${o.map(s).join(``)}

        </div>

      </div>

    </section>
  `}function l(){return`
    <div class="layout">
      ${e()}

      <main class="content">
        ${c()}
      </main>
    </div>
  `}var u={selectedOptions:new Set},d={повышение:``,увеличение:``,к:``,максимуму:``,скорости:`ск`,передвижения:`дв`,атаки:`ат`,сотворения:``,чар:`чар`,сопротивлению:`сопр`,огню:`ог`,холоду:`хол`,молнии:`мол`,хаосу:`ха`,физического:`физ`,урона:`ур`,здоровья:`здор`,маны:`мана`,силы:`сил`,ловкости:`ловк`,интеллекта:`инт`,редкости:`редк`};function f(e){let t=e.toLowerCase();t=t.replace(/[#%+]/g,``),t=t.replace(/[()]/g,``),t=t.replace(/\s+/g,` `);let n=t.split(` `),r=[];for(let e of n){let t=e.trim();if(t){if(d[t]!==void 0){let e=d[t];e&&r.push(e);continue}if(t.length<=4){r.push(t);continue}r.push(t.slice(0,4))}}return r.join(`.*`)}function p(e){return e.length?`(${e.map(f).join(`|`)})`:``}function m(){let e=document.querySelectorAll(`input[type="checkbox"]`),t=document.querySelector(`#regex-output`),n=document.querySelector(`#regex-length`);e.forEach(e=>{e.addEventListener(`change`,()=>{let r=e.dataset.optionLabel||``;e.checked?u.selectedOptions.add(r):u.selectedOptions.delete(r);let i=p(Array.from(u.selectedOptions));t&&(t.value=i),n&&(n.textContent=`Длина: ${i.length} / 250`,i.length>250?n.style.color=`#ff5f5f`:n.style.color=`#888`)})})}var h=document.querySelector(`#app`);h&&(h.innerHTML=l(),m());