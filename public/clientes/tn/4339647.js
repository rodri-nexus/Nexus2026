/* Nevux · diseño a medida para Kontainer Shop (kontainershop.com.ar)
   Concepto: "La paz del orden" — plano de la casa, medidor de espacios con las medidas reales
   de cada organizador, etiquetas tipo rotuladora y paleta lino / roble / grafito.
*/
(function () {
  if (window.__nvxKontainer) return;
  window.__nvxKontainer = true;

  var M = 'https://nevux.ar/clientes/kontainer/';
  var CDN = 'https://acdn-us.mitiendanube.com/stores/004/339/647/products/';
  var IG = 'https://www.instagram.com/kontainershop/';
  var MAPA = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Agustín M. García 8852, Riviera Park, Nordelta');
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';
  // [ruta, nombre, imagen, [[largo, ancho, alto], ...]] — medidas tomadas de cada descripción de la tienda
  var MED = [["organizador-de-acrilico-4-cajones-anteojos-makeup-bijouterie-1fk4d","Organizador de acrílico 4 cajones anteojos, makeup, bijouterie","whatsapp-image-2026-12-16-at-2-07-25-pm-2-6d9870c08b07a38e3e17974462973890-480-0.webp",[[17.5,7.5,23.0]]],["organizador-de-tela-gris-4-div-j4ret","Organizador de tela gris 4 div","whatsapp-image-2026-12-14-at-12-15-08-pm-8c39044a6c500d911d17972613654817-480-0.webp",[[26.0,17.0,7.0]]],["organizador-cuadrado-de-acrilico-1etxw","Organizador cuadrado de acrílico","whatsapp-image-2026-12-12-at-1-13-58-pm-479cf17e47e9d890d817970924052200-480-0.webp",[[11.4,11.4,5.08]]],["alhajero-de-terciopelo-con-visor-grande-18zj6","Alhajero de terciopelo con visor grande","whatsapp-image-2026-12-11-at-5-58-08-pm-2f78f292dcff9cef9117970836035167-480-0.webp",[[28.0,20.0,5.5]]],["combo-caja-force-70-lts-x-2-con-ruedas-1dbww","Combo caja Force 70 lts x 2 con ruedas","whatsapp-image-2026-11-25-at-4-47-48-pm-975384281eb2fc043117956360926052-480-0.webp",[[60.0,44.0,37.0]]],["combo-x-3-hermetico-de-acrilico-con-trabas-6y23a","Combo x 3 hermético de acrílico con trabas","whatsapp-image-2026-10-30-at-5-45-09-pm-e91d664b2a539acddd17956356445628-480-0.webp",[[16.0,12.0,7.0],[21.0,15.0,9.5],[25.5,20.0,12.0]]],["cesto-calado-con-tapa-bisagra-75oxi","Cesto calado con tapa bisagra","whatsapp-image-2026-11-11-at-10-15-56-am-30404c473d401a1c5217944037159880-480-0.webp",[[43.0,42.0,45.0]]],["cesto-calado-con-tapa-1k1t1","Cesto calado con tapa","whatsapp-image-2026-11-11-at-10-15-55-am-2-18dbb4c544901fc5cb17944031379889-480-0.webp",[[45.0,42.5,63.0]]],["combo-caja-translucida-x-4-tk58c","Combo caja translucida x 4","whatsapp-image-2026-11-19-at-6-31-51-am-41b3681e4e4ad836f017984791160777-480-0.webp",[[28.0,18.0,8.5],[31.0,19.5,10.0],[34.5,22.5,10.5]]],["contenedor-hermetico-con-trabas-sh1g8","Contenedor hermético con trabas","whatsapp-image-2026-11-03-at-12-46-48-pm-9002c1f46c7dc61b0017937208536715-480-0.webp",[[25.0,18.0,9.0],[25.0,18.0,15.0]]],["bajo-cama-transparente-con-ruedas-30-lts-cekx5","Bajo cama transparente con ruedas 30 lts","whatsapp-image-2026-10-31-at-10-17-05-am-2-87f2b19bdd823c41ab17934567713202-480-0.webp",[[63.0,40.0,18.0]]],["caja-industrial-transparente-reforzada-con-ruedas-40-lts-1wb4p","Caja industrial transparente reforzada con ruedas 40 lts","whatsapp-image-2026-10-31-at-10-17-05-am-1-8cdc1ae80edd59db3817934564112477-480-0.webp",[[63.0,40.0,25.0]]],["contenedor-hermetico-de-acrilico-lineas-rectangular-7ppkl","Contenedor hermetico de acrilico lineas rectangular","whatsapp-image-2026-10-31-at-10-17-06-am-6-091a1a9574e4889cab17934552617152-480-0.webp",[[15.0,10.5,6.5],[20.5,13.5,8.0],[24.0,16.5,8.5]]],["contenedor-hermetico-rectangular-de-acrilico-con-trabas-168pb","Contenedor hermético rectangular de acrílico con trabas","whatsapp-image-2026-10-30-at-6-01-57-pm-6fad9e5edc2ec5fde917933942023015-480-0.webp",[[16.0,12.0,7.0],[21.0,15.0,9.5],[25.5,20.0,12.0]]],["contenedor-hermetico-rectangular-de-acrilico-con-trabas-ptggv","Contenedor hermético rectangular alto de acrílico con trabas","whatsapp-image-2026-10-30-at-5-27-45-pm-66ea6cd091e4865c0c17933921249880-480-0.jpg",[[23.0,15.0,12.0],[28.0,19.5,14.0],[33.0,23.5,16.5]]],["combo-minimal-x-2-medium-1sz53","Combo caja minimal x 2 medium","whatsapp-image-2026-11-18-at-6-20-01-pm-e213fe0b841ca528f217984792572853-480-0.webp",[[36.0,26.0,8.0]]],["cajon-con-trabas-reforzado-1a9yi","Cajón con trabas reforzado","whatsapp-image-2026-10-28-at-5-07-12-pm-734750e128e477990d17932180633937-480-0.webp",[[33.0,26.0,16.0]]],["cajon-con-rueda-y-trabas-reforzado-13e7p","Cajón con rueda y trabas reforzado","whatsapp-image-2026-10-28-at-4-57-58-pm-130342e18ce267bead17932175363023-480-0.webp",[[44.0,31.0,21.0],[50.0,35.0,36.0]]],["combo-minimal-x3-large-sin-tapa-1yx95","Combo cesto minimal x3 large sin tapa","whatsapp-image-2026-10-28-at-3-10-47-pm-5c5b48ff0ac5d2c52d17932164163469-480-0.webp",[[36.0,26.0,16.0]]],["organizador-de-madera-forrado-en-lino-gris-17mup","Organizador de madera rectangular forrado en lino gris","whatsapp-image-2026-10-28-at-11-50-12-am-5c9893ede9e8cb64dd17931990622832-480-0.webp",[[26.0,18.0,10.5],[30.5,23.0,15.5],[40.0,31.0,20.0]]],["tipo-lino-con-7-divisiones-z5857","Tipo lino con 7 divisiones","whatsapp-image-2026-10-27-at-5-28-34-pm-3-deb326833ce924fc7d17931332685504-480-0.webp",[[44.0,34.0,11.0]]],["tipo-lino-sin-visor-7jcnf","Tipo lino sin visor","whatsapp-image-2026-10-27-at-5-28-34-pm-1-07fc1339261105136d17931332273076-480-0.webp",[[26.0,35.0,16.0]]],["cesto-de-tela-con-marco-de-bamboo-1f4yg","Cesto de tela con marco de bamboo","whatsapp-image-2026-10-27-at-5-28-36-pm-1f97839e64835e8b2d17931331166525-480-0.webp",[[38.0,26.0,20.0]]],["caja-de-madera-forrada-en-bamboo-1vfuc","Caja de madera forrada en bamboo","whatsapp-image-2026-10-27-at-5-28-37-pm-e51ce173974a2fa50217931330612467-480-0.webp",[[24.0,14.5,7.5],[29.0,18.5,10.0],[34.0,24.0,11.5]]],["combo-minimal-x3-xl-g9t7h","Combo caja minimal x3 XL","whatsapp-image-2026-10-22-at-10-08-36-am-2-cd87cd8a4516c153bf17926746641377-480-0.webp",[[37.0,26.0,24.0]]],["combo-minimal-x3-large-14aiq","Combo caja minimal x3 large","whatsapp-image-2026-10-22-at-10-08-35-am-1-689b0744f6a099a55017926747412072-480-0.webp",[[36.0,26.0,16.0]]],["combo-minimal-x3-small-alta-1d00m","Combo caja minimal x3 small alta","whatsapp-image-2026-10-22-at-10-08-35-am-e705c1817ca56c60de17926748135927-480-0.webp",[[26.0,18.0,16.0]]],["combo-heladera-4-organizadores-huevera-dti2t","Combo heladera acrilico 4 organizadores + huevera","whatsapp-image-2026-10-06-at-12-08-10-pm-1-315ead9d63ade41d9317912993638025-480-0.webp",[[30.0,10.0,10.0],[30.0,15.0,10.0]]],["contenedor-hermetico-plastico-con-tapa-vertedora-4u4jz","Contenedor hermético plástico con tapa vertedora","whatsapp-image-2026-09-19-at-10-01-00-am-2-bca0f5d22f0e335b9e17898236398826-480-0.webp",[[20.0,9.5,22.0]]],["organizador-simil-madera-con-agarre-192hm","Organizador de madera con agarre","whatsapp-image-2026-09-14-at-11-45-11-am-0f0d06567c52a1df1417893971950176-480-0.webp",[[23.0,23.0,10.5],[30.5,30.5,15.0],[31.0,31.0,15.0]]],["organizador-acrilico-4-div-1el2m","Organizador acrílico 4 div","whatsapp-image-2026-09-11-at-4-13-46-pm-1-a3e437aaaa2307e33317891540760833-480-0.webp",[[14.0,8.0,5.5]]],["organizador-oval-acrilico-8-div-1k8p8","Organizador oval acrílico 8 div","whatsapp-image-2026-09-11-at-4-02-58-pm-27a0db16e5b44fee8e17891534198579-480-0.webp",[[17.5,6.5,6.5]]],["organizador-acrilico-3-div-con-tapa-zu48g","Organizador acrílico 3 div con tapa","whatsapp-image-2026-09-11-at-4-27-19-pm-72d788d3367d98dc7017891548914160-480-0.webp",[[23.0,10.0,7.0]]],["alhajero-sin-tapa-1726h","Alhajero sin tapa","whatsapp-image-2026-09-12-at-12-21-22-pm-2-f78fd192d85c10090917892265578595-480-0.webp",[[30.0,20.5,3.5]]],["organizador-apilable-plastico-cuadrado-1urhl","Organizador apilable plástico cuadrado","whatsapp-image-2026-09-12-at-10-47-00-am-dedce69e1066d8be0c17892209190173-480-0.webp",[[13.5,13.5,7.0],[20.0,20.0,7.0]]],["organizador-apilable-plastico-rectangular-l4q0h","Organizador apilable plástico rectangular","whatsapp-image-2026-09-12-at-10-56-14-am-cf1f3bd7f30629e5c217892215894981-480-0.webp",[[13.5,6.5,7.0],[20.0,6.5,7.0],[20.0,13.5,7.0]]],["combo-x-2-organizadores-l-145bi","Combo x 2 organizadores multiuso L","whatsapp-image-2026-09-12-at-11-38-49-am-a7364ae66403b1b2de17892239744846-480-0.webp",[[26.5,18.5,4.5]]],["organizador-de-cajones-acrilico-roh75","Organizador de cajones acrílico","whatsapp-image-2026-08-29-at-9-00-30-am-2-7a7a077b8457bd2b5917880091288676-480-0.webp",[[37.5,30.0,5.6]]],["organizador-de-escritorio-1heml","Organizador de escritorio","whatsapp-image-2026-08-27-at-11-56-22-am-5b39a0b10f1c14d74017878426198016-480-0.webp",[[19.0,12.5,10.5]]],["combo-rattan-medium-x-3-cajas-gmkjr","Combo Rattan medium x 3 cajas","whatsapp-image-2026-08-07-at-11-05-43-am-097c8644a1d7db4ca617861115978528-480-0.webp",[[36.0,26.0,18.5]]],["combo-rattan-xl-x-3-cajas-gvtoh","Combo Rattan XL x 3 Cajas","whatsapp-image-2026-08-07-at-11-11-37-am-5fbbf88dd0bc9e519217861119706608-480-0.webp",[[47.0,37.0,20.0]]],["combo-canasto-multiuso-x-4-1ktz6","Combo canasto multiuso x 4","whatsapp-image-2026-12-05-at-7-12-27-pm-ae63b2f76b53c9f1ec17984789591103-480-0.webp",[[39.0,27.0,18.0]]],["combo-force-70-lts-50-lts-1kb96","Combo force 70 lts + 50 lts","whatsapp-image-2026-07-28-at-10-27-28-am-62518669be0b750b6017852453947650-480-0.webp",[[60.0,44.0,37.0],[53.0,38.0,32.0]]],["combo-acrilico-para-heladera-con-huevera-x5-2j6ah","Combo acrílico para heladera con huevera x5","whatsapp-image-2026-07-21-at-8-25-08-am-6d84881368356bdff517846371427662-480-0.webp",[[29.0,18.5,9.0]]],["combo-canasto-con-tramas-x-6-m6my2","Combo canasto con tramas x 6","whatsapp-image-2026-07-08-at-8-27-11-am-fde5ac6e07930bc6aa17835113506666-480-0.webp",[[33.0,28.0,21.0]]],["combo-new-deco-x-8-canastas-1m6u4","Combo New Deco x 8 canastas","whatsapp-image-2026-12-05-at-7-38-15-pm-06fe88f91ea2cb1bef17984786121068-480-0.webp",[[20.0,15.0,13.0],[27.0,20.0,17.0]]],["canasto-new-deco-z1sz5","Canasto new deco","whatsapp-image-2026-06-10-at-4-28-24-pm-4-45dfc0e292e5649b7017811198734495-480-0.webp",[[20.0,15.0,13.0],[27.0,20.0,17.0]]],["canasto-tramado-sin-tapa-1mnv2","Canasto con tramas sin tapa Mediano","whatsapp-image-2026-06-11-at-5-07-47-pm-2-69233faca3763d050d17812086639483-480-0.webp",[[33.0,28.0,21.0]]],["contenedor-rectangular-plastico-con-tapa-color-6accd","Contenedor rectangular plástico con tapa color","whatsapp-image-2026-05-08-at-2-36-05-pm-b97cc0213c852ba0ec17782640074799-480-0.webp",[[21.0,15.0,5.0],[25.0,17.0,5.5]]],["organizador-de-tela-plegable-con-6-divisiones-negro-nejgv","Organizador de tela plegable con 6 divisiones negro","img_5895-bb0226e8985313eee317780026135432-480-0.jpg",[[32.0,32.0,10.0]]],["cubiertero-de-acero-mate-1eo8w","Cubiertero de Acero mate","whatsapp-image-2026-05-04-at-5-40-17-pm-3-5734b8585f2f810e3017779275816497-480-0.webp",[[9.5,9.5,14.5]]],["organizador-de-tela-plegable-blanco-n33mc","Organizador de tela plegable Blanco","whatsapp-image-2026-04-18-at-1-39-55-pm-13f8f03a60ddcd8eaf17765305747026-480-0.webp",[[32.0,32.0,11.0]]],["set-organizador-de-escritorio-tipo-lino-x3-1fclc","Set organizador de escritorio tipo lino x3","24-ded5fa9b6c359b343a17734041912461-480-0.webp",[[31.0,22.0,6.5],[17.0,21.0,4.5],[13.0,21.0,4.5]]],["organizador-textil-tipo-lino-gris-y-simil-madera-tm45q","Organizador de madera cuadrado forrado en lino gris","27-0836065e8afe4ebe2117734043316835-480-0.webp",[[23.0,23.0,11.0],[27.5,27.5,16.0],[30.5,30.5,15.0]]],["cesto-flow-con-tapa-x61j8","Cesto flow con tapa","85-3042d2df4e16f97dbd17704085884576-480-0.webp",[[27.0,12.0,14.0],[34.0,27.0,14.0]]],["cesto-flow-blanco-107a2","Cesto flow blanco","31-0fdb927e9dc770653b17702159615700-480-0.webp",[[27.0,12.0,9.0],[27.0,12.0,13.0],[34.0,27.0,13.0]]],["cesto-flow-con-tapa-apertura-frontal-apilable-1eqx2","Cesto Flow con tapa-apertura frontal-apilable","45-04c1924b58ac0f717917703231685069-480-0.webp",[[35.0,27.0,27.0]]],["huevera-deslizante-21-unid-3-div-eidyw","Huevera deslizante 21 unid 3 div","23-6f88edbd040d40c43517702163653843-480-0.webp",[[33.0,21.0,8.0]]],["organizador-hermetico-acrilico-rectangular-12r8x","Frasco hermético acrílico rectangular","2-b275c8d0bf065603fc17702164264916-480-0.webp",[[15.0,10.0,9.0],[15.0,10.0,16.0],[10.0,10.0,30.0]]],["frasco-acrilico-rectangular-tapa-de-bambo-doble-hermetico-1i3c7","Frasco acrílico rectangular tapa de bambo doble hermético","17-7875e37b1e17fd562d17702165205512-480-0.webp",[[15.0,10.0,22.0],[15.0,10.0,15.0],[15.0,10.0,8.0]]],["organizador-multiuso-con-manija-de-madera-nk62u","Organizador multiuso con manija de madera","8-7e0a1a12c0896bac0d17702166544940-480-0.webp",[[34.0,22.0,21.0]]],["huevera-acrilico-36-unid-1sm7i","Huevera Acrílico 36 unid","5-6033026d3f1ce9f72e17702166796458-480-0.webp",[[30.0,15.0,13.0]]],["frasco-cuadrado-de-acrilico-con-tapa-de-bamboo-5a704","Frasco cuadrado de acrilico con tapa de bamboo","19-188d3fa68e9651777217696016924312-480-0.webp",[[10.0,10.0,19.0],[13.0,13.0,33.0]]],["combo-frasco-hermetico-rectangular-x6-opcion-2-1euz8","Combo Frasco Hermético rectangular x6 (Opción 2)","whatsapp-image-2026-01-16-at-15-12-34-1-15dd6e3c076a248eb117686567545298-480-0.webp",[[13.0,9.0,7.5],[13.0,9.0,11.0],[17.0,11.0,10.0]]],["combo-frasco-hermetico-rectangular-x6-opcion-1-4apj2","Combo Frasco Hermético rectangular x6 (Opción 1)","whatsapp-image-2026-01-16-at-14-30-08-ee935036c5f7dc11ea17685863018500-480-0.webp",[[13.0,9.0,7.5],[13.0,9.0,11.0],[17.0,11.0,10.0]]],["set-organizadores-de-acrilico-premium-x4-un-1nqfb","Set organizadores de acrílico premium x4 un","x4-1-e56f2c26ac7f22fb4617749866555557-480-0.webp",[[30.0,20.0,6.0],[30.0,10.0,6.0],[20.0,10.0,6.0]]],["bandeja-organizadora-de-acrilico-4-divisiones-wt0er","Bandeja organizadora de Acrilico 4 Divisiones","whatsapp-image-2026-01-15-at-10-04-37-7-60064facefc992f71a17684854796827-480-0.webp",[[33.0,23.0,6.0]]],["organizador-de-acrilico-basic-5xoj0","Organizador de Acrílico Basic","whatsapp-image-2026-01-15-at-10-04-37-3-631dc18e03579dd22f17684831175989-480-0.webp",[[15.0,31.0,8.0],[15.5,41.0,8.0]]],["organizador-tipo-lino-2-cajones-horizontal-con-manija-de-plastico-jq9zc","Organizador tipo lino 2 cajones horizontal con manija de plastico","whatsapp-image-2025-11-28-at-15-23-29-20-04a4f69051baef88be17643584325343-480-0.webp",[[31.0,32.0,16.0]]],["caja-plegable-tipo-lino-con-tapa-transparente-y-manija-de-plastico-4g569","Caja plegable tipo lino con tapa transparente y manija de plastico","whatsapp-image-2025-11-28-at-15-23-29-23-fa317395c0ee11e7a817643578243742-480-0.webp",[[45.0,35.0,20.0],[51.0,40.0,24.0]]],["organizador-plegable-tipo-lino-con-tapa-y-manija-de-plastico-ga0xs","Organizador plegable tipo lino con tapa y manija de plastico","whatsapp-image-2025-11-28-at-15-23-29-10-bc63b4f77dfa5b956417643572699828-480-0.webp",[[35.0,30.0,20.0],[40.0,30.0,25.0]]],["organizador-plegable-tipo-lino-con-manija-de-plastico-l9hsz","Organizador plegable tipo lino con manija de plastico","whatsapp-image-2025-11-28-at-15-23-29-33-39041fa406f74ee50917643593777685-480-0.webp",[[15.0,31.0,15.0],[31.0,31.0,15.0]]],["organizador-de-tela-y-bamboo-6-divisiones-c3or7","Organizador de tela y bamboo 6 divisiones","whatsapp-image-2025-11-28-at-15-23-28-1-a79801847db824feda17643547179757-480-0.webp",[[32.0,32.0,10.0]]],["cubiertero-kioto-extensible-ezne5","Cubiertero Kioto Extensible","kioto-extencible-bamboo-3-657020f61d43939a8c17638235898645-480-0.webp",[[39.0,36.0,5.0]]],["organizador-make-up-con-1-cajon-yqlgi","Organizador make up con 1 cajón","whatsapp-image-2026-06-10-at-4-28-23-pm-3-0a45a8818f56e325d717811206491969-480-0.webp",[[28.0,17.0,10.0]]],["cesto-cuadrado-tapa-bamboo-white-z73oy","Cesto Cuadrado tapa bamboo White","whatsapp-image-2025-11-13-at-17-12-13-1-7f812ecbbfffc57b8617630650594302-480-0.webp",[[20.0,20.0,24.0]]],["bandeja-rectangular-de-mimbre","Bandeja rectangular de mimbre","whatsapp-image-2025-10-30-at-23-22-34-579b3f2833562cb54117619143641252-480-0.webp",[[31.0,21.0,4.0],[35.0,25.0,4.5],[39.0,29.0,5.0]]],["caja-force-industrial-70lts-con-ruedas","Caja Force industrial 70Lts con ruedas","imagen-de-whatsapp-2025-11-04-a-las-09-00-41_3a640a03-31a3034ce0d86ea4e117622577286353-480-0.webp",[[60.0,44.0,37.0]]],["caja-plegable-tipo-lino-16-divisiones","Caja plegable tipo lino 16 divisiones","imagen-de-whatsapp-2025-08-07-a-las-13-12-37_f18dae0c-a45429e1b526e2232a17545846256384-480-0.webp",[[32.0,32.0,10.0]]],["caja-tipo-lino-con-manija-de-cuero-y-tapa-transparente","Caja tipo lino con manija de cuero y tapa transparente","img-20250806-wa0044-30142a1d0c84fa1df817545092000470-480-0.webp",[[35.0,26.0,20.0],[45.0,35.0,20.0],[55.0,34.0,16.0]]],["estante-plegable-tipo-lino","Estante plegable tipo lino","img-20250806-wa0062-689a203ce8d02b0e5317545117590710-480-0.webp",[[30.0,30.0,120.0]]],["organizador-de-utensilios-xl-blanco","Organizador de cubiertos XL blanco","img-20250725-wa0024-08ec90383684568ab017534757426818-480-0.webp",[[30.5,30.0,5.0],[30.5,37.5,5.0]]],["cesto-japan-basket-reforzado-multiuso-negro","Cesto Japan Basket Reforzado Multiuso","img-20250704-wa0019-30a2d48ea88f25ba3f17516448692328-480-0.webp",[[30.0,19.0,14.0]]],["set-de-frascos-cuadrados-con-bandeja","Set de frascos cuadrados con bandeja","56fab8ad-7447-44ed-8415-f27b6dbf6ea6-39bfbf0fe006c6c05a17476807753292-480-0.webp",[[17.0,8.0,13.0],[31.5,8.0,13.0]]],["caja-de-zapatos-botas-x-unidad","Caja de Zapatos/Botas X UNIDAD","dsc08460-300x300-1-1bcf5cf6b95189af1917472469068016-480-0.jpg",[[38.0,22.0,12.0]]],["organizador-con-tapa-6-divisiones","Organizador con tapa 6 divisiones","img_5281-e349a86f4f1fdc8c7e17447354239547-480-0.jpg",[[16.0,11.0,2.5]]],["contenedor-acrilico-rectangular-apilable-bajo-ancho","Contenedor Acrílico Rectangular Apilable Bajo - Ancho","whatsapp-image-2026-08-12-at-2-12-54-pm-79ab27ed9231e858e117865549294461-480-0.webp",[[14.6,14.6,5.4],[22.0,14.6,5.4],[29.0,14.6,5.4]]],["huevera-de-acrilico-premium-con-tapa-12","Huevera de Acrílico Premium con tapa 12","img_7503-3644260de744a5d45917407535151708-480-0.webp",[[17.5,23.0,7.5]]],["caja-tipo-lino-con-agarre-cromado-y-porta-etiqueta","Caja tipo lino con agarre cromado y porta etiqueta","img_5371-1a0bcd65aca526e07e17377410925172-480-0.webp",[[30.0,40.0,25.0]]],["caja-plegable-tipo-lino-gris-con-divisiones-y-manija-de-cuero","Caja plegable tipo lino gris con divisiones y manija de cuero","img_4605-9cb39e9f7be07106e617365408027817-480-0.webp",[[17.0,36.0,10.0],[18.0,36.0,18.0],[25.0,36.0,18.0]]],["caja-plegable-tipo-lino-gris-con-manija-de-eco-cuero","Caja plegable tipo lino gris con manija de eco cuero","img_4596-f68cb4c0bac1c6f44e17365406143340-480-0.webp",[[17.0,36.0,10.0],[18.0,36.0,18.0],[25.0,36.0,18.0]]],["organizador-acrilico-premium-rectangular-con-manija","Organizador acrilico premium rectangular con manija","img_4214-f8b11c1d4240579d5b17358436460224-480-0.webp",[[27.0,27.0,10.0],[29.0,18.5,9.0],[37.0,21.0,9.5]]],["caja-plegable-tipo-lino-gris-con-tapa-y-manija-de-eco-cuero","Caja plegable tipo lino gris con tapa y manija de eco cuero","img_2594-f450d3fce8396b6c8e17334132557997-480-0.webp",[[30.0,28.0,16.0],[36.0,30.0,20.0]]],["organizador-textil-beige-tipo-lino-con-cierre-y-visor","Organizador textil beige tipo lino con cierre y visor","img-20250607-wa0053-928af368ba72a803bf17494947188345-480-0.webp",[[39.0,29.0,19.0],[50.0,40.0,33.0],[35.0,53.0,30.0]]],["caja-plegable-tipo-lino-gris-con-visor1","Caja plegable tipo lino gris con visor","img-20250806-wa0015-b959e92d81cbff469217545076556907-480-0.webp",[[18.0,36.0,18.0],[25.0,36.0,18.0]]],["organizador-de-acrilico-con-tapa-de-bamboo-y-3-divisiones","Organizador de acrilico con tapa de bamboo y 3 divisiones","img_1607-47272dcb49423f5b8417321232251655-480-0.webp",[[10.0,23.0,6.0]]],["contenedor-hermetico-de-vidrio-con-trabas-rectangular","Contenedor hermetico de vidrio con trabas Rectangular","img_0966-1cbb648e2c76b7e89717311700573417-480-0.webp",[[13.0,17.0,6.0],[15.0,20.0,7.0],[17.0,22.0,8.0]]],["canasta-blanca-iron-wood-con-agarre-de-madera","Canasta blanca iron wood con agarre de madera","img_0904-c72b7bcb64f1c35d8a17310902927982-480-0.webp",[[17.0,23.0,10.0],[20.0,30.0,14.0],[22.0,35.0,16.0]]],["bandeja-rectangular-angosta-de-bamboo-bnep4","Bandeja rectangular angosta de bamboo","img_0875-d6b0ca237bf180f65d17310872925212-480-0.webp",[[24.0,12.0,1.5],[30.0,13.0,1.5],[36.0,14.0,1.5]]],["frasco-de-vidrio-redondo-con-tapa-de-bamboo1","Frasco de vidrio redondo con tapa de bamboo","img_7495-c0c6bc9734b2ebae5917313370119754-480-0.webp",[[10.0,10.0,15.0],[10.0,10.0,20.0],[10.0,10.0,30.0]]],["caja-plegable-tipo-lino-natural-con-tapa-y-manija-de-eco-cuero","Caja plegable tipo lino natural con tapa y manija de eco cuero","img_9617-1-22d34900768b4ed5fd17292536143530-480-0.webp",[[30.0,28.0,16.0],[36.0,30.0,20.0]]],["caja-plegable-tipo-lino-natural-con-divisiones-y-manija-de-cuero","Caja plegable tipo lino natural con divisiones y manija de cuero","027-4n-1-01-2-249f85aae804141c8317291962476487-480-0.webp",[[17.0,36.0,10.0],[18.0,36.0,18.0],[25.0,36.0,18.0]]],["caja-plegable-tipo-lino-natural-con-manija-de-eco-cuero","Caja plegable tipo lino natural con manija de eco cuero","027-vestidor-3-1-90d60b67c29105627117291958737070-480-0.webp",[[17.0,36.0,10.0],[18.0,36.0,18.0],[25.0,36.0,18.0]]],["caja-plegable-tipo-lino-natural-con-visor","Caja plegable tipo lino natural con visor","img-20250806-wa0022-6414671b03a8dcbcd317545079825475-480-0.webp",[[18.0,36.0,18.0],[25.0,36.0,18.0]]],["organizador-de-bamboo-4-divisiones","Organizador de bamboo 4 divisiones","54-61ac3f52c12619befb17644338424557-480-0.webp",[[21.0,14.0,10.0]]],["canasto-multiuso-con-manija","Canasto multiuso con manija","whatsapp-image-2026-06-10-at-4-28-25-pm-1-755c361dcb3648795517811202585909-480-0.webp",[[39.0,27.0,18.0]]],["organizador-de-tela-plegable-con-manija-de-madera","Organizador de tela plegable con manija de madera","img-20240430-wa0072-e449b530e4037f173d17145083734899-640-0-ade7e364ede354e12517250378628793-480-0.webp",[[33.0,24.0,18.0],[43.0,30.0,18.0]]],["canasta-negra-iron-wood-con-agarre-de-madera","Canasta negra iron wood con agarre de madera","img_0901-5b8f1644c953b6909f17310897350984-480-0.webp",[[17.0,23.0,10.0],[20.0,30.0,14.0],[22.0,35.0,16.0]]],["organizador-de-tela-plegable-con-divisiones","Organizador de tela plegable con divisiones","img_5895-d82103a26e31e69d9717245076157014-480-0.webp",[[16.0,5.0,10.0],[8.0,8.0,10.0],[32.0,32.0,10.0]]],["frasco-hermetico-cuadrado-de-vidrio-con-tapa-de-bamboo1","Frasco hermético cuadrado de vidrio con tapa de bamboo","img_5950-987806e830586bd5ed17246932743003-480-0.webp",[[10.0,10.0,8.5],[10.0,10.0,12.5],[10.0,10.0,15.0]]],["organizador-de-cuchillos","Organizador de cuchillos","img_5255-69f3fad025191a9f0617236647759841-480-0.webp",[[30.5,7.5,5.0],[30.5,15.4,5.0]]],["organizador-con-tapa-12-divisiones","Organizador con tapa 12 divisiones","img_5276-71d4f6e27b1719188417236636068480-480-0.webp",[[18.0,14.0,5.0]]],["organizador-con-tapa-5-divisiones","Organizador con tapa 5 divisiones","img_5273-2ee116d54fea872cb717236633969274-480-0.webp",[[18.0,12.0,4.0]]],["organizador-acrilico-con-mango-ancho","Organizador acrílico con mango Ancho","whatsapp-image-2026-08-12-at-11-41-16-am-737cd1f5359d09b98d17865457623003-480-0.webp",[[27.0,13.0,11.0],[28.0,17.0,11.0]]],["caja-minimal-eco-friendly-con-tapa-negra","Caja minimal eco friendly con tapa negra","img_2359-e8eba3c102a4439e4917195946282810-480-0.webp",[[26.0,18.0,8.0],[26.0,18.0,16.0],[36.0,26.0,8.0]]],["canasta-minimal-eco-friendly-sin-tapa-negra","Canasta minimal eco friendly sin tapa Negra","img_2365-3c21874cef9a31675e17195944421128-480-0.webp",[[26.0,18.0,8.0],[36.0,26.0,8.0],[36.0,26.0,16.0]]],["organizador-de-tela-plegable","Organizador de tela plegable","img_9305-37930a9f572ad1969817156136037829-480-0.webp",[[27.0,15.0,17.0]]],["organizador-de-acrilico-power","Organizador de acrilico power","img_7529-fa494cfcfe2a21f43717407528483740-480-0.webp",[[10.0,32.0,9.5],[15.0,32.0,9.5],[20.5,32.0,9.5]]],["huevera-de-acrilico","HUEVERA DE ACRILICO","116-0e1631f5110ce17d0017116337278261-480-0.webp",[[30.0,14.0,10.0],[30.0,10.0,10.0]]],["caja-minimal-exclusive-xl-sin-tapa","Caja minimal exclusive XL sin tapa","15-3de12f0f6de12d592d17111332189142-480-0.webp",[[37.0,26.0,24.0]]],["caja-minimal-exclusive-xl-con-tapa","Caja minimal exclusive XL con tapa","18-dbf7f3f2ba200b78f117111329578609-480-0.webp",[[37.0,26.0,24.0]]],["organizador-acrilico-mini","Organizador acrílico Mini","diseno-sin-titulo-74-ed2191a68a0ffe918f17110351620489-480-0.webp",[[12.0,6.0,5.0]]],["contenedor-acrilico-mandi-cubo1","Contenedor Acrílico Mandi Cubo","dsc08710-1-43024f1bf46ad4d50a17254708690899-480-0.webp",[[6.5,6.5,10.0]]],["costurero-con-organizador","Costurero con organizador","diseno-sin-titulo-2024-03-21t150939-770-39ec114ec64e0d231817110445859526-480-0.webp",[[38.0,22.0,12.0]]],["promo-cajas-de-zapatos-botas-x2","Promo Cajas de Zapatos/Botas x2","dsc08460-300x300-1-f94029b4afc717663317107288612158-480-0.webp",[[38.0,22.0,12.0]]],["caja-force-con-ruedas-42-lts","Caja Force con Ruedas 50 Lts","9-b84d8b540c2434f8c917849963648907-480-0.webp",[[53.0,38.0,32.0]]],["caja-deco-chica-con-tapa","Caja deco chica con tapa","diseno-sin-titulo-2024-03-21t152418-588-f30f10ec123ddf75ad17110454645592-480-0.webp",[[35.0,26.0,17.0]]],["botiquin-con-organizador","Botiquin con organizador","diseno-sin-titulo-72-798c36b7fb32670ffc17110349746832-480-0.webp",[[38.0,22.0,12.0]]],["contenedor-acrilico-rectangular-apilable-bajo-angosto","Contenedor Acrílico Rectangular Apilable Bajo - Angosto","whatsapp-image-2023-08-02-at-19-08-43-300x300-b68305e7086b993bc317105708086987-480-0.webp",[[7.0,7.0,5.4],[14.6,7.0,5.4],[22.0,7.0,5.4]]],["canasta-deco-chica","Canasta deco chica","dsc08520-959512933565bca64717243449482233-480-0.webp",[[35.0,26.0,17.0]]],["caja-minimal-con-tapa-gris","Caja minimal con tapa gris","dsc08447-300x300-725acd9639aae6e12d17105623720537-480-0.webp",[[26.0,18.0,8.0],[36.0,26.0,8.0],[36.0,26.0,16.0]]],["caja-minimal-con-tapa-blanca","Caja minimal con tapa blanco tiza","whatsapp-image-2023-05-13-at-08-26-36-300x300-e2144bf09a19a275b717105613258111-480-0.webp",[[26.0,18.0,8.0],[26.0,18.0,16.0],[36.0,26.0,8.0]]],["canasta-minimal-sin-tapa-gris","Canasta minimal sin tapa gris","dsc08379-062eae52db368dcc7017243502516310-480-0.webp",[[26.0,18.0,8.0],[36.0,26.0,8.0],[36.0,26.0,16.0]]],["canasta-minimal-sin-tapa-blanca","Canasta minimal sin tapa blanca","dsc08374-7d1872123b0afe479217243457268538-480-0.webp",[[26.0,18.0,8.0],[36.0,26.0,8.0],[36.0,26.0,16.0]]],["canasto-deco-extra-grande","Canasto Deco Extra Grande","dsc08693-7f635b0c10406e619417252826018198-480-0.webp",[[53.0,33.0,29.0]]],["caja-malmo-yfhhs","Caja Malmo","whatsapp-image-2020-11-09-at-12-52-32-3-300x300-4f27a26c8b23d8da5217107448358081-480-0.webp",[[28.0,18.0,14.0],[39.0,30.0,17.0],[39.0,30.0,23.0]]],["caja-oslo-gris","Caja Oslo - Gris","219-f90f96859405e17f7617120847783687-480-0.webp",[[26.0,17.0,13.0],[36.0,27.0,14.0],[36.0,27.0,22.0]]],["frasco-hermetico-rectangular-tapa-blanca","Frasco Hermético Rectangular- Tapa Blanca","119a8691-19639563ae69ccaa9917241850525075-480-0.webp",[[13.0,9.0,7.5],[13.0,9.0,11.0],[17.0,11.0,10.0]]],["estante-divisorio-grande","Estante divisorio grande","imagen-de-whatsapp-2024-07-01-a-las-19-42-25_63e3cc7a-64ca9870b6a479187e17199223567375-480-0.webp",[[45.0,28.0,16.0]]],["caja-rattan-xl","CAJA RATTAN XL","7-e32f8aaf7ec238fc2017849962113587-480-0.webp",[[47.0,37.0,20.0]]],["estante-divisorio-chico","ESTANTE DIVISORIO CHICO","119a8693-2eff4b55ab9593d9dc17241852009501-480-0.webp",[[30.0,27.0,15.0]]],["organizador-angosto-con-5-divisiones","Organizador angosto con 5 divisiones","119a8644-f84cd25b7a0b241dd717242439911055-480-0.webp",[[26.0,7.5,6.0]]],["caja-rattan-medium-15-lts","Caja Rattan Medium 15 Lts.","10-86a81be0bc9ff7f10417849962911981-480-0.webp",[[36.0,26.0,18.5]]],["canasta-iron-wood-cuadrada-con-manija-de-madera","Canasta Iron Wood cuadrada con manija de madera","whatsapp-image-2022-01-18-at-11-17-20-am-1-300x300-1f272d80ab2382673617108144079605-480-0.webp",[[21.0,21.0,16.0],[24.0,24.0,18.0]]],["utensilios-angosto-con-divisiones-moviles-blanco","Utensilios Angosto con Divisiones Moviles blanco","img-20250725-wa0026-1bbf7d7919ea8a839117534759608177-480-0.webp",[[22.5,7.9,5.0],[30.0,7.9,5.0]]],["utensilios-ancho-con-sin-divisiones-moviles-blanco","Utensilios Ancho con/sin Divisiones Móviles blanco","img_5120-1-41460ee0e810f5955d17374017980251-480-0.webp",[[37.5,15.5,4.5],[22.5,15.0,4.5]]]];

  var ICO = {
    flecha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    banco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6h12v10H2zM14 10h4l4 3v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    tienda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/></svg>',
    caja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10"/></svg>',
    regla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 16L16 3l5 5L8 21z"/><path d="M7 12l2 2M10 9l2 2M13 6l2 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Manrope:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');\
.ks{--l:#EEEAE3;--p:#F8F6F2;--g:#262626;--r:#B38B5D;--s:#8E9B87;--m:#77716A;--fd:'Bricolage Grotesque',system-ui,sans-serif;--fb:'Manrope',system-ui,sans-serif;--fm:'DM Mono',ui-monospace,monospace;font-family:var(--fb);color:var(--g);-webkit-font-smoothing:antialiased}\
.ks *{box-sizing:border-box}.ks a{color:inherit;text-decoration:none}.ks img,.ks video{display:block;width:100%;height:100%;object-fit:cover}\
.ks svg{width:20px;height:20px;flex:none}\
.ks-in{max-width:1200px;margin:0 auto;padding:0 20px}\
.ks .et{display:inline-flex;align-items:center;gap:8px;background:var(--g);color:#fff;font:500 11px/1 var(--fm);letter-spacing:.24em;text-transform:uppercase;padding:7px 10px 6px;border-radius:2px;box-shadow:0 1px 0 rgba(0,0,0,.25)}\
.ks .et.cl{background:#fff;color:var(--g)}\
.ks h2{font:600 clamp(38px,10.5vw,80px)/.95 var(--fd);letter-spacing:-.035em;margin:16px 0 14px}\
.ks h2 em{font-style:normal;color:var(--r)}\
.ks .sb{font:400 15.5px/1.6 var(--fb);color:#4a4540;max-width:520px;margin:0 0 22px}\
.ks .bt{display:inline-flex;align-items:center;gap:10px;font:600 14px/1 var(--fb);padding:15px 20px;border-radius:999px;background:var(--g);color:#fff;border:0;cursor:pointer}\
.ks .bt.cl{background:#fff;color:var(--g)}.ks .bt.ln{background:transparent;border:1.5px solid currentColor}\
.ks .rv{opacity:0;transform:translateY(22px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}.ks .rv.in{opacity:1;transform:none}\
body.ks-on .js-home-sections-container,body.ks-on section[data-store^='home-'],body.ks-on div[data-store^='home-']{display:none!important}\
.ks-home{background:var(--p)}\
/* hero */\
.ks-hero{position:relative;min-height:calc(100svh - 60px);max-height:960px;color:#fff;overflow:hidden;display:flex;align-items:flex-end;background:var(--g)}\
.ks-hero video{position:absolute;inset:0;opacity:.82}\
.ks-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(38,38,38,.25),rgba(38,38,38,0) 35%,rgba(38,38,38,.78))}\
.ks-hero .in{position:relative;z-index:2;padding:0 20px 34px;width:100%;max-width:1200px;margin:0 auto}\
.ks-hero h1{font:600 clamp(56px,16vw,140px)/.88 var(--fd);letter-spacing:-.045em;margin:16px 0 14px}\
.ks-hero h1 i{font-style:normal;color:#E9D7BF}\
.ks-hero p{font:400 16px/1.5 var(--fb);max-width:440px;margin:0 0 22px;opacity:.92}\
.ks-hero .cta{display:flex;gap:10px;flex-wrap:wrap}\
.ks-hero .gr{position:absolute;inset:0;z-index:1;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:44px 44px}\
/* ticker */\
.ks-tk{background:var(--l);border-block:1px solid #d9d3c9;overflow:hidden;white-space:nowrap}\
.ks-tk div{display:inline-flex;gap:34px;padding:14px 0;animation:ksTk 42s linear infinite;font:500 12px/1 var(--fm);letter-spacing:.16em;text-transform:uppercase;color:#4a4540}\
.ks-tk span:before{content:'';display:inline-block;width:7px;height:7px;border:1.5px solid var(--r);margin-right:12px;vertical-align:1px}\
@keyframes ksTk{to{transform:translateX(-50%)}}\
/* plano */\
.ks-pl{padding:72px 0 60px}\
.ks-plano{position:relative;display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:62px;gap:0;border:3px solid var(--g);background:#fff;margin-bottom:16px}\
.ks-plano button{position:relative;border:0;border-right:1.5px solid var(--g);border-bottom:1.5px solid var(--g);background:transparent;font:600 13px/1.1 var(--fd);color:var(--g);text-align:left;padding:10px;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;transition:background .3s}\
.ks-plano button small{font:400 9.5px/1 var(--fm);letter-spacing:.12em;color:var(--m);text-transform:uppercase}\
.ks-plano button:hover{background:var(--l)}\
.ks-plano button.on{background:var(--g);color:#fff}.ks-plano button.on small{color:#cfc8bc}\
.ks-plano button:after{content:'';position:absolute;right:8px;bottom:8px;width:8px;height:8px;border-radius:50%;background:var(--r);opacity:0;transition:opacity .3s}\
.ks-plano button.on:after{opacity:1}\
.ks-plano .pu{position:absolute;width:26px;height:3px;background:#fff}\
.ks-rm{background:var(--l);padding:16px;border-radius:4px}\
.ks-rm .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px}\
.ks-rm .hd b{font:600 26px/1 var(--fd);letter-spacing:-.02em}\
.ks-rm .hd a{font:600 13px/1 var(--fb);display:inline-flex;gap:6px;align-items:center;border-bottom:1.5px solid var(--g);padding-bottom:3px}\
.ks-rl{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}.ks-rl::-webkit-scrollbar{display:none}\
.ks-pc{flex:0 0 44%;max-width:230px;scroll-snap-align:start;background:#fff;border-radius:4px;overflow:hidden;display:flex;flex-direction:column}\
.ks-pc .im{aspect-ratio:1;background:#fff;position:relative;overflow:hidden}\
.ks-pc .im img{transition:transform .6s}.ks-pc:hover .im img{transform:scale(1.05)}\
.ks-pc .bd{position:absolute;left:8px;top:8px;background:var(--g);color:#fff;font:500 10px/1 var(--fm);letter-spacing:.1em;padding:6px 7px 5px;border-radius:2px}\
.ks-pc .tx{padding:10px 11px 12px;display:flex;flex-direction:column;gap:4px;flex:1}\
.ks-pc .tx b{font:500 13.5px/1.3 var(--fb);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\
.ks-pc .pr{font:700 15px/1.2 var(--fb);margin-top:auto}.ks-pc .pr s{font-weight:400;color:var(--m);font-size:12px;margin-left:5px}\
.ks-pc .tf{font:500 11.5px/1.3 var(--fb);color:#6f7b68}\
.ks-rm .vacio{font:400 14px/1.5 var(--fb);color:var(--m);padding:20px 0}\
/* medidor */\
.ks-md{background:var(--g);color:#fff;padding:72px 0}\
.ks-md h2 em{color:#E9D7BF}.ks-md .sb{color:#cfc8bc}\
.ks-md .pre{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin-bottom:16px}.ks-md .pre::-webkit-scrollbar{display:none}\
.ks-md .pre button{flex:none;border:1.5px solid #555;background:transparent;color:#fff;border-radius:999px;padding:10px 14px;font:600 13px/1 var(--fb);cursor:pointer}\
.ks-md .pre button.on{background:#fff;color:var(--g);border-color:#fff}\
.ks-md .lay{display:grid;gap:16px}.ks-md .lay>*{min-width:0}\
.ks-md .ctl{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}\
.ks-md .ctl label{background:#333;border-radius:4px;padding:10px 10px 8px;display:flex;flex-direction:column;gap:4px}\
.ks-md .ctl small{font:500 10px/1 var(--fm);letter-spacing:.16em;text-transform:uppercase;color:#bdb6aa}\
.ks-md .ctl input{width:100%;background:transparent;border:0;color:#fff;font:600 28px/1 var(--fd);padding:0;outline:none;-moz-appearance:textfield}\
.ks-md .ctl input::-webkit-inner-spin-button{opacity:1}\
.ks-md .ctl span{font:400 11px/1 var(--fb);color:#bdb6aa}\
.ks-md .vista{background:#f3efe8;border-radius:4px;padding:14px;color:var(--g)}\
.ks-md .vista .cab{display:flex;justify-content:space-between;font:500 10.5px/1 var(--fm);letter-spacing:.14em;text-transform:uppercase;color:var(--m);margin-bottom:10px}\
.ks-md .esp{position:relative;margin:0 auto;border:2px dashed #9c958b;background:repeating-linear-gradient(45deg,#ece7df 0 6px,#f3efe8 6px 12px)}\
.ks-md .esp i{position:absolute;background:#fff;border:1.5px solid var(--g);border-radius:3px;box-shadow:0 2px 0 rgba(0,0,0,.08);transition:all .45s cubic-bezier(.2,.7,.2,1)}\
.ks-md .esp i:after{content:'';position:absolute;left:30%;right:30%;top:22%;height:3px;border-radius:2px;background:var(--r);opacity:.7}\
.ks-md .res{font:600 15px/1.4 var(--fb);margin:12px 0 0;color:var(--g)}.ks-md .res b{color:var(--r)}\
.ks-md .lst{display:flex;flex-direction:column;gap:8px}\
.ks-md .it{display:grid;grid-template-columns:64px 1fr auto;gap:12px;align-items:center;background:#333;border-radius:4px;padding:8px;cursor:pointer;border:1.5px solid transparent;text-align:left;color:#fff;font-family:var(--fb)}\
.ks-md .it.on{border-color:#E9D7BF;background:#3b3936}\
.ks-md .it img{width:64px;height:64px;border-radius:3px;background:#fff}\
.ks-md .it b{display:block;font:600 13.5px/1.3 var(--fb);margin-bottom:3px}\
.ks-md .it span{font:400 12px/1.3 var(--fm);color:#bdb6aa}\
.ks-md .it em{font:600 22px/1 var(--fd);font-style:normal;color:#E9D7BF;text-align:right}\
.ks-md .it em small{display:block;font:400 10px/1.2 var(--fb);color:#bdb6aa}\
.ks-md .ver .bt{white-space:nowrap}.ks-md .ver{display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:10px}\
.ks-md .nada{font:400 14px/1.5 var(--fb);color:#cfc8bc;padding:16px;background:#333;border-radius:4px}\
/* antes despues */\
.ks-ad{padding:72px 0;background:var(--p)}\
.ks-cmp{position:relative;aspect-ratio:4/5;max-width:560px;margin:0 auto;overflow:hidden;border-radius:4px;user-select:none;touch-action:pan-y;background:#ddd}\
.ks-cmp img{position:absolute;inset:0}\
.ks-cmp .an{clip-path:inset(0 calc(100% - var(--x,50%)) 0 0)}\
.ks-cmp .lin{position:absolute;top:0;bottom:0;left:var(--x,50%);width:3px;margin-left:-1.5px;background:#fff;box-shadow:0 0 12px rgba(0,0,0,.3)}\
.ks-cmp .lin b{position:absolute;top:50%;left:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#fff;display:grid;place-items:center;font:600 16px/1 var(--fd);color:var(--g);box-shadow:0 4px 16px rgba(0,0,0,.25)}\
.ks-cmp .et{position:absolute;top:12px;z-index:2}\
.ks-cmp .e1{left:12px}.ks-cmp .e2{right:12px;background:#fff;color:var(--g)}\
.ks-cmp input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}\
.ks-ad .pie{display:flex;justify-content:space-between;align-items:center;gap:14px;max-width:560px;margin:16px auto 0}\
.ks-ad .pie p{margin:0;font:400 14px/1.5 var(--fb);color:#4a4540}\
.ks-ad .vd{aspect-ratio:9/16;max-width:260px;border-radius:4px;overflow:hidden;margin:22px auto 0}\
/* combos */\
.ks-cb{padding:72px 0;background:var(--l)}\
.ks-cb .tabs{display:flex;gap:8px;margin-bottom:16px;overflow-x:auto;scrollbar-width:none}.ks-cb .tabs::-webkit-scrollbar{display:none}\
.ks-cb .tabs button{flex:none;border:1.5px solid var(--g);background:transparent;border-radius:999px;padding:10px 15px;font:600 13px/1 var(--fb);cursor:pointer;color:var(--g)}\
.ks-cb .tabs button.on{background:var(--g);color:#fff}\
.ks-cb .ks-rl .ks-pc{flex-basis:46%}\
/* psicología */\
.ks-ps{padding:72px 0;background:var(--p)}\
.ks-ps .rw{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px 6px;scrollbar-width:none}.ks-ps .rw::-webkit-scrollbar{display:none}\
.ks-ps figure{flex:0 0 78%;max-width:380px;margin:0;aspect-ratio:4/5;border-radius:4px;overflow:hidden;scroll-snap-align:start}\
.ks-ps .ft{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}\
.ks-ps .ft div{border-top:2px solid var(--g);padding-top:10px}\
.ks-ps .ft b{display:block;font:600 22px/1 var(--fd);margin-bottom:6px}\
.ks-ps .ft span{font:400 12.5px/1.45 var(--fb);color:#4a4540}\
/* showroom */\
.ks-sh{background:var(--g);color:#fff;padding:72px 0}\
.ks-sh h2 em{color:#E9D7BF}.ks-sh .sb{color:#cfc8bc}\
.ks-sh .vv{display:grid;grid-template-columns:1.2fr 1fr;gap:8px;margin-bottom:16px}\
.ks-sh .vv figure{margin:0;border-radius:4px;overflow:hidden;aspect-ratio:9/14}\
.ks-sh .vv figure+figure{aspect-ratio:auto}\
.ks-sh .ficha{background:#fff;color:var(--g);border-radius:4px;padding:18px;display:grid;gap:14px}\
.ks-sh .ficha .r{display:flex;gap:12px;align-items:flex-start}\
.ks-sh .ficha svg{color:var(--r);margin-top:2px}\
.ks-sh .ficha b{display:block;font:600 16px/1.3 var(--fb)}\
.ks-sh .ficha span{font:400 13.5px/1.5 var(--fb);color:#4a4540}\
.ks-sh .ficha .bts{display:flex;gap:8px;flex-wrap:wrap}\
/* reels */\
.ks-re{padding:72px 0;background:var(--p)}\
.ks-re .rw{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px 6px;scrollbar-width:none}.ks-re .rw::-webkit-scrollbar{display:none}\
.ks-re figure{flex:0 0 56%;max-width:260px;margin:0;scroll-snap-align:start}\
.ks-re .vd{aspect-ratio:9/16;border-radius:4px;overflow:hidden;background:#ccc}\
.ks-re figcaption{margin-top:8px;font:600 14px/1.3 var(--fb)}.ks-re figcaption span{display:block;font:400 12.5px/1.3 var(--fb);color:var(--m);margin-top:2px}\
/* beneficios */\
.ks-be{background:var(--l);border-top:1px solid #d9d3c9}\
.ks-be .g{display:grid;grid-template-columns:1fr 1fr}\
.ks-be .g>div{padding:20px 16px;border-right:1px solid #d9d3c9;border-bottom:1px solid #d9d3c9;display:flex;flex-direction:column;gap:7px}\
.ks-be svg{color:var(--r);width:24px;height:24px}\
.ks-be b{font:600 16px/1.15 var(--fd)}.ks-be span{font:400 12.5px/1.45 var(--fb);color:#4a4540}\
/* fin */\
.ks-fin{background:var(--p);padding:60px 0 64px;text-align:center}\
.ks-fin .lg{display:inline-block;border:1.5px solid var(--g);padding:22px 28px;font:500 14px/1.6 var(--fm);letter-spacing:.5em;text-transform:uppercase}\
.ks-fin h3{font:600 clamp(40px,11vw,88px)/.95 var(--fd);letter-spacing:-.04em;margin:22px 0 8px}\
.ks-fin p{font:400 14px/1.5 var(--fb);color:var(--m);margin:0 0 20px}\
/* categoría */\
.ks-cat{background:var(--l);margin:0 0 20px;border-bottom:1px solid #d9d3c9}\
.ks-cat .in{max-width:1200px;margin:0 auto;padding:26px 20px 18px}\
.ks-cat h1{font:600 clamp(44px,13vw,96px)/.9 var(--fd);letter-spacing:-.04em;margin:14px 0 10px;text-transform:none}\
.ks-cat p{font:400 14.5px/1.5 var(--fb);color:#4a4540;margin:0 0 14px;max-width:520px}\
.ks-cat .ch{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}.ks-cat .ch::-webkit-scrollbar{display:none}\
.ks-cat .ch a{flex:none;border:1.5px solid var(--g);border-radius:999px;padding:9px 14px;font:600 13px/1 var(--fb)}\
.ks-cat .ch a.on{background:var(--g);color:#fff}\
.ks-cat .mi{display:flex;align-items:center;gap:10px;margin-top:14px;background:#fff;border-radius:4px;padding:12px 14px;font:500 13px/1.4 var(--fb)}\
.ks-cat .mi svg{color:var(--r)}.ks-cat .mi a{margin-left:auto;font-weight:700;border-bottom:1.5px solid var(--g);white-space:nowrap}\
body.ks-c .js-item-product .js-item-name{font-family:'Manrope',sans-serif!important;font-weight:500!important}\
/* ficha */\
.ks-fx{margin:4px 0 18px;display:flex;flex-direction:column;gap:10px}\
.ks-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;padding:15px;background:#25D366;color:#fff;border-radius:999px;font:600 15px/1 var(--fb)}\
.ks-fx .tr{display:flex;align-items:center;gap:12px;background:var(--l);border-radius:4px;padding:12px 14px;font:500 13.5px/1.4 var(--fb)}\
.ks-fx .tr svg{color:var(--r);width:24px;height:24px}\
.ks-fx .tr b{font:700 17px/1 var(--fb);display:block;margin-bottom:2px}\
.ks-fx .ch{display:flex;flex-wrap:wrap;gap:6px}\
.ks-fx .ch span{font:500 10.5px/1 var(--fm);letter-spacing:.14em;text-transform:uppercase;padding:7px 9px 6px;background:var(--g);color:#fff;border-radius:2px}\
body.ks-p #product_form .js-addtocart:not(.js-addtocart-placeholder){background:#262626!important;border:0!important;color:#fff!important;border-radius:999px!important;font-family:'Manrope',sans-serif!important;font-weight:700!important;font-size:15px!important;letter-spacing:.04em!important;text-transform:none!important;padding:18px 14px!important;box-shadow:0 8px 20px -10px rgba(38,38,38,.6)}\
body.ks-p #product_form .js-addtocart-placeholder{border-radius:999px!important}\
body.ks-p .js-product-name{font-family:'Bricolage Grotesque',sans-serif!important;font-weight:600!important;letter-spacing:-.03em!important;line-height:1.02!important}\
body.ks-dsok [data-store^='product-description'] .user-content,body.ks-dsok [data-store^='product-description']>h6{display:none!important}\
.ks-ds{margin:4px 0 18px;border:1.5px solid var(--g);border-radius:4px;overflow:hidden;background:#fff}\
.ks-ds .hd{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:var(--g);color:#fff}\
.ks-ds .hd b{font:500 11px/1 var(--fm);letter-spacing:.22em;text-transform:uppercase}\
.ks-ds .hd span{font:400 11px/1 var(--fm);color:#cfc8bc}\
.ks-ds .bx{display:grid;grid-template-columns:120px 1fr;gap:14px;padding:16px 14px;align-items:center;border-bottom:1px solid #e3ddd3}\
.ks-ds .bx svg{width:120px;height:100px}\
.ks-ds .tm{display:flex;flex-direction:column;gap:8px}\
.ks-ds .tm button{display:flex;justify-content:space-between;align-items:center;gap:8px;border:1.5px solid #d9d3c9;border-radius:3px;background:#fff;padding:9px 10px;font:500 13px/1 var(--fm);color:var(--g);cursor:pointer}\
.ks-ds .tm button.on{border-color:var(--g);background:var(--l)}\
.ks-ds .tm button small{font:400 10px/1 var(--fb);color:var(--m);letter-spacing:.04em}\
.ks-ds .tx{padding:14px}\
.ks-ds .tx p{margin:0 0 8px;font:400 14.5px/1.6 var(--fb);color:#3b3732}\
.ks-ds .mt{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 14px}\
.ks-ds .mt span{font:500 12px/1 var(--fb);padding:8px 11px;border-radius:999px;background:var(--l)}\
.ks-ds .en{background:var(--l);padding:14px;border-top:1px solid #e3ddd3}\
.ks-ds .en>b{display:flex;align-items:center;gap:8px;font:600 14px/1.2 var(--fb);margin-bottom:10px}.ks-ds .en>b svg{color:var(--r)}\
.ks-ds .en .ip{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}\
.ks-ds .en label{background:#fff;border-radius:3px;padding:7px 8px;display:flex;flex-direction:column;gap:3px}\
.ks-ds .en label small{font:500 9.5px/1 var(--fm);letter-spacing:.14em;text-transform:uppercase;color:var(--m)}\
.ks-ds .en input{border:0;padding:0;font:600 20px/1 var(--fd);width:100%;outline:none;background:transparent;color:var(--g)}\
.ks-ds .en .rs{margin-top:10px;font:500 13.5px/1.45 var(--fb)}\
.ks-ds .en .rs.si{color:#4f6b47}.ks-ds .en .rs.no{color:#9a4b33}\
.ks-px{background:var(--l);padding:60px 0 44px;margin-top:30px}\
.ks-px h2{font-size:clamp(36px,9.5vw,70px)}\
.ks-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:22px 0}\
.ks-px .vv figure{margin:0;aspect-ratio:9/14;overflow:hidden;border-radius:4px}\
.ks-px .ks-be{margin:0 -20px}\
/* carrito */\
.ks-cx{margin:16px 0;border:1.5px solid #262626;border-radius:4px;overflow:hidden;font-family:'Manrope',sans-serif;background:#fff}\
.ks-cx .tt{display:flex;justify-content:space-between;align-items:center;background:#262626;color:#fff;padding:11px 14px;font:500 11px/1 'DM Mono',monospace;letter-spacing:.22em;text-transform:uppercase}\
.ks-cx .tf{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#EEEAE3;font:500 13px/1.4 'Manrope',sans-serif;color:#262626}.ks-cx .tf b{font-weight:700}\
.ks-cx .tf svg{width:22px;height:22px;color:#B38B5D;flex:none}\
.ks-cx .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px 14px 14px}\
.ks-cx .it{display:flex;flex-direction:column;gap:5px;color:#262626!important;text-decoration:none!important}\
.ks-cx .it img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:3px;background:#f3efe8}\
.ks-cx .it b{font:500 12px/1.3 'Manrope',sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\
.ks-cx .it em{font:700 13px/1 'Manrope',sans-serif;font-style:normal}\
@media(min-width:760px){\
.ks-in{padding:0 36px}.ks-hero .in{padding:0 36px 52px}\
.ks-plano{grid-auto-rows:84px}\
.ks-pc{flex-basis:23%}.ks-cb .ks-rl .ks-pc{flex-basis:23%}\
.ks-md .lay{grid-template-columns:1fr 1fr;gap:28px;align-items:start}\
.ks-ad .in2{display:grid;grid-template-columns:1.4fr 1fr;gap:28px;align-items:center}.ks-ad .vd{margin:0}\
.ks-ps .rw,.ks-re .rw{margin:0 -36px;padding:0 36px 6px}.ks-ps figure{flex-basis:30%}.ks-re figure{flex-basis:23%}\
.ks-sh .lay{display:grid;grid-template-columns:1.3fr 1fr;gap:24px;align-items:start}\
.ks-be .g{grid-template-columns:repeat(4,1fr)}\
.ks-px .vv{grid-template-columns:repeat(4,1fr)}.ks-px .ks-be{margin:0}\
.ks-cat .in{padding:40px 36px 24px}\
}";
  var st = document.createElement('style'); st.id = 'ks-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
  function cm(n) { return String(+n.toFixed(1)).replace('.', ','); }
  function lindo(s) { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.charAt(0).toUpperCase() + s.slice(1); }
  function revelar(root) {
    var els = $$('.rv', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  function videosVisibles(root) {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .2 });
    $$('video[data-auto]', root).forEach(function (v) { io.observe(v); });
  }

  // ---------- catálogo en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = [], vistos = {};
      $$('.js-item-product', doc).forEach(function (it) {
        var a = $('a[href*="/productos/"]', it); if (!a) return;
        var u = new URL(a.getAttribute('href'), location.href).pathname; if (vistos[u]) return; vistos[u] = 1;
        var n = $('.js-item-name', it), pr = $('.js-price-display', it), cp = $('.js-compare-price-display', it), im = $('img[srcset], img[data-srcset]', it);
        var src = im ? (im.getAttribute('srcset') || im.getAttribute('data-srcset') || '').split(',').map(function (s) { return s.trim().split(' ')[0]; }).filter(function (s) { return /-480-0\./.test(s); })[0] || (im.getAttribute('srcset') || im.getAttribute('data-srcset') || '').split(' ')[0] : '';
        var precio = pr ? (+pr.getAttribute('data-product-price') || 0) / 100 : 0;
        var antes = cp && /\d/.test(cp.textContent) ? +cp.textContent.replace(/[^\d,]/g, '').replace(',', '.') : 0;
        out.push({ u: u, n: lindo(n ? n.textContent : a.getAttribute('title')), img: src ? (src.indexOf('//') === 0 ? 'https:' + src : src) : '', precio: precio, antes: antes, hay: !/sin stock/i.test(it.textContent) });
      });
      return out;
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(x) {
    var bd = !x.hay ? '<span class="bd">sin stock</span>' : x.antes > x.precio ? '<span class="bd">' + Math.round((1 - x.precio / x.antes) * 100) + '% off</span>' : '';
    return '<a class="ks-pc" href="' + x.u + '"><span class="im">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + bd + '</span><span class="tx"><b>' + esc(x.n) + '</b>' +
      (x.precio ? '<span class="pr">' + plata(x.precio) + (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + '</span><span class="tf">' + plata(x.precio * .8) + ' con transferencia</span>' : '') + '</span></a>';
  }

  var BENEF = '<div>' + ICO.banco + '<b>20% off</b><span>Abonando con transferencia bancaria.</span></div>' +
    '<div>' + ICO.tarj + '<b>Cuotas sin interés</b><span>Con tarjetas de crédito.</span></div>' +
    '<div>' + ICO.camion + '<b>Envíos a todo el país</b><span>Y entregas coordinadas en AMBA.</span></div>' +
    '<div>' + ICO.tienda + '<b>Showroom en Nordelta</b><span>Riviera Park, sin cita previa.</span></div>';

  // ---------- plano de la casa ----------
  var CASA = [
    { k: 'cocina', n: 'Cocina', s: '01', g: '1 / 1 / 3 / 4', d: 'Frascos, herméticos, heladera, alacena y cajones.' },
    { k: 'bano', n: 'Baño', s: '02', g: '1 / 4 / 2 / 6', d: 'Make up, skincare, ducha y cajones.' },
    { k: 'laundry', n: 'Laundry', s: '03', g: '1 / 6 / 2 / 7', d: 'Cestos de ropa y organizadores.' },
    { k: 'vestidor', n: 'Vestidor', s: '04', g: '2 / 4 / 4 / 7', d: 'Cajas tipo lino, cajones, perchas y accesorios.' },
    { k: 'home-office', n: 'Home office', s: '05', g: '3 / 1 / 4 / 3', d: 'Escritorio y cajones en orden.' },
    { k: 'kids', n: 'Kids', s: '06', g: '3 / 3 / 5 / 4', d: 'Juguetes y ropa de los chicos.' },
    { k: 'organizadores2', n: 'Contenedores', s: '07', g: '4 / 1 / 5 / 3', d: 'Con tapa y sin tapa, para cada rincón.' },
    { k: 'bamboo', n: 'Bamboo', s: '08', g: '4 / 4 / 5 / 7', d: 'Cocina, baño y oficina en bamboo.' }
  ];
  function plano(sec) {
    var pl = $('.ks-plano', sec), rm = $('.ks-rm', sec);
    pl.innerHTML = CASA.map(function (c, i) { return '<button type="button" data-i="' + i + '" style="grid-area:' + c.g + '"><small>' + c.s + '</small>' + c.n + '</button>'; }).join('') +
      '<span class="pu" style="left:calc(50% - 13px);bottom:-3px"></span>';
    function elegir(i) {
      var c = CASA[i];
      $$('button', pl).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === i); });
      rm.innerHTML = '<div class="hd"><div><span class="et cl">' + c.s + ' · ambiente</span><b style="display:block;margin-top:10px">' + c.n + '</b></div><a href="/' + c.k + '/">ver todo ' + ICO.flecha + '</a></div><p class="sb" style="margin:0 0 12px;font-size:14px">' + c.d + '</p><div class="ks-rl"><div class="vacio">Cargando productos…</div></div>';
      traer('/' + c.k + '/').then(function (L) {
        var rl = $('.ks-rl', rm); if (!rl || CASA[i] !== c || !$('button.on[data-i="' + i + '"]', pl)) return;
        L = L.filter(function (x) { return x.hay && x.img; }).slice(0, 8);
        rl.innerHTML = L.length ? L.map(tarjeta).join('') : '<div class="vacio">Mirá todos los productos de ' + c.n.toLowerCase() + ' en la tienda.</div>';
      });
    }
    pl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) elegir(+b.getAttribute('data-i')); });
    elegir(0);
  }

  // ---------- medidor de espacios ----------
  var PRE = [['Estante de alacena', 60, 30, 35], ['Cajón de cocina', 50, 45, 10], ['Heladera', 55, 40, 20], ['Bajo mesada', 80, 50, 40], ['Placard', 90, 55, 40], ['Bajo la cama', 120, 60, 20]];
  function entra(esp, d) {
    // devuelve cuántas unidades entran en planta (rotando 90°) y apiladas no, o 0 si no entra
    var W = esp[0], D = esp[1], H = esp[2], a = d[0], b = d[1], c = d[2];
    if (c > H) return null;
    var o1 = a <= W && b <= D ? Math.floor(W / a) * Math.floor(D / b) : 0;
    var o2 = b <= W && a <= D ? Math.floor(W / b) * Math.floor(D / a) : 0;
    if (!o1 && !o2) return null;
    return o1 >= o2 ? { n: o1, w: a, p: b, c: Math.floor(W / a), f: Math.floor(D / b) } : { n: o2, w: b, p: a, c: Math.floor(W / b), f: Math.floor(D / a) };
  }
  function opciones(esp) {
    var out = [];
    MED.forEach(function (m) {
      if (/^(combo|set|promo)\b/i.test(m[1])) return;
      var mejor = null;
      m[3].forEach(function (d) { var r = entra(esp, d); if (!r) return; var uso = r.n * r.w * r.p / (esp[0] * esp[1]); if (!mejor || uso > mejor.uso) mejor = { d: d, r: r, uso: uso }; });
      if (mejor && mejor.uso > .35) out.push({ m: m, d: mejor.d, r: mejor.r, uso: mejor.uso });
    });
    out.sort(function (a, b) { return b.uso - a.uso; });
    var vistos = {};
    return out.filter(function (o) { var k = o.m[1].toLowerCase().replace(/\s+(gris|blanc[oa]|negr[oa]|natural|beige)\b.*/, ''); if (vistos[k]) return false; vistos[k] = 1; return true; }).slice(0, 6);
  }
  function medidor(sec) {
    var esp = PRE[0].slice(1), sel = 0, ops = [];
    var pre = $('.pre', sec), ins = $$('.ctl input', sec), lst = $('.lst', sec), caja = $('.esp', sec), res = $('.res', sec), cab = $('.cab span:last-child', sec), ver = $('.ver', sec);
    pre.innerHTML = PRE.map(function (p, i) { return '<button type="button" data-i="' + i + '"' + (i ? '' : ' class="on"') + '>' + p[0] + '</button>'; }).join('');
    function dibujar() {
      var o = ops[sel], maxW = Math.min(caja.parentNode.clientWidth - 28, 420), k = maxW / esp[0], alto = Math.max(60, Math.min(esp[1] * k, 280)); k = Math.min(k, alto / esp[1]);
      caja.style.width = esp[0] * k + 'px'; caja.style.height = esp[1] * k + 'px';
      cab.textContent = cm(esp[0]) + ' × ' + cm(esp[1]) + ' cm · alto ' + cm(esp[2]);
      var hijos = '';
      if (o) for (var f = 0; f < o.r.f; f++) for (var c = 0; c < o.r.c; c++) hijos += '<i style="left:' + (c * o.r.w * k + 1) + 'px;top:' + (f * o.r.p * k + 1) + 'px;width:' + (o.r.w * k - 3) + 'px;height:' + (o.r.p * k - 3) + 'px"></i>';
      caja.innerHTML = hijos;
      res.innerHTML = o ? 'Entran <b>' + o.r.n + '</b> ' + (o.r.n > 1 ? 'unidades' : 'unidad') + ' de ' + esc(o.m[1].toLowerCase()) + ' de ' + cm(o.d[0]) + ' × ' + cm(o.d[1]) + ' × ' + cm(o.d[2]) + ' cm y usás el <b>' + Math.round(o.uso * 100) + '%</b> del espacio.' : 'Probá con otras medidas.';
      ver.innerHTML = o ? '<span style="font:400 12.5px/1.4 var(--fb);color:#bdb6aa">Medidas de la descripción de cada producto.</span><a class="bt cl" href="/productos/' + o.m[0] + '/">ver producto ' + ICO.flecha + '</a>' : '';
    }
    function calcular() {
      ops = opciones(esp); sel = 0;
      lst.innerHTML = ops.length ? ops.map(function (o, i) { return '<button type="button" class="it' + (i ? '' : ' on') + '" data-i="' + i + '"><img src="' + CDN + o.m[2] + '" alt="" loading="lazy"><span><b>' + esc(o.m[1]) + '</b><span>' + cm(o.d[0]) + '×' + cm(o.d[1]) + '×' + cm(o.d[2]) + ' cm</span></span><em>' + o.r.n + '<small>' + (o.r.n > 1 ? 'entran' : 'entra') + '</small></em></button>'; }).join('') : '<div class="nada">Con esas medidas no encontramos un organizador que aproveche bien el espacio. Probá cambiando el alto o el fondo.</div>';
      dibujar();
    }
    pre.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var p = PRE[+b.getAttribute('data-i')]; esp = p.slice(1); ins.forEach(function (x, i) { x.value = esp[i]; }); $$('button', pre).forEach(function (q) { q.classList.toggle('on', q === b); }); calcular(); });
    ins.forEach(function (x, i) { x.value = esp[i]; x.addEventListener('input', function () { var v = parseFloat(String(x.value).replace(',', '.')); if (v > 0 && v < 400) { esp[i] = v; $$('button', pre).forEach(function (q) { q.classList.remove('on'); }); calcular(); } }); });
    lst.addEventListener('click', function (e) { var b = e.target.closest('.it'); if (!b) return; sel = +b.getAttribute('data-i'); $$('.it', lst).forEach(function (q) { q.classList.toggle('on', q === b); }); dibujar(); });
    window.addEventListener('resize', dibujar);
    calcular();
  }

  // ---------- antes / después ----------
  function comparar(sec) {
    var c = $('.ks-cmp', sec), r = $('input', c);
    r.addEventListener('input', function () { c.style.setProperty('--x', r.value + '%'); });
    var hecho = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en, io) { en.forEach(function (e) { if (e.isIntersecting && !hecho) { hecho = true; io.disconnect(); var t0 = null; function paso(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 2200), v = 50 + Math.sin(k * Math.PI * 2) * 30; c.style.setProperty('--x', v + '%'); r.value = v; if (k < 1) requestAnimationFrame(paso); } requestAnimationFrame(paso); } }); }, { threshold: .5 }).observe(c);
  }

  // ---------- portada ----------
  function portada() {
    var cont = $('.js-home-sections-container') || $('[data-store="home-slider"]'); if (!cont || $('.ks-home')) return;
    var tk = ['20% off abonando con transferencia', 'Showroom en Riviera Park, Nordelta', 'Venta mayorista a todo el país', 'Envíos a todo el país', 'La paz del orden'];
    var tkh = tk.concat(tk).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var home = h('<div class="ks ks-home">' +
      '<section class="ks-hero">' + vid('v01', 'autoplay') + '<span class="gr"></span><div class="in"><span class="et cl">Organizadores con diseño</span>' +
        '<h1>La paz<br>del <i>orden.</i></h1><p>Cajas, frascos, canastos y organizadores para cada rincón de tu casa, al mejor precio.</p>' +
        '<div class="cta"><a class="bt cl" href="#ks-plano">recorrer la casa ' + ICO.flecha + '</a><a class="bt ln" href="#ks-medir">medí tu espacio</a></div></div></section>' +
      '<div class="ks-tk"><div>' + tkh + '</div></div>' +

      '<section class="ks-pl" id="ks-plano"><div class="ks-in"><span class="et rv">Plano · tocá un ambiente</span><h2 class="rv">Recorré <em>tu casa.</em></h2><p class="sb rv">Cada ambiente tiene su orden. Elegí uno y mirá los organizadores pensados para ese lugar.</p>' +
        '<div class="ks-plano rv"></div><div class="ks-rm rv"></div></div></section>' +

      '<section class="ks-md" id="ks-medir"><div class="ks-in"><span class="et cl rv">Medidor</span><h2 class="rv">Medí tu <em>espacio.</em></h2><p class="sb rv">Elegí un lugar de la casa o cargá tus medidas, y te mostramos qué organizadores entran y cuántos, con las medidas reales de cada producto.</p>' +
        '<div class="pre rv"></div><div class="lay rv"><div><div class="ctl"><label><small>Ancho</small><input type="number" inputmode="decimal" min="1"><span>cm</span></label><label><small>Fondo</small><input type="number" inputmode="decimal" min="1"><span>cm</span></label><label><small>Alto</small><input type="number" inputmode="decimal" min="1"><span>cm</span></label></div>' +
        '<div class="vista" style="margin-top:10px"><div class="cab"><span>Vista desde arriba</span><span></span></div><div class="esp"></div><p class="res"></p></div></div>' +
        '<div><div class="lst"></div><div class="ver"></div></div></div></div></section>' +

      '<section class="ks-ad"><div class="ks-in"><div class="in2"><div><span class="et rv">Antes y después</span><h2 class="rv">De a <em>poquito.</em></h2><p class="sb rv">Una alacena real, ordenada con herméticos y frascos. Deslizá para ver la diferencia.</p>' +
        '<div class="ks-cmp rv"><img src="' + M + 'despues.jpg" alt="Después"><img class="an" src="' + M + 'antes.jpg" alt="Antes"><span class="et e1">Antes</span><span class="et e2">Después</span><span class="lin"><b>↔</b></span><input type="range" min="0" max="100" value="50" aria-label="Comparar antes y después"></div></div>' +
        '<div class="vd rv">' + vid('v07') + '</div></div>' +
        '<div class="pie rv"><p>Herméticos, frascos y etiquetas para que todo tenga su lugar.</p><a class="bt" href="/cocina/hermeticos/">ver herméticos</a></div></div></section>' +

      '<section class="ks-cb"><div class="ks-in"><span class="et rv">Ofertas</span><h2 class="rv">Ordená <em>por menos.</em></h2><div class="tabs rv"><button type="button" class="on" data-r="/combos-al-costo/">Combos al costo</button><button type="button" data-r="/50-off/">50% off</button><button type="button" data-r="/acrylic-basics/">Acrylic basics</button><button type="button" data-r="/textil-basics/">Textil basics</button></div><div class="ks-rl rv"></div></div></section>' +

      '<section class="ks-ps"><div class="ks-in"><span class="et rv">Según la psicología</span><h2 class="rv">La caja que <em>nunca abrís.</em></h2><p class="sb rv">Nadie guarda cosas viejas porque sí. Ordenar también es decidir qué se queda y qué se va.</p>' +
        '<div class="rw rv">' + ['p01', 'p02', 'p03', 'p04'].map(function (f) { return '<figure>' + img(f) + '</figure>'; }).join('') + '</div>' +
        '<div class="ft rv"><div><b>Vaciá</b><span>Sacá todo y mirá lo que realmente usás.</span></div><div><b>Agrupá</b><span>Juntá por categoría y por frecuencia de uso.</span></div><div><b>Contené</b><span>Cada grupo en su caja, frasco o canasto.</span></div></div></div></section>' +

      '<section class="ks-sh"><div class="ks-in"><div class="lay"><div><span class="et cl rv">Showroom</span><h2 class="rv">Vení a <em>conocernos.</em></h2><p class="sb rv">Recorré el showroom en Único Market Nordelta y tocá cada organizador antes de llevarlo.</p>' +
        '<div class="vv rv"><figure>' + vid('v02') + '</figure><figure>' + vid('v03') + '</figure></div></div>' +
        '<div class="ficha rv"><div class="r">' + ICO.pin + '<div><b>Único Market Nordelta · Riviera Park</b><span>Agustín M. García 8852, Edificio 1, Oficina 1</span></div></div>' +
        '<div class="r">' + ICO.tienda + '<div><b>Lunes a viernes</b><span>9 a 13 y 13:30 a 18 hs</span><b style="margin-top:6px">Sábados</b><span>10 a 14 hs · sin cita previa</span></div></div>' +
        '<div class="r">' + ICO.caja + '<div><b>Venta mayorista</b><span>A todo el país. Escribinos y te pasamos las condiciones.</span></div></div>' +
        '<div class="bts"><a class="bt" href="' + MAPA + '" target="_blank" rel="noopener">cómo llegar ' + ICO.flecha + '</a><a class="bt ln" href="/contacto/">contacto</a></div></div></div></div></section>' +

      '<section class="ks-re"><div class="ks-in"><span class="et rv">En redes</span><h2 class="rv">Ideas para <em>ordenar.</em></h2><div class="rw rv">' +
        [['v04', 'Cajones y heladera', 'Todo dividido y a la vista'], ['v05', 'Recorrida por el showroom', 'Cajas, canastos y acrílicos'], ['v06', 'Lo más de lo más', 'Visita al showroom'], ['v08', 'Orden en la cocina', 'Herméticos y frascos'], ['v09', 'Para que tu casa quede impecable', 'Showroom Nordelta']].map(function (q) {
          return '<figure><div class="vd">' + vid(q[0]) + '</div><figcaption>' + q[1] + '<span>' + q[2] + '</span></figcaption></figure>';
        }).join('') + '</div><div style="margin-top:20px" class="rv"><a class="bt" href="' + IG + '" target="_blank" rel="noopener">@kontainershop ' + ICO.flecha + '</a></div></div></section>' +

      '<div class="ks-be"><div class="g">' + BENEF + '</div></div>' +
      '<section class="ks-fin"><div class="ks-in"><span class="lg rv">Kontainer<br>Shop</span><h3 class="rv">Un lugar para cada cosa.</h3><p class="rv">Organizadores con diseño · Nordelta, Buenos Aires</p><a class="bt rv" href="/productos/">ver todos los productos ' + ICO.flecha + '</a></div></section>' +
    '</div>');
    cont.parentNode.insertBefore(home, cont);
    body.classList.add('ks-on');
    revelar(home); videosVisibles(home);
    plano($('.ks-pl', home)); medidor($('.ks-md', home)); comparar($('.ks-ad', home));
    var cb = $('.ks-cb', home), rl = $('.ks-rl', cb);
    function ofertas(r) { rl.innerHTML = ''; traer(r).then(function (L) { rl.innerHTML = L.filter(function (x) { return x.img; }).slice(0, 10).map(tarjeta).join(''); }); }
    $('.tabs', cb).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('.tabs button', cb).forEach(function (q) { q.classList.toggle('on', q === b); }); ofertas(b.getAttribute('data-r')); });
    ofertas('/combos-al-costo/');
    $$('a[href^="#ks-"]', home).forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' }); } }); });
  }

  // ---------- categorías ----------
  var SUBS = {
    cocina: [['cocina/frascos', 'Frascos'], ['cocina/hueveras', 'Hueveras'], ['cocina/alacena', 'Alacena'], ['cocina/heladera', 'Heladera'], ['cocina/cajones', 'Cajones'], ['cocina/bandejas', 'Bandejas'], ['cocina/escurridores', 'Escurridores'], ['cocina/hermeticos', 'Herméticos']],
    bano: [['bano/make-up-skincare', 'Make up & skincare'], ['bano/ducha', 'Ducha'], ['bano/cajones1', 'Cajones'], ['bano/cestos-de-ropa', 'Cestos de ropa'], ['bano/varios', 'Varios']],
    laundry: [['laundry/cestos-de-ropa1', 'Cestos de ropa'], ['laundry/organizadores', 'Organizadores'], ['laundry/cestos-de-basura2', 'Cestos de basura']],
    vestidor: [['vestidor/organizadores1', 'Organizadores'], ['vestidor/cajones2', 'Cajones'], ['vestidor/accesorios', 'Accesorios'], ['vestidor/perchas', 'Perchas']],
    organizadores2: [['organizadores2/con-tapa', 'Con tapa'], ['organizadores2/sin-tapa', 'Sin tapa']],
    'home-office': [['home-office/escritorio', 'Escritorio'], ['home-office/cajones3', 'Cajones']],
    kids: [['kids/organizadores-de-juguetes', 'Juguetes'], ['kids/organizadores-de-ropa1', 'Ropa']],
    bamboo: [['bamboo/cocina1', 'Cocina'], ['bamboo/bano1', 'Baño'], ['bamboo/oficina', 'Oficina'], ['bamboo/varios1', 'Varios']]
  };
  var GEN = [['combos-al-costo', 'Combos al costo'], ['50-off', '50% off'], ['cocina', 'Cocina'], ['bano', 'Baño'], ['laundry', 'Laundry'], ['vestidor', 'Vestidor'], ['organizadores2', 'Contenedores'], ['home-office', 'Home office'], ['kids', 'Kids'], ['bamboo', 'Bamboo']];
  function categoria() {
    var tb = $('.js-product-table'); if (!tb || $('.ks-cat')) return;
    body.classList.add('ks-c');
    var partes = location.pathname.split('/').filter(Boolean), raiz = partes[0] || 'productos', ruta = partes.join('/');
    var h1 = $('h1'), titulo = h1 ? lindo(h1.textContent.toLowerCase()) : 'Productos';
    var cs = null; CASA.forEach(function (c) { if (c.k === raiz) cs = c; });
    var chips = SUBS[raiz] ? [[raiz, 'Todo']].concat(SUBS[raiz]) : GEN;
    var b = h('<div class="ks ks-cat"><div class="in"><span class="et">' + (cs ? cs.s + ' · ambiente' : 'Kontainer Shop') + '</span><h1>' + esc(titulo) + '</h1><p>' + (cs ? cs.d : 'Organizadores con diseño al mejor precio.') + ' 20% off abonando con transferencia.</p>' +
      '<div class="ch">' + chips.map(function (c) { return '<a href="/' + c[0] + '/"' + (c[0] === ruta ? ' class="on"' : '') + '>' + c[1] + '</a>'; }).join('') + '</div>' +
      '<div class="mi">' + ICO.regla + '<span>No sabés qué medida te sirve. Probá el medidor de espacios.</span><a href="/#ks-medir">medir</a></div></div></div>');
    var hc = h1 && (h1.closest('section') || h1.closest('.container') || h1.parentNode);
    if (hc && !hc.contains(tb)) { hc.parentNode.insertBefore(b, hc); hc.style.display = 'none'; }
    else { var ref = tb.closest('section') || tb; ref.parentNode.insertBefore(b, ref); if (h1) h1.style.display = 'none'; }
  }

  // ---------- descripción con medidas ----------
  var MATS = [[/acr[ií]lic/i, 'Acrílico'], [/bamb[uo]/i, 'Bamboo'], [/lino/i, 'Tipo lino'], [/vidrio/i, 'Vidrio'], [/acero|inox/i, 'Acero'], [/metal/i, 'Metal'], [/reciclad/i, 'Plástico reciclado'], [/rattan/i, 'Rattan'], [/madera/i, 'Madera'], [/cer[aá]mica/i, 'Cerámica'], [/tela|textil/i, 'Textil'], [/pl[aá]stic/i, 'Plástico'], [/herm[eé]tic/i, 'Hermético'], [/apilable/i, 'Apilable'], [/plegable/i, 'Plegable'], [/ruedas/i, 'Con ruedas']];
  function isoCaja(d) {
    var m = Math.max(d[0], d[1], d[2]), L = d[0] / m * 62, A = d[1] / m * 40, H = d[2] / m * 52; L = Math.max(L, 14); A = Math.max(A, 10); H = Math.max(H, 8);
    var x0 = 60 - (L - A) * .43, y0 = 88, c = .866;
    var p = function (x, y) { return x.toFixed(1) + ',' + y.toFixed(1); };
    var A1 = [x0, y0], B1 = [x0 + L * c, y0 - L * .5], C1 = [x0 + L * c - A * c, y0 - L * .5 - A * .5], D1 = [x0 - A * c, y0 - A * .5];
    var up = function (q) { return [q[0], q[1] - H]; };
    return '<svg viewBox="0 0 120 100" fill="none" stroke="#262626" stroke-width="1.3" stroke-linejoin="round">' +
      '<polygon points="' + [A1, B1, up(B1), up(A1)].map(function (q) { return p(q[0], q[1]); }).join(' ') + '" fill="#EEEAE3"/>' +
      '<polygon points="' + [A1, D1, up(D1), up(A1)].map(function (q) { return p(q[0], q[1]); }).join(' ') + '" fill="#E2DBCF"/>' +
      '<polygon points="' + [up(A1), up(B1), up(C1), up(D1)].map(function (q) { return p(q[0], q[1]); }).join(' ') + '" fill="#fff"/>' +
      '<text x="' + ((A1[0] + B1[0]) / 2 + 4) + '" y="' + ((A1[1] + B1[1]) / 2 + 11) + '" font-family="DM Mono,monospace" font-size="8" fill="#B38B5D" stroke="none">' + cm(d[0]) + '</text>' +
      '<text x="' + ((A1[0] + D1[0]) / 2 - 16) + '" y="' + ((A1[1] + D1[1]) / 2 + 11) + '" font-family="DM Mono,monospace" font-size="8" fill="#B38B5D" stroke="none">' + cm(d[1]) + '</text>' +
      '<text x="' + (B1[0] + 3) + '" y="' + (B1[1] - H / 2) + '" font-family="DM Mono,monospace" font-size="8" fill="#B38B5D" stroke="none">' + cm(d[2]) + '</text></svg>';
  }
  function descripcion() {
    var uc = $('[data-store^="product-description"] .user-content'); if (!uc || $('.ks-ds')) return;
    var lineas = []; $$('p, li, h3, h4, h5, div', uc).forEach(function (e) { if (e.children.length && !/^(SPAN|B|STRONG|EM|I|BR)$/.test(e.children[0].tagName)) return; var t = e.textContent.replace(/\s+/g, ' ').trim(); if (t) lineas.push(t); });
    if (!lineas.length) { var t0 = uc.textContent.replace(/\s+/g, ' ').trim(); if (t0) lineas = [t0]; }
    var todo = lineas.join(' · '), dims = [], re = /(?:([A-Za-zÁÉÍÓÚáéíóúñ]+)\s*:?\s*)?(\d+(?:[.,]\d+)?)\s*(?:cm)?\s*[xX\*×]\s*(\d+(?:[.,]\d+)?)\s*(?:cm)?\s*[xX\*×]\s*(\d+(?:[.,]\d+)?)/g, m;
    while ((m = re.exec(todo))) { var d = [m[2], m[3], m[4]].map(function (x) { return parseFloat(x.replace(',', '.')); }); if (d.every(function (x) { return x > 0 && x < 300; })) dims.push({ d: d, n: m[1] && !/^(medidas?|de|y|cm)$/i.test(m[1]) ? lindo(m[1]) : '' }); }
    var texto = lineas.filter(function (l) { return !/^\s*(medidas?)\s*:?\s*$/i.test(l) && !/^[\d\s.,xX*×cm()]+$/.test(l.replace(/[A-Za-zÁÉÍÓÚáéíóúñ]+\s*:/, '')); });
    var nombre = ($('.js-product-name') || {}).textContent || '';
    var mats = []; MATS.forEach(function (q) { if (q[0].test(todo + ' ' + nombre) && mats.indexOf(q[1]) < 0 && !(q[1] === 'Plástico' && mats.indexOf('Plástico reciclado') >= 0)) mats.push(q[1]); });
    if (!dims.length && !texto.length) return;
    var html = '<div class="ks ks-ds"><div class="hd"><b>Ficha · medidas</b><span>' + (dims.length ? 'en centímetros' : '') + '</span></div>';
    if (dims.length) html += '<div class="bx"><div class="iso">' + isoCaja(dims[0].d) + '</div><div class="tm">' + dims.slice(0, 4).map(function (q, i) { return '<button type="button" data-i="' + i + '"' + (i ? '' : ' class="on"') + '><span>' + cm(q.d[0]) + ' × ' + cm(q.d[1]) + ' × ' + cm(q.d[2]) + '</span><small>' + (q.n || (dims.length > 1 ? 'opción ' + (i + 1) : 'largo × ancho × alto')) + '</small></button>'; }).join('') + '</div></div>';
    if (texto.length) html += '<div class="tx">' + texto.map(function (t) { return '<p>' + esc(lindo(t)) + '</p>'; }).join('') + '</div>';
    if (mats.length) html += '<div class="mt">' + mats.slice(0, 5).map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>';
    if (dims.length) html += '<div class="en"><b>' + ICO.regla + 'Entra en tu espacio</b><div class="ip"><label><small>Ancho</small><input type="number" inputmode="decimal" placeholder="cm"></label><label><small>Fondo</small><input type="number" inputmode="decimal" placeholder="cm"></label><label><small>Alto</small><input type="number" inputmode="decimal" placeholder="cm"></label></div><div class="rs">Cargá las medidas del lugar donde lo vas a usar.</div></div>';
    html += '</div>';
    var box = h(html); uc.parentNode.insertBefore(box, uc);
    var cont = uc.closest('[data-store^="product-description"]'), form = $('#product_form');
    if (cont && form && cont.compareDocumentPosition(form) & Node.DOCUMENT_POSITION_PRECEDING) { var fx = $('.ks-fx'); (fx || form).insertAdjacentElement('afterend', box); }
    body.classList.add('ks-dsok');
    if (!dims.length) return;
    var cur = 0;
    function probar() {
      var v = $$('.en input', box).map(function (x) { return parseFloat(String(x.value).replace(',', '.')); }), rs = $('.en .rs', box);
      if (!v.every(function (x) { return x > 0; })) { rs.className = 'rs'; rs.textContent = 'Cargá las medidas del lugar donde lo vas a usar.'; return; }
      var r = entra(v, dims[cur].d);
      if (r) { rs.className = 'rs si'; rs.innerHTML = 'Entra. En ese espacio te caben <b>' + r.n + '</b> ' + (r.n > 1 ? 'unidades' : 'unidad') + ' una al lado de la otra.'; }
      else { rs.className = 'rs no'; rs.textContent = 'Esta medida no entra en ese espacio.' + (dims.length > 1 ? ' Probá con otra opción de tamaño.' : ''); }
    }
    $('.tm', box).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = +b.getAttribute('data-i'); $$('.tm button', box).forEach(function (q) { q.classList.toggle('on', q === b); }); $('.iso', box).innerHTML = isoCaja(dims[cur].d); probar(); });
    $$('.en input', box).forEach(function (x) { x.addEventListener('input', probar); });
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('.js-product-name'), form = $('#product_form');
    if (!nm || !form || $('.ks-px')) return;
    body.classList.add('ks-p');
    var nombre = nm.textContent.trim();
    if (!$('.ks-fx')) {
      var pd = $('#price_display') || $('.js-price-display'), sinPrecio = !pd || !/\d/.test(pd.textContent);
      var precio = pd ? (+pd.getAttribute('data-product-price') || 0) / 100 : 0;
      form.insertAdjacentElement('afterend', h('<div class="ks ks-fx">' +
        (sinPrecio ? '<a class="wab" href="https://wa.me/541123869691?text=' + encodeURIComponent('Hola Kontainer! Quería consultar el precio de este producto: ' + nombre + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">' + ICO.wa + ' consultar precio por whatsapp</a>' :
          '<div class="tr">' + ICO.banco + '<div><b>' + plata(precio * .8) + '</b>abonando con transferencia bancaria (20% off)</div></div>') +
        '<div class="ch"><span>Showroom Nordelta</span><span>Envíos a todo el país</span></div></div>'));
    }
    descripcion();
    var bc = $$('.breadcrumbs a, .breadcrumb a, [class*="breadcrumb"] a').map(function (a) { return new URL(a.href, location.href).pathname; }).filter(function (p) { return p !== '/' && p.indexOf('/productos/') !== 0; });
    var ruta = bc.length ? bc[bc.length - 1] : '/combos-al-costo/';
    var bloque = h('<section class="ks ks-px"><div class="ks-in"><span class="et rv">Completá el orden</span><h2 class="rv">Para el mismo <em>rincón.</em></h2><div class="ks-rl rv"></div>' +
      '<div class="vv rv"><figure>' + vid('v10') + '</figure><figure>' + vid('v11') + '</figure><figure>' + img('f01') + '</figure><figure>' + img('f02') + '</figure></div>' +
      '<div class="ks-be rv"><div class="g">' + BENEF + '</div></div></div></section>');
    var ref = $('#related-products') || $('[data-store="related-products"]');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    traer(ruta).then(function (L) {
      var aqui = location.pathname.replace(/\/?$/, '/');
      L = L.filter(function (x) { return x.hay && x.img && x.u !== aqui; }).slice(0, 8);
      if (!L.length) return traer('/combos-al-costo/').then(function (L2) { $('.ks-rl', bloque).innerHTML = L2.filter(function (x) { return x.img && x.u !== aqui; }).slice(0, 8).map(tarjeta).join(''); });
      $('.ks-rl', bloque).innerHTML = L.map(tarjeta).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent.replace(/\D/g, ''), 10) || 0 : 0; }
  function subtotal() {
    var e = $('.js-cart-subtotal[data-priceraw]') || $('.js-ajax-cart-total[data-priceraw]');
    if (e && +e.getAttribute('data-priceraw')) return +e.getAttribute('data-priceraw') / 100;
    var s = $('.cart-subtotal'); if (!s) return 0;
    var t = (s.textContent.match(/\$\s*[\d.]+(,\d+)?/) || [])[0]; return t ? +t.replace(/[^\d,]/g, '').replace(',', '.') : 0;
  }
  function sugerencias() {
    var lista = $('.js-ajax-cart-list'); if (!lista) return;
    if (!cantidad() && !$('.js-cart-item', lista)) { quitar($('.ks-cx')); return; }
    var cx = $('.ks-cx'), s = subtotal();
    if (!cx) {
      cx = h('<div class="ks-cx"><div class="tt"><span>Sumale orden</span><span>★</span></div><div class="tf">' + ICO.banco + '<span></span></div><div class="gr"></div></div>');
      lista.insertAdjacentElement('afterend', cx);
      var txt = lista.textContent.toLowerCase();
      traer('/combos-al-costo/').then(function (L) {
        L = L.filter(function (x) { return x.hay && x.img && txt.indexOf(x.n.toLowerCase().slice(0, 18)) < 0; }).slice(0, 3);
        $('.gr', cx).innerHTML = L.map(function (x) { return '<a class="it" href="' + x.u + '"><img src="' + x.img + '" alt="" loading="lazy"><b>' + esc(x.n) + '</b><em>' + plata(x.precio) + '</em></a>'; }).join('');
        if (!L.length) quitar($('.gr', cx));
      });
    }
    $('.tf span', cx).innerHTML = s ? 'Abonando con transferencia pagás <b>' + plata(s * .8) + '</b> y ahorrás ' + plata(s * .2) + '.' : '<b>20% off</b> abonando con transferencia bancaria.';
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(sugerencias, 700); }).observe(w, { childList: true, characterData: true, subtree: true });
    sugerencias(); setInterval(sugerencias, 2000);
  }

  // ---------- comunes ----------
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function iniciar() {
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito(); firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
