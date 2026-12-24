const brewLocale=(()=>{
const labels={
 "Browser storage unavailable. Export a backup before closing.": [
  "تعذر التخزين. صدّر نسخة قبل الإغلاق",
  "No hay espacio disponible. Exporta una copia antes de cerrar"
 ],
 "Unable to save. Check browser storage.": [
  "تعذر الحفظ. تحقق من مساحة المتصفح",
  "No se pudo guardar. Revisa el almacenamiento"
 ],
 "New brew": [
  "تحضير جديد",
  "Preparar"
 ],
 "Brews": [
  "التحضيرات",
  "Historial"
 ],
 "Bags": [
  "الأكياس",
  "Bolsas"
 ],
 "Summary": [
  "الملخص",
  "Resumen"
 ],
 "Washed": [
  "مغسولة",
  "Lavado"
 ],
 "Natural": [
  "مجففة",
  "Natural"
 ],
 "Honey": [
  "عسلية",
  "Honey"
 ],
 "Anaerobic natural": [
  "مجففة لاهوائيًا",
  "Natural anaeróbico"
 ],
 "Anaerobic washed": [
  "مغسولة لاهوائيًا",
  "Lavado anaeróbico"
 ],
 "Carbonic maceration": [
  "نقع كربوني",
  "Maceración carbónica"
 ],
 "Wet hulled": [
  "تقشير رطب",
  "Trillado húmedo"
 ],
 "Pulped natural": [
  "مجففة منزوعة اللب",
  "Natural despulpado"
 ],
 "Semi-washed": [
  "شبه مغسولة",
  "Semilavado"
 ],
 "Thermal shock": [
  "صدمة حرارية",
  "Choque térmico"
 ],
 "Co-fermented": [
  "تخمير مشترك",
  "Cofermentado"
 ],
 "Experimental": [
  "تجريبية",
  "Experimental"
 ],
 "French press": [
  "مكبس فرنسي",
  "Prensa francesa"
 ],
 "Espresso machine": [
  "آلة إسبريسو",
  "Máquina de espresso"
 ],
 "Moka pot": [
  "موكا بوت",
  "Cafetera italiana"
 ],
 "Cold brew": [
  "تحضير بارد",
  "Extracción en frío"
 ],
 "Cezve": [
  "ركوة",
  "Cezve"
 ],
 "Variety:": [
  "السلالة",
  "Variedad"
 ],
 "Roast:": [
  "التحميص",
  "Tueste"
 ],
 "Roasted by": [
  "المحمصة",
  "Tostado por"
 ],
 "Clear": [
  "مسح",
  "Borrar"
 ],
 "Not rated": [
  "بلا تقييم",
  "Sin valorar"
 ],
 "Edit brew": [
  "تعديل التحضير",
  "Editar preparación"
 ],
 "Let’s brew!": [
  "لنحضّر القهوة!",
  "¡Preparemos café!"
 ],
 "brew logged": [
  "تحضير مسجل",
  "preparación registrada"
 ],
 "brews logged": [
  "تحضيرات مسجلة",
  "preparaciones registradas"
 ],
 "Repeat recipe": [
  "تكرار الوصفة",
  "Repetir receta"
 ],
 "Start": [
  "ابدأ",
  "Empezar"
 ],
 "Water temp (°C)": [
  "حرارة الماء (°م)",
  "Temperatura del agua (°C)"
 ],
 "e.g. 93": [
  "مثل 93",
  "Ej. 93"
 ],
 "Coffee (g)": [
  "البن (غ)",
  "Café (g)"
 ],
 "Ratio (1 : x)": [
  "النسبة (1 : س)",
  "Proporción (1 : x)"
 ],
 "Water (g)": [
  "الماء (غ)",
  "Agua (g)"
 ],
 "Grind setting": [
  "درجة الطحن",
  "Ajuste de molienda"
 ],
 "e.g. 24 clicks": [
  "مثل 24 نقرة",
  "Ej. 24 clics"
 ],
 "Delete": [
  "حذف",
  "Eliminar"
 ],
 "Cancel": [
  "إلغاء",
  "Cancelar"
 ],
 "Create new brew": [
  "إنشاء تحضير جديد",
  "Crear preparación"
 ],
 "Save brew": [
  "حفظ التحضير",
  "Guardar preparación"
 ],
 "Thaw this bag before brewing.": [
  "أذب ثلج الكيس قبل التحضير.",
  "Descongela la bolsa antes de preparar."
 ],
 "Thaw a frozen dose first in Bags → Freezer.": [
  "أذب جرعة أولًا من الأكياس ← المجمّد.",
  "Descongela una dosis en Bolsas → Congelador."
 ],
 "Check bloom seconds and number of pours.": [
  "تحقق من وقت التزهير وعدد الصبّات.",
  "Revisa la preinfusión y los vertidos."
 ],
 "Resting": [
  "استراحة",
  "Reposo"
 ],
 "Enter whole minutes.": [
  "أدخل الدقائق كعدد صحيح.",
  "Introduce minutos enteros."
 ],
 "Enter seconds from 0 to 59.": [
  "أدخل الثواني من 0 إلى 59.",
  "Indica entre 0 y 59 segundos."
 ],
 "Roast date must be on or before the brew date.": [
  "يجب ألا يتجاوز تاريخ التحميص تاريخ التحضير.",
  "El tueste debe ser anterior o igual a la preparación."
 ],
 "Enter a positive dose, ratio and water weight.": [
  "أدخل قيمًا موجبة للجرعة والنسبة والماء.",
  "La dosis, la proporción y el agua deben ser positivas."
 ],
 "Enter a water temperature from 0 to 100 °C.": [
  "أدخل حرارة بين 0 و100 °م.",
  "Indica una temperatura entre 0 y 100 °C."
 ],
 "Delete this brew of": [
  "هل تحذف تحضير",
  "¿Eliminar esta preparación de"
 ],
 "Replace the current draft?": [
  "استبدال المسودة الحالية؟",
  "¿Reemplazar el borrador actual?"
 ],
 "Coffee": [
  "القهوة",
  "Café"
 ],
 "Water": [
  "الماء",
  "Agua"
 ],
 "Ratio": [
  "النسبة",
  "Proporción"
 ],
 "Method": [
  "الطريقة",
  "Método"
 ],
 "Brew time": [
  "مدة التحضير",
  "Tiempo de preparación"
 ],
 "Filter": [
  "المرشح",
  "Filtro"
 ],
 "Water recipe": [
  "وصفة الماء",
  "Receta de agua"
 ],
 "Temperature": [
  "الحرارة",
  "Temperatura"
 ],
 "Grinder": [
  "المطحنة",
  "Molino"
 ],
 "Cost": [
  "التكلفة",
  "Coste"
 ],
 "Brewed for": [
  "لمن حضرت القهوة؟",
  "Preparado para"
 ],
 "Me": [
  "لي",
  "Para mí"
 ],
 "Others": [
  "للآخرين",
  "Para otros"
 ],
 "I drank": [
  "شربت",
  "Bebí"
 ],
 "Finished brew": [
  "القهوة الناتجة",
  "Volumen final"
 ],
 "Caffeine logged": [
  "الكافيين المسجل",
  "Cafeína registrada"
 ],
 "Est. caffeine": [
  "الكافيين التقديري",
  "Cafeína estimada"
 ],
 "Roaster": [
  "المحمصة",
  "Tostador"
 ],
 "Origin": [
  "المنشأ",
  "Origen"
 ],
 "Producer": [
  "المنتج",
  "Productor"
 ],
 "Variety": [
  "السلالة",
  "Variedad"
 ],
 "Process": [
  "المعالجة",
  "Proceso"
 ],
 "Roast level": [
  "درجة التحميص",
  "Nivel de tueste"
 ],
 "Roast date": [
  "تاريخ التحميص",
  "Fecha de tueste"
 ],
 "Bean rest": [
  "استراحة البن",
  "Reposo del café"
 ],
 "Bag size": [
  "وزن الكيس",
  "Peso de la bolsa"
 ],
 "Bag rating": [
  "تقييم الكيس",
  "Valoración de la bolsa"
 ],
 "Recipe": [
  "الوصفة",
  "Receta"
 ],
 "Pour structure": [
  "تفاصيل الصب",
  "Vertidos"
 ],
 "My intake": [
  "استهلاكي",
  "Mi consumo"
 ],
 "Brew notes": [
  "ملاحظات التحضير",
  "Notas de preparación"
 ],
 "Next time": [
  "المرة القادمة",
  "Próxima vez"
 ],
 "Change": [
  "تغيير",
  "Cambiar"
 ],
 "Coffee bag": [
  "كيس القهوة",
  "Bolsa de café"
 ],
 "Settings": [
  "الإعدادات",
  "Ajustes"
 ],
 "Customise menus": [
  "تخصيص القوائم",
  "Personalizar menús"
 ],
 "Export backup": [
  "تصدير نسخة احتياطية",
  "Exportar copia de seguridad"
 ],
 "Restore backup": [
  "استعادة نسخة احتياطية",
  "Restaurar copia de seguridad"
 ],
 "Merge saved bags and": [
  "دمج الأكياس المحفوظة مع",
  "¿Combinar las bolsas guardadas con"
 ],
 "? Existing entries will be kept.": [
  "؟ سنحتفظ بالسجلات الحالية.",
  "? Se conservarán los datos actuales."
 ],
 "Choose a valid Brew or older Crema backup.": [
  "اختر نسخة احتياطية صالحة من Brew أو Crema.",
  "Elige una copia válida de Brew o Crema."
 ],
 "Bag": [
  "كيس",
  "Bolsa"
 ],
 "Unrated": [
  "بلا تقييم",
  "Sin valorar"
 ],
 "Finished": [
  "منتهية",
  "Terminadas"
 ],
 "Freezer": [
  "المجمّد",
  "Congelador"
 ],
 "Open": [
  "مفتوحة",
  "Abiertas"
 ],
 "Tasting notes": [
  "إيحاءات التذوق",
  "Notas de cata"
 ],
 "g coffee": [
  "غ بن",
  "g de café"
 ],
 "g water": [
  "غ ماء",
  "g de agua"
 ],
 "Purchased": [
  "تاريخ الشراء",
  "Comprado"
 ],
 "Roasted": [
  "تاريخ التحميص",
  "Tostado"
 ],
 "Unopened · Open this bag when you’re ready to brew.": [
  "مغلق · افتح الكيس عندما تستعد للتحضير.",
  "Bolsa cerrada. Ábrela cuando quieras preparar café."
 ],
 "g used": [
  "غ مستخدم",
  "g usados"
 ],
 "g bag": [
  "غ للكيس",
  "g por bolsa"
 ],
 "g left": [
  "غ متبقي",
  "g restantes"
 ],
 "Price": [
  "السعر",
  "Precio"
 ],
 "Used": [
  "المستخدم",
  "Usado"
 ],
 "Left": [
  "المتبقي",
  "Restante"
 ],
 "Country": [
  "البلد",
  "País"
 ],
 "Region": [
  "المنطقة",
  "Región"
 ],
 "Resting target": [
  "فترة الراحة المستهدفة",
  "Reposo deseado"
 ],
 "Caffeine": [
  "الكافيين",
  "Cafeína"
 ],
 "Bag price": [
  "سعر الكيس",
  "Precio de la bolsa"
 ],
 "Cost brewed": [
  "تكلفة المستخدم",
  "Coste preparado"
 ],
 "Avg. per brew": [
  "متوسط التحضير",
  "Media por preparación"
 ],
 "Roast": [
  "التحميص",
  "Tueste"
 ],
 "Purchase": [
  "الشراء",
  "Compra"
 ],
 "Edit bag": [
  "تعديل الكيس",
  "Editar bolsa"
 ],
 "Reopen bag": [
  "إعادة فتح الكيس",
  "Reabrir bolsa"
 ],
 "Finish bag": [
  "إنهاء الكيس",
  "Terminar bolsa"
 ],
 "Open bag": [
  "فتح الكيس",
  "Abrir bolsa"
 ],
 "Start another bag": [
  "بدء كيس آخر",
  "Empezar otra bolsa"
 ],
 "Brew again": [
  "تحضير مجددًا",
  "Volver a preparar"
 ],
 "Delete bag": [
  "حذف الكيس",
  "Eliminar bolsa"
 ],
 "Delete bag?": [
  "حذف الكيس؟",
  "¿Eliminar la bolsa?"
 ],
 "Remove": [
  "إزالة",
  "Quitar"
 ],
 "from Bags and coffee purchases? This also removes any frozen doses.": [
  "من الأكياس والمشتريات؟ ستُحذف الجرعات المجمدة أيضًا.",
  "de tus bolsas y compras? También se borrarán las dosis congeladas."
 ],
 "Your": [
  "لديك",
  "Tus"
 ],
 "will stay in Brews unless you select the option below.": [
  "ستبقى في السجل ما لم تحدد الخيار أدناه.",
  "seguirán en el historial salvo que marques la opción siguiente."
 ],
 "Also delete": [
  "حذف أيضًا",
  "Eliminar también"
 ],
 "linked brew": [
  "تحضير مرتبط",
  "preparación vinculada"
 ],
 "Delete bag and": [
  "حذف الكيس مع",
  "Eliminar bolsa y"
 ],
 "Unknown origin": [
  "منشأ غير معروف",
  "Origen desconocido"
 ],
 "Total brew time": [
  "إجمالي مدة التحضير",
  "Tiempo total de preparación"
 ],
 "No open bags. Check Resting for unopened coffees.": [
  "لا توجد أكياس مفتوحة. تحقق من الأكياس في الاستراحة.",
  "No hay bolsas abiertas. Consulta las que están en reposo."
 ],
 "No unopened bags. Add a bag and choose Resting.": [
  "لا توجد أكياس مغلقة. أضف كيسًا واختر استراحة.",
  "No hay bolsas cerradas. Añade una bolsa y elige Reposo."
 ],
 "Open a bag’s details to freeze it or store individual doses.": [
  "افتح تفاصيل الكيس لتجميده أو حفظ جرعات منفردة.",
  "Abre los detalles de una bolsa para congelarla o guardar dosis individuales."
 ],
 "No finished bags yet.": [
  "لا توجد أكياس منتهية بعد.",
  "Aún no hay bolsas terminadas."
 ],
 "Your coffees": [
  "قهوتك",
  "Tus cafés"
 ],
 "+ Add bag": [
  "+ إضافة كيس",
  "+ Añadir bolsa"
 ],
 "No matching bags.": [
  "لا توجد أكياس مطابقة.",
  "No hay bolsas que coincidan."
 ],
 "Remaining": [
  "المتبقي",
  "Restante"
 ],
 "Frozen": [
  "مجمّد",
  "Congelado"
 ],
 "Unopened": [
  "مغلق",
  "Sin abrir"
 ],
 "g frozen": [
  "غ مجمّد",
  "g congelados"
 ],
 "Bag status": [
  "حالة الكيس",
  "Estado de la bolsa"
 ],
 "Resting bags stay out of the brew menu until opened.": [
  "لا تظهر الأكياس في قائمة التحضير حتى تُفتح.",
  "Las bolsas en reposo aparecen en el menú al abrirlas."
 ],
 "Coffee name": [
  "اسم القهوة",
  "Nombre del café"
 ],
 "e.g. Halo Beriti": [
  "مثل هالو بيريتي",
  "Ej. Halo Beriti"
 ],
 "Roaster name": [
  "اسم المحمصة",
  "Nombre del tostador"
 ],
 "Yirgacheffe": [
  "يرغاتشيف",
  "Yirgacheffe"
 ],
 "Farmer / producer": [
  "المزارع أو المنتج",
  "Agricultor o productor"
 ],
 "Farmer or washing station": [
  "المزارع أو محطة الغسل",
  "Agricultor o estación de lavado"
 ],
 "e.g. SL28, SL34": [
  "مثل SL28 وSL34",
  "Ej. SL28, SL34"
 ],
 "Bag size (g)": [
  "وزن الكيس (غ)",
  "Peso de la bolsa (g)"
 ],
 "e.g. 250": [
  "مثل 250",
  "Ej. 250"
 ],
 "Bag price (OMR)": [
  "سعر الكيس (OMR)",
  "Precio de la bolsa (OMR)"
 ],
 "e.g. 5.500": [
  "مثل 5.500",
  "Ej. 5,500"
 ],
 "Purchase date": [
  "تاريخ الشراء",
  "Fecha de compra"
 ],
 "Add bag": [
  "إضافة كيس",
  "Añadir bolsa"
 ],
 "Save bag": [
  "حفظ الكيس",
  "Guardar bolsa"
 ],
 "Set a resting target of 0 to 3650 whole days.": [
  "أدخل عدد أيام من 0 إلى 3650.",
  "Indica de 0 a 3650 días enteros."
 ],
 "Enter a non-negative caffeine rate.": [
  "أدخل معدل كافيين غير سالب.",
  "La cafeína no puede ser negativa."
 ],
 "Check the bag size against the frozen and used weights.": [
  "تحقق من وزن الكيس مقارنة بالمجمّد والمستخدم.",
  "Comprueba el peso de la bolsa, el café usado y el congelado."
 ],
 "Enter a coffee name or country.": [
  "أدخل اسم القهوة أو بلدها.",
  "Introduce un nombre o un país."
 ],
 "Enter a positive weight in grams.": [
  "أدخل وزنًا موجبًا بالغرام.",
  "Introduce un peso positivo en gramos."
 ],
 "Enter a non-negative OMR amount with up to three decimal places.": [
  "أدخل مبلغًا غير سالب بحد أقصى ثلاث منازل عشرية.",
  "Introduce un importe no negativo con hasta tres decimales."
 ],
 "The roast date must be on or before the first brew.": [
  "يجب ألا يتجاوز التحميص تاريخ أول تحضير.",
  "El tueste debe ser anterior o igual a la primera preparación."
 ],
 "Could not save your grinders. Check browser storage.": [
  "تعذر حفظ المطاحن. تحقق من مساحة المتصفح.",
  "No se pudieron guardar los molinos. Revisa el almacenamiento."
 ],
 "Custom": [
  "مخصص",
  "Personalizado"
 ],
 "Mint": [
  "نعناعي",
  "Menta"
 ],
 "Colour changed for this session only.": [
  "تغيّر اللون لهذه الجلسة فقط.",
  "El color solo se cambió para esta sesión."
 ],
 "Background": [
  "الخلفية",
  "Fondo"
 ],
 "Dark": [
  "داكن",
  "Oscuro"
 ],
 "OLED black": [
  "أسود OLED",
  "Negro OLED"
 ],
 "Accent colour": [
  "لون التمييز",
  "Color de acento"
 ],
 "Added": [
  "أُضيف",
  "Añadido"
 ],
 "Added time unavailable": [
  "وقت الإضافة غير متاح",
  "Hora de registro desconocida"
 ],
 "Enter your serving in mL.": [
  "أدخل حصتك بالملليلتر.",
  "Introduce tu porción en ml."
 ],
 "Enter the finished brew volume in mL.": [
  "أدخل الحجم النهائي بالملليلتر.",
  "Introduce el volumen final en ml."
 ],
 "Your serving exceeds the finished brew volume.": [
  "حصتك تتجاوز حجم القهوة النهائي.",
  "Tu porción supera el volumen final."
 ],
 "Decaf": [
  "منزوعة الكافيين",
  "Descafeinado"
 ],
 "Low caffeine": [
  "قليلة الكافيين",
  "Bajo en cafeína"
 ],
 "Saved intake ·": [
  "الاستهلاك المحفوظ ·",
  "Consumo guardado ·"
 ],
 "For me": [
  "لي",
  "Para mí"
 ],
 "For others ·": [
  "للآخرين ·",
  "Para otros ·"
 ],
 "None for me": [
  "لم أشرب",
  "No bebí"
 ],
 "Who was this coffee for?": [
  "لمن حضرت القهوة؟",
  "¿Para quién preparaste el café?"
 ],
 "For others": [
  "للآخرين",
  "Para otros"
 ],
 "I drank (mL)": [
  "شربت (مل)",
  "Bebí (ml)"
 ],
 "Finished brew (mL)": [
  "حجم القهوة النهائي (مل)",
  "Volumen final (ml)"
 ],
 "e.g. 400": [
  "مثل 400",
  "Ej. 400"
 ],
 "Leave your serving blank if you had none. Finished volume uses 1 mL per gram of water. Edit it if you measured the coffee.": [
  "اترك حصتك فارغة إذا لم تشرب. يُقدّر الحجم بمل واحد لكل غرام ماء. عدّله إذا قسته.",
  "Deja tu porción en blanco si no bebiste. Se estima 1 ml por gramo de agua. Ajusta el volumen si lo mediste."
 ],
 "Use water amount": [
  "استخدام كمية الماء",
  "Usar cantidad de agua"
 ],
 "· Choose a recipient to replace this amount.": [
  "· اختر لمن أعددتها لتغيير الكمية.",
  "· Elige para quién fue para cambiar el importe."
 ],
 "Your share": [
  "حصتك",
  "Tu porción"
 ],
 "Whole brew": [
  "كامل التحضير",
  "Preparación completa"
 ],
 "· Est.": [
  "· تقريبًا",
  "· Aprox."
 ],
 "Week": [
  "أسبوع",
  "Semana"
 ],
 "Month": [
  "شهر",
  "Mes"
 ],
 "Year": [
  "سنة",
  "Año"
 ],
 "Compare periods": [
  "مقارنة الفترات",
  "Comparar periodos"
 ],
 "Period": [
  "الفترة",
  "Periodo"
 ],
 "Last": [
  "آخر",
  "Últimos"
 ],
 "How caffeine is estimated": [
  "كيف نقدر الكافيين؟",
  "Cómo estimamos la cafeína"
 ],
 "Totals include today and count each saved brew once. For me counts the whole brew. For others counts only the mL you drank divided by the finished brew volume. The bag’s caffeine rate is used when specified. Regular coffee defaults to about 10 mg of caffeine per gram of dry coffee, based on a": [
  "تشمل الأرقام اليوم وتحسب كل تحضير مرة واحدة. خيار «لي» يحسب الكمية كاملة وخيار «للآخرين» يحسب حصتك من الحجم النهائي. نستخدم معدل الكيس إن وُجد، وإلا نقدّر القهوة العادية بنحو 10 ملغ لكل غرام بن وفق",
  "Se incluye hoy y cada preparación cuenta una vez. Para mí cuenta todo y Para otros solo tu parte del volumen final. Usamos la tasa de la bolsa o unos 10 mg por gramo de café normal según un"
 ],
 "V60 study": [
  "دراسة V60",
  "estudio de V60"
 ],
 "For others, leave your serving blank to count zero caffeine. It still counts as a brew and uses the full dose for cost and inventory. Older entries keep their recorded intake until you change the recipient.": [
  "اترك حصتك فارغة لتسجيل صفر كافيين عند التحضير للآخرين. تُحسب الجرعة كاملة للمخزون والتكلفة. تبقى الأرقام السابقة حتى تعدّل المستفيد.",
  "Para otros, deja tu porción en blanco para registrar cero cafeína. La dosis completa cuenta para el coste y el inventario. Los registros anteriores se mantienen hasta que cambies el destinatario."
 ],
 "V60 paper": [
  "ورق V60",
  "Papel V60"
 ],
 "Orea flat paper": [
  "ورق أوريا مسطح",
  "Papel plano Orea"
 ],
 "Kalita Wave paper": [
  "ورق كاليتا ويف",
  "Papel Kalita Wave"
 ],
 "NextLevel Pulsar paper": [
  "ورق نكست ليفل",
  "Papel NextLevel Pulsar"
 ],
 "Bleached paper": [
  "ورق مبيّض",
  "Papel blanqueado"
 ],
 "Unbleached paper": [
  "ورق غير مبيّض",
  "Papel sin blanquear"
 ],
 "Metal mesh": [
  "شبك معدني",
  "Malla metálica"
 ],
 "Cloth": [
  "قماش",
  "Tela"
 ],
 "No filter": [
  "بلا مرشح",
  "Sin filtro"
 ],
 "Select method": [
  "اختر الطريقة",
  "Elige el método"
 ],
 "Select roast level": [
  "اختر درجة التحميص",
  "Elige el tueste"
 ],
 "Filter type": [
  "نوع المرشح",
  "Tipo de filtro"
 ],
 "Water recipe / brand": [
  "وصفة الماء أو العلامة",
  "Receta o marca de agua"
 ],
 "Processing method": [
  "طريقة المعالجة",
  "Procesamiento"
 ],
 "Roaster suggestions": [
  "اقتراحات المحامص",
  "Tostadores sugeridos"
 ],
 "Country suggestions": [
  "اقتراحات البلدان",
  "Países sugeridos"
 ],
 "Filtered water": [
  "مياه مرشّحة",
  "Agua filtrada"
 ],
 "Bottled water": [
  "مياه معبأة",
  "Agua embotellada"
 ],
 "Tap water": [
  "مياه الصنبور",
  "Agua del grifo"
 ],
 "Reverse osmosis": [
  "تناضح عكسي",
  "Ósmosis inversa"
 ],
 "Ultra light": [
  "فاتح جدًا",
  "Muy claro"
 ],
 "Light": [
  "فاتح",
  "Claro"
 ],
 "Medium light": [
  "متوسط فاتح",
  "Medio claro"
 ],
 "Medium": [
  "متوسط",
  "Medio"
 ],
 "Medium dark": [
  "متوسط داكن",
  "Medio oscuro"
 ],
 "Unable to save menus. Check browser storage.": [
  "تعذر حفظ القوائم. تحقق من مساحة المتصفح.",
  "No se pudieron guardar los menús. Revisa el almacenamiento."
 ],
 "· Deleted bag": [
  "· كيس محذوف",
  "· Bolsa eliminada"
 ],
 "Choose coffee": [
  "اختر القهوة",
  "Elige el café"
 ],
 "Select filter": [
  "اختر المرشح",
  "Elige el filtro"
 ],
 "Select water": [
  "اختر الماء",
  "Elige el agua"
 ],
 "Select grinder": [
  "اختر المطحنة",
  "Elige el molino"
 ],
 "Label": [
  "التسمية",
  "Etiqueta"
 ],
 "+ Add option": [
  "+ إضافة خيار",
  "+ Añadir opción"
 ],
 "Customise": [
  "تخصيص",
  "Personalizar"
 ],
 "View resting bags": [
  "عرض أكياس الاستراحة",
  "Ver bolsas en reposo"
 ],
 "No visible options yet.": [
  "لا توجد خيارات ظاهرة.",
  "No hay opciones visibles."
 ],
 "Clear selection": [
  "إلغاء الاختيار",
  "Borrar selección"
 ],
 "Back to settings": [
  "العودة للإعدادات",
  "Volver a ajustes"
 ],
 "Back": [
  "رجوع",
  "Atrás"
 ],
 "Tap a name to rename it. Move options or hide them from the list.": [
  "اضغط على الاسم لتعديله. رتّب الخيارات أو أخفها.",
  "Toca un nombre para editarlo. Reordena u oculta opciones."
 ],
 "Names here are menu labels only.": [
  "الأسماء هنا للتسمية فقط.",
  "Estos nombres solo cambian las etiquetas del menú."
 ],
 "Past brews keep their original values.": [
  "تحتفظ التحضيرات السابقة بقيمها.",
  "Las preparaciones anteriores conservan sus valores."
 ],
 "Show": [
  "إظهار",
  "Mostrar"
 ],
 "Hide": [
  "إخفاء",
  "Ocultar"
 ],
 "Restore defaults": [
  "استعادة الافتراضي",
  "Restaurar valores"
 ],
 "Reset this menu to its original order and options? Saved records will stay unchanged.": [
  "استعادة الترتيب والخيارات الافتراضية؟ لن تتغير سجلاتك.",
  "¿Restaurar el menú original? Se conservarán tus registros."
 ],
 "Rename option": [
  "تعديل الخيار",
  "Renombrar opción"
 ],
 "Add option": [
  "إضافة خيار",
  "Añadir opción"
 ],
 "Save & select": [
  "حفظ واختيار",
  "Guardar y elegir"
 ],
 "Save": [
  "حفظ",
  "Guardar"
 ],
 "This option already exists. You can show it in Customise.": [
  "الخيار موجود. يمكنك إظهاره من تخصيص.",
  "La opción ya existe. Actívala en Personalizar."
 ],
 "Cost unavailable": [
  "التكلفة غير متوفرة",
  "Coste desconocido"
 ],
 "Add bag price and weight in Bags": [
  "أضف سعر الكيس ووزنه في الأكياس",
  "Añade precio y peso en Bolsas"
 ],
 "Enter a coffee dose": [
  "أدخل جرعة البن",
  "Indica la dosis de café"
 ],
 "Cost per brew": [
  "تكلفة التحضير",
  "Coste por preparación"
 ],
 "brewed ·": [
  "محضّر ·",
  "preparado ·"
 ],
 "avg. per brew": [
  "متوسط التحضير",
  "media por preparación"
 ],
 "Compare spending periods": [
  "مقارنة الإنفاق",
  "Comparar gastos"
 ],
 "Spent on bags": [
  "الإنفاق على الأكياس",
  "Gasto en bolsas"
 ],
 "Brew cost": [
  "تكلفة التحضير",
  "Coste de preparación"
 ],
 "3 months": [
  "3 أشهر",
  "3 meses"
 ],
 "Spending counts each bag once on its purchase date. Brew cost uses the grams brewed during each period. These amounts overlap, so don’t add them together.": [
  "يُحسب الكيس مرة عند الشراء. تكلفة التحضير حسب الغرامات المستخدمة في الفترة. لا تجمع المبلغين.",
  "Cada bolsa cuenta una vez al comprarla. El coste se basa en los gramos usados durante el periodo. No sumes ambos importes."
 ],
 "Missing details ·": [
  "تفاصيل ناقصة ·",
  "Datos pendientes ·"
 ],
 "Spending excludes bags without a price or purchase date. Brew costs need a price and bag weight.": [
  "لا تشمل النفقات الأكياس دون سعر أو تاريخ شراء. تحتاج تكلفة التحضير لسعر الكيس ووزنه.",
  "El gasto excluye bolsas sin precio o fecha de compra. El coste requiere precio y peso."
 ],
 "Add price": [
  "أضف السعر",
  "Añadir precio"
 ],
 "Add purchase date": [
  "أضف تاريخ الشراء",
  "Añadir fecha de compra"
 ],
 "Add weight": [
  "أضف الوزن",
  "Añadir peso"
 ],
 "Reorder at": [
  "إعادة الطلب من",
  "Volver a pedir en"
 ],
 "AI autofill": [
  "التعبئة الذكية",
  "Autocompletado inteligente"
 ],
 "Coffee link": [
  "رابط القهوة",
  "Enlace del café"
 ],
 "Autofill": [
  "تعبئة تلقائية",
  "Autocompletar"
 ],
 "Offline matching uses saved coffees and the link text. You can also scan a label or paste product details.": [
  "نستخدم القهوة المحفوظة ونص الرابط دون اتصال. يمكنك مسح الملصق أو لصق التفاصيل.",
  "Sin conexión se usan tus cafés y el texto del enlace. También puedes escanear la etiqueta o pegar los datos."
 ],
 "Scan photo": [
  "مسح صورة",
  "Escanear foto"
 ],
 "Include Arabic": [
  "تضمين العربية",
  "Incluir árabe"
 ],
 "Photos are read on this device. Review details before saving.": [
  "تُقرأ الصور على جهازك. راجع التفاصيل قبل الحفظ.",
  "Las fotos se leen en tu dispositivo. Revisa los datos antes de guardar."
 ],
 "Review or paste text": [
  "مراجعة النص أو لصقه",
  "Revisar o pegar texto"
 ],
 "Fill from text": [
  "تعبئة من النص",
  "Rellenar con texto"
 ],
 "Selected": [
  "اخترت",
  "Selección"
 ],
 "g. Check your price in OMR and roast date.": [
  "غ. تحقق من السعر وتاريخ التحميص.",
  "g. Comprueba el precio y la fecha de tueste."
 ],
 "Filled": [
  "تمت تعبئة",
  "Campos rellenados"
 ],
 "No new details found. Try pasting the product text.": [
  "لم نجد تفاصيل جديدة. الصق نص المنتج.",
  "Sin datos nuevos. Pega el texto del producto."
 ],
 "Multiple options found. Check the weight and price.": [
  "توجد خيارات متعددة. تحقق من الوزن والسعر.",
  "Hay varias opciones. Revisa el peso y el precio."
 ],
 "Price is in another currency. Enter OMR manually.": [
  "السعر بعملة أخرى. أدخله يدويًا بالعملة المختارة.",
  "Otra moneda. Introduce el precio en la moneda elegida."
 ],
 "Matched saved product details. Review them before saving.": [
  "وجدنا تفاصيل محفوظة. راجعها قبل الحفظ.",
  "Datos guardados encontrados. Revísalos antes de guardar."
 ],
 "Coffee details found. Check your bag size, OMR price and roast date.": [
  "تحقق من وزن الكيس وسعره وتاريخ التحميص.",
  "Revisa el peso, el precio y la fecha de tueste."
 ],
 "Enter a public coffee product link.": [
  "أدخل رابطًا عامًا لصفحة القهوة.",
  "Introduce un enlace público del producto."
 ],
 "Suggestions from the link.": [
  "اقتراحات من الرابط.",
  "Sugerencias del enlace."
 ],
 "Offline mode. Paste product details or scan a label for more information.": [
  "وضع دون اتصال. الصق التفاصيل أو امسح الملصق للمزيد.",
  "Sin conexión. Pega los datos o escanea la etiqueta para completar."
 ],
 "Scanning…": [
  "جارٍ المسح…",
  "Escaneando…"
 ],
 "Preparing photo…": [
  "تجهيز الصورة…",
  "Preparando foto…"
 ],
 "Photo read.": [
  "تمت قراءة الصورة.",
  "Foto leída."
 ],
 "No text found. Try a closer photo in brighter light.": [
  "لم نجد نصًا. جرّب صورة أقرب بإضاءة أفضل.",
  "No se encontró texto. Acércate y mejora la luz."
 ],
 "Couldn’t read this image. Try a cropped screenshot or paste the text below.": [
  "تعذرت قراءة الصورة. قصّها أو الصق النص.",
  "No se pudo leer. Recorta la imagen o pega el texto."
 ],
 "Paste a public link or tap Autofill.": [
  "الصق رابطًا عامًا أو اختر التعبئة التلقائية.",
  "Pega un enlace público o pulsa Autocompletar."
 ],
 "Invalid link. Only valid public links will be saved.": [
  "الرابط غير صالح. تُحفظ الروابط العامة الصالحة فقط.",
  "Enlace no válido. Solo se guardan enlaces públicos válidos."
 ],
 "Sweetness": [
  "الحلاوة",
  "Dulzor"
 ],
 "Acidity": [
  "الحموضة",
  "Acidez"
 ],
 "Bitterness": [
  "المرارة",
  "Amargor"
 ],
 "Body": [
  "القوام",
  "Cuerpo"
 ],
 "Clarity": [
  "الوضوح",
  "Claridad"
 ],
 "Aftertaste": [
  "المذاق المتبقي",
  "Retrogusto"
 ],
 "Bloom (sec)": [
  "التزهير (ث)",
  "Preinfusión (s)"
 ],
 "Number of pours": [
  "عدد الصبّات",
  "N.º de vertidos"
 ],
 "Agitation": [
  "التحريك",
  "Agitación"
 ],
 "Swirl or stir": [
  "تدوير أو تقليب",
  "Girar o remover"
 ],
 "Tasting profile": [
  "ملف التذوق",
  "Perfil de cata"
 ],
 "Regular": [
  "عادية",
  "Normal"
 ],
 "Resting target & caffeine": [
  "الاستراحة والكافيين",
  "Reposo y cafeína"
 ],
 "Resting target (days)": [
  "الاستراحة المستهدفة (أيام)",
  "Reposo deseado (días)"
 ],
 "Optional": [
  "اختياري",
  "Opcional"
 ],
 "Coffee type": [
  "نوع القهوة",
  "Tipo de café"
 ],
 "Estimated caffeine (mg per gram)": [
  "الكافيين التقديري (ملغ لكل غرام)",
  "Cafeína estimada (mg por gramo)"
 ],
 "Illustrative defaults per gram of dry coffee are 10 mg for regular, 5 mg for low caffeine and 0.3 mg for decaf. Adjust to match your coffee. These are estimates.": [
  "نقدّر لكل غرام بن 10 ملغ للعادية و5 ملغ لقليلة الكافيين و0.3 ملغ للمنزوعة. عدّلها حسب قهوتك.",
  "Estimaciones por gramo de café seco. Normal 10 mg, bajo en cafeína 5 mg y descafeinado 0,3 mg. Ajusta según tu café."
 ],
 "Add roast date for countdown": [
  "أضف تاريخ التحميص لبدء العد",
  "Añade la fecha de tueste para iniciar la cuenta"
 ],
 "to target": [
  "حتى الهدف",
  "para el objetivo"
 ],
 "Rest target reached": [
  "اكتملت الاستراحة",
  "Reposo completado"
 ],
 "About": [
  "نحو",
  "Aprox."
 ],
 "left at": [
  "متبقية بجرعة",
  "restantes a"
 ],
 "Whole bag frozen on": [
  "جُمّد الكيس بالكامل في",
  "Bolsa congelada el"
 ],
 "Thaw bag": [
  "إذابة الكيس",
  "Descongelar bolsa"
 ],
 "Thaw one": [
  "إذابة جرعة",
  "Descongelar una"
 ],
 "Freeze coffee": [
  "تجميد القهوة",
  "Congelar café"
 ],
 "Freeze": [
  "تجميد",
  "Congelar"
 ],
 "Whole bag": [
  "الكيس كاملًا",
  "Bolsa completa"
 ],
 "Individual doses": [
  "جرعات منفردة",
  "Dosis individuales"
 ],
 "Frozen on": [
  "تاريخ التجميد",
  "Fecha de congelación"
 ],
 "Grams per dose": [
  "غرامات لكل جرعة",
  "Gramos por dosis"
 ],
 "Number of doses": [
  "عدد الجرعات",
  "Número de dosis"
 ],
 "Check the freezing date.": [
  "تحقق من تاريخ التجميد.",
  "Revisa la fecha de congelación."
 ],
 "Enter dose weight and count.": [
  "أدخل وزن الجرعة وعدد الجرعات.",
  "Indica peso y número de dosis."
 ],
 "These doses exceed the remaining weight.": [
  "الجرعات تتجاوز الوزن المتبقي.",
  "Las dosis superan el peso restante."
 ],
 "Best brew": [
  "أفضل تحضير",
  "Mejor preparación"
 ],
 "Rating": [
  "التقييم",
  "Valoración"
 ],
 "All filters": [
  "كل المرشحات",
  "Todos los filtros"
 ],
 "Calendar": [
  "التقويم",
  "Calendario"
 ],
 "Compare brews": [
  "مقارنة التحضيرات",
  "Comparar preparaciones"
 ],
 "No matching brews.": [
  "لا توجد تحضيرات مطابقة.",
  "Sin preparaciones coincidentes."
 ],
 "Show all dates": [
  "كل التواريخ",
  "Ver todas las fechas"
 ],
 "Brew date": [
  "تاريخ التحضير",
  "Fecha de preparación"
 ],
 "Temp (°C)": [
  "الحرارة (°م)",
  "Temp. (°C)"
 ],
 "Time": [
  "الوقت",
  "Tiempo"
 ],
 "Notes": [
  "الملاحظات",
  "Notas"
 ],
 "Select two different brews.": [
  "اختر تحضيرين مختلفين.",
  "Elige dos preparaciones diferentes."
 ],
 "Changed values are highlighted.": [
  "القيم المختلفة مميزة.",
  "Los valores diferentes están resaltados."
 ],
 "Repeat last ·": [
  "تكرار الأخير ·",
  "Repetir última ·"
 ],
 "30 minutes": [
  "30 دقيقة",
  "30 minutos"
 ],
 "1 hour": [
  "ساعة",
  "1 hora"
 ],
 "2 hours": [
  "ساعتان",
  "2 horas"
 ],
 "Evening · 7:00 PM": [
  "مساءً · 7:00 م",
  "Tarde · 7:00 p. m."
 ],
 "Tasting reminders": [
  "تذكيرات التذوق",
  "Recordatorios de cata"
 ],
 "Default delay on this device": [
  "مدة الانتظار الافتراضية على الجهاز",
  "Intervalo predeterminado en este dispositivo"
 ],
 "Reminders appear in Brew while it’s open or when you return. No reminder is scheduled if you drank none of the brew.": [
  "يظهر التذكير داخل التطبيق أو عند العودة إليه إذا شربت من القهوة.",
  "Los avisos aparecen al usar Brew o al volver. Si no bebiste, no se programa ningún aviso."
 ],
 "Pending tastings": [
  "بانتظار التذوق",
  "Catas pendientes"
 ],
 "Rate now": [
  "قيّم الآن",
  "Valorar ahora"
 ],
 "Just saved": [
  "حُفظ للتو",
  "Recién guardado"
 ],
 "min ago": [
  "دقيقة مضت",
  "min atrás"
 ],
 "h ago": [
  "ساعة مضت",
  "h atrás"
 ],
 "Overall rating": [
  "التقييم العام",
  "Valoración general"
 ],
 "Intensity · 1–5. Leave at 0 to skip.": [
  "الشدة من 1 إلى 5. اتركها 0 للتخطي.",
  "Intensidad de 1 a 5. Deja 0 para omitir."
 ],
 "This tasting changed on another device. Check Brews for the latest entry.": [
  "تغيّر التذوق على جهاز آخر. راجع سجل التحضيرات.",
  "La cata ha cambiado en otro dispositivo. Consulta el historial."
 ],
 "Brew saved": [
  "تم حفظ التحضير",
  "Preparación guardada"
 ],
 "Remind me in": [
  "ذكّرني بعد",
  "Recordarme en"
 ],
 "Remind me later": [
  "ذكّرني لاحقًا",
  "Recordar más tarde"
 ],
 "Skip tasting": [
  "تخطي التذوق",
  "Omitir cata"
 ],
 "In Brew at": [
  "في التطبيق عند",
  "En Brew a las"
 ],
 "or when you next open it.": [
  "أو عند فتح التطبيق مجددًا.",
  "o al volver a abrir la aplicación."
 ],
 "How was your coffee?": [
  "كيف كانت قهوتك؟",
  "¿Qué tal el café?"
 ],
 "Snooze for": [
  "تأجيل لمدة",
  "Posponer durante"
 ],
 "Snooze": [
  "تأجيل",
  "Posponer"
 ],
 "Save tasting": [
  "حفظ التذوق",
  "Guardar cata"
 ],
 "Add a rating, tasting note or flavour score first.": [
  "أضف تقييمًا أو ملاحظة أو درجة للنكهة أولًا.",
  "Añade una valoración, una nota o una puntuación sensorial."
 ],
 "Coffee atlas": [
  "أطلس القهوة",
  "Atlas del café"
 ],
 "At a glance": [
  "نظرة سريعة",
  "De un vistazo"
 ],
 "Coffee inventory": [
  "مخزون القهوة",
  "Inventario de café"
 ],
 "Brew activity": [
  "نشاط التحضير",
  "Actividad"
 ],
 "Personal records": [
  "أرقام قياسية",
  "Récords personales"
 ],
 "Month on month": [
  "مقارنة شهرية",
  "Comparativa mensual"
 ],
 "Monthly recap": [
  "ملخص الشهر",
  "Resumen mensual"
 ],
 "Countries": [
  "البلدان",
  "Países"
 ],
 "Regions": [
  "المناطق",
  "Regiones"
 ],
 "Brewing insights": [
  "نتائج التحضير",
  "Resultados de preparación"
 ],
 "Recipe comparisons": [
  "مقارنة الوصفات",
  "Comparación de recetas"
 ],
 "Coffee by month": [
  "القهوة شهريًا",
  "Café por mes"
 ],
 "Estimated caffeine": [
  "الكافيين التقديري",
  "Cafeína estimada"
 ],
 "Caffeine by time of day": [
  "الكافيين حسب وقت اليوم",
  "Cafeína por hora del día"
 ],
 "Who you brewed for": [
  "لمن حضرت القهوة؟",
  "Para quién preparaste café"
 ],
 "Coffee DNA": [
  "بصمة قهوتك",
  "ADN del café"
 ],
 "Coffee preferences": [
  "تفضيلات القهوة",
  "Preferencias de café"
 ],
 "Spending overview": [
  "ملخص الإنفاق",
  "Resumen de gastos"
 ],
 "Purchases & brew cost": [
  "المشتريات وتكلفة التحضير",
  "Compras y coste de preparación"
 ],
 "Spend by roaster": [
  "الإنفاق حسب المحمصة",
  "Gasto por tostador"
 ],
 "Value for money": [
  "القيمة مقابل السعر",
  "Relación calidad-precio"
 ],
 "All time": [
  "كل الوقت",
  "Todo el historial"
 ],
 "Overview": [
  "نظرة عامة",
  "General"
 ],
 "Consumption": [
  "الاستهلاك",
  "Consumo"
 ],
 "Rest": [
  "الاستراحة",
  "Reposo"
 ],
 "No entries in this period.": [
  "لا توجد سجلات في هذه الفترة.",
  "Sin registros en este periodo."
 ],
 "Add more details to your brews to see this breakdown.": [
  "أضف تفاصيل أكثر لتحضيراتك لعرض التحليل.",
  "Añade más detalles para ver el desglose."
 ],
 "Average rating": [
  "متوسط التقييم",
  "Valoración media"
 ],
 "Coffee brewed": [
  "البن المستخدم",
  "Café preparado"
 ],
 "Est. caffeine / day": [
  "الكافيين يوميًا",
  "Cafeína diaria est."
 ],
 "priced brew": [
  "تحضير مسعّر",
  "preparación con precio"
 ],
 "No bags in stock. Add a bag in Bags.": [
  "لا يوجد مخزون. أضف كيسًا من الأكياس.",
  "No quedan existencias. Añade una bolsa en Bolsas."
 ],
 "Current stock · all unfinished bags": [
  "المخزون الحالي · كل الأكياس غير المنتهية",
  "Inventario actual · bolsas sin terminar"
 ],
 "Frozen bags": [
  "أكياس مجمدة",
  "Bolsas congeladas"
 ],
 "Beans left": [
  "البن المتبقي",
  "Café restante"
 ],
 "Est. brews": [
  "التحضيرات المتوقعة",
  "Preparaciones est."
 ],
 "Supply": [
  "يكفي لمدة",
  "Duración"
 ],
 "Frozen weight": [
  "الوزن المجمد",
  "Peso congelado"
 ],
 "Est. value": [
  "القيمة التقديرية",
  "Valor estimado"
 ],
 "Includes resting beans and frozen doses. Supply uses the last 30 days of brewing. Estimated dose": [
  "يشمل البن المستريح والجرعات المجمدة. المدة حسب آخر 30 يومًا. الجرعة التقديرية",
  "Incluye café en reposo y dosis congeladas. La duración se basa en los últimos 30 días. Dosis estimada"
 ],
 "bags, prices for": [
  "أكياس، والأسعار لـ",
  "bolsas y precios para"
 ],
 "Remaining by bag": [
  "المتبقي في كل كيس",
  "Restante por bolsa"
 ],
 "Spending": [
  "الإنفاق",
  "Gastos"
 ],
 "No data": [
  "لا توجد بيانات",
  "Sin datos"
 ],
 "Rate a brew to see its origin here.": [
  "قيّم تحضيرًا لعرض منشئه هنا.",
  "Valora una preparación para ver su origen."
 ],
 "Add a price and purchase date to a bag.": [
  "أضف السعر وتاريخ الشراء للكيس.",
  "Añade el precio y la fecha de compra."
 ],
 "Log a brew to explore its origin.": [
  "سجّل تحضيرًا لاستكشاف منشئه.",
  "Registra una preparación para explorar su origen."
 ],
 "View bag": [
  "عرض الكيس",
  "Ver bolsa"
 ],
 "Most brewed": [
  "الأكثر تحضيرًا",
  "Más preparado"
 ],
 "Highest rated": [
  "الأعلى تقييمًا",
  "Mejor valorado"
 ],
 "Rate a brew to start your personal records.": [
  "قيّم تحضيرًا لبدء سجلك.",
  "Valora una preparación para iniciar tus récords."
 ],
 "Highest-rated brew": [
  "أعلى تحضير تقييمًا",
  "Preparación mejor valorada"
 ],
 "Highest bag average": [
  "أعلى متوسط لكيس",
  "Mejor media por bolsa"
 ],
 "Earlier weeks": [
  "الأسابيع السابقة",
  "Semanas anteriores"
 ],
 "Later weeks": [
  "الأسابيع التالية",
  "Semanas siguientes"
 ],
 "Sun": [
  "أحد",
  "Dom"
 ],
 "Mon": [
  "اثنين",
  "Lun"
 ],
 "Tue": [
  "ثلاثاء",
  "Mar"
 ],
 "Wed": [
  "أربعاء",
  "Mié"
 ],
 "Thu": [
  "خميس",
  "Jue"
 ],
 "Fri": [
  "جمعة",
  "Vie"
 ],
 "Sat": [
  "سبت",
  "Sáb"
 ],
 "active day": [
  "يوم نشط",
  "día activo"
 ],
 "Brighter days have more brews. Tap a date to see them.": [
  "الأيام الأكثر سطوعًا فيها تحضيرات أكثر. اضغط على يوم لعرضها.",
  "Más brillo indica más preparaciones. Toca una fecha para verlas."
 ],
 "· month to date": [
  "· منذ بداية الشهر",
  "· mes en curso"
 ],
 "Spent": [
  "المنفق",
  "Gastado"
 ],
 "Brewed": [
  "المحضّر",
  "Preparado"
 ],
 "Grind": [
  "الطحن",
  "Molienda"
 ],
 "No clear leaders yet. Compare your ratings below.": [
  "لا توجد أفضلية واضحة بعد. قارن تقييماتك أدناه.",
  "Aún no hay un ganador claro. Compara tus valoraciones."
 ],
 "A leader needs a higher average than at least one alternative, with 3+ ratings per group. These are associations across your coffees.": [
  "تتطلب الأفضلية متوسطًا أعلى من بديل واحد على الأقل و3 تقييمات لكل مجموعة. هذه ارتباطات بين تجاربك.",
  "Se necesita una media superior a otra opción y 3 valoraciones por grupo. Son asociaciones entre tus cafés."
 ],
 "Compare ratings by": [
  "قارن التقييمات حسب",
  "Comparar valoraciones por"
 ],
 "Rate a brew with a grinder and grind setting.": [
  "سجّل تقييمًا مع المطحنة ودرجة الطحن.",
  "Valora una preparación con molino y ajuste."
 ],
 "All bags": [
  "كل الأكياس",
  "Todas las bolsas"
 ],
 "No rated brews with this detail in the selected period.": [
  "لا توجد تحضيرات مقيّمة بهذه التفاصيل في الفترة.",
  "No hay preparaciones valoradas con este dato en el periodo."
 ],
 "Average out of 5 · select a bar to see the brews.": [
  "المتوسط من 5 · اضغط على عمود لعرض التحضيرات.",
  "Media sobre 5 · toca una barra para ver las preparaciones."
 ],
 "Total": [
  "المجموع",
  "Total"
 ],
 "Daily average": [
  "المتوسط اليومي",
  "Media diaria"
 ],
 "Caffeine-free days": [
  "أيام بلا كافيين",
  "Días sin cafeína"
 ],
 "Of": [
  "من",
  "De"
 ],
 "days logged": [
  "أيام مسجلة",
  "días registrados"
 ],
 "Unlogged days": [
  "أيام غير مسجلة",
  "Días sin registrar"
 ],
 "Monthly": [
  "شهريًا",
  "Mensual"
 ],
 "Weekly": [
  "أسبوعيًا",
  "Semanal"
 ],
 "Daily": [
  "يوميًا",
  "Diario"
 ],
 "estimates · tap a bar to inspect": [
  "تقديرات · اضغط على عمود للتفاصيل",
  "estimaciones · toca una barra para ver detalles"
 ],
 "12–6 AM": [
  "12–6 ص",
  "12–6 a. m."
 ],
 "6 AM–12 PM": [
  "6 ص–12 م",
  "6 a. m.–12 p. m."
 ],
 "12–6 PM": [
  "12–6 م",
  "12–6 p. m."
 ],
 "6 PM–12 AM": [
  "6 م–12 ص",
  "6 p. m.–12 a. m."
 ],
 "Based on when you added the brew, which may differ from when you drank it.": [
  "حسب وقت تسجيل التحضير، وقد يختلف عن وقت الشرب.",
  "Se usa la hora de registro, que puede diferir de la hora de consumo."
 ],
 "Older entries": [
  "سجلات أقدم",
  "Registros antiguos"
 ],
 "Shared with me": [
  "شاركني آخرون",
  "Compartido conmigo"
 ],
 "Only for others": [
  "للآخرين فقط",
  "Solo para otros"
 ],
 "for me": [
  "لي",
  "para mí"
 ],
 "rated 4 or 5 stars ·": [
  "بتقييم 4 أو 5 نجوم ·",
  "con 4 o 5 estrellas ·"
 ],
 "with sensory scores": [
  "بتقييمات حسية",
  "con puntuaciones sensoriales"
 ],
 "Your higher ratings favour": [
  "أعلى تقييماتك تميل إلى",
  "Tus mejores valoraciones favorecen"
 ],
 "More ratings are needed to identify preferences. Each comparison requires two groups with 3+ ratings each.": [
  "نحتاج مجموعتين على الأقل مع 3 تقييمات أو أكثر لكل منهما لمعرفة تفضيلاتك.",
  "Se necesitan dos grupos con al menos 3 valoraciones cada uno para estimar preferencias."
 ],
 "Your top brews often show high": [
  "تحضيراتك المفضلة تتميز بارتفاع",
  "En tus mejores cafés destaca"
 ],
 "Add sensory scores when tasting your favourite coffees.": [
  "أضف تقييمات حسية عند تذوق قهوتك المفضلة.",
  "Añade puntuaciones sensoriales a tus cafés favoritos."
 ],
 "Scores by trait": [
  "الدرجات حسب الصفة",
  "Puntuación por atributo"
 ],
 "Bag notes on brews rated 4–5 stars. Each note counts once per brew.": [
  "إيحاءات الأكياس لتحضيرات بتقييم 4–5 نجوم. تُحسب كل نكهة مرة لكل تحضير.",
  "Notas de bolsas con preparaciones de 4–5 estrellas. Cada nota cuenta una vez por preparación."
 ],
 "Add tasting notes to your bags, separated by commas.": [
  "أضف الإيحاءات للكيس وافصلها بفواصل.",
  "Añade notas separadas por comas a tus bolsas."
 ],
 "Your tasting journal": [
  "سجل التذوق",
  "Diario de cata"
 ],
 "No tasting notes on top-rated brews yet.": [
  "لا توجد ملاحظات للتحضيرات الأعلى تقييمًا بعد.",
  "Aún no hay notas en tus mejores preparaciones."
 ],
 "Rank by": [
  "ترتيب حسب",
  "Ordenar por"
 ],
 "Bag purchases": [
  "مشتريات الأكياس",
  "Compras de bolsas"
 ],
 "priced bag": [
  "كيس مسعّر",
  "bolsa con precio"
 ],
 "Average / 100 g": [
  "متوسط 100 غ",
  "Media por 100 g"
 ],
 "Average / brew": [
  "متوسط التحضير",
  "Media por preparación"
 ],
 "Bought": [
  "المشتريات",
  "Comprado"
 ],
 "Purchases use the purchase date. Brew cost uses the dose and bag price. These amounts overlap.": [
  "المشتريات بتاريخ الشراء. تكلفة التحضير حسب الجرعة والسعر. لا تجمع المبلغين.",
  "Las compras usan su fecha. El coste depende de la dosis y el precio. Los importes se solapan."
 ],
 "Monthly totals within the selected dates · OMR": [
  "الإجمالي الشهري ضمن الفترة · OMR",
  "Totales mensuales del periodo · OMR"
 ],
 "Purchases": [
  "المشتريات",
  "Compras"
 ],
 "Unspecified": [
  "غير محدد",
  "Sin especificar"
 ],
 "Average rating divided by average brew cost. Higher means more stars per OMR.": [
  "متوسط التقييم مقسومًا على متوسط التكلفة. القيمة الأعلى تعني نجومًا أكثر لكل وحدة نقدية.",
  "Valoración media dividida por el coste medio. Un valor mayor indica más estrellas por unidad monetaria."
 ],
 "★ / OMR": [
  "★ / OMR",
  "★ / OMR"
 ],
 "Rating by brew cost": [
  "التقييم حسب التكلفة",
  "Valoración por coste"
 ],
 "Most used method": [
  "الطريقة الأكثر استخدامًا",
  "Método más usado"
 ],
 "Spent on coffee": [
  "الإنفاق على القهوة",
  "Gasto en café"
 ],
 "Calendar month": [
  "الشهر",
  "Mes natural"
 ],
 "Share recap": [
  "مشاركة الملخص",
  "Compartir resumen"
 ],
 "Save PNG": [
  "حفظ PNG",
  "Guardar PNG"
 ],
 "Full calendar month through today. Only these totals and your most used method appear on the image.": [
  "الشهر حتى اليوم. تشمل الصورة هذه المجاميع والطريقة الأكثر استخدامًا فقط.",
  "Mes hasta hoy. La imagen incluye solo estos totales y tu método más usado."
 ],
 "Could not create your image.": [
  "تعذر إنشاء الصورة.",
  "No se pudo crear la imagen."
 ],
 "Reset": [
  "إعادة ضبط",
  "Restablecer"
 ],
 "Done": [
  "تم",
  "Listo"
 ],
 "Custom period": [
  "فترة مخصصة",
  "Periodo personalizado"
 ],
 "From": [
  "من",
  "Desde"
 ],
 "To": [
  "إلى",
  "Hasta"
 ],
 "Apply dates": [
  "تطبيق التواريخ",
  "Aplicar fechas"
 ],
 "Choose a valid period of up to ten years.": [
  "اختر فترة صالحة حتى عشر سنوات.",
  "Elige un periodo válido de hasta diez años."
 ],
 "All cards are hidden. Choose Customise to show them.": [
  "جميع البطاقات مخفية. أظهرها من تخصيص.",
  "Todas las tarjetas están ocultas. Actívalas en Personalizar."
 ],
 "Summary period": [
  "فترة الملخص",
  "Periodo del resumen"
 ],
 "From your first record": [
  "من أول سجل",
  "Desde el primer registro"
 ],
 "Choose dates": [
  "اختر التواريخ",
  "Elegir fechas"
 ],
 "No brews logged on this day.": [
  "لا توجد تحضيرات في هذا اليوم.",
  "No se registraron preparaciones ese día."
 ],
 "Unable to create the recap. Try Save PNG.": [
  "تعذر إنشاء الملخص. جرّب حفظ PNG.",
  "No se pudo crear el resumen. Prueba Guardar PNG."
 ],
 "Repeat": [
  "تكرار",
  "Repetir"
 ],
 "Preparing offline access…": [
  "تجهيز العمل دون اتصال…",
  "Preparando el uso sin conexión…"
 ],
 "Automatic copies unavailable. Export a backup to Files.": [
  "النسخ التلقائية غير متاحة. صدّر نسخة إلى الملفات.",
  "Copias automáticas no disponibles. Exporta una copia."
 ],
 "Download a copy to restore missing records.": [
  "نزّل نسخة لاستعادة السجلات المفقودة.",
  "Descarga una copia para recuperar registros."
 ],
 "No previous copies on this device yet.": [
  "لا توجد نسخ سابقة على هذا الجهاز.",
  "No hay copias anteriores en este dispositivo."
 ],
 "Local copies unavailable. Export a backup instead.": [
  "تعذر الوصول للنسخ المحلية. صدّر نسخة احتياطية.",
  "Copias locales no disponibles. Exporta una copia de seguridad."
 ],
 "On this device": [
  "على هذا الجهاز",
  "En este dispositivo"
 ],
 "Sync is off. Your journal and up to 15 previous copies stay in this browser. Clearing site data can erase them all. Save exports to On My iPhone for a separate offline backup.": [
  "المزامنة متوقفة. يبقى السجل و15 نسخة سابقة كحد أقصى في هذا المتصفح. قد تُحذف عند مسح بيانات الموقع. احفظ نسخة منفصلة في الملفات.",
  "Sin sincronización. El historial y hasta 15 copias se guardan en este navegador. Borrar los datos del sitio puede eliminarlos. Guarda una copia aparte en Archivos."
 ],
 "Previous copies": [
  "النسخ السابقة",
  "Copias anteriores"
 ],
 "Offline launch unavailable. Keep this tab open to use Brew without internet.": [
  "تعذر التشغيل دون اتصال. اترك الصفحة مفتوحة.",
  "Inicio sin conexión no disponible. Mantén la pestaña abierta."
 ],
 "Offline launch unavailable. Keep this tab open to work offline.": [
  "تعذر التشغيل دون اتصال. اترك الصفحة مفتوحة.",
  "Inicio sin conexión no disponible. Mantén la pestaña abierta."
 ],
 "Offline access is not yet confirmed. Keep Brew open until setup finishes.": [
  "لم يتأكد الوصول دون اتصال. اترك التطبيق مفتوحًا حتى يكتمل الإعداد.",
  "Acceso sin conexión pendiente. Mantén Brew abierto hasta terminar."
 ],
 "Ready for offline use on this device.": [
  "جاهز للاستخدام دون اتصال على هذا الجهاز.",
  "Listo para usar sin conexión en este dispositivo."
 ],
 "Loading the on-device reader…": [
  "تحميل قارئ الصور…",
  "Cargando el lector local…"
 ],
 "Reading label ·": [
  "قراءة الملصق ·",
  "Leyendo etiqueta ·"
 ],
 "Roast date unknown": [
  "تاريخ التحميص غير معروف",
  "Fecha de tueste desconocida"
 ],
 "Check dates": [
  "تحقق من التواريخ",
  "Revisa las fechas"
 ],
 "Brew date precedes roast": [
  "التحضير يسبق التحميص",
  "Preparación anterior al tueste"
 ],
 "since roast": [
  "منذ التحميص",
  "desde el tueste"
 ],
 "Add roast date in Bags": [
  "أضف تاريخ التحميص في الأكياس",
  "Añade el tueste en Bolsas"
 ],
 "Language": [
  "اللغة",
  "Idioma"
 ],
 "Currency": [
  "العملة",
  "Moneda"
 ],
 "All prices use this currency. Changing it keeps the same numbers. No exchange rates are applied.": [
  "تُعرض كل الأسعار بهذه العملة. تبقى المبالغ كما هي دون تحويل بسعر الصرف.",
  "Todos los precios usan esta moneda. Se mantienen los importes sin aplicar tipos de cambio."
 ],
 "Main navigation": [
  "التنقل الرئيسي",
  "Navegación principal"
 ],
 "Explore": [
  "استكشاف",
  "Explorar"
 ],
 "Brewing": [
  "التحضير",
  "Preparación"
 ],
 "Taste": [
  "التذوق",
  "Cata"
 ],
 "Close": [
  "إغلاق",
  "Cerrar"
 ],
 "Minutes": [
  "دقائق",
  "Minutos"
 ],
 "Seconds": [
  "ثوانٍ",
  "Segundos"
 ],
 "min": [
  "دقيقة",
  "min"
 ],
 "sec": [
  "ثانية",
  "s"
 ],
 "Coffee origins": [
  "مناشئ القهوة",
  "Orígenes del café"
 ],
 "Brew details": [
  "تفاصيل التحضير",
  "Detalles de preparación"
 ],
 "Coffee bags": [
  "أكياس القهوة",
  "Bolsas de café"
 ],
 "Coffee bag details": [
  "تفاصيل الكيس",
  "Detalles de la bolsa"
 ],
 "Bag used": [
  "الكمية المستخدمة",
  "Cantidad usada"
 ],
 "Pick any accent colour": [
  "اختر لون التمييز",
  "Elige el color de acento"
 ],
 "Custom hex colour": [
  "رمز اللون",
  "Código hexadecimal"
 ],
 "Sky": [
  "سماوي",
  "Cielo"
 ],
 "Apricot": [
  "مشمشي",
  "Albaricoque"
 ],
 "Gold": [
  "ذهبي",
  "Oro"
 ],
 "Rose": [
  "وردي",
  "Rosa"
 ],
 "Lilac": [
  "ليلكي",
  "Lila"
 ],
 "Jasmine, peach, honey…": [
  "ياسمين، خوخ، عسل…",
  "Jazmín, melocotón, miel…"
 ],
 "Paste a product link": [
  "الصق رابط المنتج",
  "Pega el enlace del producto"
 ],
 "Paste the name and coffee details from the shop page": [
  "الصق اسم القهوة وتفاصيلها من صفحة المتجر",
  "Pega el nombre y los datos del café de la tienda"
 ],
 "Search": [
  "بحث",
  "Buscar"
 ],
 "Search bags": [
  "بحث في الأكياس",
  "Buscar bolsas"
 ],
 "Search brews": [
  "بحث في التحضيرات",
  "Buscar preparaciones"
 ],
 "Clear this brew?": [
  "مسح هذا التحضير؟",
  "¿Borrar esta preparación?"
 ],
 "What did you taste?": [
  "ما النكهات التي لاحظتها؟",
  "¿Qué sabores percibiste?"
 ],
 "What would you change?": [
  "ماذا ستغيّر؟",
  "¿Qué cambiarías?"
 ],
 "Zoom in": [
  "تكبير",
  "Acercar"
 ],
 "Zoom out": [
  "تصغير",
  "Alejar"
 ],
 "Move up": [
  "نقل للأعلى",
  "Subir"
 ],
 "Move down": [
  "نقل للأسفل",
  "Bajar"
 ],
 "Next month": [
  "الشهر التالي",
  "Mes siguiente"
 ],
 "Previous month": [
  "الشهر السابق",
  "Mes anterior"
 ],
 ". Beans, decaf processing and brewing methods can change the amount substantially.": [
  ". قد تختلف الكمية كثيرًا حسب البن ونزع الكافيين وطريقة التحضير.",
  ". El café, el descafeinado y la preparación pueden cambiar mucho la cantidad."
 ],
 "Weights known for": [
  "الأوزان متاحة لـ",
  "Pesos disponibles para"
 ],
 "Review before saving.": [
  "راجع البيانات قبل الحفظ.",
  "Revisa los datos antes de guardar."
 ],
 "Edit": [
  "تعديل",
  "Editar"
 ],
 "Delete brew": [
  "حذف التحضير",
  "Eliminar preparación"
 ],
 "Brew rating": [
  "تقييم التحضير",
  "Valoración de la preparación"
 ],
 "No brews yet.": [
  "لا توجد تحضيرات بعد.",
  "Aún no hay preparaciones."
 ],
 "Clear overall rating": [
  "إزالة التقييم",
  "Borrar valoración"
 ],
 "All": [
  "الكل",
  "Todo"
 ],
 "Coffees": [
  "أنواع القهوة",
  "Cafés"
 ],
 "Clear filter": [
  "إلغاء التصفية",
  "Quitar filtro"
 ],
 "Saturday": [
  "السبت",
  "Sábado"
 ],
 "Other": [
  "أخرى",
  "Otro"
 ],
 "No brews": [
  "لا توجد تحضيرات",
  "Sin preparaciones"
 ],
 "Repeat last": [
  "تكرار الأخير",
  "Repetir última"
 ],
 "recipe": [
  "الوصفة",
  "receta"
 ],
 "month to date": [
  "منذ بداية الشهر",
  "mes en curso"
 ],
 "tap a bar to inspect": [
  "اضغط على عمود للتفاصيل",
  "toca una barra para ver detalles"
 ],
 "estimates": [
  "تقديرات",
  "estimaciones"
 ],
 "Saved intake": [
  "الاستهلاك المحفوظ",
  "Consumo guardado"
 ],
 "Choose a recipient to replace this amount.": [
  "اختر المستفيد لتغيير الكمية.",
  "Elige un destinatario para cambiar la cantidad."
 ],
 "Missing details": [
  "تفاصيل ناقصة",
  "Datos pendientes"
 ],
 "Reading label": [
  "قراءة الملصق",
  "Leyendo etiqueta"
 ],
 "Evening": [
  "المساء",
  "Tarde"
 ],
 "In Brew": [
  "داخل التطبيق",
  "En Brew"
 ],
 "Average": [
  "المتوسط",
  "Media"
 ],
 "Bags and brews": [
  "الأكياس والتحضيرات",
  "Bolsas y preparaciones"
 ],
 "Clear brew rating": [
  "إزالة تقييم التحضير",
  "Borrar valoración"
 ]
}
const codes=[...new Set(['OMR','AED','SAR','QAR','BHD','KWD','USD','EUR','GBP','NZD','AUD','CAD','JPY','CNY','INR','EGP','JOD','MXN','COP','ARS','CLP','PEN','BRL','CHF','TRY',...(Intl.supportedValuesOf?.('currency')||[])])]
const languages={en:'English',ar:'العربية',es:'Español'}
let lang=localStorage.brewLanguage||'en',currency=localStorage.brewCurrency||'OMR'
if(!Object.hasOwn(languages,lang))lang='en'
if(!codes.includes(currency))currency='OMR'
const locale=()=>({en:'en-GB',ar:'ar-OM-u-ca-gregory-nu-latn',es:'es-ES'})[lang]
const direct=key=>lang==='en'?key:labels[key]?.[lang==='ar'?0:1]||key
const regions=new Map()
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim()
const countriesByName=new Map(Object.keys(atlas).map(k=>[norm(k),k]))
for(const [short,full] of Object.entries({'United States':'United States of America','Dominican Republic':'Dominican Rep.','South Sudan':'S. Sudan','Congo - Kinshasa':'Dem. Rep. Congo','Central African Republic':'Central African Rep.','Bosnia & Herzegovina':'Bosnia and Herz.'}))countriesByName.set(norm(short),full)
try{
 const all=['en','ar','es'].map(l=>new Intl.DisplayNames(l,{type:'region',fallback:'none'}))
 for(let i=0;i<676;i++){
  const code=String.fromCharCode(65+Math.floor(i/26),65+i%26),en=all[0].of(code)
  if(!en)continue
  const name=countriesByName.get(norm(en))
  if(!name)continue
  labels[name]=all.slice(1).map(f=>f.of(code)||name)
  for(const n of [name,...labels[name]])regions.set(norm(n),name)
 }
}catch{}
const units={
 brew:['تحضير','preparación','preparaciones'],bag:['كيس','bolsa','bolsas'],rating:['تقييم','valoración','valoraciones'],day:['يوم','día','días'],'active day':['يوم نشط','día activo','días activos'],dose:['جرعة','dosis','dosis'],coffee:['قهوة','café','cafés'],country:['بلد','país','países'],score:['درجة','puntuación','puntuaciones'],star:['نجمة','estrella','estrellas'],field:['حقل','campo','campos'],'linked brew':['تحضير مرتبط','preparación vinculada','preparaciones vinculadas'],'priced brew':['تحضير مسعّر','preparación con precio','preparaciones con precio'],'priced bag':['كيس مسعّر','bolsa con precio','bolsas con precio'],shown:['ظاهر','visible','visibles']}
const quant=(n,k)=>n+' '+(lang==='en'||!units[k]?k+(Number(n)===1?'':'s'):units[k][lang==='ar'?0:Number(n)===1?1:2])
const fragments=Object.keys(labels).filter(k=>k.includes(' ')||['Resting','Finished','Freezer','Open','Roasted','Purchased','Added','Last','Selected','Filled','Your','About','Of','Repeat','Customise','Bag','Delete','Cost','Coffee','Rating','Total','Monthly','Weekly','Daily'].includes(k)).sort((a,b)=>b.length-a.length)
function tr(value){
 const raw=String(value),s=raw.trim()
 if(!s)return raw
 if(lang==='en')return raw.replace(/\bOMR\b/g,currency)
 if(Object.hasOwn(labels,s))return raw.replace(s,()=>direct(s).replace(/\bOMR\b/g,currency))
 if(!/[a-z]/i.test(s))return raw
 if(s.includes(' · '))return raw.replace(s,()=>s.split(' · ').map(tr).join(' · '))
 const ar=lang==='ar'
 let out=s.replace('Includes resting beans and frozen doses. Supply uses the last 30 days of brewing. Estimated dose',direct('Includes resting beans and frozen doses. Supply uses the last 30 days of brewing. Estimated dose')).replace(' rated 4 or 5 stars',ar?' بتقييم 4 أو 5 نجوم':' con 4 o 5 estrellas')
 .replace(' left at ',ar?' متبقية بجرعة ':' restantes a ')
 .replace(' vs ',ar?' مقابل ':' frente a ')
 .replace(' of ',ar?' من ':' de ').replace(/ rated$/,ar?' مقيّمة':' con valoración')
 .replace('Weights known for',direct('Weights known for')).replace('bags, prices for',direct('bags, prices for'))
 .replace('Est. ',ar?'تقريبًا ':'Aprox. ').replace(/ caffeine$/,ar?' كافيين':' de cafeína')
 .replace('/brew',ar?'/تحضير':'/preparación').replace(/ estimates$/,ar?' تقديرية':' estimaciones')
 .replace(/(\d) d$/,ar?'$1 يوم':'$1 días')
 .replace('Review before saving.',direct('Review before saving.'))
 .replace(' or when you next open it.', ' '+direct('or when you next open it.'))
 .replace(' will stay in Brews unless you select the option below.', ' '+direct('will stay in Brews unless you select the option below.'))
 if(Object.hasOwn(labels,out))return raw.replace(s,()=>direct(out))
 for(const k of fragments){
  if(out.startsWith(k+' ')){out=direct(k)+out.slice(k.length);break}
 }
 for(const k of fragments){
  if(out.endsWith(' '+k)){out=out.slice(0,-k.length)+direct(k);break}
 }
 out=out.replace(/(\d+) (active day|priced brew|priced bag|linked brew|brew|bag|rating|day|dose|score|star|field|shown|country|countries)s?\b/g,(_,n,k)=>quant(n,k==='countries'?'country':k))
 out=out.replace(/\bOMR\b/g,currency).replace(/\bat\b/g,lang==='es'?'a las':'الساعة')
 if(lang==='ar')out=out.replace(/(\d) (mg|mL|g|°C)(?![a-z])/gi,(_,n,k)=>n+' '+({mg:'ملغ',ml:'مل',g:'غ','°c':'°م'})[k.toLowerCase()])
 return raw.replace(s,()=>out)
}
const cache=new WeakMap()
function apply(node){
 if(node.nodeType===3){
  const el=node.parentElement
  if(!el||!node.data.trim()||el.closest('script,style,textarea,.brewNote,.flavour,.brewTop>b,.bagHead>b,#bagIdPick:not(.muted),[translate=no],.world'))return
  if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.value=el.textContent
  const old=cache.get(node),original=old?.result===node.data?old.original:node.data
  const result=tr(original)
  cache.set(node,{original,result})
  if(result!==node.data)node.data=result
 }else if(node.nodeType===1){
  if(node.matches('script,style,.world,[translate=no]'))return
  for(const key of ['placeholder','aria-label','label']){
   if(!node.hasAttribute(key))continue
   const old=cache.get(node)||{},current=node.getAttribute(key)
   const original=old[key]?.result===current?old[key].original:current
   const result=tr(original)
   old[key]={original,result};cache.set(node,old)
   if(result!==current)node.setAttribute(key,result)
  }
  for(const child of node.childNodes)apply(child)
 }
}
function direction(){
 document.documentElement.lang=lang
 document.documentElement.dir=lang==='ar'?'rtl':'ltr'
}
direction()
const observer=new MutationObserver(records=>{
 observer.disconnect()
 for(const r of records){
  if(r.type==='childList'){for(const n of r.addedNodes)if(n.isConnected)apply(n)}
  else if(r.target.isConnected)apply(r.target)
 }
 watch()
})
function watch(){if(!window.document)return;observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder']})}
watch()
document.addEventListener('DOMContentLoaded',()=>apply(document.body))
for(const k of ['alert','confirm']){
 const original=window[k].bind(window)
 window[k]=value=>original(tr(value))
}
document.addEventListener('input',e=>{
 const el=e.target
 if(el.matches('input[inputmode=decimal],input[inputmode=numeric]')){
  const value=el.value.replace(/[٠-٩۰-۹]/g,c=>c.charCodeAt(0)&15).replace(/٫/g,'.')
  if(value!==el.value)el.value=value
 }
},true)
function panel(){
 const names=new Intl.DisplayNames(locale(),{type:'currency'})
 return '<div class="regional"><label>Language<select id=brewLanguage translate=no>'+Object.entries(languages).map(([k,v])=>'<option value="'+k+'" '+(k===lang?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>Currency<select id=brewCurrency translate=no>'+codes.map(c=>'<option value="'+c+'" '+(c===currency?'selected':'')+'>'+c+' · '+names.of(c)+'</option>').join('')+'</select></label><small>All prices use this currency. Changing it keeps the same numbers. No exchange rates are applied.</small></div>'
}
function wire(){
 for(const key of ['brewLanguage','brewCurrency']){
  document.getElementById(key).onchange=e=>{
   localStorage[key]=e.target.value
   if(key==='brewLanguage')lang=e.target.value
   else currency=e.target.value
   direction()
   const top=window.scrollY
   if(!document.querySelector('#bagForm'))render()
   document.querySelector('#settings').click()
   apply(document.body)
   window.scrollTo(0,top)
   document.getElementById(key).focus({preventScroll:true})
  }
 }
}
function money(amount){
 const digits=new Intl.NumberFormat(locale(),{style:'currency',currency}).resolvedOptions().minimumFractionDigits
 return Number(amount).toLocaleString(locale(),{minimumFractionDigits:digits,maximumFractionDigits:digits})+' '+currency
}
return {tr,locale,panel,wire,money,quant,get currency(){return currency},country:s=>regions.get(norm(String(s||'')))}
})()
