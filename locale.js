const brewLocale=(()=>{
const labels={"Week starts on":["بداية الأسبوع","La semana empieza el","Inizio settimana","Início da semana"],"Aroma": ["الرائحة", "Aroma", "Aroma", "Aroma"], "Uniformity": ["التجانس", "Uniformidad", "Uniformità", "Uniformidade"], "Mouthfeel": ["الإحساس في الفم", "Sensación en boca", "Sensazione in bocca", "Sensação na boca"], "Finish": ["المذاق الختامي", "Final", "Finale", "Finalização"], "Previous scores": ["التقييمات السابقة", "Puntuaciones anteriores", "Punteggi precedenti", "Notas anteriores"],
"Time of day": ["وقت التحضير", "Hora de preparación", "Ora di preparazione", "Hora do preparo"], "Hour": ["الساعة", "Hora", "Ora", "Hora"], "Minute": ["الدقيقة", "Minuto", "Minuto", "Minuto"], "AM or PM": ["صباحًا أو مساءً", "AM o PM", "AM o PM", "AM ou PM"], "Editable for 24 hours after the first save.": ["يمكن تعديل التاريخ والوقت خلال 24 ساعة من الحفظ الأول.", "Puedes editar la fecha y la hora durante 24 horas desde el primer guardado.", "Puoi modificare data e ora per 24 ore dal primo salvataggio.", "Você pode alterar a data e a hora por 24 horas após o primeiro registro."], "Date and time locked 24 hours after saving.": ["لا يمكن تعديل التاريخ والوقت بعد مرور 24 ساعة على الحفظ.", "La fecha y la hora se bloquean 24 horas después de guardar.", "Data e ora si bloccano dopo 24 ore dal salvataggio.", "A data e a hora ficam bloqueadas 24 horas após o registro."], "Choose a brew date and time that is not in the future.": ["لا يمكن اختيار تاريخ أو وقت في المستقبل.", "La fecha y la hora no pueden ser futuras.", "Data e ora non possono essere future.", "A data e a hora não podem ser futuras."], "Based on brew time. Older entries use the time they were added.": ["حسب وقت التحضير. يُستخدم وقت الإضافة للسجلات القديمة.", "Según la hora de preparación. Los registros antiguos usan la hora de registro.", "In base all’ora di preparazione. Per le voci precedenti si usa l’ora di inserimento.", "Com base na hora do preparo. Entradas antigas usam o horário do registro."],

 "Browser storage unavailable. Export a backup before closing.": [
  "تعذر التخزين. صدّر نسخة قبل الإغلاق",
  "No hay espacio disponible. Exporta una copia antes de cerrar",
  "Memoria del browser non disponibile. Esporta un backup prima di chiudere.",
  "Armazenamento indisponível. Exporte um backup antes de fechar."
 ],
 "Unable to save. Check browser storage.": [
  "تعذر الحفظ. تحقق من مساحة المتصفح",
  "No se pudo guardar. Revisa el almacenamiento",
  "Salvataggio non riuscito. Controlla lo spazio del browser.",
  "Não foi possível salvar. Verifique o armazenamento do navegador."
 ],
 "New brew": [
  "تحضير جديد",
  "Preparar",
  "Nuova preparazione",
  "Novo preparo"
 ],
 "Brews": [
  "التحضيرات",
  "Historial",
  "Preparazioni",
  "Preparos"
 ],
 "Bags": [
  "الأكياس",
  "Bolsas",
  "Sacchetti",
  "Pacotes"
 ],
 "Summary": [
  "الملخص",
  "Resumen",
  "Riepilogo",
  "Resumo"
 ],
 "Washed": [
  "مغسولة",
  "Lavado",
  "Lavato",
  "Lavado"
 ],
 "Natural": [
  "مجففة",
  "Natural",
  "Naturale",
  "Natural"
 ],
 "Honey": [
  "عسلية",
  "Honey",
  "Honey",
  "Honey"
 ],
 "Anaerobic natural": [
  "مجففة لاهوائيًا",
  "Natural anaeróbico",
  "Naturale anaerobico",
  "Natural anaeróbico"
 ],
 "Anaerobic washed": [
  "مغسولة لاهوائيًا",
  "Lavado anaeróbico",
  "Lavato anaerobico",
  "Lavado anaeróbico"
 ],
 "Carbonic maceration": [
  "نقع كربوني",
  "Maceración carbónica",
  "Macerazione carbonica",
  "Maceração carbônica"
 ],
 "Wet hulled": [
  "تقشير رطب",
  "Trillado húmedo",
  "Decorticazione a umido",
  "Descascado úmido"
 ],
 "Pulped natural": [
  "مجففة منزوعة اللب",
  "Natural despulpado",
  "Naturale depolpato",
  "Cereja descascado"
 ],
 "Semi-washed": [
  "شبه مغسولة",
  "Semilavado",
  "Semilavato",
  "Semilavado"
 ],
 "Thermal shock": [
  "صدمة حرارية",
  "Choque térmico",
  "Shock termico",
  "Choque térmico"
 ],
 "Co-fermented": [
  "تخمير مشترك",
  "Cofermentado",
  "Cofermentato",
  "Cofermentado"
 ],
 "Experimental": [
  "تجريبية",
  "Experimental",
  "Sperimentale",
  "Experimental"
 ],
 "French press": [
  "مكبس فرنسي",
  "Prensa francesa",
  "Caffettiera a stantuffo",
  "Prensa francesa"
 ],
 "Espresso machine": [
  "آلة إسبريسو",
  "Máquina de espresso",
  "Macchina per espresso",
  "Máquina de espresso"
 ],
 "Moka pot": [
  "موكا بوت",
  "Cafetera italiana",
  "Moka",
  "Cafeteira italiana"
 ],
 "Cold brew": [
  "تحضير بارد",
  "Extracción en frío",
  "Estrazione a freddo",
  "Extração a frio"
 ],
 "Cezve": [
  "ركوة",
  "Cezve",
  "Cezve",
  "Cezve"
 ],
 "Variety:": [
  "السلالة",
  "Variedad",
  "Varietà:",
  "Variedade:"
 ],
 "Roast:": [
  "التحميص",
  "Tueste",
  "Tostatura:",
  "Torra:"
 ],
 "Roasted by": [
  "المحمصة",
  "Tostado por",
  "Tostato da",
  "Torrado por"
 ],
 "Clear": [
  "مسح",
  "Borrar",
  "Cancella",
  "Limpar"
 ],
 "Not rated": [
  "بلا تقييم",
  "Sin valorar",
  "Senza voto",
  "Sem avaliação"
 ],
 "Edit brew": [
  "تعديل التحضير",
  "Editar preparación",
  "Modifica preparazione",
  "Editar preparo"
 ],
 "Let’s brew!": [
  "لنحضّر القهوة!",
  "¡Preparemos café!",
  "Prepariamo il caffè!",
  "Vamos fazer café!"
 ],
 "brew logged": [
  "تحضير مسجل",
  "preparación registrada",
  "preparazione registrata",
  "preparo registrado"
 ],
 "brews logged": [
  "تحضيرات مسجلة",
  "preparaciones registradas",
  "preparazioni registrate",
  "preparos registrados"
 ],
 "Repeat recipe": [
  "تكرار الوصفة",
  "Repetir receta",
  "Ripeti ricetta",
  "Repetir receita"
 ],
 "Start": [
  "ابدأ",
  "Empezar",
  "Inizia",
  "Iniciar"
 ],
 "Water temp (°C)": [
  "حرارة الماء (°م)",
  "Temperatura del agua (°C)",
  "Temperatura acqua (°C)",
  "Temperatura da água (°C)"
 ],
 "e.g. 93": [
  "مثل 93",
  "Ej. 93",
  "es. 93",
  "ex. 93"
 ],
 "Coffee (g)": [
  "البن (غ)",
  "Café (g)",
  "Caffè (g)",
  "Café (g)"
 ],
 "Ratio (1 : x)": [
  "النسبة (1 : س)",
  "Proporción (1 : x)",
  "Rapporto (1 : x)",
  "Proporção (1 : x)"
 ],
 "Water (g)": [
  "الماء (غ)",
  "Agua (g)",
  "Acqua (g)",
  "Água (g)"
 ],
 "Grind setting": [
  "درجة الطحن",
  "Ajuste de molienda",
  "Regolazione macinatura",
  "Ajuste da moagem"
 ],
 "e.g. 24 clicks": [
  "مثل 24 نقرة",
  "Ej. 24 clics",
  "es. 24 scatti",
  "ex. 24 cliques"
 ],
 "Delete": [
  "حذف",
  "Eliminar",
  "Elimina",
  "Excluir"
 ],
 "Cancel": [
  "إلغاء",
  "Cancelar",
  "Annulla",
  "Cancelar"
 ],
 "Create new brew": [
  "إنشاء تحضير جديد",
  "Crear preparación",
  "Crea preparazione",
  "Criar preparo"
 ],
 "Save brew": [
  "حفظ التحضير",
  "Guardar preparación",
  "Salva preparazione",
  "Salvar preparo"
 ],
 "Thaw this bag before brewing.": [
  "أذب ثلج الكيس قبل التحضير.",
  "Descongela la bolsa antes de preparar.",
  "Scongela il sacchetto prima di preparare il caffè.",
  "Descongele o pacote antes de preparar."
 ],
 "Thaw a frozen dose first in Bags → Freezer.": [
  "أذب جرعة أولًا من الأكياس ← المجمّد.",
  "Descongela una dosis en Bolsas → Congelador.",
  "Scongela una dose in Sacchetti → Congelatore.",
  "Descongele uma dose em Pacotes → Congelador."
 ],
 "Check bloom seconds and number of pours.": [
  "تحقق من وقت التزهير وعدد الصبّات.",
  "Revisa la preinfusión y los vertidos.",
  "Controlla la durata della preinfusione e il numero di versate.",
  "Confira os segundos de pré-infusão e o número de despejos."
 ],
 "Resting": [
  "استراحة",
  "Reposo",
  "A riposo",
  "Em descanso"
 ],
 "Enter whole minutes.": [
  "أدخل الدقائق كعدد صحيح.",
  "Introduce minutos enteros.",
  "Inserisci i minuti interi.",
  "Informe os minutos inteiros."
 ],
 "Enter seconds from 0 to 59.": [
  "أدخل الثواني من 0 إلى 59.",
  "Indica entre 0 y 59 segundos.",
  "Inserisci i secondi da 0 a 59.",
  "Informe os segundos de 0 a 59."
 ],
 "Roast date must be on or before the brew date.": [
  "يجب ألا يتجاوز تاريخ التحميص تاريخ التحضير.",
  "El tueste debe ser anterior o igual a la preparación.",
  "La tostatura deve precedere o coincidere con la preparazione.",
  "A torra deve ocorrer até a data do preparo."
 ],
 "Enter a positive dose, ratio and water weight.": [
  "أدخل قيمًا موجبة للجرعة والنسبة والماء.",
  "La dosis, la proporción y el agua deben ser positivas.",
  "Dose, rapporto e peso dell’acqua devono essere positivi.",
  "Informe valores positivos para dose, proporção e peso da água."
 ],
 "Enter a water temperature from 0 to 100 °C.": [
  "أدخل حرارة بين 0 و100 °م.",
  "Indica una temperatura entre 0 y 100 °C.",
  "Inserisci una temperatura tra 0 e 100 °C.",
  "Informe uma temperatura entre 0 e 100 °C."
 ],
 "Delete this brew of": [
  "هل تحذف تحضير",
  "¿Eliminar esta preparación de",
  "Eliminare questa preparazione di",
  "Excluir este preparo de"
 ],
 "Replace the current draft?": [
  "استبدال المسودة الحالية؟",
  "¿Reemplazar el borrador actual?",
  "Sostituire la bozza attuale?",
  "Substituir o rascunho atual?"
 ],
 "Coffee": [
  "القهوة",
  "Café",
  "Caffè",
  "Café"
 ],
 "Water": [
  "الماء",
  "Agua",
  "Acqua",
  "Água"
 ],
 "Ratio": [
  "النسبة",
  "Proporción",
  "Rapporto",
  "Proporção"
 ],
 "Method": [
  "الطريقة",
  "Método",
  "Metodo",
  "Método"
 ],
 "Brew time": [
  "مدة التحضير",
  "Tiempo de preparación",
  "Tempo di preparazione",
  "Tempo de preparo"
 ],
 "Filter": [
  "المرشح",
  "Filtro",
  "Filtro",
  "Filtro"
 ],
 "Water recipe": [
  "وصفة الماء",
  "Receta de agua",
  "Ricetta dell’acqua",
  "Receita da água"
 ],
 "Temperature": [
  "الحرارة",
  "Temperatura",
  "Temperatura",
  "Temperatura"
 ],
 "Grinder": [
  "المطحنة",
  "Molino",
  "Macinacaffè",
  "Moedor"
 ],
 "Cost": [
  "التكلفة",
  "Coste",
  "Costo",
  "Custo"
 ],
 "Brewed for": [
  "لمن حضرت القهوة؟",
  "Preparado para",
  "Preparato per",
  "Preparado para"
 ],
 "Me": [
  "لي",
  "Para mí",
  "Me",
  "Mim"
 ],
 "Others": [
  "للآخرين",
  "Para otros",
  "Altri",
  "Outros"
 ],
 "I drank": [
  "شربت",
  "Bebí",
  "Ho bevuto",
  "Bebi"
 ],
 "Finished brew": [
  "القهوة الناتجة",
  "Volumen final",
  "Volume finale",
  "Volume final"
 ],
 "Caffeine logged": [
  "الكافيين المسجل",
  "Cafeína registrada",
  "Caffeina registrata",
  "Cafeína registrada"
 ],
 "Est. caffeine": [
  "الكافيين التقديري",
  "Cafeína estimada",
  "Caffeina stimata",
  "Cafeína estimada"
 ],
 "Roaster": [
  "المحمصة",
  "Tostador",
  "Torrefazione",
  "Torrefação"
 ],
 "Origin": [
  "المنشأ",
  "Origen",
  "Origine",
  "Origem"
 ],
 "Producer": [
  "المنتج",
  "Productor",
  "Produttore",
  "Produtor"
 ],
 "Variety": [
  "السلالة",
  "Variedad",
  "Varietà",
  "Variedade"
 ],
 "Process": [
  "المعالجة",
  "Proceso",
  "Lavorazione",
  "Processamento"
 ],
 "Roast level": [
  "درجة التحميص",
  "Nivel de tueste",
  "Grado di tostatura",
  "Nível de torra"
 ],
 "Roast date": [
  "تاريخ التحميص",
  "Fecha de tueste",
  "Data di tostatura",
  "Data da torra"
 ],
 "Bean rest": [
  "استراحة البن",
  "Reposo del café",
  "Riposo dei chicchi",
  "Descanso dos grãos"
 ],
 "Bag size": [
  "وزن الكيس",
  "Peso de la bolsa",
  "Peso del sacchetto",
  "Peso do pacote"
 ],
 "Bag rating": [
  "تقييم الكيس",
  "Valoración de la bolsa",
  "Voto del sacchetto",
  "Avaliação do pacote"
 ],
 "Recipe": [
  "الوصفة",
  "Receta",
  "Ricetta",
  "Receita"
 ],
 "Pour structure": [
  "تفاصيل الصب",
  "Vertidos",
  "Sequenza delle versate",
  "Sequência de despejos"
 ],
 "My intake": [
  "استهلاكي",
  "Mi consumo",
  "Il mio consumo",
  "Meu consumo"
 ],
 "Brew notes": [
  "ملاحظات التحضير",
  "Notas de preparación",
  "Note sulla preparazione",
  "Notas do preparo"
 ],
 "Next time": [
  "المرة القادمة",
  "Próxima vez",
  "Prossima volta",
  "Próxima vez"
 ],
 "Change": [
  "تغيير",
  "Cambiar",
  "Modifica",
  "Alterar"
 ],
 "Coffee bag": [
  "كيس القهوة",
  "Bolsa de café",
  "Sacchetto di caffè",
  "Pacote de café"
 ],
 "Settings": [
  "الإعدادات",
  "Ajustes",
  "Impostazioni",
  "Configurações"
 ],
 "Customise menus": [
  "تخصيص القوائم",
  "Personalizar menús",
  "Personalizza menu",
  "Personalizar menus"
 ],
 "Export backup": [
  "تصدير نسخة احتياطية",
  "Exportar copia de seguridad",
  "Esporta backup",
  "Exportar backup"
 ],
 "Restore backup": [
  "استعادة نسخة احتياطية",
  "Restaurar copia de seguridad",
  "Ripristina backup",
  "Restaurar backup"
 ],
 "Merge saved bags and": [
  "دمج الأكياس المحفوظة مع",
  "¿Combinar las bolsas guardadas con",
  "Unire i sacchetti salvati e",
  "Combinar pacotes salvos e"
 ],
 "? Existing entries will be kept.": [
  "؟ سنحتفظ بالسجلات الحالية.",
  "? Se conservarán los datos actuales.",
  "? Le voci esistenti saranno mantenute.",
  "? Os registros existentes serão mantidos."
 ],
 "Choose a valid Brew or older Crema backup.": [
  "اختر نسخة احتياطية صالحة من Brew أو Crema.",
  "Elige una copia válida de Brew o Crema.",
  "Scegli un backup valido di Brew o della versione precedente Crema.",
  "Escolha um backup válido do Brew ou do antigo Crema."
 ],
 "Bag": [
  "كيس",
  "Bolsa",
  "Sacchetto",
  "Pacote"
 ],
 "Unrated": [
  "بلا تقييم",
  "Sin valorar",
  "Senza voto",
  "Sem avaliação"
 ],
 "Finished": [
  "منتهية",
  "Terminadas",
  "Finiti",
  "Finalizados"
 ],
 "Freezer": [
  "المجمّد",
  "Congelador",
  "Congelatore",
  "Congelador"
 ],
 "Open": [
  "مفتوحة",
  "Abiertas",
  "Aperti",
  "Abertos"
 ],
 "Tasting notes": [
  "إيحاءات التذوق",
  "Notas de cata",
  "Note di degustazione",
  "Notas sensoriais"
 ],
 "g coffee": [
  "غ بن",
  "g de café",
  "g di caffè",
  "g de café"
 ],
 "g water": [
  "غ ماء",
  "g de agua",
  "g di acqua",
  "g de água"
 ],
 "Purchased": [
  "تاريخ الشراء",
  "Comprado",
  "Acquistato",
  "Comprado"
 ],
 "Roasted": [
  "تاريخ التحميص",
  "Tostado",
  "Tostato",
  "Torrado"
 ],
 "Unopened · Open this bag when you’re ready to brew.": [
  "مغلق · افتح الكيس عندما تستعد للتحضير.",
  "Bolsa cerrada. Ábrela cuando quieras preparar café.",
  "Sigillato · Apri il sacchetto quando vuoi preparare il caffè.",
  "Fechado · Abra o pacote quando quiser preparar o café."
 ],
 "g used": [
  "غ مستخدم",
  "g usados",
  "g usati",
  "g usados"
 ],
 "g bag": [
  "غ للكيس",
  "g por bolsa",
  "g per sacchetto",
  "g por pacote"
 ],
 "g left": [
  "غ متبقي",
  "g restantes",
  "g rimasti",
  "g restantes"
 ],
 "Price": [
  "السعر",
  "Precio",
  "Prezzo",
  "Preço"
 ],
 "Used": [
  "المستخدم",
  "Usado",
  "Usato",
  "Usado"
 ],
 "Left": [
  "المتبقي",
  "Restante",
  "Rimanente",
  "Restante"
 ],
 "Country": [
  "البلد",
  "País",
  "Paese",
  "País"
 ],
 "Region": [
  "المنطقة",
  "Región",
  "Regione",
  "Região"
 ],
 "Resting target": [
  "فترة الراحة المستهدفة",
  "Reposo deseado",
  "Riposo previsto",
  "Descanso desejado"
 ],
 "Caffeine": [
  "الكافيين",
  "Cafeína",
  "Caffeina",
  "Cafeína"
 ],
 "Bag price": [
  "سعر الكيس",
  "Precio de la bolsa",
  "Prezzo del sacchetto",
  "Preço do pacote"
 ],
 "Cost brewed": [
  "تكلفة المستخدم",
  "Coste preparado",
  "Costo del caffè usato",
  "Custo do café usado"
 ],
 "Avg. per brew": [
  "متوسط التحضير",
  "Media por preparación",
  "Media per preparazione",
  "Média por preparo"
 ],
 "Roast": [
  "التحميص",
  "Tueste",
  "Tostatura",
  "Torra"
 ],
 "Purchase": [
  "الشراء",
  "Compra",
  "Acquisto",
  "Compra"
 ],
 "Edit bag": [
  "تعديل الكيس",
  "Editar bolsa",
  "Modifica sacchetto",
  "Editar pacote"
 ],
 "Reopen bag": [
  "إعادة فتح الكيس",
  "Reabrir bolsa",
  "Riapri sacchetto",
  "Reabrir pacote"
 ],
 "Finish bag": [
  "إنهاء الكيس",
  "Terminar bolsa",
  "Segna come finito",
  "Finalizar pacote"
 ],
 "Open bag": [
  "فتح الكيس",
  "Abrir bolsa",
  "Apri sacchetto",
  "Abrir pacote"
 ],
 "Start another bag": [
  "بدء كيس آخر",
  "Empezar otra bolsa",
  "Inizia un altro sacchetto",
  "Iniciar outro pacote"
 ],
 "Brew again": [
  "تحضير مجددًا",
  "Volver a preparar",
  "Prepara di nuovo",
  "Preparar novamente"
 ],
 "Delete bag": [
  "حذف الكيس",
  "Eliminar bolsa",
  "Elimina sacchetto",
  "Excluir pacote"
 ],
 "Delete bag?": [
  "حذف الكيس؟",
  "¿Eliminar la bolsa?",
  "Eliminare il sacchetto?",
  "Excluir pacote?"
 ],
 "Remove": [
  "إزالة",
  "Quitar",
  "Rimuovere",
  "Remover"
 ],
 "from Bags and coffee purchases? This also removes any frozen doses.": [
  "من الأكياس والمشتريات؟ ستُحذف الجرعات المجمدة أيضًا.",
  "de tus bolsas y compras? También se borrarán las dosis congeladas.",
  "dai sacchetti e dagli acquisti? Verranno rimosse anche le dosi congelate.",
  "dos pacotes e das compras? As doses congeladas também serão removidas."
 ],
 "Your": [
  "لديك",
  "Tus",
  "Le tue preparazioni",
  "Seus"
 ],
 "will stay in Brews unless you select the option below.": [
  "ستبقى في السجل ما لم تحدد الخيار أدناه.",
  "seguirán en el historial salvo que marques la opción siguiente.",
  "rimarranno in Preparazioni salvo selezione dell’opzione qui sotto.",
  "ficarão em Preparos, a menos que você marque a opção abaixo."
 ],
 "Also delete": [
  "حذف أيضًا",
  "Eliminar también",
  "Elimina anche",
  "Excluir também"
 ],
 "linked brew": [
  "تحضير مرتبط",
  "preparación vinculada",
  "preparazione collegata",
  "preparo vinculado"
 ],
 "Delete bag and": [
  "حذف الكيس مع",
  "Eliminar bolsa y",
  "Elimina sacchetto e",
  "Excluir pacote e"
 ],
 "Unknown origin": [
  "منشأ غير معروف",
  "Origen desconocido",
  "Origine sconosciuta",
  "Origem desconhecida"
 ],
 "Total brew time": [
  "إجمالي مدة التحضير",
  "Tiempo total de preparación",
  "Tempo totale di preparazione",
  "Tempo total de preparo"
 ],
 "No open bags. Check Resting for unopened coffees.": [
  "لا توجد أكياس مفتوحة. تحقق من الأكياس في الاستراحة.",
  "No hay bolsas abiertas. Consulta las que están en reposo.",
  "Nessun sacchetto aperto. Controlla quelli a riposo.",
  "Nenhum pacote aberto. Confira os que estão em descanso."
 ],
 "No unopened bags. Add a bag and choose Resting.": [
  "لا توجد أكياس مغلقة. أضف كيسًا واختر استراحة.",
  "No hay bolsas cerradas. Añade una bolsa y elige Reposo.",
  "Nessun sacchetto sigillato. Aggiungine uno e scegli A riposo.",
  "Nenhum pacote fechado. Adicione um e escolha Em descanso."
 ],
 "Open a bag’s details to freeze it or store individual doses.": [
  "افتح تفاصيل الكيس لتجميده أو حفظ جرعات منفردة.",
  "Abre los detalles de una bolsa para congelarla o guardar dosis individuales.",
  "Apri i dettagli per congelare il sacchetto o singole dosi.",
  "Abra os detalhes para congelar o pacote ou doses individuais."
 ],
 "No finished bags yet.": [
  "لا توجد أكياس منتهية بعد.",
  "Aún no hay bolsas terminadas.",
  "Nessun sacchetto finito.",
  "Nenhum pacote finalizado."
 ],
 "Your coffees": [
  "قهوتك",
  "Tus cafés",
  "I tuoi caffè",
  "Seus cafés"
 ],
 "+ Add bag": [
  "+ إضافة كيس",
  "+ Añadir bolsa",
  "+ Aggiungi sacchetto",
  "+ Adicionar pacote"
 ],
 "No matching bags.": [
  "لا توجد أكياس مطابقة.",
  "No hay bolsas que coincidan.",
  "Nessun sacchetto trovato.",
  "Nenhum pacote encontrado."
 ],
 "Remaining": [
  "المتبقي",
  "Restante",
  "Residuo",
  "Restante"
 ],
 "Frozen": [
  "مجمّد",
  "Congelado",
  "Congelato",
  "Congelado"
 ],
 "Unopened": [
  "مغلق",
  "Sin abrir",
  "Sigillato",
  "Fechado"
 ],
 "g frozen": [
  "غ مجمّد",
  "g congelados",
  "g congelati",
  "g congelados"
 ],
 "Bag status": [
  "حالة الكيس",
  "Estado de la bolsa",
  "Stato del sacchetto",
  "Estado do pacote"
 ],
 "Resting bags stay out of the brew menu until opened.": [
  "لا تظهر الأكياس في قائمة التحضير حتى تُفتح.",
  "Las bolsas en reposo aparecen en el menú al abrirlas.",
  "I sacchetti a riposo appaiono nel menu solo dopo l’apertura.",
  "Os pacotes em descanso só aparecem no menu depois de abertos."
 ],
 "Coffee name": [
  "اسم القهوة",
  "Nombre del café",
  "Nome del caffè",
  "Nome do café"
 ],
 "e.g. Halo Beriti": [
  "مثل هالو بيريتي",
  "Ej. Halo Beriti",
  "es. Halo Beriti",
  "ex. Halo Beriti"
 ],
 "Roaster name": [
  "اسم المحمصة",
  "Nombre del tostador",
  "Nome della torrefazione",
  "Nome da torrefação"
 ],
 "Yirgacheffe": [
  "يرغاتشيف",
  "Yirgacheffe",
  "Yirgacheffe",
  "Yirgacheffe"
 ],
 "Farmer / producer": [
  "المزارع أو المنتج",
  "Agricultor o productor",
  "Coltivatore / produttore",
  "Agricultor / produtor"
 ],
 "Farmer or washing station": [
  "المزارع أو محطة الغسل",
  "Agricultor o estación de lavado",
  "Coltivatore o stazione di lavaggio",
  "Agricultor ou estação de lavagem"
 ],
 "e.g. SL28, SL34": [
  "مثل SL28 وSL34",
  "Ej. SL28, SL34",
  "es. SL28, SL34",
  "ex. SL28, SL34"
 ],
 "Bag size (g)": [
  "وزن الكيس (غ)",
  "Peso de la bolsa (g)",
  "Peso del sacchetto (g)",
  "Peso do pacote (g)"
 ],
 "e.g. 250": [
  "مثل 250",
  "Ej. 250",
  "es. 250",
  "ex. 250"
 ],
 "Bag price (OMR)": [
  "سعر الكيس (OMR)",
  "Precio de la bolsa (OMR)",
  "Prezzo del sacchetto (OMR)",
  "Preço do pacote (OMR)"
 ],
 "e.g. 5.500": [
  "مثل 5.500",
  "Ej. 5,500",
  "es. 5,500",
  "ex. 5,500"
 ],
 "Purchase date": [
  "تاريخ الشراء",
  "Fecha de compra",
  "Data di acquisto",
  "Data de compra"
 ],
 "Add bag": [
  "إضافة كيس",
  "Añadir bolsa",
  "Aggiungi sacchetto",
  "Adicionar pacote"
 ],
 "Save bag": [
  "حفظ الكيس",
  "Guardar bolsa",
  "Salva sacchetto",
  "Salvar pacote"
 ],
 "Set a resting target of 0 to 3650 whole days.": [
  "أدخل عدد أيام من 0 إلى 3650.",
  "Indica de 0 a 3650 días enteros.",
  "Imposta da 0 a 3650 giorni interi di riposo.",
  "Defina de 0 a 3650 dias inteiros de descanso."
 ],
 "Enter a non-negative caffeine rate.": [
  "أدخل معدل كافيين غير سالب.",
  "La cafeína no puede ser negativa.",
  "La caffeina non può essere negativa.",
  "A taxa de cafeína não pode ser negativa."
 ],
 "Check the bag size against the frozen and used weights.": [
  "تحقق من وزن الكيس مقارنة بالمجمّد والمستخدم.",
  "Comprueba el peso de la bolsa, el café usado y el congelado.",
  "Verifica il peso rispetto alle dosi congelate e usate.",
  "Confira o peso em relação às doses congeladas e usadas."
 ],
 "Enter a coffee name or country.": [
  "أدخل اسم القهوة أو بلدها.",
  "Introduce un nombre o un país.",
  "Inserisci il nome del caffè o il paese.",
  "Informe o nome do café ou país."
 ],
 "Enter a positive weight in grams.": [
  "أدخل وزنًا موجبًا بالغرام.",
  "Introduce un peso positivo en gramos.",
  "Inserisci un peso positivo in grammi.",
  "Informe um peso positivo em gramas."
 ],
 "Enter a non-negative OMR amount with up to three decimal places.": [
  "أدخل مبلغًا غير سالب بحد أقصى ثلاث منازل عشرية.",
  "Introduce un importe no negativo con hasta tres decimales.",
  "Inserisci un importo non negativo in OMR con massimo tre decimali.",
  "Informe um valor não negativo em OMR com até três casas decimais."
 ],
 "The roast date must be on or before the first brew.": [
  "يجب ألا يتجاوز التحميص تاريخ أول تحضير.",
  "El tueste debe ser anterior o igual a la primera preparación.",
  "La tostatura non può essere successiva alla prima preparazione.",
  "A torra não pode ser posterior ao primeiro preparo."
 ],
 "Could not save your grinders. Check browser storage.": [
  "تعذر حفظ المطاحن. تحقق من مساحة المتصفح.",
  "No se pudieron guardar los molinos. Revisa el almacenamiento.",
  "Impossibile salvare i macinacaffè. Controlla lo spazio del browser.",
  "Não foi possível salvar os moedores. Verifique o armazenamento."
 ],
 "Custom": [
  "مخصص",
  "Personalizado",
  "Personalizzato",
  "Personalizado"
 ],
 "Mint": [
  "نعناعي",
  "Menta",
  "Menta",
  "Menta"
 ],
 "Colour changed for this session only.": [
  "تغيّر اللون لهذه الجلسة فقط.",
  "El color solo se cambió para esta sesión.",
  "Colore modificato solo per questa sessione.",
  "Cor alterada apenas nesta sessão."
 ],
 "Background": [
  "الخلفية",
  "Fondo",
  "Sfondo",
  "Fundo"
 ],
 "Dark": [
  "داكن",
  "Oscuro",
  "Scuro",
  "Escuro"
 ],
 "OLED black": [
  "أسود OLED",
  "Negro OLED",
  "Nero OLED",
  "Preto OLED"
 ],
 "Accent colour": [
  "لون التمييز",
  "Color de acento",
  "Colore principale",
  "Cor de destaque"
 ],
 "Added": [
  "أُضيف",
  "Añadido",
  "Aggiunto",
  "Adicionado"
 ],
 "Added time unavailable": [
  "وقت الإضافة غير متاح",
  "Hora de registro desconocida",
  "Ora di inserimento non disponibile",
  "Horário de registro indisponível"
 ],
 "Enter your serving in mL.": [
  "أدخل حصتك بالملليلتر.",
  "Introduce tu porción en ml.",
  "Inserisci la tua porzione in mL.",
  "Informe sua porção em mL."
 ],
 "Enter the finished brew volume in mL.": [
  "أدخل الحجم النهائي بالملليلتر.",
  "Introduce el volumen final en ml.",
  "Inserisci il volume finale in mL.",
  "Informe o volume final em mL."
 ],
 "Your serving exceeds the finished brew volume.": [
  "حصتك تتجاوز حجم القهوة النهائي.",
  "Tu porción supera el volumen final.",
  "La tua porzione supera il volume finale.",
  "Sua porção excede o volume final."
 ],
 "Decaf": [
  "منزوعة الكافيين",
  "Descafeinado",
  "Decaffeinato",
  "Descafeinado"
 ],
 "Low caffeine": [
  "قليلة الكافيين",
  "Bajo en cafeína",
  "Poca caffeina",
  "Pouca cafeína"
 ],
 "Saved intake ·": [
  "الاستهلاك المحفوظ ·",
  "Consumo guardado ·",
  "Consumo salvato ·",
  "Consumo salvo ·"
 ],
 "For me": [
  "لي",
  "Para mí",
  "Per me",
  "Para mim"
 ],
 "For others ·": [
  "للآخرين ·",
  "Para otros ·",
  "Per altri ·",
  "Para outros ·"
 ],
 "None for me": [
  "لم أشرب",
  "No bebí",
  "Non ne ho bevuto",
  "Não bebi"
 ],
 "Who was this coffee for?": [
  "لمن حضرت القهوة؟",
  "¿Para quién preparaste el café?",
  "Per chi era il caffè?",
  "Para quem foi o café?"
 ],
 "For others": [
  "للآخرين",
  "Para otros",
  "Per altri",
  "Para outros"
 ],
 "I drank (mL)": [
  "شربت (مل)",
  "Bebí (ml)",
  "Ho bevuto (mL)",
  "Bebi (mL)"
 ],
 "Finished brew (mL)": [
  "حجم القهوة النهائي (مل)",
  "Volumen final (ml)",
  "Volume finale (mL)",
  "Volume final (mL)"
 ],
 "e.g. 400": [
  "مثل 400",
  "Ej. 400",
  "es. 400",
  "ex. 400"
 ],
 "Leave your serving blank if you had none. Finished volume uses 1 mL per gram of water. Edit it if you measured the coffee.": [
  "اترك حصتك فارغة إذا لم تشرب. يُقدّر الحجم بمل واحد لكل غرام ماء. عدّله إذا قسته.",
  "Deja tu porción en blanco si no bebiste. Se estima 1 ml por gramo de agua. Ajusta el volumen si lo mediste.",
  "Lascia vuoto se non ne hai bevuto. Il volume stimato è 1 mL per grammo d’acqua. Correggilo se hai misurato il caffè.",
  "Deixe em branco se não bebeu. O volume estimado usa 1 mL por grama de água. Ajuste se mediu o café."
 ],
 "Use water amount": [
  "استخدام كمية الماء",
  "Usar cantidad de agua",
  "Usa quantità d’acqua",
  "Usar quantidade de água"
 ],
 "· Choose a recipient to replace this amount.": [
  "· اختر لمن أعددتها لتغيير الكمية.",
  "· Elige para quién fue para cambiar el importe.",
  "· Scegli un destinatario per sostituire questa quantità.",
  "· Escolha um destinatário para substituir esta quantidade."
 ],
 "Your share": [
  "حصتك",
  "Tu porción",
  "La tua porzione",
  "Sua porção"
 ],
 "Whole brew": [
  "كامل التحضير",
  "Preparación completa",
  "Tutta la preparazione",
  "Preparo inteiro"
 ],
 "· Est.": [
  "· تقريبًا",
  "· Aprox.",
  "· Stima",
  "· Est."
 ],
 "Week": [
  "أسبوع",
  "Semana",
  "Settimana",
  "Semana"
 ],
 "Month": [
  "شهر",
  "Mes",
  "Mese",
  "Mês"
 ],
 "Year": [
  "سنة",
  "Año",
  "Anno",
  "Ano"
 ],
 "Compare periods": [
  "مقارنة الفترات",
  "Comparar periodos",
  "Confronta periodi",
  "Comparar períodos"
 ],
 "Period": [
  "الفترة",
  "Periodo",
  "Periodo",
  "Período"
 ],
 "Last": [
  "آخر",
  "Últimos",
  "Ultimi",
  "Últimos"
 ],
 "How caffeine is estimated": [
  "كيف نقدر الكافيين؟",
  "Cómo estimamos la cafeína",
  "Come stimiamo la caffeina",
  "Como estimamos a cafeína"
 ],
 "Totals include today and count each saved brew once. For me counts the whole brew. For others counts only the mL you drank divided by the finished brew volume. The bag’s caffeine rate is used when specified. Regular coffee defaults to about 10 mg of caffeine per gram of dry coffee, based on a": [
  "تشمل الأرقام اليوم وتحسب كل تحضير مرة واحدة. خيار «لي» يحسب الكمية كاملة وخيار «للآخرين» يحسب حصتك من الحجم النهائي. نستخدم معدل الكيس إن وُجد، وإلا نقدّر القهوة العادية بنحو 10 ملغ لكل غرام بن وفق",
  "Se incluye hoy y cada preparación cuenta una vez. Para mí cuenta todo y Para otros solo tu parte del volumen final. Usamos la tasa de la bolsa o unos 10 mg por gramo de café normal según un",
  "I totali includono oggi e contano ogni preparazione una sola volta. Per me conta tutto, Per altri solo la frazione bevuta rispetto al volume finale. Usiamo la caffeina indicata sul sacchetto o circa 10 mg per grammo di caffè secco normale, secondo uno",
  "Os totais incluem hoje e contam cada preparo uma vez. Para mim considera o volume total. Para outros considera o volume bebido dividido pelo volume final. Usamos a taxa do pacote ou cerca de 10 mg por grama de café seco comum, segundo um"
 ],
 "V60 study": [
  "دراسة V60",
  "estudio de V60",
  "studio sulla V60",
  "estudo sobre V60"
 ],
 "For others, leave your serving blank to count zero caffeine. It still counts as a brew and uses the full dose for cost and inventory. Older entries keep their recorded intake until you change the recipient.": [
  "اترك حصتك فارغة لتسجيل صفر كافيين عند التحضير للآخرين. تُحسب الجرعة كاملة للمخزون والتكلفة. تبقى الأرقام السابقة حتى تعدّل المستفيد.",
  "Para otros, deja tu porción en blanco para registrar cero cafeína. La dosis completa cuenta para el coste y el inventario. Los registros anteriores se mantienen hasta que cambies el destinatario.",
  "Per altri, lascia vuota la porzione per contare zero caffeina. La preparazione conta comunque e la dose intera incide su costo e scorte. Le vecchie voci mantengono il consumo finché non cambi destinatario.",
  "Para outros, deixe a porção em branco para contar zero cafeína. O preparo ainda conta e a dose inteira entra no custo e no estoque. Os registros antigos mantêm o consumo até você alterar o destinatário."
 ],
 "V60 paper": [
  "ورق V60",
  "Papel V60",
  "Carta V60",
  "Papel V60"
 ],
 "Orea flat paper": [
  "ورق أوريا مسطح",
  "Papel plano Orea",
  "Carta piatta Orea",
  "Papel plano Orea"
 ],
 "Kalita Wave paper": [
  "ورق كاليتا ويف",
  "Papel Kalita Wave",
  "Carta Kalita Wave",
  "Papel Kalita Wave"
 ],
 "NextLevel Pulsar paper": [
  "ورق نكست ليفل",
  "Papel NextLevel Pulsar",
  "Carta NextLevel Pulsar",
  "Papel NextLevel Pulsar"
 ],
 "Bleached paper": [
  "ورق مبيّض",
  "Papel blanqueado",
  "Carta sbiancata",
  "Papel branqueado"
 ],
 "Unbleached paper": [
  "ورق غير مبيّض",
  "Papel sin blanquear",
  "Carta non sbiancata",
  "Papel não branqueado"
 ],
 "Metal mesh": [
  "شبك معدني",
  "Malla metálica",
  "Rete metallica",
  "Malha metálica"
 ],
 "Cloth": [
  "قماش",
  "Tela",
  "Tessuto",
  "Pano"
 ],
 "No filter": [
  "بلا مرشح",
  "Sin filtro",
  "Senza filtro",
  "Sem filtro"
 ],
 "Select method": [
  "اختر الطريقة",
  "Elige el método",
  "Scegli metodo",
  "Escolher método"
 ],
 "Select roast level": [
  "اختر درجة التحميص",
  "Elige el tueste",
  "Scegli tostatura",
  "Escolher torra"
 ],
 "Filter type": [
  "نوع المرشح",
  "Tipo de filtro",
  "Tipo di filtro",
  "Tipo de filtro"
 ],
 "Water recipe / brand": [
  "وصفة الماء أو العلامة",
  "Receta o marca de agua",
  "Ricetta / marca dell’acqua",
  "Receita / marca da água"
 ],
 "Processing method": [
  "طريقة المعالجة",
  "Procesamiento",
  "Metodo di lavorazione",
  "Método de processamento"
 ],
 "Roaster suggestions": [
  "اقتراحات المحامص",
  "Tostadores sugeridos",
  "Torrefazioni suggerite",
  "Sugestões de torrefação"
 ],
 "Country suggestions": [
  "اقتراحات البلدان",
  "Países sugeridos",
  "Paesi suggeriti",
  "Sugestões de países"
 ],
 "Filtered water": [
  "مياه مرشّحة",
  "Agua filtrada",
  "Acqua filtrata",
  "Água filtrada"
 ],
 "Bottled water": [
  "مياه معبأة",
  "Agua embotellada",
  "Acqua in bottiglia",
  "Água engarrafada"
 ],
 "Tap water": [
  "مياه الصنبور",
  "Agua del grifo",
  "Acqua del rubinetto",
  "Água da torneira"
 ],
 "Reverse osmosis": [
  "تناضح عكسي",
  "Ósmosis inversa",
  "Osmosi inversa",
  "Osmose reversa"
 ],
 "Ultra light": [
  "فاتح جدًا",
  "Muy claro",
  "Chiarissima",
  "Muito clara"
 ],
 "Light": [
  "فاتح",
  "Claro",
  "Chiara",
  "Clara"
 ],
 "Medium light": [
  "متوسط فاتح",
  "Medio claro",
  "Medio-chiara",
  "Média clara"
 ],
 "Medium": [
  "متوسط",
  "Medio",
  "Media",
  "Média"
 ],
 "Medium dark": [
  "متوسط داكن",
  "Medio oscuro",
  "Medio-scura",
  "Média escura"
 ],
 "Unable to save menus. Check browser storage.": [
  "تعذر حفظ القوائم. تحقق من مساحة المتصفح.",
  "No se pudieron guardar los menús. Revisa el almacenamiento.",
  "Impossibile salvare i menu. Controlla lo spazio del browser.",
  "Não foi possível salvar os menus. Verifique o armazenamento."
 ],
 "· Deleted bag": [
  "· كيس محذوف",
  "· Bolsa eliminada",
  "· Sacchetto eliminato",
  "· Pacote excluído"
 ],
 "Choose coffee": [
  "اختر القهوة",
  "Elige el café",
  "Scegli caffè",
  "Escolher café"
 ],
 "Select filter": [
  "اختر المرشح",
  "Elige el filtro",
  "Scegli filtro",
  "Escolher filtro"
 ],
 "Select water": [
  "اختر الماء",
  "Elige el agua",
  "Scegli acqua",
  "Escolher água"
 ],
 "Select grinder": [
  "اختر المطحنة",
  "Elige el molino",
  "Scegli macinacaffè",
  "Escolher moedor"
 ],
 "Label": [
  "التسمية",
  "Etiqueta",
  "Etichetta",
  "Rótulo"
 ],
 "+ Add option": [
  "+ إضافة خيار",
  "+ Añadir opción",
  "+ Aggiungi opzione",
  "+ Adicionar opção"
 ],
 "Customise": [
  "تخصيص",
  "Personalizar",
  "Personalizza",
  "Personalizar"
 ],
 "View resting bags": [
  "عرض أكياس الاستراحة",
  "Ver bolsas en reposo",
  "Vedi sacchetti a riposo",
  "Ver pacotes em descanso"
 ],
 "No visible options yet.": [
  "لا توجد خيارات ظاهرة.",
  "No hay opciones visibles.",
  "Nessuna opzione visibile.",
  "Nenhuma opção visível."
 ],
 "Clear selection": [
  "إلغاء الاختيار",
  "Borrar selección",
  "Cancella selezione",
  "Limpar seleção"
 ],
 "Back to settings": [
  "العودة للإعدادات",
  "Volver a ajustes",
  "Torna alle impostazioni",
  "Voltar às configurações"
 ],
 "Back": [
  "رجوع",
  "Atrás",
  "Indietro",
  "Voltar"
 ],
 "Tap a name to rename it. Move options or hide them from the list.": [
  "اضغط على الاسم لتعديله. رتّب الخيارات أو أخفها.",
  "Toca un nombre para editarlo. Reordena u oculta opciones.",
  "Tocca un nome per rinominarlo. Sposta o nascondi le opzioni.",
  "Toque no nome para renomear. Mova ou oculte opções."
 ],
 "Names here are menu labels only.": [
  "الأسماء هنا للتسمية فقط.",
  "Estos nombres solo cambian las etiquetas del menú.",
  "Questi nomi sono solo etichette dei menu.",
  "Estes nomes são apenas rótulos dos menus."
 ],
 "Past brews keep their original values.": [
  "تحتفظ التحضيرات السابقة بقيمها.",
  "Las preparaciones anteriores conservan sus valores.",
  "Le preparazioni passate mantengono i valori originali.",
  "Preparos anteriores mantêm os valores originais."
 ],
 "Show": [
  "إظهار",
  "Mostrar",
  "Mostra",
  "Mostrar"
 ],
 "Hide": [
  "إخفاء",
  "Ocultar",
  "Nascondi",
  "Ocultar"
 ],
 "Restore defaults": [
  "استعادة الافتراضي",
  "Restaurar valores",
  "Ripristina predefiniti",
  "Restaurar padrões"
 ],
 "Reset this menu to its original order and options? Saved records will stay unchanged.": [
  "استعادة الترتيب والخيارات الافتراضية؟ لن تتغير سجلاتك.",
  "¿Restaurar el menú original? Se conservarán tus registros.",
  "Ripristinare ordine e opzioni originali? I dati salvati resteranno invariati.",
  "Restaurar ordem e opções originais? Os dados salvos serão mantidos."
 ],
 "Rename option": [
  "تعديل الخيار",
  "Renombrar opción",
  "Rinomina opzione",
  "Renomear opção"
 ],
 "Add option": [
  "إضافة خيار",
  "Añadir opción",
  "Aggiungi opzione",
  "Adicionar opção"
 ],
 "Save & select": [
  "حفظ واختيار",
  "Guardar y elegir",
  "Salva e seleziona",
  "Salvar e selecionar"
 ],
 "Save": [
  "حفظ",
  "Guardar",
  "Salva",
  "Salvar"
 ],
 "This option already exists. You can show it in Customise.": [
  "الخيار موجود. يمكنك إظهاره من تخصيص.",
  "La opción ya existe. Actívala en Personalizar.",
  "Opzione già presente. Rendila visibile in Personalizza.",
  "Opção já existente. Mostre-a em Personalizar."
 ],
 "Cost unavailable": [
  "التكلفة غير متوفرة",
  "Coste desconocido",
  "Costo non disponibile",
  "Custo indisponível"
 ],
 "Add bag price and weight in Bags": [
  "أضف سعر الكيس ووزنه في الأكياس",
  "Añade precio y peso en Bolsas",
  "Aggiungi prezzo e peso in Sacchetti",
  "Adicione preço e peso em Pacotes"
 ],
 "Enter a coffee dose": [
  "أدخل جرعة البن",
  "Indica la dosis de café",
  "Inserisci la dose",
  "Informe a dose"
 ],
 "Cost per brew": [
  "تكلفة التحضير",
  "Coste por preparación",
  "Costo per preparazione",
  "Custo por preparo"
 ],
 "brewed ·": [
  "محضّر ·",
  "preparado ·",
  "preparati ·",
  "preparados ·"
 ],
 "avg. per brew": [
  "متوسط التحضير",
  "media por preparación",
  "media per preparazione",
  "média por preparo"
 ],
 "Compare spending periods": [
  "مقارنة الإنفاق",
  "Comparar gastos",
  "Confronta periodi di spesa",
  "Comparar períodos de gastos"
 ],
 "Spent on bags": [
  "الإنفاق على الأكياس",
  "Gasto en bolsas",
  "Spesa per sacchetti",
  "Gasto com pacotes"
 ],
 "Brew cost": [
  "تكلفة التحضير",
  "Coste de preparación",
  "Costo di preparazione",
  "Custo do preparo"
 ],
 "3 months": [
  "3 أشهر",
  "3 meses",
  "3 mesi",
  "3 meses"
 ],
 "Spending counts each bag once on its purchase date. Brew cost uses the grams brewed during each period. These amounts overlap, so don’t add them together.": [
  "يُحسب الكيس مرة عند الشراء. تكلفة التحضير حسب الغرامات المستخدمة في الفترة. لا تجمع المبلغين.",
  "Cada bolsa cuenta una vez al comprarla. El coste se basa en los gramos usados durante el periodo. No sumes ambos importes.",
  "La spesa conta ogni sacchetto alla data di acquisto. Il costo usa i grammi preparati nel periodo. Non sommare i due importi perché si sovrappongono.",
  "O gasto conta cada pacote na data da compra. O custo usa os gramas preparados em cada período. Os valores se sobrepõem, então não os some."
 ],
 "Missing details ·": [
  "تفاصيل ناقصة ·",
  "Datos pendientes ·",
  "Dati mancanti ·",
  "Dados faltantes ·"
 ],
 "Spending excludes bags without a price or purchase date. Brew costs need a price and bag weight.": [
  "لا تشمل النفقات الأكياس دون سعر أو تاريخ شراء. تحتاج تكلفة التحضير لسعر الكيس ووزنه.",
  "El gasto excluye bolsas sin precio o fecha de compra. El coste requiere precio y peso.",
  "La spesa esclude i sacchetti senza prezzo o data di acquisto. Per i costi servono prezzo e peso.",
  "O gasto exclui pacotes sem preço ou data de compra. O custo exige preço e peso."
 ],
 "Add price": [
  "أضف السعر",
  "Añadir precio",
  "Aggiungi prezzo",
  "Adicionar preço"
 ],
 "Add purchase date": [
  "أضف تاريخ الشراء",
  "Añadir fecha de compra",
  "Aggiungi data di acquisto",
  "Adicionar data de compra"
 ],
 "Add weight": [
  "أضف الوزن",
  "Añadir peso",
  "Aggiungi peso",
  "Adicionar peso"
 ],
 "Reorder at": [
  "إعادة الطلب من",
  "Volver a pedir en",
  "Riordina a",
  "Comprar novamente com"
 ],
 "AI autofill": [
  "التعبئة الذكية",
  "Autocompletado inteligente",
  "Compilazione con IA",
  "Preenchimento com IA"
 ],
 "Coffee link": [
  "رابط القهوة",
  "Enlace del café",
  "Link del caffè",
  "Link do café"
 ],
 "Autofill": [
  "تعبئة تلقائية",
  "Autocompletar",
  "Compila",
  "Preencher"
 ],
 "Offline matching uses saved coffees and the link text. You can also scan a label or paste product details.": [
  "نستخدم القهوة المحفوظة ونص الرابط دون اتصال. يمكنك مسح الملصق أو لصق التفاصيل.",
  "Sin conexión se usan tus cafés y el texto del enlace. También puedes escanear la etiqueta o pegar los datos.",
  "La ricerca offline usa i caffè salvati e il testo del link. Puoi scansionare l’etichetta o incollare i dettagli.",
  "A busca offline usa cafés salvos e o texto do link. Você também pode ler o rótulo ou colar os detalhes."
 ],
 "Scan photo": [
  "مسح صورة",
  "Escanear foto",
  "Scansiona foto",
  "Ler foto"
 ],
 "Include Arabic": [
  "تضمين العربية",
  "Incluir árabe",
  "Includi arabo",
  "Incluir árabe"
 ],
 "Photos are read on this device. Review details before saving.": [
  "تُقرأ الصور على جهازك. راجع التفاصيل قبل الحفظ.",
  "Las fotos se leen en tu dispositivo. Revisa los datos antes de guardar.",
  "Le foto vengono lette sul dispositivo. Verifica prima di salvare.",
  "As fotos são lidas neste dispositivo. Confira antes de salvar."
 ],
 "Review or paste text": [
  "مراجعة النص أو لصقه",
  "Revisar o pegar texto",
  "Verifica o incolla il testo",
  "Revisar ou colar texto"
 ],
 "Fill from text": [
  "تعبئة من النص",
  "Rellenar con texto",
  "Compila dal testo",
  "Preencher pelo texto"
 ],
 "Selected": [
  "اخترت",
  "Selección",
  "Selezionato",
  "Selecionado"
 ],
 "g. Check your price in OMR and roast date.": [
  "غ. تحقق من السعر وتاريخ التحميص.",
  "g. Comprueba el precio y la fecha de tueste.",
  "g. Verifica il prezzo in OMR e la data di tostatura.",
  "g. Confira o preço em OMR e a data da torra."
 ],
 "Filled": [
  "تمت تعبئة",
  "Campos rellenados",
  "Compilati",
  "Preenchidos"
 ],
 "No new details found. Try pasting the product text.": [
  "لم نجد تفاصيل جديدة. الصق نص المنتج.",
  "Sin datos nuevos. Pega el texto del producto.",
  "Nessun nuovo dettaglio. Incolla il testo del prodotto.",
  "Nenhum dado novo. Cole o texto do produto."
 ],
 "Multiple options found. Check the weight and price.": [
  "توجد خيارات متعددة. تحقق من الوزن والسعر.",
  "Hay varias opciones. Revisa el peso y el precio.",
  "Più opzioni trovate. Controlla peso e prezzo.",
  "Várias opções encontradas. Confira o peso e o preço."
 ],
 "Price is in another currency. Enter OMR manually.": [
  "السعر بعملة أخرى. أدخله يدويًا بالعملة المختارة.",
  "Otra moneda. Introduce el precio en la moneda elegida.",
  "Prezzo in un’altra valuta. Inserisci gli OMR manualmente.",
  "Preço em outra moeda. Informe o valor em OMR manualmente."
 ],
 "Matched saved product details. Review them before saving.": [
  "وجدنا تفاصيل محفوظة. راجعها قبل الحفظ.",
  "Datos guardados encontrados. Revísalos antes de guardar.",
  "Prodotto trovato nei dati salvati. Verifica prima di salvare.",
  "Produto encontrado nos dados salvos. Confira antes de salvar."
 ],
 "Coffee details found. Check your bag size, OMR price and roast date.": [
  "تحقق من وزن الكيس وسعره وتاريخ التحميص.",
  "Revisa el peso, el precio y la fecha de tueste.",
  "Caffè trovato. Verifica peso, prezzo in OMR e data di tostatura.",
  "Café encontrado. Confira peso, preço em OMR e data da torra."
 ],
 "Enter a public coffee product link.": [
  "أدخل رابطًا عامًا لصفحة القهوة.",
  "Introduce un enlace público del producto.",
  "Inserisci un link pubblico al prodotto.",
  "Insira um link público do produto."
 ],
 "Suggestions from the link.": [
  "اقتراحات من الرابط.",
  "Sugerencias del enlace.",
  "Suggerimenti dal link.",
  "Sugestões do link."
 ],
 "Offline mode. Paste product details or scan a label for more information.": [
  "وضع دون اتصال. الصق التفاصيل أو امسح الملصق للمزيد.",
  "Sin conexión. Pega los datos o escanea la etiqueta para completar.",
  "Modalità offline. Incolla i dettagli o scansiona l’etichetta per maggiori informazioni.",
  "Modo offline. Cole os detalhes ou leia o rótulo para obter mais informações."
 ],
 "Scanning…": [
  "جارٍ المسح…",
  "Escaneando…",
  "Scansione…",
  "Lendo…"
 ],
 "Preparing photo…": [
  "تجهيز الصورة…",
  "Preparando foto…",
  "Preparazione foto…",
  "Preparando foto…"
 ],
 "Photo read.": [
  "تمت قراءة الصورة.",
  "Foto leída.",
  "Foto letta.",
  "Foto lida."
 ],
 "No text found. Try a closer photo in brighter light.": [
  "لم نجد نصًا. جرّب صورة أقرب بإضاءة أفضل.",
  "No se encontró texto. Acércate y mejora la luz.",
  "Nessun testo. Avvicinati e aumenta la luce.",
  "Nenhum texto. Aproxime a câmera e aumente a iluminação."
 ],
 "Couldn’t read this image. Try a cropped screenshot or paste the text below.": [
  "تعذرت قراءة الصورة. قصّها أو الصق النص.",
  "No se pudo leer. Recorta la imagen o pega el texto.",
  "Immagine illeggibile. Ritaglia la schermata o incolla il testo qui sotto.",
  "Imagem ilegível. Recorte a captura de tela ou cole o texto abaixo."
 ],
 "Paste a public link or tap Autofill.": [
  "الصق رابطًا عامًا أو اختر التعبئة التلقائية.",
  "Pega un enlace público o pulsa Autocompletar.",
  "Incolla un link pubblico o tocca Compila.",
  "Cole um link público ou toque em Preencher."
 ],
 "Invalid link. Only valid public links will be saved.": [
  "الرابط غير صالح. تُحفظ الروابط العامة الصالحة فقط.",
  "Enlace no válido. Solo se guardan enlaces públicos válidos.",
  "Link non valido. Si salvano solo link pubblici validi.",
  "Link inválido. Apenas links públicos válidos serão salvos."
 ],
 "Sweetness": [
  "الحلاوة",
  "Dulzor",
  "Dolcezza",
  "Doçura"
 ],
 "Acidity": [
  "الحموضة",
  "Acidez",
  "Acidità",
  "Acidez"
 ],
 "Bitterness": [
  "المرارة",
  "Amargor",
  "Amarezza",
  "Amargor"
 ],
 "Body": [
  "القوام",
  "Cuerpo",
  "Corpo",
  "Corpo"
 ],
 "Clarity": [
  "الوضوح",
  "Claridad",
  "Limpidezza",
  "Clareza"
 ],
 "Aftertaste": [
  "المذاق المتبقي",
  "Retrogusto",
  "Retrogusto",
  "Retrogosto"
 ],
 "Bloom (sec)": [
  "التزهير (ث)",
  "Preinfusión (s)",
  "Preinfusione (s)",
  "Pré-infusão (s)"
 ],
 "Number of pours": [
  "عدد الصبّات",
  "N.º de vertidos",
  "Numero di versate",
  "Número de despejos"
 ],
 "Agitation": [
  "التحريك",
  "Agitación",
  "Agitazione",
  "Agitação"
 ],
 "Swirl or stir": [
  "تدوير أو تقليب",
  "Girar o remover",
  "Ruota o mescola",
  "Girar ou mexer"
 ],
 "Tasting profile": [
  "ملف التذوق",
  "Perfil de cata",
  "Profilo sensoriale",
  "Perfil sensorial"
 ],
 "Regular": [
  "عادية",
  "Normal",
  "Normale",
  "Comum"
 ],
 "Resting target & caffeine": [
  "الاستراحة والكافيين",
  "Reposo y cafeína",
  "Riposo e caffeina",
  "Descanso e cafeína"
 ],
 "Resting target (days)": [
  "الاستراحة المستهدفة (أيام)",
  "Reposo deseado (días)",
  "Riposo previsto (giorni)",
  "Descanso desejado (dias)"
 ],
 "Optional": [
  "اختياري",
  "Opcional",
  "Facoltativo",
  "Opcional"
 ],
 "Coffee type": [
  "نوع القهوة",
  "Tipo de café",
  "Tipo di caffè",
  "Tipo de café"
 ],
 "Estimated caffeine (mg per gram)": [
  "الكافيين التقديري (ملغ لكل غرام)",
  "Cafeína estimada (mg por gramo)",
  "Caffeina stimata (mg per grammo)",
  "Cafeína estimada (mg por grama)"
 ],
 "Illustrative defaults per gram of dry coffee are 10 mg for regular, 5 mg for low caffeine and 0.3 mg for decaf. Adjust to match your coffee. These are estimates.": [
  "نقدّر لكل غرام بن 10 ملغ للعادية و5 ملغ لقليلة الكافيين و0.3 ملغ للمنزوعة. عدّلها حسب قهوتك.",
  "Estimaciones por gramo de café seco. Normal 10 mg, bajo en cafeína 5 mg y descafeinado 0,3 mg. Ajusta según tu café.",
  "Stime per grammo di caffè secco, modificabili in base al caffè usato. Normale 10 mg, poca caffeina 5 mg, decaffeinato 0,3 mg.",
  "Estimativas por grama de café seco, ajustáveis conforme o café. Comum 10 mg, pouca cafeína 5 mg, descafeinado 0,3 mg."
 ],
 "Add roast date for countdown": [
  "أضف تاريخ التحميص لبدء العد",
  "Añade la fecha de tueste para iniciar la cuenta",
  "Aggiungi la data di tostatura per il conto alla rovescia",
  "Adicione a data da torra para a contagem regressiva"
 ],
 "to target": [
  "حتى الهدف",
  "para el objetivo",
  "all’obiettivo",
  "até a meta"
 ],
 "Rest target reached": [
  "اكتملت الاستراحة",
  "Reposo completado",
  "Riposo completato",
  "Descanso concluído"
 ],
 "About": [
  "نحو",
  "Aprox.",
  "Circa",
  "Cerca de"
 ],
 "left at": [
  "متبقية بجرعة",
  "restantes a",
  "rimasti con",
  "restantes com"
 ],
 "Whole bag frozen on": [
  "جُمّد الكيس بالكامل في",
  "Bolsa congelada el",
  "Sacchetto congelato il",
  "Pacote congelado em"
 ],
 "Thaw bag": [
  "إذابة الكيس",
  "Descongelar bolsa",
  "Scongela sacchetto",
  "Descongelar pacote"
 ],
 "Thaw one": [
  "إذابة جرعة",
  "Descongelar una",
  "Scongela una dose",
  "Descongelar uma dose"
 ],
 "Freeze coffee": [
  "تجميد القهوة",
  "Congelar café",
  "Congela caffè",
  "Congelar café"
 ],
 "Freeze": [
  "تجميد",
  "Congelar",
  "Congela",
  "Congelar"
 ],
 "Whole bag": [
  "الكيس كاملًا",
  "Bolsa completa",
  "Sacchetto intero",
  "Pacote inteiro"
 ],
 "Individual doses": [
  "جرعات منفردة",
  "Dosis individuales",
  "Dosi singole",
  "Doses individuais"
 ],
 "Frozen on": [
  "تاريخ التجميد",
  "Fecha de congelación",
  "Congelato il",
  "Congelado em"
 ],
 "Grams per dose": [
  "غرامات لكل جرعة",
  "Gramos por dosis",
  "Grammi per dose",
  "Gramas por dose"
 ],
 "Number of doses": [
  "عدد الجرعات",
  "Número de dosis",
  "Numero di dosi",
  "Número de doses"
 ],
 "Check the freezing date.": [
  "تحقق من تاريخ التجميد.",
  "Revisa la fecha de congelación.",
  "Controlla la data di congelamento.",
  "Confira a data de congelamento."
 ],
 "Enter dose weight and count.": [
  "أدخل وزن الجرعة وعدد الجرعات.",
  "Indica peso y número de dosis.",
  "Inserisci peso e numero di dosi.",
  "Informe peso e número de doses."
 ],
 "These doses exceed the remaining weight.": [
  "الجرعات تتجاوز الوزن المتبقي.",
  "Las dosis superan el peso restante.",
  "Le dosi superano il peso residuo.",
  "As doses excedem o peso restante."
 ],
 "Best brew": [
  "أفضل تحضير",
  "Mejor preparación",
  "Migliore preparazione",
  "Melhor preparo"
 ],
 "Rating": [
  "التقييم",
  "Valoración",
  "Voto",
  "Avaliação"
 ],
 "All filters": [
  "كل المرشحات",
  "Todos los filtros",
  "Tutti i filtri",
  "Todos os filtros"
 ],
 "Calendar": [
  "التقويم",
  "Calendario",
  "Calendario",
  "Calendário"
 ],
 "Compare brews": [
  "مقارنة التحضيرات",
  "Comparar preparaciones",
  "Confronta preparazioni",
  "Comparar preparos"
 ],
 "No matching brews.": [
  "لا توجد تحضيرات مطابقة.",
  "Sin preparaciones coincidentes.",
  "Nessuna preparazione trovata.",
  "Nenhum preparo encontrado."
 ],
 "Show all dates": [
  "كل التواريخ",
  "Ver todas las fechas",
  "Mostra tutte le date",
  "Mostrar todas as datas"
 ],
 "Brew date": [
  "تاريخ التحضير",
  "Fecha de preparación",
  "Data di preparazione",
  "Data do preparo"
 ],
 "Temp (°C)": [
  "الحرارة (°م)",
  "Temp. (°C)",
  "Temp. (°C)",
  "Temp. (°C)"
 ],
 "Time": [
  "الوقت",
  "Tiempo",
  "Tempo",
  "Tempo"
 ],
 "Notes": [
  "الملاحظات",
  "Notas",
  "Note",
  "Notas"
 ],
 "Select two different brews.": [
  "اختر تحضيرين مختلفين.",
  "Elige dos preparaciones diferentes.",
  "Scegli due preparazioni diverse.",
  "Escolha dois preparos diferentes."
 ],
 "Changed values are highlighted.": [
  "القيم المختلفة مميزة.",
  "Los valores diferentes están resaltados.",
  "I valori diversi sono evidenziati.",
  "Os valores diferentes estão destacados."
 ],
 "Repeat last ·": [
  "تكرار الأخير ·",
  "Repetir última ·",
  "Ripeti ultima ·",
  "Repetir último ·"
 ],
 "30 minutes": [
  "30 دقيقة",
  "30 minutos",
  "30 minuti",
  "30 minutos"
 ],
 "1 hour": [
  "ساعة",
  "1 hora",
  "1 ora",
  "1 hora"
 ],
 "2 hours": [
  "ساعتان",
  "2 horas",
  "2 ore",
  "2 horas"
 ],
 "Evening · 7:00 PM": [
  "مساءً · 7:00 م",
  "Tarde · 7:00 p. m.",
  "Sera · 7:00 PM",
  "Noite · 7:00 PM"
 ],
 "Tasting reminders": [
  "تذكيرات التذوق",
  "Recordatorios de cata",
  "Promemoria di degustazione",
  "Lembretes de degustação"
 ],
 "Default delay on this device": [
  "مدة الانتظار الافتراضية على الجهاز",
  "Intervalo predeterminado en este dispositivo",
  "Intervallo predefinito sul dispositivo",
  "Intervalo padrão neste dispositivo"
 ],
 "Reminders appear in Brew while it’s open or when you return. No reminder is scheduled if you drank none of the brew.": [
  "يظهر التذكير داخل التطبيق أو عند العودة إليه إذا شربت من القهوة.",
  "Los avisos aparecen al usar Brew o al volver. Si no bebiste, no se programa ningún aviso.",
  "I promemoria appaiono in Brew mentre è aperta o al ritorno. Nessun promemoria se non hai bevuto.",
  "Os lembretes aparecem no Brew enquanto está aberto ou quando você voltar. Não há lembrete se você não bebeu."
 ],
 "Pending tastings": [
  "بانتظار التذوق",
  "Catas pendientes",
  "Degustazioni in sospeso",
  "Degustações pendentes"
 ],
 "Rate now": [
  "قيّم الآن",
  "Valorar ahora",
  "Valuta ora",
  "Avaliar agora"
 ],
 "Just saved": [
  "حُفظ للتو",
  "Recién guardado",
  "Appena salvato",
  "Salvo agora"
 ],
 "min ago": [
  "دقيقة مضت",
  "min atrás",
  "min fa",
  "min atrás"
 ],
 "h ago": [
  "ساعة مضت",
  "h atrás",
  "ore fa",
  "h atrás"
 ],
 "Overall rating": [
  "التقييم العام",
  "Valoración general",
  "Voto complessivo",
  "Avaliação geral"
 ],
 "Intensity · 1–5. Leave at 0 to skip.": [
  "الشدة من 1 إلى 5. اتركها 0 للتخطي.",
  "Intensidad de 1 a 5. Deja 0 para omitir.",
  "Intensità · 1–5. Lascia 0 per saltare.",
  "Intensidade · 1–5. Deixe 0 para pular."
 ],
 "This tasting changed on another device. Check Brews for the latest entry.": [
  "تغيّر التذوق على جهاز آخر. راجع سجل التحضيرات.",
  "La cata ha cambiado en otro dispositivo. Consulta el historial.",
  "Degustazione modificata su un altro dispositivo. Controlla Preparazioni.",
  "Degustação alterada em outro dispositivo. Confira em Preparos."
 ],
 "Brew saved": [
  "تم حفظ التحضير",
  "Preparación guardada",
  "Preparazione salvata",
  "Preparo salvo"
 ],
 "Remind me in": [
  "ذكّرني بعد",
  "Recordarme en",
  "Ricordamelo tra",
  "Lembrar em"
 ],
 "Remind me later": [
  "ذكّرني لاحقًا",
  "Recordar más tarde",
  "Ricordamelo più tardi",
  "Lembrar mais tarde"
 ],
 "Skip tasting": [
  "تخطي التذوق",
  "Omitir cata",
  "Salta degustazione",
  "Pular degustação"
 ],
 "In Brew at": [
  "في التطبيق عند",
  "En Brew a las",
  "In Brew alle",
  "No Brew às"
 ],
 "or when you next open it.": [
  "أو عند فتح التطبيق مجددًا.",
  "o al volver a abrir la aplicación.",
  "o alla prossima apertura.",
  "ou na próxima abertura."
 ],
 "How was your coffee?": [
  "كيف كانت قهوتك؟",
  "¿Qué tal el café?",
  "Com’era il caffè?",
  "Como estava o café?"
 ],
 "Snooze for": [
  "تأجيل لمدة",
  "Posponer durante",
  "Rinvia di",
  "Adiar por"
 ],
 "Snooze": [
  "تأجيل",
  "Posponer",
  "Rinvia",
  "Adiar"
 ],
 "Save tasting": [
  "حفظ التذوق",
  "Guardar cata",
  "Salva degustazione",
  "Salvar degustação"
 ],
 "Add a rating, tasting note or flavour score first.": [
  "أضف تقييمًا أو ملاحظة أو درجة للنكهة أولًا.",
  "Añade una valoración, una nota o una puntuación sensorial.",
  "Aggiungi prima un voto, una nota o un punteggio sensoriale.",
  "Adicione uma avaliação, nota ou pontuação sensorial primeiro."
 ],
 "Coffee atlas": [
  "أطلس القهوة",
  "Atlas del café",
  "Atlante del caffè",
  "Atlas do café"
 ],
 "At a glance": [
  "نظرة سريعة",
  "De un vistazo",
  "In breve",
  "Visão rápida"
 ],
 "Coffee inventory": [
  "مخزون القهوة",
  "Inventario de café",
  "Scorte di caffè",
  "Estoque de café"
 ],
 "Brew activity": [
  "نشاط التحضير",
  "Actividad",
  "Attività",
  "Atividade"
 ],
 "Personal records": [
  "أرقام قياسية",
  "Récords personales",
  "Record personali",
  "Recordes pessoais"
 ],
 "Month on month": [
  "مقارنة شهرية",
  "Comparativa mensual",
  "Confronto mensile",
  "Comparação mensal"
 ],
 "Monthly recap": [
  "ملخص الشهر",
  "Resumen mensual",
  "Riepilogo mensile",
  "Resumo mensal"
 ],
 "Countries": [
  "البلدان",
  "Países",
  "Paesi",
  "Países"
 ],
 "Regions": [
  "المناطق",
  "Regiones",
  "Regioni",
  "Regiões"
 ],
 "Brewing insights": [
  "نتائج التحضير",
  "Resultados de preparación",
  "Analisi delle preparazioni",
  "Análise dos preparos"
 ],
 "Recipe comparisons": [
  "مقارنة الوصفات",
  "Comparación de recetas",
  "Confronto ricette",
  "Comparação de receitas"
 ],
 "Coffee by month": [
  "القهوة شهريًا",
  "Café por mes",
  "Caffè per mese",
  "Café por mês"
 ],
 "Estimated caffeine": [
  "الكافيين التقديري",
  "Cafeína estimada",
  "Caffeina stimata",
  "Cafeína estimada"
 ],
 "Caffeine by time of day": [
  "الكافيين حسب وقت اليوم",
  "Cafeína por hora del día",
  "Caffeina per fascia oraria",
  "Cafeína por horário"
 ],
 "Who you brewed for": [
  "لمن حضرت القهوة؟",
  "Para quién preparaste café",
  "Per chi hai preparato il caffè",
  "Para quem você preparou"
 ],
 "Coffee DNA": [
  "بصمة قهوتك",
  "ADN del café",
  "DNA del caffè",
  "DNA do café"
 ],
 "Coffee preferences": [
  "تفضيلات القهوة",
  "Preferencias de café",
  "Preferenze",
  "Preferências"
 ],
 "Spending overview": [
  "ملخص الإنفاق",
  "Resumen de gastos",
  "Panoramica spese",
  "Resumo dos gastos"
 ],
 "Purchases & brew cost": [
  "المشتريات وتكلفة التحضير",
  "Compras y coste de preparación",
  "Acquisti e costo di preparazione",
  "Compras e custo de preparo"
 ],
 "Spend by roaster": [
  "الإنفاق حسب المحمصة",
  "Gasto por tostador",
  "Spesa per torrefazione",
  "Gastos por torrefação"
 ],
 "Value for money": [
  "القيمة مقابل السعر",
  "Relación calidad-precio",
  "Qualità-prezzo",
  "Custo-benefício"
 ],
 "All time": [
  "كل الوقت",
  "Todo el historial",
  "Sempre",
  "Todo o histórico"
 ],
 "Overview": [
  "نظرة عامة",
  "General",
  "Panoramica",
  "Visão geral"
 ],
 "Consumption": [
  "الاستهلاك",
  "Consumo",
  "Consumo",
  "Consumo"
 ],
 "Rest": [
  "الاستراحة",
  "Reposo",
  "Riposo",
  "Descanso"
 ],
 "No entries in this period.": [
  "لا توجد سجلات في هذه الفترة.",
  "Sin registros en este periodo.",
  "Nessuna voce nel periodo.",
  "Sem registros no período."
 ],
 "Add more details to your brews to see this breakdown.": [
  "أضف تفاصيل أكثر لتحضيراتك لعرض التحليل.",
  "Añade más detalles para ver el desglose.",
  "Aggiungi altri dettagli per vedere la ripartizione.",
  "Adicione mais detalhes para ver a distribuição."
 ],
 "Average rating": [
  "متوسط التقييم",
  "Valoración media",
  "Voto medio",
  "Avaliação média"
 ],
 "Coffee brewed": [
  "البن المستخدم",
  "Café preparado",
  "Caffè preparato",
  "Café preparado"
 ],
 "Est. caffeine / day": [
  "الكافيين يوميًا",
  "Cafeína diaria est.",
  "Caffeina stimata / giorno",
  "Cafeína estimada / dia"
 ],
 "priced brew": [
  "تحضير مسعّر",
  "preparación con precio",
  "preparazione con prezzo",
  "preparo com preço"
 ],
 "No bags in stock. Add a bag in Bags.": [
  "لا يوجد مخزون. أضف كيسًا من الأكياس.",
  "No quedan existencias. Añade una bolsa en Bolsas.",
  "Scorte esaurite. Aggiungi un sacchetto in Sacchetti.",
  "Estoque vazio. Adicione um pacote em Pacotes."
 ],
 "Current stock · all unfinished bags": [
  "المخزون الحالي · كل الأكياس غير المنتهية",
  "Inventario actual · bolsas sin terminar",
  "Scorte attuali · tutti i sacchetti non finiti",
  "Estoque atual · todos os pacotes não finalizados"
 ],
 "Frozen bags": [
  "أكياس مجمدة",
  "Bolsas congeladas",
  "Sacchetti congelati",
  "Pacotes congelados"
 ],
 "Beans left": [
  "البن المتبقي",
  "Café restante",
  "Chicchi rimasti",
  "Grãos restantes"
 ],
 "Est. brews": [
  "التحضيرات المتوقعة",
  "Preparaciones est.",
  "Preparazioni stimate",
  "Preparos estimados"
 ],
 "Supply": [
  "يكفي لمدة",
  "Duración",
  "Autonomia",
  "Duração"
 ],
 "Frozen weight": [
  "الوزن المجمد",
  "Peso congelado",
  "Peso congelato",
  "Peso congelado"
 ],
 "Est. value": [
  "القيمة التقديرية",
  "Valor estimado",
  "Valore stimato",
  "Valor estimado"
 ],
 "Includes resting beans and frozen doses. Supply uses the last 30 days of brewing. Estimated dose": [
  "يشمل البن المستريح والجرعات المجمدة. المدة حسب آخر 30 يومًا. الجرعة التقديرية",
  "Incluye café en reposo y dosis congeladas. La duración se basa en los últimos 30 días. Dosis estimada",
  "Include chicchi a riposo e dosi congelate. L’autonomia si basa sugli ultimi 30 giorni. Dose stimata",
  "Inclui grãos em descanso e doses congeladas. A duração considera os últimos 30 dias. Dose estimada"
 ],
 "bags, prices for": [
  "أكياس، والأسعار لـ",
  "bolsas y precios para",
  "sacchetti, prezzi per",
  "pacotes, preços de"
 ],
 "Remaining by bag": [
  "المتبقي في كل كيس",
  "Restante por bolsa",
  "Residuo per sacchetto",
  "Restante por pacote"
 ],
 "Spending": [
  "الإنفاق",
  "Gastos",
  "Spese",
  "Gastos"
 ],
 "No data": [
  "لا توجد بيانات",
  "Sin datos",
  "Nessun dato",
  "Sem dados"
 ],
 "Rate a brew to see its origin here.": [
  "قيّم تحضيرًا لعرض منشئه هنا.",
  "Valora una preparación para ver su origen.",
  "Valuta un caffè per vederne l’origine.",
  "Avalie um preparo para ver a origem."
 ],
 "Add a price and purchase date to a bag.": [
  "أضف السعر وتاريخ الشراء للكيس.",
  "Añade el precio y la fecha de compra.",
  "Aggiungi prezzo e data di acquisto al sacchetto.",
  "Adicione preço e data de compra ao pacote."
 ],
 "Log a brew to explore its origin.": [
  "سجّل تحضيرًا لاستكشاف منشئه.",
  "Registra una preparación para explorar su origen.",
  "Registra un caffè per esplorarne l’origine.",
  "Registre um preparo para explorar sua origem."
 ],
 "View bag": [
  "عرض الكيس",
  "Ver bolsa",
  "Vedi sacchetto",
  "Ver pacote"
 ],
 "Most brewed": [
  "الأكثر تحضيرًا",
  "Más preparado",
  "Più preparato",
  "Mais preparado"
 ],
 "Highest rated": [
  "الأعلى تقييمًا",
  "Mejor valorado",
  "Voto migliore",
  "Mais bem avaliado"
 ],
 "Rate a brew to start your personal records.": [
  "قيّم تحضيرًا لبدء سجلك.",
  "Valora una preparación para iniciar tus récords.",
  "Valuta un caffè per iniziare a registrare i record.",
  "Avalie um preparo para iniciar seus recordes."
 ],
 "Highest-rated brew": [
  "أعلى تحضير تقييمًا",
  "Preparación mejor valorada",
  "Preparazione con il voto migliore",
  "Preparo mais bem avaliado"
 ],
 "Highest bag average": [
  "أعلى متوسط لكيس",
  "Mejor media por bolsa",
  "Migliore media per sacchetto",
  "Maior média por pacote"
 ],
 "Earlier weeks": [
  "الأسابيع السابقة",
  "Semanas anteriores",
  "Settimane precedenti",
  "Semanas anteriores"
 ],
 "Later weeks": [
  "الأسابيع التالية",
  "Semanas siguientes",
  "Settimane successive",
  "Semanas seguintes"
 ],
 "Sun": [
  "أحد",
  "Dom",
  "Dom",
  "Dom"
 ],
 "Mon": [
  "اثنين",
  "Lun",
  "Lun",
  "Seg"
 ],
 "Tue": [
  "ثلاثاء",
  "Mar",
  "Mar",
  "Ter"
 ],
 "Wed": [
  "أربعاء",
  "Mié",
  "Mer",
  "Qua"
 ],
 "Thu": [
  "خميس",
  "Jue",
  "Gio",
  "Qui"
 ],
 "Fri": [
  "جمعة",
  "Vie",
  "Ven",
  "Sex"
 ],
 "Sat": [
  "سبت",
  "Sáb",
  "Sab",
  "Sáb"
 ],
 "active day": [
  "يوم نشط",
  "día activo",
  "giorno attivo",
  "dia ativo"
 ],
 "Brighter days have more brews. Tap a date to see them.": [
  "الأيام الأكثر سطوعًا فيها تحضيرات أكثر. اضغط على يوم لعرضها.",
  "Más brillo indica más preparaciones. Toca una fecha para verlas.",
  "I giorni più luminosi hanno più preparazioni. Tocca una data per vederle.",
  "Dias mais claros têm mais preparos. Toque na data para vê-los."
 ],
 "· month to date": [
  "· منذ بداية الشهر",
  "· mes en curso",
  "· da inizio mese",
  "· desde o início do mês"
 ],
 "Spent": [
  "المنفق",
  "Gastado",
  "Spesa",
  "Gasto"
 ],
 "Brewed": [
  "المحضّر",
  "Preparado",
  "Preparato",
  "Preparado"
 ],
 "Grind": [
  "الطحن",
  "Molienda",
  "Macinatura",
  "Moagem"
 ],
 "No clear leaders yet. Compare your ratings below.": [
  "لا توجد أفضلية واضحة بعد. قارن تقييماتك أدناه.",
  "Aún no hay un ganador claro. Compara tus valoraciones.",
  "Nessuna preferenza chiara. Confronta i voti sotto.",
  "Nenhum destaque claro. Compare as avaliações abaixo."
 ],
 "A leader needs a higher average than at least one alternative, with 3+ ratings per group. These are associations across your coffees.": [
  "تتطلب الأفضلية متوسطًا أعلى من بديل واحد على الأقل و3 تقييمات لكل مجموعة. هذه ارتباطات بين تجاربك.",
  "Se necesita una media superior a otra opción y 3 valoraciones por grupo. Son asociaciones entre tus cafés.",
  "Per emergere serve una media superiore ad almeno un’alternativa, con almeno 3 voti per gruppo. Sono associazioni tra i tuoi caffè.",
  "Para se destacar, a média precisa superar pelo menos uma alternativa com 3 ou mais avaliações por grupo. São associações entre seus cafés."
 ],
 "Compare ratings by": [
  "قارن التقييمات حسب",
  "Comparar valoraciones por",
  "Confronta voti per",
  "Comparar avaliações por"
 ],
 "Rate a brew with a grinder and grind setting.": [
  "سجّل تقييمًا مع المطحنة ودرجة الطحن.",
  "Valora una preparación con molino y ajuste.",
  "Valuta un caffè indicando macinacaffè e regolazione.",
  "Avalie um preparo indicando moedor e ajuste."
 ],
 "All bags": [
  "كل الأكياس",
  "Todas las bolsas",
  "Tutti i sacchetti",
  "Todos os pacotes"
 ],
 "No rated brews with this detail in the selected period.": [
  "لا توجد تحضيرات مقيّمة بهذه التفاصيل في الفترة.",
  "No hay preparaciones valoradas con este dato en el periodo.",
  "Nessuna preparazione valutata con questo dettaglio nel periodo.",
  "Nenhum preparo avaliado com esse detalhe no período."
 ],
 "Average out of 5 · select a bar to see the brews.": [
  "المتوسط من 5 · اضغط على عمود لعرض التحضيرات.",
  "Media sobre 5 · toca una barra para ver las preparaciones.",
  "Media su 5 · tocca una barra per vedere le preparazioni.",
  "Média de 5 · toque na barra para ver os preparos."
 ],
 "Total": [
  "المجموع",
  "Total",
  "Totale",
  "Total"
 ],
 "Daily average": [
  "المتوسط اليومي",
  "Media diaria",
  "Media giornaliera",
  "Média diária"
 ],
 "Caffeine-free days": [
  "أيام بلا كافيين",
  "Días sin cafeína",
  "Giorni senza caffeina",
  "Dias sem cafeína"
 ],
 "Of": [
  "من",
  "De",
  "Su",
  "De"
 ],
 "days logged": [
  "أيام مسجلة",
  "días registrados",
  "giorni registrati",
  "dias registrados"
 ],
 "Unlogged days": [
  "أيام غير مسجلة",
  "Días sin registrar",
  "Giorni senza dati",
  "Dias sem registros"
 ],
 "Monthly": [
  "شهريًا",
  "Mensual",
  "Mensile",
  "Mensal"
 ],
 "Weekly": [
  "أسبوعيًا",
  "Semanal",
  "Settimanale",
  "Semanal"
 ],
 "Daily": [
  "يوميًا",
  "Diario",
  "Giornaliero",
  "Diário"
 ],
 "estimates · tap a bar to inspect": [
  "تقديرات · اضغط على عمود للتفاصيل",
  "estimaciones · toca una barra para ver detalles",
  "stime · tocca una barra per i dettagli",
  "estimativas · toque na barra para ver detalhes"
 ],
 "12–6 AM": [
  "12–6 ص",
  "12–6 a. m.",
  "12–6 AM",
  "12–6 AM"
 ],
 "6 AM–12 PM": [
  "6 ص–12 م",
  "6 a. m.–12 p. m.",
  "6 AM–12 PM",
  "6 AM–12 PM"
 ],
 "12–6 PM": [
  "12–6 م",
  "12–6 p. m.",
  "12–6 PM",
  "12–6 PM"
 ],
 "6 PM–12 AM": [
  "6 م–12 ص",
  "6 p. m.–12 a. m.",
  "6 PM–12 AM",
  "6 PM–12 AM"
 ],
 "Based on when you added the brew, which may differ from when you drank it.": [
  "حسب وقت تسجيل التحضير، وقد يختلف عن وقت الشرب.",
  "Se usa la hora de registro, que puede diferir de la hora de consumo.",
  "Basato sull’ora di registrazione, che può differire dal consumo.",
  "Com base no horário do registro, que pode diferir do consumo."
 ],
 "Older entries": [
  "سجلات أقدم",
  "Registros antiguos",
  "Voci precedenti",
  "Registros anteriores"
 ],
 "Shared with me": [
  "شاركني آخرون",
  "Compartido conmigo",
  "Condiviso con me",
  "Compartilhado comigo"
 ],
 "Only for others": [
  "للآخرين فقط",
  "Solo para otros",
  "Solo per altri",
  "Só para outros"
 ],
 "for me": [
  "لي",
  "para mí",
  "per me",
  "para mim"
 ],
 "rated 4 or 5 stars ·": [
  "بتقييم 4 أو 5 نجوم ·",
  "con 4 o 5 estrellas ·",
  "con 4 o 5 stelle ·",
  "com 4 ou 5 estrelas ·"
 ],
 "with sensory scores": [
  "بتقييمات حسية",
  "con puntuaciones sensoriales",
  "con voti sensoriali",
  "com notas sensoriais"
 ],
 "Your higher ratings favour": [
  "أعلى تقييماتك تميل إلى",
  "Tus mejores valoraciones favorecen",
  "I tuoi voti migliori premiano",
  "Suas maiores avaliações favorecem"
 ],
 "More ratings are needed to identify preferences. Each comparison requires two groups with 3+ ratings each.": [
  "نحتاج مجموعتين على الأقل مع 3 تقييمات أو أكثر لكل منهما لمعرفة تفضيلاتك.",
  "Se necesitan dos grupos con al menos 3 valoraciones cada uno para estimar preferencias.",
  "Servono almeno due gruppi con 3 o più voti ciascuno per identificare le preferenze.",
  "São necessários dois grupos com pelo menos 3 avaliações cada para identificar preferências."
 ],
 "Your top brews often show high": [
  "تحضيراتك المفضلة تتميز بارتفاع",
  "En tus mejores cafés destaca",
  "I tuoi caffè migliori spiccano spesso per",
  "Seus melhores preparos costumam se destacar em"
 ],
 "Add sensory scores when tasting your favourite coffees.": [
  "أضف تقييمات حسية عند تذوق قهوتك المفضلة.",
  "Añade puntuaciones sensoriales a tus cafés favoritos.",
  "Aggiungi voti sensoriali durante la degustazione.",
  "Adicione notas sensoriais ao provar seus cafés favoritos."
 ],
 "Scores by trait": [
  "الدرجات حسب الصفة",
  "Puntuación por atributo",
  "Voti per caratteristica",
  "Notas por característica"
 ],
 "Bag notes on brews rated 4–5 stars. Each note counts once per brew.": [
  "إيحاءات الأكياس لتحضيرات بتقييم 4–5 نجوم. تُحسب كل نكهة مرة لكل تحضير.",
  "Notas de bolsas con preparaciones de 4–5 estrellas. Cada nota cuenta una vez por preparación.",
  "Note dei sacchetti con preparazioni da 4–5 stelle. Ogni nota conta una volta per preparazione.",
  "Notas dos pacotes com preparos de 4–5 estrelas. Cada nota conta uma vez por preparo."
 ],
 "Add tasting notes to your bags, separated by commas.": [
  "أضف الإيحاءات للكيس وافصلها بفواصل.",
  "Añade notas separadas por comas a tus bolsas.",
  "Aggiungi note ai sacchetti separandole con virgole.",
  "Adicione notas aos pacotes, separadas por vírgulas."
 ],
 "Your tasting journal": [
  "سجل التذوق",
  "Diario de cata",
  "Diario di degustazione",
  "Diário de degustação"
 ],
 "No tasting notes on top-rated brews yet.": [
  "لا توجد ملاحظات للتحضيرات الأعلى تقييمًا بعد.",
  "Aún no hay notas en tus mejores preparaciones.",
  "Nessuna nota per le preparazioni migliori.",
  "Ainda não há notas para os melhores preparos."
 ],
 "Rank by": [
  "ترتيب حسب",
  "Ordenar por",
  "Ordina per",
  "Ordenar por"
 ],
 "Bag purchases": [
  "مشتريات الأكياس",
  "Compras de bolsas",
  "Acquisti di sacchetti",
  "Compras de pacotes"
 ],
 "priced bag": [
  "كيس مسعّر",
  "bolsa con precio",
  "sacchetto con prezzo",
  "pacote com preço"
 ],
 "Average / 100 g": [
  "متوسط 100 غ",
  "Media por 100 g",
  "Media / 100 g",
  "Média / 100 g"
 ],
 "Average / brew": [
  "متوسط التحضير",
  "Media por preparación",
  "Media / preparazione",
  "Média / preparo"
 ],
 "Bought": [
  "المشتريات",
  "Comprado",
  "Acquistato",
  "Comprado"
 ],
 "Purchases use the purchase date. Brew cost uses the dose and bag price. These amounts overlap.": [
  "المشتريات بتاريخ الشراء. تكلفة التحضير حسب الجرعة والسعر. لا تجمع المبلغين.",
  "Las compras usan su fecha. El coste depende de la dosis y el precio. Los importes se solapan.",
  "Gli acquisti seguono la data di acquisto. Il costo usa dose e prezzo del sacchetto. Gli importi si sovrappongono.",
  "Compras usam a data da compra. O custo usa a dose e o preço do pacote. Os valores se sobrepõem."
 ],
 "Monthly totals within the selected dates · OMR": [
  "الإجمالي الشهري ضمن الفترة · OMR",
  "Totales mensuales del periodo · OMR",
  "Totali mensili nel periodo · OMR",
  "Totais mensais no período · OMR"
 ],
 "Purchases": [
  "المشتريات",
  "Compras",
  "Acquisti",
  "Compras"
 ],
 "Unspecified": [
  "غير محدد",
  "Sin especificar",
  "Non specificato",
  "Não informado"
 ],
 "Average rating divided by average brew cost. Higher means more stars per OMR.": [
  "متوسط التقييم مقسومًا على متوسط التكلفة. القيمة الأعلى تعني نجومًا أكثر لكل وحدة نقدية.",
  "Valoración media dividida por el coste medio. Un valor mayor indica más estrellas por unidad monetaria.",
  "Voto medio diviso per costo medio di preparazione. Valori alti indicano più stelle per OMR.",
  "Avaliação média dividida pelo custo médio do preparo. Valores maiores indicam mais estrelas por OMR."
 ],
 "★ / OMR": [
  "★ / OMR",
  "★ / OMR",
  "★ / OMR",
  "★ / OMR"
 ],
 "Rating by brew cost": [
  "التقييم حسب التكلفة",
  "Valoración por coste",
  "Voto per costo di preparazione",
  "Avaliação por custo do preparo"
 ],
 "Most used method": [
  "الطريقة الأكثر استخدامًا",
  "Método más usado",
  "Metodo più usato",
  "Método mais usado"
 ],
 "Spent on coffee": [
  "الإنفاق على القهوة",
  "Gasto en café",
  "Spesa per caffè",
  "Gasto com café"
 ],
 "Calendar month": [
  "الشهر",
  "Mes natural",
  "Mese solare",
  "Mês civil"
 ],
 "Share recap": [
  "مشاركة الملخص",
  "Compartir resumen",
  "Condividi riepilogo",
  "Compartilhar resumo"
 ],
 "Save PNG": [
  "حفظ PNG",
  "Guardar PNG",
  "Salva PNG",
  "Salvar PNG"
 ],
 "Full calendar month through today. Only these totals and your most used method appear on the image.": [
  "الشهر حتى اليوم. تشمل الصورة هذه المجاميع والطريقة الأكثر استخدامًا فقط.",
  "Mes hasta hoy. La imagen incluye solo estos totales y tu método más usado.",
  "Mese solare fino a oggi. L’immagine mostra solo questi totali e il metodo più usato.",
  "Mês civil até hoje. A imagem mostra apenas estes totais e o método mais usado."
 ],
 "Could not create your image.": [
  "تعذر إنشاء الصورة.",
  "No se pudo crear la imagen.",
  "Impossibile creare l’immagine.",
  "Não foi possível criar a imagem."
 ],
 "Reset": [
  "إعادة ضبط",
  "Restablecer",
  "Ripristina",
  "Redefinir"
 ],
 "Done": [
  "تم",
  "Listo",
  "Fine",
  "Concluir"
 ],
 "Custom period": [
  "فترة مخصصة",
  "Periodo personalizado",
  "Periodo personalizzato",
  "Período personalizado"
 ],
 "From": [
  "من",
  "Desde",
  "Da",
  "De"
 ],
 "To": [
  "إلى",
  "Hasta",
  "A",
  "Até"
 ],
 "Apply dates": [
  "تطبيق التواريخ",
  "Aplicar fechas",
  "Applica date",
  "Aplicar datas"
 ],
 "Choose a valid period of up to ten years.": [
  "اختر فترة صالحة حتى عشر سنوات.",
  "Elige un periodo válido de hasta diez años.",
  "Scegli un periodo valido fino a dieci anni.",
  "Escolha um período válido de até dez anos."
 ],
 "All cards are hidden. Choose Customise to show them.": [
  "جميع البطاقات مخفية. أظهرها من تخصيص.",
  "Todas las tarjetas están ocultas. Actívalas en Personalizar.",
  "Tutte le schede sono nascoste. Usa Personalizza per mostrarle.",
  "Todos os cartões estão ocultos. Use Personalizar para exibi-los."
 ],
 "Summary period": [
  "فترة الملخص",
  "Periodo del resumen",
  "Periodo del riepilogo",
  "Período do resumo"
 ],
 "From your first record": [
  "من أول سجل",
  "Desde el primer registro",
  "Dal primo inserimento",
  "Desde o primeiro registro"
 ],
 "Choose dates": [
  "اختر التواريخ",
  "Elegir fechas",
  "Scegli date",
  "Escolher datas"
 ],
 "No brews logged on this day.": [
  "لا توجد تحضيرات في هذا اليوم.",
  "No se registraron preparaciones ese día.",
  "Nessuna preparazione in questa data.",
  "Nenhum preparo nesta data."
 ],
 "Unable to create the recap. Try Save PNG.": [
  "تعذر إنشاء الملخص. جرّب حفظ PNG.",
  "No se pudo crear el resumen. Prueba Guardar PNG.",
  "Impossibile creare il riepilogo. Prova Salva PNG.",
  "Não foi possível criar o resumo. Tente Salvar PNG."
 ],
 "Repeat": [
  "تكرار",
  "Repetir",
  "Ripeti",
  "Repetir"
 ],
 "Preparing offline access…": [
  "تجهيز العمل دون اتصال…",
  "Preparando el uso sin conexión…",
  "Preparazione accesso offline…",
  "Preparando acesso offline…"
 ],
 "Automatic copies unavailable. Export a backup to Files.": [
  "النسخ التلقائية غير متاحة. صدّر نسخة إلى الملفات.",
  "Copias automáticas no disponibles. Exporta una copia.",
  "Copie automatiche non disponibili. Esporta un backup in File.",
  "Cópias automáticas indisponíveis. Exporte um backup para Arquivos."
 ],
 "Download a copy to restore missing records.": [
  "نزّل نسخة لاستعادة السجلات المفقودة.",
  "Descarga una copia para recuperar registros.",
  "Scarica una copia per recuperare i dati mancanti.",
  "Baixe uma cópia para restaurar registros ausentes."
 ],
 "No previous copies on this device yet.": [
  "لا توجد نسخ سابقة على هذا الجهاز.",
  "No hay copias anteriores en este dispositivo.",
  "Nessuna copia precedente sul dispositivo.",
  "Nenhuma cópia anterior neste dispositivo."
 ],
 "Local copies unavailable. Export a backup instead.": [
  "تعذر الوصول للنسخ المحلية. صدّر نسخة احتياطية.",
  "Copias locales no disponibles. Exporta una copia de seguridad.",
  "Copie locali non disponibili. Esporta un backup.",
  "Cópias locais indisponíveis. Exporte um backup."
 ],
 "On this device": [
  "على هذا الجهاز",
  "En este dispositivo",
  "Su questo dispositivo",
  "Neste dispositivo"
 ],
 "Sync is off. Your journal and up to 15 previous copies stay in this browser. Clearing site data can erase them all. Save exports to On My iPhone for a separate offline backup.": [
  "المزامنة متوقفة. يبقى السجل و15 نسخة سابقة كحد أقصى في هذا المتصفح. قد تُحذف عند مسح بيانات الموقع. احفظ نسخة منفصلة في الملفات.",
  "Sin sincronización. El historial y hasta 15 copias se guardan en este navegador. Borrar los datos del sitio puede eliminarlos. Guarda una copia aparte en Archivos.",
  "Sincronizzazione disattivata. Diario e fino a 15 copie precedenti restano nel browser. Cancellare i dati del sito può eliminarli. Salva una copia offline separata in Su iPhone.",
  "Sincronização desativada. O diário e até 15 cópias anteriores ficam neste navegador. Limpar os dados do site pode apagar tudo. Salve uma cópia offline separada em No Meu iPhone."
 ],
 "Previous copies": [
  "النسخ السابقة",
  "Copias anteriores",
  "Copie precedenti",
  "Cópias anteriores"
 ],
 "Offline launch unavailable. Keep this tab open to use Brew without internet.": [
  "تعذر التشغيل دون اتصال. اترك الصفحة مفتوحة.",
  "Inicio sin conexión no disponible. Mantén la pestaña abierta.",
  "Avvio offline non disponibile. Tieni aperta la scheda per usare Brew senza internet.",
  "Início offline indisponível. Mantenha esta aba aberta para usar o Brew sem internet."
 ],
 "Offline launch unavailable. Keep this tab open to work offline.": [
  "تعذر التشغيل دون اتصال. اترك الصفحة مفتوحة.",
  "Inicio sin conexión no disponible. Mantén la pestaña abierta.",
  "Avvio offline non disponibile. Tieni aperta la scheda per lavorare offline.",
  "Início offline indisponível. Mantenha esta aba aberta para trabalhar offline."
 ],
 "Offline access is not yet confirmed. Keep Brew open until setup finishes.": [
  "لم يتأكد الوصول دون اتصال. اترك التطبيق مفتوحًا حتى يكتمل الإعداد.",
  "Acceso sin conexión pendiente. Mantén Brew abierto hasta terminar.",
  "Accesso offline non ancora confermato. Tieni aperta Brew fino al termine della configurazione.",
  "Acesso offline ainda não confirmado. Mantenha o Brew aberto até concluir a configuração."
 ],
 "Ready for offline use on this device.": [
  "جاهز للاستخدام دون اتصال على هذا الجهاز.",
  "Listo para usar sin conexión en este dispositivo.",
  "Pronta per l’uso offline su questo dispositivo.",
  "Pronto para uso offline neste dispositivo."
 ],
 "Loading the on-device reader…": [
  "تحميل قارئ الصور…",
  "Cargando el lector local…",
  "Caricamento lettore locale…",
  "Carregando leitor local…"
 ],
 "Reading label ·": [
  "قراءة الملصق ·",
  "Leyendo etiqueta ·",
  "Lettura etichetta ·",
  "Lendo rótulo ·"
 ],
 "Roast date unknown": [
  "تاريخ التحميص غير معروف",
  "Fecha de tueste desconocida",
  "Data di tostatura sconosciuta",
  "Data da torra desconhecida"
 ],
 "Check dates": [
  "تحقق من التواريخ",
  "Revisa las fechas",
  "Verifica date",
  "Conferir datas"
 ],
 "Brew date precedes roast": [
  "التحضير يسبق التحميص",
  "Preparación anterior al tueste",
  "Preparazione precedente alla tostatura",
  "Preparo anterior à torra"
 ],
 "since roast": [
  "منذ التحميص",
  "desde el tueste",
  "dalla tostatura",
  "desde a torra"
 ],
 "Add roast date in Bags": [
  "أضف تاريخ التحميص في الأكياس",
  "Añade el tueste en Bolsas",
  "Aggiungi data di tostatura in Sacchetti",
  "Adicione a data da torra em Pacotes"
 ],
 "Language": [
  "اللغة",
  "Idioma",
  "Lingua",
  "Idioma"
 ],
 "Currency": [
  "العملة",
  "Moneda",
  "Valuta",
  "Moeda"
 ],
 "All prices use this currency. Changing it keeps the same numbers. No exchange rates are applied.": [
  "تُعرض كل الأسعار بهذه العملة. تبقى المبالغ كما هي دون تحويل بسعر الصرف.",
  "Todos los precios usan esta moneda. Se mantienen los importes sin aplicar tipos de cambio.",
  "Tutti i prezzi usano questa valuta. Cambiandola, i numeri restano uguali. Non si applicano tassi di cambio.",
  "Todos os preços usam esta moeda. Alterá-la mantém os mesmos números. Não há conversão cambial."
 ],
 "Main navigation": [
  "التنقل الرئيسي",
  "Navegación principal",
  "Navigazione principale",
  "Navegação principal"
 ],
 "Explore": [
  "استكشاف",
  "Explorar",
  "Esplora",
  "Explorar"
 ],
 "Brewing": [
  "التحضير",
  "Preparación",
  "Preparazione",
  "Preparo"
 ],
 "Taste": [
  "التذوق",
  "Cata",
  "Gusto",
  "Sabor"
 ],
 "Close": [
  "إغلاق",
  "Cerrar",
  "Chiudi",
  "Fechar"
 ],
 "Minutes": [
  "دقائق",
  "Minutos",
  "Minuti",
  "Minutos"
 ],
 "Seconds": [
  "ثوانٍ",
  "Segundos",
  "Secondi",
  "Segundos"
 ],
 "min": [
  "دقيقة",
  "min",
  "min",
  "min"
 ],
 "sec": [
  "ثانية",
  "s",
  "s",
  "s"
 ],
 "Coffee origins": [
  "مناشئ القهوة",
  "Orígenes del café",
  "Origini del caffè",
  "Origens do café"
 ],
 "Brew details": [
  "تفاصيل التحضير",
  "Detalles de preparación",
  "Dettagli preparazione",
  "Detalhes do preparo"
 ],
 "Coffee bags": [
  "أكياس القهوة",
  "Bolsas de café",
  "Sacchetti di caffè",
  "Pacotes de café"
 ],
 "Coffee bag details": [
  "تفاصيل الكيس",
  "Detalles de la bolsa",
  "Dettagli sacchetto",
  "Detalhes do pacote"
 ],
 "Bag used": [
  "الكمية المستخدمة",
  "Cantidad usada",
  "Sacchetto usato",
  "Pacote usado"
 ],
 "Pick any accent colour": [
  "اختر لون التمييز",
  "Elige el color de acento",
  "Scegli il colore principale",
  "Escolha a cor de destaque"
 ],
 "Custom hex colour": [
  "رمز اللون",
  "Código hexadecimal",
  "Colore esadecimale",
  "Cor hexadecimal"
 ],
 "Sky": [
  "سماوي",
  "Cielo",
  "Cielo",
  "Céu"
 ],
 "Apricot": [
  "مشمشي",
  "Albaricoque",
  "Albicocca",
  "Damasco"
 ],
 "Gold": [
  "ذهبي",
  "Oro",
  "Oro",
  "Ouro"
 ],
 "Rose": [
  "وردي",
  "Rosa",
  "Rosa",
  "Rosa"
 ],
 "Lilac": [
  "ليلكي",
  "Lila",
  "Lilla",
  "Lilás"
 ],
 "Jasmine, peach, honey…": [
  "ياسمين، خوخ، عسل…",
  "Jazmín, melocotón, miel…",
  "Gelsomino, pesca, miele…",
  "Jasmim, pêssego, mel…"
 ],
 "Paste a product link": [
  "الصق رابط المنتج",
  "Pega el enlace del producto",
  "Incolla link del prodotto",
  "Cole o link do produto"
 ],
 "Paste the name and coffee details from the shop page": [
  "الصق اسم القهوة وتفاصيلها من صفحة المتجر",
  "Pega el nombre y los datos del café de la tienda",
  "Incolla nome e dettagli del caffè dal negozio",
  "Cole o nome e os detalhes do café da loja"
 ],
 "Search": [
  "بحث",
  "Buscar",
  "Cerca",
  "Buscar"
 ],
 "Search bags": [
  "بحث في الأكياس",
  "Buscar bolsas",
  "Cerca sacchetti",
  "Buscar pacotes"
 ],
 "Search brews": [
  "بحث في التحضيرات",
  "Buscar preparaciones",
  "Cerca preparazioni",
  "Buscar preparos"
 ],
 "Clear this brew?": [
  "مسح هذا التحضير؟",
  "¿Borrar esta preparación?",
  "Cancellare questa preparazione?",
  "Limpar este preparo?"
 ],
 "What did you taste?": [
  "ما النكهات التي لاحظتها؟",
  "¿Qué sabores percibiste?",
  "Che sapori hai sentito?",
  "Que sabores percebeu?"
 ],
 "What would you change?": [
  "ماذا ستغيّر؟",
  "¿Qué cambiarías?",
  "Cosa cambieresti?",
  "O que mudaria?"
 ],
 "Zoom in": [
  "تكبير",
  "Acercar",
  "Ingrandisci",
  "Ampliar"
 ],
 "Zoom out": [
  "تصغير",
  "Alejar",
  "Riduci",
  "Reduzir"
 ],
 "Move up": [
  "نقل للأعلى",
  "Subir",
  "Sposta su",
  "Mover para cima"
 ],
 "Move down": [
  "نقل للأسفل",
  "Bajar",
  "Sposta giù",
  "Mover para baixo"
 ],
 "Next month": [
  "الشهر التالي",
  "Mes siguiente",
  "Mese successivo",
  "Próximo mês"
 ],
 "Previous month": [
  "الشهر السابق",
  "Mes anterior",
  "Mese precedente",
  "Mês anterior"
 ],
 ". Beans, decaf processing and brewing methods can change the amount substantially.": [
  ". قد تختلف الكمية كثيرًا حسب البن ونزع الكافيين وطريقة التحضير.",
  ". El café, el descafeinado y la preparación pueden cambiar mucho la cantidad.",
  ". Chicchi, decaffeinizzazione e preparazione possono variare molto la quantità.",
  ". Grãos, descafeinação e métodos de preparo podem alterar bastante a quantidade."
 ],
 "Weights known for": [
  "الأوزان متاحة لـ",
  "Pesos disponibles para",
  "Peso noto per",
  "Peso conhecido de"
 ],
 "Review before saving.": [
  "راجع البيانات قبل الحفظ.",
  "Revisa los datos antes de guardar.",
  "Verifica prima di salvare.",
  "Confira antes de salvar."
 ],
 "Edit": [
  "تعديل",
  "Editar",
  "Modifica",
  "Editar"
 ],
 "Delete brew": [
  "حذف التحضير",
  "Eliminar preparación",
  "Elimina preparazione",
  "Excluir preparo"
 ],
 "Brew rating": [
  "تقييم التحضير",
  "Valoración de la preparación",
  "Voto della preparazione",
  "Avaliação do preparo"
 ],
 "No brews yet.": [
  "لا توجد تحضيرات بعد.",
  "Aún no hay preparaciones.",
  "Nessuna preparazione.",
  "Nenhum preparo ainda."
 ],
 "Clear overall rating": [
  "إزالة التقييم",
  "Borrar valoración",
  "Cancella voto complessivo",
  "Limpar avaliação geral"
 ],
 "All": [
  "الكل",
  "Todo",
  "Tutti",
  "Todos"
 ],
 "Coffees": [
  "أنواع القهوة",
  "Cafés",
  "Caffè",
  "Cafés"
 ],
 "Clear filter": [
  "إلغاء التصفية",
  "Quitar filtro",
  "Cancella filtro",
  "Limpar filtro"
 ],
 "Saturday": [
  "السبت",
  "Sábado",
  "Sabato",
  "Sábado"
 ],
 "Other": [
  "أخرى",
  "Otro",
  "Altro",
  "Outro"
 ],
 "No brews": [
  "لا توجد تحضيرات",
  "Sin preparaciones",
  "Nessuna preparazione",
  "Nenhum preparo"
 ],
 "Repeat last": [
  "تكرار الأخير",
  "Repetir última",
  "Ripeti ultima",
  "Repetir último"
 ],
 "recipe": [
  "الوصفة",
  "receta",
  "ricetta",
  "receita"
 ],
 "month to date": [
  "منذ بداية الشهر",
  "mes en curso",
  "da inizio mese",
  "desde o início do mês"
 ],
 "tap a bar to inspect": [
  "اضغط على عمود للتفاصيل",
  "toca una barra para ver detalles",
  "tocca una barra per i dettagli",
  "toque na barra para ver detalhes"
 ],
 "estimates": [
  "تقديرات",
  "estimaciones",
  "stime",
  "estimativas"
 ],
 "Saved intake": [
  "الاستهلاك المحفوظ",
  "Consumo guardado",
  "Consumo salvato",
  "Consumo salvo"
 ],
 "Choose a recipient to replace this amount.": [
  "اختر المستفيد لتغيير الكمية.",
  "Elige un destinatario para cambiar la cantidad.",
  "Scegli un destinatario per sostituire questa quantità.",
  "Escolha um destinatário para substituir esta quantidade."
 ],
 "Missing details": [
  "تفاصيل ناقصة",
  "Datos pendientes",
  "Dati mancanti",
  "Dados faltantes"
 ],
 "Reading label": [
  "قراءة الملصق",
  "Leyendo etiqueta",
  "Lettura etichetta",
  "Lendo rótulo"
 ],
 "Evening": [
  "المساء",
  "Tarde",
  "Sera",
  "Noite"
 ],
 "In Brew": [
  "داخل التطبيق",
  "En Brew",
  "In Brew",
  "No Brew"
 ],
 "Average": [
  "المتوسط",
  "Media",
  "Media",
  "Média"
 ],
 "Bags and brews": [
  "الأكياس والتحضيرات",
  "Bolsas y preparaciones",
  "Sacchetti e preparazioni",
  "Pacotes e preparos"
 ],
 "Clear brew rating": [
  "إزالة تقييم التحضير",
  "Borrar valoración",
  "Cancella voto della preparazione",
  "Limpar avaliação do preparo"
 ]
}
// Current tender codes from CLDR 49.1, restricted to Brew's supported currencies.
const codes='OMR AED SAR QAR BHD KWD USD EUR GBP BRL NZD AUD CAD JPY CNY INR EGP JOD MXN COP ARS CLP PEN CHF TRY AFN ALL AMD AOA AWG AZN BAM BBD BDT BIF BMD BND BOB BSD BTN BWP BYN BZD CDF CRC CUP CVE CZK DJF DKK DOP DZD ERN ETB FJD FKP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HTG HUF IDR IQD IRR ISK JMD KES KGS KHR KMF KPW KRW KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MYR MZN NAD NGN NIO NOK NPR PAB PGK PHP PKR PLN PYG RON RSD RUB RWF SBD SCR SDG SEK SGD SHP SLE SOS SRD SSP STN SYP SZL THB TJS TMT TND TOP TTD TWD TZS UAH UGX UYU UZS VES VND VUV WST XAF XCD XCG XOF XPF YER ZAR ZMW ZWG'.split(' ')
Object.assign(labels,{
 "Monthly coffee report": [
  "تقرير القهوة الشهري",
  "Informe mensual de café",
  "Resoconto mensile del caffè",
  "Relatório mensal de café"
 ],
 "Resting reminders": [
  "تذكيرات إراحة البن",
  "Avisos de reposo",
  "Promemoria di riposo",
  "Lembretes de descanso"
 ],
 "Resting reminder": [
  "تذكير إراحة البن",
  "Aviso de reposo",
  "Promemoria di riposo",
  "Lembrete de descanso"
 ],
 "Ready to brew": [
  "جاهز للتحضير",
  "Listo para preparar",
  "Pronto da preparare",
  "Pronto para preparar"
 ],
 "Add to calendar": [
  "أضف إلى التقويم",
  "Añadir al calendario",
  "Aggiungi al calendario",
  "Adicionar ao calendário"
 ],
 "In Brew": [
  "داخل التطبيق",
  "En Brew",
  "In Brew",
  "No Brew"
 ],
 "Alerts appear when Brew is open. For a 9 AM calendar alert, open a resting bag and add it to your calendar.": [
  "تظهر التنبيهات عند فتح التطبيق. لتذكير الساعة ٩ صباحًا، افتح كيسًا في فترة الراحة وأضفه إلى التقويم.",
  "Los avisos aparecen al abrir Brew. Para recibir un aviso a las 9, añade una bolsa en reposo al calendario.",
  "Gli avvisi appaiono con Brew aperto. Per un avviso alle 9 aggiungi un sacchetto a riposo al calendario.",
  "Os avisos aparecem ao abrir o Brew. Para um alerta às 9h, adicione um pacote em descanso ao calendário."
 ],
 "Add a roast date and resting target to set a reminder.": [
  "أضف تاريخ التحميص ومدة الراحة لضبط التذكير.",
  "Añade fecha de tueste y días de reposo para recibir un aviso.",
  "Aggiungi data di tostatura e giorni di riposo per un avviso.",
  "Adicione data de torra e dias de descanso para receber um aviso."
 ],
 "Estimated finish date": [
  "تاريخ النفاد المتوقع",
  "Fecha estimada de fin",
  "Data di fine stimata",
  "Previsão de término"
 ],
 "Based on recent use": [
  "حسب الاستخدام الأخير",
  "Según el consumo reciente",
  "In base al consumo recente",
  "Com base no uso recente"
 ],
 "Roaster directory": [
  "دليل المحامص",
  "Directorio de tostadores",
  "Elenco torrefazioni",
  "Diretório de torrefações"
 ],
 "Add a roaster to a coffee bag to start your directory.": [
  "أضف محمصة إلى كيس البن لبدء الدليل.",
  "Añade un tostador a una bolsa para empezar.",
  "Aggiungi una torrefazione a un sacchetto per iniziare.",
  "Adicione uma torrefação a um pacote para começar."
 ],
 "Shopping wishlist": [
  "قائمة الأمنيات",
  "Lista de deseos",
  "Lista dei desideri",
  "Lista de desejos"
 ],
 "Save coffees here before buying them.": [
  "احفظ القهوة هنا قبل شرائها.",
  "Guarda cafés aquí antes de comprarlos.",
  "Salva qui i caffè prima di comprarli.",
  "Salve cafés aqui antes de comprá-los."
 ],
 "Add coffee": [
  "أضف قهوة",
  "Añadir café",
  "Aggiungi caffè",
  "Adicionar café"
 ],
 "Move to bags": [
  "نقل إلى الأكياس",
  "Mover a bolsas",
  "Sposta nei sacchetti",
  "Mover para pacotes"
 ],
 "Check the coffee name, weight, price and link.": [
  "تحقق من اسم القهوة والوزن والسعر والرابط.",
  "Revisa el nombre, peso, precio y enlace.",
  "Controlla nome, peso, prezzo e link.",
  "Confira nome, peso, preço e link."
 ],
 "Share brew card": [
  "مشاركة بطاقة التحضير",
  "Compartir receta",
  "Condividi ricetta",
  "Compartilhar receita"
 ],
 "Share": [
  "مشاركة",
  "Compartir",
  "Condividi",
  "Compartilhar"
 ],
 "Busiest day": [
  "أكثر الأيام تحضيرًا",
  "Día con más preparaciones",
  "Giorno più attivo",
  "Dia mais ativo"
 ],
 "Days brewed": [
  "أيام التحضير",
  "Días de preparación",
  "Giorni di preparazione",
  "Dias de preparo"
 ]
})
Object.assign(labels,{"More options": ["المزيد من الخيارات", "Más opciones", "Altre opzioni", "Mais opções"], "Background photo": ["صورة الخلفية", "Foto de fondo", "Foto di sfondo", "Foto de fundo"], "Try a JPEG or PNG photo.": ["جرّب صورة JPEG أو PNG.", "Prueba una foto JPEG o PNG.", "Prova una foto JPEG o PNG.", "Tente uma foto JPEG ou PNG."], "remaining": ["متبقية", "restantes", "rimanenti", "restantes"], "Reset": ["إعادة ضبط", "Restablecer", "Ripristina", "Redefinir"]})
const languages={en:'English',ar:'العربية',es:'Español',it:'Italiano',pt:'Português (Brasil)'}
let lang=localStorage.brewLanguage||'en',currency=localStorage.brewCurrency||'OMR'
if(!Object.hasOwn(languages,lang))lang='en'
if(!codes.includes(currency))currency='OMR'
const locale=()=>({en:'en-GB',ar:'ar-OM-u-ca-gregory-nu-latn',es:'es-ES',it:'it-IT',pt:'pt-BR'})[lang]
const direct=key=>lang==='en'?key:labels[key]?.[Object.keys(languages).indexOf(lang)-1]||key
const regions=new Map()
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim()
const countriesByName=new Map(Object.keys(atlas).map(k=>[norm(k),k]))
for(const [short,full] of Object.entries({'United States':'United States of America','Dominican Republic':'Dominican Rep.','South Sudan':'S. Sudan','Congo - Kinshasa':'Dem. Rep. Congo','Central African Republic':'Central African Rep.','Bosnia & Herzegovina':'Bosnia and Herz.'}))countriesByName.set(norm(short),full)
try{
 const all=Object.keys(languages).map(l=>new Intl.DisplayNames(l,{type:'region',fallback:'none'}))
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
const forms={
it:'preparazione/preparazioni|sacchetto/sacchetti|voto/voti|giorno/giorni|giorno attivo/giorni attivi|dose/dosi|caffè/caffè|paese/paesi|punto/punti|stella/stelle|campo/campi|preparazione collegata/preparazioni collegate|preparazione con prezzo/preparazioni con prezzo|sacchetto con prezzo/sacchetti con prezzo|visibile/visibili',
pt:'preparo/preparos|pacote/pacotes|avaliação/avaliações|dia/dias|dia ativo/dias ativos|dose/doses|café/cafés|país/países|ponto/pontos|estrela/estrelas|campo/campos|preparo vinculado/preparos vinculados|preparo com preço/preparos com preço|pacote com preço/pacotes com preço|visível/visíveis'
}
for(const row of Object.values(forms))row.split('|').forEach((pair,i)=>Object.values(units)[i].push(...pair.split('/')))
const quant=(n,k)=>n+' '+(lang==='en'||!units[k]?k+(Number(n)===1?'':'s'):units[k][lang==='ar'?0:({es:1,it:3,pt:5})[lang]+Number(Number(n)!==1)])
const fragments=Object.keys(labels).filter(k=>k.includes(' ')||['Resting','Finished','Freezer','Open','Roasted','Purchased','Added','Last','Selected','Filled','Your','About','Of','Repeat','Customise','Bag','Delete','Cost','Coffee','Rating','Total','Monthly','Weekly','Daily'].includes(k)).sort((a,b)=>b.length-a.length)
function tr(value){
 const raw=String(value),s=raw.trim()
 if(!s)return raw
 if(lang==='en')return raw.replace(/\bOMR\b/g,currency)
 if(Object.hasOwn(labels,s))return raw.replace(s,()=>direct(s).replace(/\bOMR\b/g,currency))
 if(!/[a-z]/i.test(s))return raw
 if(s.includes(' · '))return raw.replace(s,()=>s.split(' · ').map(tr).join(' · '))
 const pick=(...choices)=>choices[Object.keys(languages).indexOf(lang)-1]
 let out=s.replace('Includes resting beans and frozen doses. Supply uses the last 30 days of brewing. Estimated dose',direct('Includes resting beans and frozen doses. Supply uses the last 30 days of brewing. Estimated dose')).replace(' rated 4 or 5 stars',pick(' بتقييم 4 أو 5 نجوم',' con 4 o 5 estrellas',' con 4 o 5 stelle',' com 4 ou 5 estrelas'))
 .replace(' left at ',pick(' متبقية بجرعة ',' restantes a ',' rimasti con ',' restantes com '))
 .replace(' vs ',pick(' مقابل ',' frente a ',' rispetto a ',' contra '))
 .replace(' of ',pick(' من ',' de ',' di ',' de ')).replace(/ rated$/,pick(' مقيّمة',' con valoración',' con voto',' avaliados'))
 .replace('Weights known for',direct('Weights known for')).replace('bags, prices for',direct('bags, prices for'))
 .replace('Est. ',pick('تقريبًا ','Aprox. ','Circa ','Aprox. ')).replace(/ caffeine$/,pick(' كافيين',' de cafeína',' di caffeina',' de cafeína'))
 .replace('/brew',pick('/تحضير','/preparación','/preparazione','/preparo')).replace(/ estimates$/,pick(' تقديرية',' estimaciones',' stime',' estimativas'))
 .replace(/(\d) d$/,pick('$1 يوم','$1 días','$1 giorni','$1 dias'))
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
 out=out.replace(/\bOMR\b/g,currency).replace(/\bat\b/g,pick('الساعة','a las','alle','às'))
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
  let result=tr(original)
  // Title-case interface strings only. Keep symbols, units and free text intact.
  if(!el.closest('.detailSheet dd,.brewNote,.flavour,.brewTop,.bagHead') && el.closest('h1,h2,h3,h4,legend,summary,b,button,label,option,dt,.label,.dsCard,.detailMetrics,.brewWho,nav,#estimate')){
   const title=text=>text.replace(/(^|[\s/·(–-])(\p{Ll}[\p{L}\p{M}]*)/gu,(_,gap,word)=>
     gap+(/^(g|kg|mg|ml|mL|min|sec|s|x)$/.test(word)?word:word[0].toLocaleUpperCase(locale())+word.slice(1)))
   if(Object.hasOwn(labels,original.trim()))result=title(result)
   else if(original.includes(' · '))result=original.split(' · ').map((part,i)=>i===0&&Object.hasOwn(labels,part.trim())?title(tr(part)):tr(part)).join(' · ')
  }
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
function weekStart(){
 const n=Number(localStorage.brewWeekStart)
 return Number.isInteger(n)&&n>=0&&n<7?n:0
}
function weekOptions(){
 const names=new Intl.DateTimeFormat(locale(),{weekday:'long',timeZone:'UTC'})
 return Array.from({length:7},(_,i)=>{
  const day=names.format(Date.UTC(2023,0,1+i))
  return '<option value="'+i+'" '+(i===weekStart()?'selected':'')+'>'+day[0].toLocaleUpperCase(locale())+day.slice(1)+'</option>'
 }).join('')
}
function weekHeader(date){
 const start=weekStart(),days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
 const labels=days.map((_,i)=>'<span>'+days[(start+i)%7]+'</span>').join('')
 return labels+'<span aria-hidden="true"></span>'.repeat((date.getUTCDay()-start+7)%7)
}
function panel(){
 const names=new Intl.DisplayNames(locale(),{type:'currency'})
 const currencyName=c=>{
  const label=names.of(c)
  return label===c?({XCG:'Caribbean guilder',ZWG:'Zimbabwe Gold',SLE:'Sierra Leonean leone'}[c]||c):label
 }
 return '<div class="regional"><label>Language<select id=brewLanguage translate=no>'+Object.entries(languages).map(([k,v])=>'<option value="'+k+'" '+(k===lang?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>Currency<select id=brewCurrency translate=no>'+codes.map(c=>'<option value="'+c+'" '+(c===currency?'selected':'')+'>'+c+' · '+currencyName(c)+'</option>').join('')+'</select></label><small>All prices use this currency. Changing it keeps the same numbers. No exchange rates are applied.</small><label>Week starts on<select id=brewWeekStart translate=no>'+weekOptions()+'</select></label></div>'
}
function wire(){
 for(const key of ['brewLanguage','brewCurrency','brewWeekStart']){
  document.getElementById(key).onchange=e=>{
   localStorage[key]=e.target.value
   if(key==='brewLanguage')lang=e.target.value
   else if(key==='brewCurrency')currency=e.target.value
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
return {tr,locale,panel,wire,weekHeader,money,quant,get currency(){return currency},country:s=>regions.get(norm(String(s||'')))}
})()
