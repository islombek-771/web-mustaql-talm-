/* TravelUZ — jQuery 3.7.1 bilan ishlaydigan interaktiv sayt */
"use strict";

const destinations = [
  {id:"samarqand",name:"Samarqand",region:"Samarqand viloyati",category:"history",tag:"Tarixiy meros",rating:"4.9",days:"2–3 kun",best:"Aprel–iyun",seasons:["spring","summer","autumn"],description:"Registon maydoni, Shohi Zinda majmuasi va Go‘ri Amir maqbarasi bilan mashhur qadimiy shahar. Samarqand Ipak yo‘lining eng muhim madaniy chorrahalaridan biri bo‘lgan.",short:"Moviy gumbazlar va Buyuk Ipak yo‘li tarixi.",image:"assets/images/samarqand.jpg",alt:"Samarqanddagi Registon maydoni"},
  {id:"buxoro",name:"Buxoro",region:"Buxoro viloyati",category:"history",tag:"Tarixiy shahar",rating:"4.9",days:"2–3 kun",best:"Mart–may",seasons:["spring","autumn","winter"],description:"Poi Kalon majmuasi, Ark qal’asi va qadimiy savdo gumbazlari saqlangan tarixiy markaz. Eski shahar ko‘chalari piyoda sayr qilish uchun ayniqsa qulay.",short:"Qadim ko‘chalar va betakror me’morchilik.",image:"assets/images/buxoro.jpg",alt:"Buxorodagi Kalon minorasi"},
  {id:"xiva",name:"Xiva",region:"Xorazm viloyati",category:"culture",tag:"Ochiq osmon muzeyi",rating:"4.8",days:"2 kun",best:"Aprel–may",seasons:["spring","autumn"],description:"Ichan qal’a devorlari ichida tarix, hunarmandchilik va sharqona me’morchilik uyg‘unlashadi. Minora va madrasalar bir-biriga yaqin joylashgan.",short:"Ichan qal’a va sharqona muhit.",image:"assets/images/xiva.jpg",alt:"Xivadagi Ichan qal’a panoramasi"},
  {id:"chorvoq",name:"Chorvoq",region:"Toshkent viloyati",category:"nature",tag:"Tog‘ va ko‘l",rating:"4.8",days:"1–2 kun",best:"May–sentabr",seasons:["spring","summer","autumn"],description:"Moviy suv ombori, tog‘ manzaralari va toza havo bilan mashhur dam olish maskani. Sayr, piknik va manzarali avtomobil yo‘nalishlari uchun mos.",short:"Tog‘lar bag‘rida sokin dam olish.",image:"assets/images/chorvoq.jpg",alt:"Chorvoq suv ombori va tog‘lar"},
  {id:"shahrisabz",name:"Shahrisabz",region:"Qashqadaryo viloyati",category:"history",tag:"Amir Temur merosi",rating:"4.7",days:"1 kun",best:"Mart–may",seasons:["spring","autumn"],description:"Amir Temur vatani. Oqsaroy xarobalari va Dorut Tilovat majmuasi shaharning tarixiy qiyofasini belgilaydi.",short:"Oqsaroy va qadimiy obidalar.",image:"assets/images/shahrisabz.jpg",alt:"Shahrisabzdagi Oqsaroy xarobalari"},
  {id:"fargona",name:"Farg‘ona vodiysi",region:"Farg‘ona vodiysi",category:"culture",tag:"Hunarmandchilik",rating:"4.7",days:"2–3 kun",best:"Aprel–oktabr",seasons:["spring","summer","autumn"],description:"Rishton kulolchilik an’analari, Marg‘ilon atlaslari va vodiy mehmondo‘stligi bilan tanishing. Ustaxonalarga tashrif sayohatning eng qiziqarli qismidir.",short:"Rishton sopoli va milliy an’analar.",image:"assets/images/fargona.jpg",alt:"Rishton kulolchilik namunasi"},
  {id:"toshkent",name:"Toshkent",region:"Toshkent shahri",category:"city",tag:"Zamonaviy shahar",rating:"4.8",days:"2 kun",best:"Yil davomida",seasons:["spring","summer","autumn","winter"],description:"Tarixiy obidalar, zamonaviy xiyobonlar, muzeylar va milliy taomlar jamlangan poytaxt. Metro bekatlari ham alohida me’moriy tajriba beradi.",short:"Zamonaviy hayot va tarix uyg‘unligi.",image:"assets/images/toshkent.jpg",alt:"Toshkent shahrining tungi manzarasi"},
  {id:"moynaq",name:"Mo‘ynoq",region:"Qoraqalpog‘iston",category:"nature",tag:"Noyob manzara",rating:"4.6",days:"1–2 kun",best:"Aprel–oktabr",seasons:["spring","summer","autumn"],description:"Orol dengizi tarixini eslatuvchi kemalar qabristoni, Mo‘ynoq muzeyi va Ustyurtning keskin sahro manzaralari bu yo‘nalishni noyob qiladi.",short:"Orolbo‘yi tarixi va sahro manzaralari.",image:"assets/images/moynaq.jpg",alt:"Mo‘ynoqdagi kemalar qabristonida zanglagan kema"}
];

const experiences = [
  {image:"assets/images/editorial-khiva.jpg",alt:"Xivaning qadimiy panoramasi",caption:"Buyuk Ipak yo‘li izidan",title:"Vaqt to‘xtab qolgandek tuyuladigan <em>manzillar.</em>",text:"Xivaning qadim ko‘chalari, moviy minoralari va paxsa devorlari orasida Ipak yo‘li davrining tirik ruhini his qiling.",filter:"history",button:"Tarixiy yo‘nalishlar"},
  {image:"assets/images/chorvoq.jpg",alt:"Chorvoq suv ombori va tog‘lar",caption:"Tog‘lar bag‘ridagi sokinlik",title:"Tabiat bilan yolg‘iz qoladigan <em>lahzalar.</em>",text:"Chorvoqning moviy suvi va Ugom–Chotqol tog‘lari shahardan bir necha soat uzoqlikda butunlay boshqa ritmni taqdim etadi.",filter:"nature",button:"Tabiat yo‘nalishlari"},
  {image:"assets/images/fargona.jpg",alt:"Rishton kulolchilik san’ati",caption:"Ustalar qo‘lida yashayotgan an’ana",title:"Asrlar davomida sayqallangan <em>mahorat.</em>",text:"Rishton sopoli va Marg‘ilon matolari orqali Farg‘ona vodiysining rang-barang madaniyatini yaqindan his eting.",filter:"culture",button:"Madaniy yo‘nalishlar"}
];

$(function () {
  const $grid = $("#destinationGrid");
  const $search = $("#searchInput");
  const $suggestions = $("#searchSuggestions");
  let activeFilter = "all";
  let favoritesOnly = false;
  let currentDetail = null;
  let experienceIndex = 0;
  let toastTimer;
  let lastFocus = null;
  let favorites = loadFavorites();

  function loadFavorites() {
    try { return new Set(JSON.parse(localStorage.getItem("traveluz_favorites") || "[]")); }
    catch (_) { return new Set(); }
  }

  function saveFavorites() {
    localStorage.setItem("traveluz_favorites", JSON.stringify([...favorites]));
    $("#favCount").text(favorites.size);
  }

  function normalize(value) {
    return String(value).toLocaleLowerCase("uz").replace(/[ʻ’‘`]/g, "'");
  }

  function visibleDestinations() {
    const query = normalize($search.val().trim());
    return destinations.filter((item) => {
      const matchesFilter = activeFilter === "all" || item.category === activeFilter;
      const matchesFavorite = !favoritesOnly || favorites.has(item.id);
      const haystack = normalize(`${item.name} ${item.region} ${item.tag} ${item.description}`);
      return matchesFilter && matchesFavorite && haystack.includes(query);
    });
  }

  function cardTemplate(item) {
    const saved = favorites.has(item.id);
    return `
      <article class="destination-card" data-card-id="${item.id}">
        <div class="card-image-wrap">
          <img class="card-image" src="${item.image}" alt="${item.alt}" loading="lazy">
          <span class="card-tag">${item.tag}</span>
          <button class="favorite-btn ${saved ? "saved" : ""}" type="button" data-favorite="${item.id}" aria-label="${saved ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo‘shish"}">${saved ? "♥" : "♡"}</button>
        </div>
        <div class="card-body">
          <div class="card-location">⌖ ${item.region}</div>
          <div class="card-title-row"><span class="card-title">${item.name}</span><span class="card-rating">★ ${item.rating}</span></div>
          <p class="card-desc">${item.short}</p>
          <div class="card-footer"><span>${item.days}</span><button class="card-more" type="button" data-detail="${item.id}">Batafsil</button></div>
        </div>
      </article>`;
  }

  function renderDestinations(animate = true) {
    const list = visibleDestinations();
    const label = favoritesOnly ? `${list.length} ta sevimli manzil` : `${list.length} ta manzil`;
    $("#resultCount").text(label);
    $("#emptyState").prop("hidden", list.length !== 0);
    const render = () => {
      $grid.html(list.map(cardTemplate).join(""));
      $grid.find("img").on("error", function () { $(this).attr("src", "assets/images/hero-registan.jpg"); });
    };
    if (animate && $grid.children().length) $grid.stop(true).fadeTo(130, 0, () => { render(); $grid.fadeTo(220, 1); });
    else render();
  }

  function selectFilter(filter) {
    activeFilter = filter;
    favoritesOnly = false;
    $(".filter-chip").removeClass("active").filter(`[data-filter="${filter}"]`).addClass("active");
    renderDestinations();
  }

  function resetListing() {
    activeFilter = "all";
    favoritesOnly = false;
    $search.val("");
    $(".filter-chip").removeClass("active").filter('[data-filter="all"]').addClass("active");
    $suggestions.prop("hidden", true).empty();
    renderDestinations();
  }

  function showToast(message) {
    const $toast = $("#toast");
    clearTimeout(toastTimer);
    $toast.text(message).addClass("show");
    toastTimer = setTimeout(() => $toast.removeClass("show"), 2400);
  }

  function scrollToSection(selector) {
    const $target = $(selector);
    if (!$target.length) return;
    $("html, body").stop().animate({scrollTop: $target.offset().top - 76}, 620);
  }

  function updateSuggestions() {
    const query = normalize($search.val().trim());
    if (!query) { $suggestions.prop("hidden", true).empty(); return; }
    const matches = destinations.filter((item) => normalize(`${item.name} ${item.region} ${item.tag}`).includes(query)).slice(0, 4);
    if (!matches.length) { $suggestions.prop("hidden", true).empty(); return; }
    $suggestions.html(matches.map((item) => `<button class="suggestion" type="button" data-suggestion="${item.id}"><img src="${item.image}" alt=""><span><b>${item.name}</b><small>${item.region} · ${item.tag}</small></span></button>`).join("")).prop("hidden", false);
  }

  function openDetail(id) {
    const item = destinations.find((destination) => destination.id === id);
    if (!item) return;
    currentDetail = item;
    lastFocus = document.activeElement;
    $("#detailImage").attr({src:item.image,alt:item.alt});
    $("#detailCategory").text(`${item.tag} · ${item.region}`);
    $("#detailTitle").text(item.name);
    $("#detailDescription").text(item.description);
    $("#detailFacts").html(`<span><b>Reyting</b>★ ${item.rating}</span><span><b>Tavsiya etiladi</b>${item.days}</span><span><b>Eng yaxshi vaqt</b>${item.best}</span><span><b>Yo‘nalish</b>O‘zbekiston</span>`);
    updateDetailFavorite();
    $("body").addClass("modal-open");
    $("#detailBackdrop").prop("hidden", false).hide().fadeIn(180);
    setTimeout(() => $("#detailClose").trigger("focus"), 50);
  }

  function closeDetail() {
    $("#detailBackdrop").stop(true).fadeOut(160, function () { $(this).prop("hidden", true).removeAttr("style"); });
    $("body").removeClass("modal-open");
    if (lastFocus) $(lastFocus).trigger("focus");
  }

  function updateDetailFavorite() {
    if (!currentDetail) return;
    const saved = favorites.has(currentDetail.id);
    $("#detailFavorite").text(saved ? "♥ Sevimlilardan olib tashlash" : "♡ Sevimlilarga qo‘shish");
  }

  $("#filterRow").on("click", "[data-filter]", function () { selectFilter($(this).data("filter")); });
  $("#showAll, #resetSearch").on("click", resetListing);

  $search.on("input", function () { favoritesOnly = false; updateSuggestions(); renderDestinations(false); });
  $search.on("keydown", function (event) { if (event.key === "Enter") { event.preventDefault(); $suggestions.prop("hidden", true); scrollToSection("#destinations"); } });
  $("#searchButton").on("click", function () { $suggestions.prop("hidden", true); renderDestinations(); scrollToSection("#destinations"); });
  $suggestions.on("click", "[data-suggestion]", function () { const item = destinations.find((x) => x.id === $(this).data("suggestion")); $search.val(item.name); $suggestions.prop("hidden", true); renderDestinations(); scrollToSection("#destinations"); });
  $(document).on("click", function (event) { if (!$(event.target).closest(".search-box").length) $suggestions.prop("hidden", true); });

  $grid.on("click", "[data-favorite]", function () {
    const id = $(this).data("favorite");
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    saveFavorites(); renderDestinations(false);
    showToast(favorites.has(id) ? "Sevimlilarga qo‘shildi" : "Sevimlilardan olib tashlandi");
  });
  $grid.on("click", "[data-detail]", function () { openDetail($(this).data("detail")); });

  $("#favoritesNav").on("click", function () {
    if (!favorites.size) { showToast("Hozircha sevimli manzillar yo‘q"); return; }
    favoritesOnly = true; activeFilter = "all"; $search.val("");
    $(".filter-chip").removeClass("active").filter('[data-filter="all"]').addClass("active");
    renderDestinations(); scrollToSection("#destinations");
  });

  $("#detailClose").on("click", closeDetail);
  $("#detailBackdrop").on("click", function (event) { if (event.target === this) closeDetail(); });
  $("#detailFavorite").on("click", function () {
    if (!currentDetail) return;
    favorites.has(currentDetail.id) ? favorites.delete(currentDetail.id) : favorites.add(currentDetail.id);
    saveFavorites(); updateDetailFavorite(); renderDestinations(false); showToast("Sevimlilar yangilandi");
  });

  $("#plannerForm").on("submit", function (event) {
    event.preventDefault();
    const interest = $("#interestSelect").val();
    const duration = Number($("#durationSelect").val());
    const season = $("#seasonSelect").val();
    const limit = duration <= 2 ? 2 : duration <= 4 ? 3 : 4;
    const ranked = [...destinations].sort((a, b) => {
      const scoreA = (a.category === interest ? 3 : 0) + (a.seasons.includes(season) ? 2 : 0);
      const scoreB = (b.category === interest ? 3 : 0) + (b.seasons.includes(season) ? 2 : 0);
      return scoreB - scoreA;
    }).slice(0, limit);
    const seasonNames = {spring:"bahorgi",summer:"yozgi",autumn:"kuzgi",winter:"qishki"};
    const $result = $("#plannerResult");
    $result.html(`<h3>${duration} kunlik ${seasonNames[season]} safar</h3><p>Tanlovingizga eng mos ${ranked.length} ta manzil:</p><div class="route-list">${ranked.map((item, index) => `<button class="route-item" type="button" data-route="${item.id}"><span>${index + 1}</span>${item.name}</button>`).join("")}</div>`).prop("hidden", false).hide().slideDown(280);
    showToast("Shaxsiy yo‘nalishingiz tayyor");
  });
  $("#plannerResult").on("click", "[data-route]", function () { openDetail($(this).data("route")); });

  function setExperience(index) {
    experienceIndex = (index + experiences.length) % experiences.length;
    const item = experiences[experienceIndex];
    const $image = $("#editorialImage");
    $image.stop(true).fadeOut(180, function () { $(this).attr({src:item.image,alt:item.alt}).fadeIn(260); });
    $("#editorialIndex").text(`0${experienceIndex + 1} / 0${experiences.length}`);
    $("#editorialCaption").text(item.caption);
    $("#experienceTitle").html(item.title);
    $("#experienceText").text(item.text);
    $("#experienceLink").text(item.button).data("experience-filter", item.filter);
    $("#sliderProgress").css("transform", `translateX(${experienceIndex * 100}%)`);
  }
  $("#experiencePrev").on("click", () => setExperience(experienceIndex - 1));
  $("#experienceNext").on("click", () => setExperience(experienceIndex + 1));
  $("#experienceLink").on("click", function (event) { event.preventDefault(); selectFilter($(this).data("experience-filter") || "history"); scrollToSection("#destinations"); });

  $("a[href^='#']").on("click", function (event) {
    const href = $(this).attr("href");
    if (href.length > 1 && $(href).length) {
      event.preventDefault();
      scrollToSection(href);
      if (window.innerWidth <= 820) $("#mainNav").slideUp(150);
      $("#menuToggle").attr("aria-expanded", "false");
    }
  });
  $("#menuToggle").on("click", function () { const open = $(this).attr("aria-expanded") === "true"; $(this).attr("aria-expanded", String(!open)); $("#mainNav").stop(true).slideToggle(180); });

  function updateScrollState() {
    const top = $(window).scrollTop();
    $("#siteHeader").toggleClass("scrolled", top > 20);
    $("#backToTop").toggleClass("show", top > 520);
    let current = "home";
    $("main section[id]").each(function () { if ($(this).offset().top - 150 <= top) current = this.id; });
    $(".main-nav a").removeClass("active").filter(`[href="#${current}"]`).addClass("active");
  }
  $(window).on("scroll", updateScrollState).on("resize", function () { if (window.innerWidth > 820) $("#mainNav").removeAttr("style"); });
  $("#backToTop").on("click", () => $("html, body").animate({scrollTop:0}, 600));
  $(document).on("keydown", function (event) { if (event.key === "Escape") { closeDetail(); $suggestions.prop("hidden", true); } });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $(entry.target).find(".counter").each(function () {
          const $counter = $(this); const target = Number($counter.data("target"));
          $({value:0}).animate({value:target},{duration:900,easing:"swing",step(value){$counter.text(Math.ceil(value) + "+");},complete(){$counter.text(target + "+");}});
        });
        obs.unobserve(entry.target);
      });
    }, {threshold:.35});
    observer.observe(document.querySelector(".hero-stats"));
  } else $(".counter").each(function () { $(this).text($(this).data("target") + "+"); });

  saveFavorites();
  renderDestinations(false);
  setExperience(0);
  updateScrollState();
});
