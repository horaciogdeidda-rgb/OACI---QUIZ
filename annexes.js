const ANNEXES_DATA = [
    // ============================================
    // ANEXO 1 - Licencias al Personal
    // ============================================
    {
        id: 1,
        title: {
            es: "Licencias al Personal",
            en: "Personnel Licensing",
            fr: "Licences du Personnel",
            zh: "人员执照",
            ru: "Выдача свидетельств персоналу",
            ar: "إجازات الأفراد"
        },
        icon: "🎓",
        description: {
            es: "Normas para la concesión de licencias a pilotos, tripulación de vuelo y personal de tierra.",
            en: "Standards for the licensing of pilots, flight crew members, and ground personnel.",
            fr: "Normes pour la délivrance de licences aux pilotes, aux membres d'équipage de conduite et au personnel au sol.",
            zh: "飞行员、空勤人员和地面人员执照颁发标准。",
            ru: "Стандарты выдачи свидетельств пилотам, членам летного экипажа и наземному персоналу.",
            ar: "معايير منح الإجازات للطيارين وأفراد طاقم الطيران والموظفين الأرضيين."
        },
        questions: {
            es: [
                {
                    scenario: "Un piloto comercial de 62 años desea continuar operando vuelos de transporte internacional de pasajeros.",
                    question: "¿Qué límite de edad establece el Anexo 1 para pilotos en operaciones de un solo piloto?",
                    options: [
                        "Hasta los 60 años",
                        "Hasta los 65 años",
                        "No hay límite de edad si es apto médicamente",
                        "Hasta los 62 años"
                    ],
                    correct: 0
                },
                {
                    scenario: "Un controlador de tránsito aéreo ha cumplido 60 años.",
                    question: "¿Cuál es el límite de edad para que un controlador continúe ejerciendo sus funciones de supervisión según el Anexo 1?",
                    options: ["60 años", "65 años", "70 años", "No hay límite específico para funciones de no control"],
                    correct: 3
                },
                {
                    scenario: "Un piloto tiene una licencia extranjera y desea validarla en otro Estado.",
                    question: "¿Qué documento emite un Estado para otorgar validez a una licencia extranjera según el Anexo 1?",
                    options: ["Validación", "Conversión", "Certificado de equivalencia", "Permiso temporal"],
                    correct: 0
                },
                {
                    scenario: "Un piloto de transporte de línea aérea (ATPL) debe renovar su certificado médico.",
                    question: "¿Qué clase de certificado médico se requiere para un piloto ATPL?",
                    options: ["Clase 1", "Clase 2", "Clase 3", "Clase 4"],
                    correct: 0
                },
                {
                    scenario: "Un estudiante de pilotaje desea obtener su licencia de piloto privado de avión (PPL).",
                    question: "¿Cuál es la edad mínima establecida por el Anexo 1 para obtener esta licencia?",
                    options: ["16 años", "17 años", "18 años", "21 años"],
                    correct: 1
                }
            ],
            en: [
                {
                    scenario: "A 62-year-old commercial pilot wishes to continue operating international passenger transport flights.",
                    question: "What age limit does Annex 1 establish for pilots in single-pilot operations?",
                    options: [
                        "Up to 60 years old",
                        "Up to 65 years old",
                        "There is no age limit if medically fit",
                        "Up to 62 years old"
                    ],
                    correct: 0
                },
                {
                    scenario: "An air traffic controller has reached the age of 60.",
                    question: "What is the age limit for a controller to continue exercising non-control supervisory functions according to Annex 1?",
                    options: ["60 years old", "65 years old", "70 years old", "No specific limit for non-control functions"],
                    correct: 3
                },
                {
                    scenario: "A pilot has a foreign license and wishes to validate it in another State.",
                    question: "What document does a State issue to grant validity to a foreign license according to Annex 1?",
                    options: ["Validation", "Conversion", "Equivalence Certificate", "Temporary Permit"],
                    correct: 0
                },
                {
                    scenario: "An airline transport pilot (ATPL) must renew their medical certificate.",
                    question: "What class of medical certificate is required for an ATPL pilot?",
                    options: ["Class 1", "Class 2", "Class 3", "Class 4"],
                    correct: 0
                },
                {
                    scenario: "A student pilot wishes to obtain their private pilot license (PPL).",
                    question: "What is the minimum age established by Annex 1 to obtain this license?",
                    options: ["16 years old", "17 years old", "18 years old", "21 years old"],
                    correct: 1
                }
            ],
            ru: [
                {
                    scenario: "62-летний коммерческий пилот желает продолжать выполнять международные пассажирские перевозки.",
                    question: "Какой возрастной предел устанавливает Приложение 1 для пилотов, выполняющих полеты в составе экипажа из одного пилота?",
                    options: [
                        "До 60 лет",
                        "До 65 лет",
                        "Нет возрастного ценза, если годен по состоянию здоровья",
                        "До 62 лет"
                    ],
                    correct: 0
                },
                {
                    scenario: "Авиадиспетчеру исполнилось 60 лет.",
                    question: "Каков возрастной предел для продолжения выполнения диспетчером надзорных функций, не связанных с непосредственным управлением, согласно Приложению 1?",
                    options: ["60 лет", "65 лет", "70 лет", "Специальный предел для функций не связанным с управлением отсутствует"],
                    correct: 3
                },
                {
                    scenario: "Пилот имеет иностранное свидетельство и желает валидировать его в другом государстве.",
                    question: "Какой документ выдает государство для придания силы иностранному свидетельству согласно Приложению 1?",
                    options: ["Валидация", "Конвертация", "Сертификат эквивалентности", "Временное разрешение"],
                    correct: 0
                },
                {
                    scenario: "Пилоту транспортной авиации (ATPL) необходимо продлить медицинское заключение.",
                    question: "Какой класс медицинского заключения требуется для пилота ATPL?",
                    options: ["Класс 1", "Класс 2", "Класс 3", "Класс 4"],
                    correct: 0
                },
                {
                    scenario: "Курсант желает получить свидетельство частного пилота (PPL).",
                    question: "Каков минимальный возраст, установленный Приложением 1 для получения этого свидетельства?",
                    options: ["16 лет", "17 лет", "18 лет", "21 год"],
                    correct: 1
                }
            ],
            zh: [
                {
                    scenario: "一名62岁的商业飞行员希望继续执行国际客运飞行任务。",
                    question: "附件1对单驾驶员操作的飞行员规定了什么年龄限制？",
                    options: [
                        "60岁以下",
                        "65岁以下",
                        "如果没有医疗问题，则没有年龄限制",
                        "62岁以下"
                    ],
                    correct: 0
                },
                {
                    scenario: "一名空管员已满60岁。",
                    question: "根据附件1，空管员继续履行非控制监督职责的年龄限制是多少？",
                    options: ["60岁", "65岁", "70岁", "非控制职责没有具体限制"],
                    correct: 3
                },
                {
                    scenario: "一名持有外国执照的飞行员希望在另一个国家验证该执照。",
                    question: "根据附件1，国家签发什么文件来赋予外国执照效力？",
                    options: ["验证", "转换", "等效证明", "临时许可"],
                    correct: 0
                },
                {
                    scenario: "一名航线运输驾驶员 (ATPL) 必须更新其体检合格证。",
                    question: "ATPL飞行员需要哪一类体检合格证？",
                    options: ["1级", "2级", "3级", "4级"],
                    correct: 0
                },
                {
                    scenario: "一名学生飞行员希望获得其私用驾驶员执照 (PPL)。",
                    question: "附件1规定获得此执照的最低年龄是多少？",
                    options: ["16岁", "17岁", "18岁", "21岁"],
                    correct: 1
                }
            ],
            fr: [
                {
                    scenario: "Un pilote commercial de 62 ans souhaite continuer à effectuer des vols de transport international de passagers.",
                    question: "Quelle limite d'âge l'Annexe 1 établit-elle pour les pilotes dans les opérations à un seul pilote ?",
                    options: [
                        "Jusqu'à 60 ans",
                        "Jusqu'à 65 ans",
                        "Il n'y a pas de limite d'âge si l'aptitude physique est démontrée",
                        "Jusqu'à 62 ans"
                    ],
                    correct: 0
                },
                {
                    scenario: "Un contrôleur de la circulation aérienne a atteint l'âge de 60 ans.",
                    question: "Quelle est la limite d'âge pour qu'un contrôleur continue d'exercer des fonctions de supervision autres que le contrôle selon l'Annexe 1 ?",
                    options: ["60 ans", "65 ans", "70 ans", "Pas de limite spécifique pour les fonctions de non-contrôle"],
                    correct: 3
                },
                {
                    scenario: "Un pilote possède une licence étrangère et souhaite la valider dans un autre État.",
                    question: "Quel document un État délivre-t-il pour accorder la validité à une licence étrangère selon l'Annexe 1 ?",
                    options: ["Validation", "Conversion", "Certificat d'équivalence", "Permis temporaire"],
                    correct: 0
                },
                {
                    scenario: "Un pilote de ligne (ATPL) doit renouveler son certificat médical.",
                    question: "Quelle classe de certificat médical est requise pour un pilote ATPL ?",
                    options: ["Classe 1", "Classe 2", "Classe 3", "Classe 4"],
                    correct: 0
                },
                {
                    scenario: "Un élève-pilote souhaite obtenir sa licence de pilote privé (PPL).",
                    question: "Quel est l'âge minimal établi par l'Annexe 1 pour obtenir cette licence ?",
                    options: ["16 ans", "17 ans", "18 ans", "21 ans"],
                    correct: 1
                }
            ],
            ar: [
                {
                    scenario: "يرغب طيار تجاري يبلغ من العمر 62 عاماً في الاستمرار في تشغيل رحلات نقل الركاب الدولية.",
                    question: "ما هو الحد العمري الذي يحدده الملحق الأول للطيارين في عمليات الطيار المنفرد؟",
                    options: [
                        "حتى 60 عاماً",
                        "حتى 65 عاماً",
                        "لا يوجد حد عمري إذا كان لائقاً طبياً",
                        "حتى 62 عاماً"
                    ],
                    correct: 0
                },
                {
                    scenario: "بلغ مراقب حركة جوية سن الستين.",
                    question: "ما هو الحد العمري للمراقب لمواصلة ممارسة مهام الإشراف غير الرقابية وفقاً للملحق 1؟",
                    options: ["60 عاماً", "65 عاماً", "70 عاماً", "لا يوجد حد محدد للمهام غير الرقابية"],
                    correct: 3
                },
                {
                    scenario: "طيار لديه رخصة أجنبية ويرغب في اعتمادها في دولة أخرى.",
                    question: "ما هي الوثيقة التي تصدرها الدولة لمنح الصلاحية لرخصة أجنبية وفقاً للملحق 1؟",
                    options: ["الاعتماد (Validation)", "التحويل (Conversion)", "شهادة المعادلة", "تصريح مؤقت"],
                    correct: 0
                },
                {
                    scenario: "يجب على طيار نقل خطوط جوية (ATPL) تجديد شهادته الطبية.",
                    question: "ما هي فئة الشهادة الطبية المطلوبة لطيار ATPL؟",
                    options: ["الفئة 1", "الفئة 2", "الفئة 3", "الفئة 4"],
                    correct: 0
                },
                {
                    scenario: "يرغب طيار متدرب في الحصول على رخصة طيار خاص (PPL).",
                    question: "ما هو الحد الأدنى للعمر الذي يحدده الملحق 1 للحصول على هذه الرخصة؟",
                    options: ["16 عاماً", "17 عاماً", "18 عاماً", "21 عاماً"],
                    correct: 1
                }
            ]
        }
    },

    // ============================================
    // ANEXO 2 - Reglamento del Aire
    // ============================================
    {
        id: 2,
        title: {
            es: "Reglamento del Aire",
            en: "Rules of the Air",
            fr: "Règles de l'air",
            zh: "空中规则",
            ru: "Правила полетов",
            ar: "قواعد الجو"
        },
        icon: "✈️",
        description: {
            es: "Reglas generales y de vuelo visual/instrumental para la navegación aérea segura.",
            en: "General rules and visual/instrumental flight rules for safe air navigation.",
            fr: "Règles générales et règles de vol à vue/aux instruments pour une navigation aérienne sûre.",
            zh: "安全空中航行的通用规则和目视/仪表飞行规则。",
            ru: "Общие правила и правила визуальных/приборных полетов для безопасной аэронавигации.",
            ar: "القواعد العامة وقواعد الطيران البصري/الآلي للملاحة الجوية الآمنة."
        },
        questions: {
            es: [
                {
                    scenario: "Dos aeronaves convergen a un mismo nivel en condiciones de vuelo visual.",
                    question: "¿Cuál de las dos aeronaves tiene la prioridad de paso según el Anexo 2?",
                    options: [
                        "La aeronave que tiene a la otra a su derecha debe ceder el paso",
                        "La aeronave más rápida tiene prioridad",
                        "La aeronave comercial siempre tiene prioridad sobre la privada",
                        "Ambas deben virar a la izquierda"
                    ],
                    correct: 0
                },
                {
                    scenario: "Una aeronave vuela en espacio aéreo clase G por debajo de 3000 pies.",
                    question: "¿Cuál es la visibilidad mínima requerida para vuelo VFR en estas condiciones?",
                    options: ["5 km", "1.5 km", "8 km", "3 km"],
                    correct: 1
                },
                {
                    scenario: "Dos aeronaves se aproximan de frente y existe riesgo de colisión.",
                    question: "¿Hacia qué lado deben virar ambas aeronaves según el Anexo 2?",
                    options: ["Derecha", "Izquierda", "Arriba/Abajo", "No deben variar el rumbo"],
                    correct: 0
                },
                {
                    scenario: "Un piloto desea realizar un vuelo VFR nocturno.",
                    question: "Según el Anexo 2, ¿cuál es el requisito principal para la operación de vuelos VFR durante la noche?",
                    options: ["Autorización ATS específica", "Seguimiento satelital", "Solo es posible con IFR", "No se permite en ningún caso"],
                    correct: 0
                },
                {
                    scenario: "Una aeronave se encuentra en una situación de emergencia y desea aterrizar.",
                    question: "¿Qué aeronave tiene la prioridad absoluta de paso sobre todas las demás?",
                    options: ["La que está en emergencia", "La que tiene menor autonomía", "La más pesada", "La que está en aproximación final"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "Two aircraft are converging at the same level in visual flight conditions.",
                    question: "Which of the two aircraft has the right of way according to Annex 2?",
                    options: [
                        "The aircraft that has the other on its right shall give way",
                        "The faster aircraft has priority",
                        "Commercial aircraft always have priority over private ones",
                        "Both must turn left"
                    ],
                    correct: 0
                },
                {
                    scenario: "An aircraft is flying in Class G airspace below 3000 feet.",
                    question: "What is the minimum visibility required for VFR flight in these conditions?",
                    options: ["5 km", "1.5 km", "8 km", "3 km"],
                    correct: 1
                },
                {
                    scenario: "Two aircraft are approaching head-on and there is a collision risk.",
                    question: "To which side must both aircraft turn according to Annex 2?",
                    options: ["Right", "Left", "Up/Down", "They must not change course"],
                    correct: 0
                },
                {
                    scenario: "A pilot wishes to conduct a night VFR flight.",
                    question: "According to Annex 2, what is the main requirement for operating night VFR flights?",
                    options: ["Specific ATS authorization", "Satellite tracking", "Only possible with IFR", "Not permitted in any case"],
                    correct: 0
                },
                {
                    scenario: "An aircraft is in an emergency situation and wishes to land.",
                    question: "Which aircraft has absolute priority over all others?",
                    options: ["The one in an emergency", "The one with the least fuel endurance", "The heaviest one", "The one on final approach"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "Deux aéronefs convergent au même niveau en conditions de vol à vue.",
                    question: "Lequel des deux aéronefs a la priorité de passage selon l'Annexe 2 ?",
                    options: [
                        "L'aéronef qui a l'autre à sa droite doit céder le passage",
                        "L'aéronef le plus rapide a la priorité",
                        "L'aéronef commercial a toujours la priorité sur le privé",
                        "Les deux doivent virer à gauche"
                    ],
                    correct: 0
                },
                {
                    scenario: "Un aéronef vole en espace aérien de classe G en dessous de 3000 pieds.",
                    question: "Quelle est la visibilité minimale requise pour un vol VFR dans ces conditions ?",
                    options: ["5 km", "1.5 km", "8 km", "3 km"],
                    correct: 1
                },
                {
                    scenario: "Deux aéronefs s'approchent de face et il y a un risque de collision.",
                    question: "De quel côté les deux aéronefs doivent-ils virer selon l'Annexe 2 ?",
                    options: ["Droite", "Gauche", "Haut/Bas", "Ils ne doivent pas changer de cap"],
                    correct: 0
                },
                {
                    scenario: "Un pilote souhaite effectuer un vol VFR de nuit.",
                    question: "Selon l'Annexe 2, quelle est la condition principale pour effectuer des vols VFR de nuit ?",
                    options: ["Autorisation ATS spécifique", "Suivi par satellite", "Seulement possible en IFR", "Autorisé uniquement sans passagers"],
                    correct: 0
                },
                {
                    scenario: "Un aéronef est en situation d'urgence et souhaite atterrir.",
                    question: "Quel aéronef a la priorité absolue de passage sur tous les autres ?",
                    options: ["Celui en urgence", "Celui ayant le moins d'autonomie", "Le plus lourd", "Celui en approche finale"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "两架飞机在目视飞行条件下于同一高度汇合。",
                    question: "根据附件2，哪架飞机具有优先通行权？",
                    options: [
                        "在其右侧发现另一架飞机的航空器应当让路",
                        "速度较快的飞机具有优先权",
                        "民用飞机始终优先于私人飞机",
                        "两者都必须向左转"
                    ],
                    correct: 0
                },
                {
                    scenario: "一架飞机在3000英尺以下的G类空域飞行。",
                    question: "在这种条件下，目视飞行 (VFR) 所需的最低能见度是多少？",
                    options: ["5 公里", "1.5 公里", "8 公里", "3 公里"],
                    correct: 1
                },
                {
                    scenario: "两架飞机迎头对飞，存在碰撞风险。",
                    question: "根据附件2，两架飞机必须向哪一侧转弯？",
                    options: ["右侧", "左侧", "上方/下方", "不得改变航向"],
                    correct: 0
                },
                {
                    scenario: "一名飞行员希望进行夜间目视飞行 (VFR)。",
                    question: "根据附件2，进行夜间目视飞行的主要要求是什么？",
                    options: ["特定的空管 (ATS) 授权", "卫星跟踪", "只能按仪表飞行 (IFR) 进行", "在任何情况下都不允许"],
                    correct: 0
                },
                {
                    scenario: "一架飞机处于紧急状态并希望着陆。",
                    question: "哪架飞机相对于所有其他飞机具有绝对优先权？",
                    options: ["处于紧急状态的飞机", "燃油剩余最少的飞机", "最重的飞机", "处于最后进近段的飞机"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "Два воздушных судна сходятся на одном уровне в условиях визуального полета.",
                    question: "Какое из двух воздушных судов имеет преимущество в движении согласно Приложению 2?",
                    options: [
                        "Воздушное судно, у которого другое находится справа, должно уступить дорогу",
                        "Более быстрое воздушное судно имеет преимущество",
                        "Коммерческое воздушное судно всегда имеет преимущество перед частным",
                        "Оба должны повернуть налево"
                    ],
                    correct: 0
                },
                {
                    scenario: "Воздушное судно выполняет полет в воздушном пространстве класса G ниже 3000 футов.",
                    question: "Какова минимальная видимость, необходимая для полетов VFR в этих условиях?",
                    options: ["5 км", "1.5 км", "8 км", "3 км"],
                    correct: 1
                },
                {
                    scenario: "Два воздушных судна сближаются лоб в лоб, и существует риск столкновения.",
                    question: "В какую сторону должны отвернуть оба воздушных судна согласно Приложению 2?",
                    options: ["Вправо", "Влево", "Вверх/Вниз", "Они не должны менять курс"],
                    correct: 0
                },
                {
                    scenario: "Пилот желает выполнить ночной полет VFR.",
                    question: "Согласно Приложению 2, каково основное требование для выполнения ночных полетов VFR?",
                    options: ["Специальное разрешение ATS", "Спутниковое отслеживание", "Возможно только по правилам IFR", "Не допускается ни в коем случае"],
                    correct: 0
                },
                {
                    scenario: "Воздушное судно находится в аварийной ситуации и желает совершить посадку.",
                    question: "Какое воздушное судно имеет абсолютный приоритет движения над всеми остальными?",
                    options: ["Находящееся в аварийной ситуации", "С наименьшим остатком топлива", "Самое тяжелое", "Находящееся на конечной прямой"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "طائرتان تلتقيان على نفس المستوى في ظروف طيران بصري.",
                    question: "أي من الطائرتين لها حق المرور وفقاً للملحق 2؟",
                    options: [
                        "الطائرة التي ترى الأخرى على يمينها يجب أن تخلي الطريق",
                        "الطائرة الأسرع لها الأولوية",
                        "الطائرة التجارية لها الأولوية دائماً على الخاصة",
                        "يجب على كليهما الانعطاف يساراً"
                    ],
                    correct: 0
                },
                {
                    scenario: "طائرة تطير في مجال جوي من الفئة G تحت 3000 قدم.",
                    question: "ما هي الرؤية الدنيا المطلوبة للطيران البصري (VFR) في هذه الظروف؟",
                    options: ["5 كم", "1.5 كم", "8 كم", "3 كم"],
                    correct: 1
                },
                {
                    scenario: "طائرتان تقتربان وجهاً لوجه وهناك خطر اصطدام.",
                    question: "إلى أي جهة يجب أن تنعطف كلتا الطائرتين وفقاً للملحق 2؟",
                    options: ["اليمين", "اليسار", "أعلى/أسفل", "يجب عدم تغيير المسار"],
                    correct: 0
                },
                {
                    scenario: "يرغب طيار في إجراء رحلة طيران بصري (VFR) ليلية.",
                    question: "وفقاً للملحق 2، ما هو المتطلب الرئيسي لتشغيل رحلات VFR ليلية؟",
                    options: ["تصريح خاص من خدمات الحركة الجوية (ATS)", "تتبع بالأقمار الصناعية", "ممكن فقط تحت قواعد الطيران الآلي (IFR)", "غير مسموح به في أي حالة"],
                    correct: 0
                },
                {
                    scenario: "طائرة في حالة طوارئ وترغب في الهبوط.",
                    question: "أي طائرة لها الأولوية المطلقة في المرور على جميع الطائرات الأخرى؟",
                    options: ["التي في حالة طوارئ", "التي لديها أقل قدرة على التحمل (وقود)", "الأثقل وزناً", "التي في مرحلة الاقتراب النهائي"],
                    correct: 0
                }
            ]
        }
    },

    {
        id: 3,
        title: {
            es: "Servicio Meteorológico",
            en: "Meteorological Service",
            fr: "Assistance météorologique",
            zh: "气象服务",
            ru: "Метеорологическое обеспечение",
            ar: "الأرصاد الجوية"
        },
        icon: "🌦️",
        description: {
            es: "Suministro de información meteorológica para la navegación aérea internacional.",
            en: "Provision of meteorological information for international air navigation.",
            fr: "Fourniture d'informations météorologiques pour la navigation aérienne internationale.",
            zh: "为国际空中航行提供气象信息。",
            ru: "Предоставление метеорологической информации для международной аэронавигации.",
            ar: "توفير معلومات الأرصاد الجوية للملاحة الجوية الدولية."
        },
        questions: {
            es: [
                {
                    scenario: "Un piloto está revisando el informe meteorológico de destino antes de iniciar el descenso.",
                    question: "¿Cuál es el nombre del informe meteorológico de rutina para un aeródromo específico?",
                    options: ["TAF", "METAR", "SIGMET", "AIREP"],
                    correct: 1
                },
                {
                    scenario: "Un piloto recibe un mensaje sobre fenómenos meteorológicos significativos en ruta.",
                    question: "¿Cómo se denomina este tipo de información según el Anexo 3?",
                    options: ["SIGMET", "GAMET", "AIRMET", "VOLMET"],
                    correct: 0
                },
                {
                    scenario: "Se observa una tormenta fuerte sobre el aeródromo.",
                    question: "¿Qué código se utiliza en un informe METAR para indicar 'Tormenta'?",
                    options: ["TS", "SH", "GR", "SQ"],
                    correct: 0
                },
                {
                    scenario: "Un despacho de vuelo recibe un pronóstico de aeródromo válido por 24 horas.",
                    question: "¿Qué tipo de mensaje meteorológico es este?",
                    options: ["TAF", "METAR", "SPECI", "CAVOK"],
                    correct: 0
                },
                {
                    scenario: "Un piloto informa sobre turbulencia severa encontrada durante el vuelo.",
                    question: "¿Cómo se llama técnicamente el informe que emite la aeronave en vuelo?",
                    options: ["AIREP", "PIREP", "MAREP", "SAREP"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "A pilot is reviewing the destination weather report before starting the descent.",
                    question: "What is the name of the routine meteorological report for a specific aerodrome?",
                    options: ["TAF", "METAR", "SIGMET", "AIREP"],
                    correct: 1
                },
                {
                    scenario: "A pilot receives a message about significant en-route weather phenomena.",
                    question: "What is this type of information called according to Annex 3?",
                    options: ["SIGMET", "GAMET", "AIRMET", "VOLMET"],
                    correct: 0
                },
                {
                    scenario: "A strong thunderstorm is observed over the aerodrome.",
                    question: "What code is used in a METAR report to indicate 'Thunderstorm'?",
                    options: ["TS", "SH", "GR", "SQ"],
                    correct: 0
                },
                {
                    scenario: "A flight dispatch receives an aerodrome forecast valid for 24 hours.",
                    question: "What type of meteorological message is this?",
                    options: ["TAF", "METAR", "SPECI", "CAVOK"],
                    correct: 0
                },
                {
                    scenario: "A pilot reports severe turbulence encountered during flight.",
                    question: "What is the technical name for the report issued by the aircraft in flight?",
                    options: ["AIREP", "PIREP", "MAREP", "SAREP"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "Un pilote consulte le rapport météo de destination avant de commencer la descente.",
                    question: "Quel est le nom du rapport météorologique régulier pour un aérodrome spécifique ?",
                    options: ["TAF", "METAR", "SIGMET", "AIREP"],
                    correct: 1
                },
                {
                    scenario: "Un pilote reçoit un message concernant des phénomènes météorologiques significatifs en route.",
                    question: "Comment appelle-t-on ce type d'information selon l'Annexe 3 ?",
                    options: ["SIGMET", "GAMET", "AIRMET", "VOLMET"],
                    correct: 0
                },
                {
                    scenario: "Un orage violent est observé sur l'aérodrome.",
                    question: "Quel code est utilisé dans un rapport METAR pour indiquer un 'Orage' ?",
                    options: ["TS", "SH", "GR", "SQ"],
                    correct: 0
                },
                {
                    scenario: "Le service de régulation reçoit une prévision d'aérodrome valable 24 heures.",
                    question: "De quel type de message météorologique s'agit-il ?",
                    options: ["TAF", "METAR", "SPECI", "CAVOK"],
                    correct: 0
                },
                {
                    scenario: "Un pilote signale des turbulences sévères rencontrées pendant le vol.",
                    question: "Quel est le nom technique du rapport émis par l'aéronef en vol ?",
                    options: ["AIREP", "PIREP", "MAREP", "SAREP"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "飞行员在开始下降前正在查看目的地天气报告。",
                    question: "特定机场的例行气象报告名称是什么？",
                    options: ["TAF", "METAR", "SIGMET", "AIREP"],
                    correct: 1
                },
                {
                    scenario: "飞行员收到关于航路上重大天气现象的信息。",
                    question: "根据附件3，这种类型的信息称为什么？",
                    options: ["SIGMET (重要气象情报)", "GAMET", "AIRMET", "VOLMET"],
                    correct: 0
                },
                {
                    scenario: "在机场上空观察到强雷暴。",
                    question: "在METAR报告中使用什么代码来表示“雷暴”？",
                    options: ["TS", "SH", "GR", "SQ"],
                    correct: 0
                },
                {
                    scenario: "签派室收到一份有效期为24小时的机场预报。",
                    question: "这是哪种类型的气象报文？",
                    options: ["TAF", "METAR", "SPECI", "CAVOK"],
                    correct: 0
                },
                {
                    scenario: "飞行员报告飞行过程中遇到严重颠簸。",
                    question: "飞行中的航空器所发布的报告的技术名称是什么？",
                    options: ["AIREP (机报)", "PIREP", "MAREP", "SAREP"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "Пилот проверяет метеорологическую сводку пункта назначения перед началом снижения.",
                    question: "Как называется регулярная метеорологическая сводка по конкретному аэродрому?",
                    options: ["TAF", "METAR", "SIGMET", "AIREP"],
                    correct: 1
                },
                {
                    scenario: "Пилот получает сообщение о значительных метеорологических явлениях на маршруте.",
                    question: "Как называется этот тип информации согласно Приложению 3?",
                    options: ["SIGMET", "GAMET", "AIRMET", "VOLMET"],
                    correct: 0
                },
                {
                    scenario: "Над аэродромом наблюдается сильная гроза.",
                    question: "Какой код используется в сводке METAR для обозначения 'Грозы'?",
                    options: ["TS", "SH", "GR", "SQ"],
                    correct: 0
                },
                {
                    scenario: "Диспетчерская служба получает прогноз по аэродрому, действительный в течение 24 часов.",
                    question: "К какому типу метеорологических сообщений относится этот прогноз?",
                    options: ["TAF", "METAR", "SPECI", "CAVOK"],
                    correct: 0
                },
                {
                    scenario: "Пилот сообщает о сильной турбулентности, встреченной во время полета.",
                    question: "Каково техническое название сообщения, передаваемого воздушным судом в полете?",
                    options: ["AIREP", "PIREP", "MAREP", "SAREP"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "يقوم طيار بمراجعة تقرير الأرصاد الجوية للوجهة قبل بدء الهبوط.",
                    question: "ما هو اسم تقرير الأرصاد الجوية الروتيني لمطار معين؟",
                    options: ["TAF", "METAR", "SIGMET", "AIREP"],
                    correct: 1
                },
                {
                    scenario: "يتلقى طيار رسالة حول ظواهر أرصاد جوية هامة في المسار.",
                    question: "ماذا يسمى هذا النوع من المعلومات وفقاً للملحق 3؟",
                    options: ["SIGMET", "GAMET", "AIRMET", "VOLMET"],
                    correct: 0
                },
                {
                    scenario: "لوحظت عاصفة رعدية قوية فوق المطار.",
                    question: "ما هو الرمز المستخدم في تقرير METAR للإشارة إلى 'عاصفة رعدية'؟",
                    options: ["TS", "SH", "GR", "SQ"],
                    correct: 0
                },
                {
                    scenario: "يتلقى مكتب الترحيل الجوي تنبؤاً للمطار صالحاً لمدة 24 ساعة.",
                    question: "ما هو نوع رسالة الأرصاد الجوية هذه؟",
                    options: ["TAF", "METAR", "SPECI", "CAVOK"],
                    correct: 0
                },
                {
                    scenario: "يبلغ طيار عن اضطرابات جوية شديدة واجهها أثناء الرحلة.",
                    question: "ما هو الاسم الفني للتقرير الذي تصدره الطائرة أثناء الطيران؟",
                    options: ["AIREP", "PIREP", "MAREP", "SAREP"],
                    correct: 0
                }
            ]
        }
    },
    {
        id: 4,
        title: {
            es: "Cartas Aeronáuticas",
            en: "Aeronautical Charts",
            fr: "Cartes aéronautiques",
            zh: "航图",
            ru: "Аэронавигационные карты",
            ar: "الخرائط الملاحية"
        },
        icon: "🗺️",
        description: {
            es: "Especificaciones para las cartas utilizadas en la aviación civil.",
            en: "Specifications for charts used in civil aviation.",
            fr: "Spécifications pour les cartes utilisées dans l'aviation civile.",
            zh: "民用航空所用航图的标准。",
            ru: "Спецификации для карт, используемых в гражданской авиации.",
            ar: "مواصفات الخرائط المستخدمة في الطيران المدني."
        },
        questions: {
            es: [
                {
                    scenario: "Un piloto necesita información sobre obstáculos y elevaciones en la vecindad de un aeródromo.",
                    question: "¿Qué carta proporciona la información más detallada sobre las áreas de aproximación?",
                    options: ["Carta de obstáculos de aeródromo", "Carta topográfica", "Carta de navegación en ruta", "Plano de aeródromo"],
                    correct: 0
                },
                {
                    scenario: "Una aeronave sigue una ruta ATS entre dos puntos significativos.",
                    question: "¿Qué carta es esencial para la navegación durante la fase de vuelo en ruta?",
                    options: ["Carta de navegación en ruta", "Carta de aproximación visual", "Carta de crucero", "Carta de área"],
                    correct: 0
                },
                {
                    scenario: "Se está diseñando una nueva carta aeronáutica.",
                    question: "Según el Anexo 4, ¿cuál es el color preferido para indicar las zonas de peligro o restringidas?",
                    options: ["Magenta / Rojo", "Azul", "Verde", "Gris"],
                    correct: 0
                },
                {
                    scenario: "Un piloto se prepara para una aproximación por instrumentos.",
                    question: "¿Qué carta proporciona los procedimientos de llegada y los niveles mínimos de altitud?",
                    options: ["Carta de llegada normalizada (STAR)", "Carta de salida (SID)", "Carta de área", "Carta de aeródromo"],
                    correct: 0
                },
                {
                    scenario: "Un piloto necesita conocer la declinación magnética en una zona específica.",
                    question: "¿Qué líneas en una carta aeronáutica unen puntos de igual declinación magnética?",
                    options: ["Isógonas", "Isóbaras", "Isotermas", "Isotacas"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "A pilot needs information about obstacles and elevations in the vicinity of an aerodrome.",
                    question: "Which chart provides the most detailed information about approach areas?",
                    options: ["Aerodrome Obstacle Chart", "Topographic Chart", "En-route Chart", "Aerodrome Plan"],
                    correct: 0
                },
                {
                    scenario: "An aircraft follows an ATS route between two significant points.",
                    question: "Which chart is essential for navigation during the en-route flight phase?",
                    options: ["En-route Chart", "Visual Approach Chart", "Cruise Chart", "Area Chart"],
                    correct: 0
                },
                {
                    scenario: "A new aeronautical chart is being designed.",
                    question: "According to Annex 4, what is the preferred color to indicate danger or restricted areas?",
                    options: ["Magenta / Red", "Blue", "Green", "Grey"],
                    correct: 0
                },
                {
                    scenario: "A pilot prepares for an instrument approach.",
                    question: "Which chart provides arrival procedures and minimum altitude levels?",
                    options: ["Standard Arrival Chart (STAR)", "Departure Chart (SID)", "Area Chart", "Aerodrome Chart"],
                    correct: 0
                },
                {
                    scenario: "A pilot needs to know the magnetic variation in a specific area.",
                    question: "Which lines on an aeronautical chart join points of equal magnetic variation?",
                    options: ["Isogonals", "Isobars", "Isotherms", "Isotachs"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "Un pilote a besoin d'informations sur les obstacles et les altitudes à proximité d'un aérodrome.",
                    question: "Quelle carte fournit les informations les plus détaillées sur les zones d'approche ?",
                    options: ["Carte d'obstacles d'aérodrome", "Carte topographique", "Carte de navigation en route", "Plan d'aérodrome"],
                    correct: 0
                },
                {
                    scenario: "Un aéronef suit une route ATS entre deux points significatifs.",
                    question: "Quelle carte est essentielle pour la navigation pendant la phase de vol en route ?",
                    options: ["Carte de navigation en route", "Carte d'approche à vue", "Carte de croisière", "Carte de région"],
                    correct: 0
                },
                {
                    scenario: "Une nouvelle carte aéronautique est en cours de conception.",
                    question: "Selon l'Annexe 4, quelle est la couleur préférée pour indiquer les zones de danger ou réglementées ?",
                    options: ["Magenta / Rouge", "Bleu", "Vert", "Gris"],
                    correct: 0
                },
                {
                    scenario: "Un pilote se prépare pour une approche aux instruments.",
                    question: "Quelle carte fournit les procédures d'arrivée et les niveaux d'altitude minimaux ?",
                    options: ["Carte d'arrivée normalisée (STAR)", "Carte de départ (SID)", "Carte de région", "Carte d'aérodrome"],
                    correct: 0
                },
                {
                    scenario: "Un pilote doit connaître la déclinaison magnétique dans une zone spécifique.",
                    question: "Quelles lignes sur une carte aéronautique relient les points d'égale déclinaison magnétique ?",
                    options: ["Isogones", "Isobares", "Isothermes", "Isotaches"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "飞行员需要机场附近障碍物和高程的信息。",
                    question: "哪种图纸提供关于进近区域最详细的信息？",
                    options: ["机场障碍物图", "地形图", "航路图", "机场平面图"],
                    correct: 0
                },
                {
                    scenario: "航空器在两个重要点之间沿ATS航路飞行。",
                    question: "航路飞行阶段导航所需的必备航图是什么？",
                    options: ["航路图", "目视进近图", "巡航图", "区域图"],
                    correct: 0
                },
                {
                    scenario: "正在设计一份新的航图。",
                    question: "根据附件4，指示危险区或限制区的首选颜色是什么？",
                    options: ["品红色 / 红色", "蓝色", "绿色", "灰色"],
                    correct: 0
                },
                {
                    scenario: "飞行员准备进行仪表进近。",
                    question: "哪种图纸提供进场程序和最低高度层？",
                    options: ["标准仪表进场图 (STAR)", "离场图 (SID)", "区域图", "机场图"],
                    correct: 0
                },
                {
                    scenario: "飞行员需要了解特定区域的磁差。",
                    question: "航图上连接磁差相等点的线称为什么？",
                    options: ["等磁变线 (Isogonals)", "等压线", "等温线", "等风速线"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "Пилоту требуется информация о препятствиях и превышениях в окрестностях аэродрома.",
                    question: "Какая карта предоставляет наиболее подробную информацию о районах захода на посадку?",
                    options: ["Карта аэродромных препятствий", "Топографическая карта", "Маршрутная карта", "План аэродрома"],
                    correct: 0
                },
                {
                    scenario: "Воздушное судно следует по маршруту ОВД между двумя контрольными точками.",
                    question: "Какая карта необходима для навигации на этапе полета по маршруту?",
                    options: ["Маршрутная карта", "Карта визуального захода на посадку", "Крейсерская карта", "Районная карта"],
                    correct: 0
                },
                {
                    scenario: "Разрабатывается новая аэронавигационная карта.",
                    question: "Согласно Приложению 4, какой цвет является предпочтительным для обозначения опасных или ограниченных зон?",
                    options: ["Пурпурный / Красный", "Синий", "Зеленый", "Серый"],
                    correct: 0
                },
                {
                    scenario: "Пилот готовится к заходу на посадку по приборам.",
                    question: "Какая карта предоставляет процедуры прибытия и минимальные эшелоны высоты?",
                    options: ["Карта стандартного прибытия (STAR)", "Карта вылета (SID)", "Районная карта", "Аэродромная карта"],
                    correct: 0
                },
                {
                    scenario: "Пилоту необходимо знать магнитное склонение в определенном районе.",
                    question: "Какие линии на аэронавигационной карте соединяют точки с одинаковым магнитным склонением?",
                    options: ["Изогоны", "Изобары", "Изотермы", "Изотахи"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "يحتاج طيار إلى معلومات حول العوائق والارتفاعات في محيط المطار.",
                    question: "أي خريطة توفر المعلومات الأكثر تفصيلاً حول مناطق الاقتراب؟",
                    options: ["خريطة عوائق المطار", "خريطة طبوغرافية", "خريطة الملاحة في المسار", "مخطط المطار"],
                    correct: 0
                },
                {
                    scenario: "تتبع طائرة مسار خدمات الحركة الجوية (ATS) بين نقطتين هامتInputsين.",
                    question: "أي خريطة تعتبر ضرورية للملاحة خلال مرحلة الطيران في المسار؟",
                    options: ["خريطة الملاحة في المسار", "خريطة الاقتراب البصري", "خريطة الرحلة", "خريطة المنطقة"],
                    correct: 0
                },
                {
                    scenario: "يتم تصميم خريطة ملاحية جديدة.",
                    question: "وفقاً للملحق 4، ما هو اللون المفضل للإشارة إلى مناطق الخطر أو المناطق المقيدة؟",
                    options: ["الأرجواني / الأحمر", "الأزرق", "الأخضر", "الرمادي"],
                    correct: 0
                },
                {
                    scenario: "يستعد طيار لاقتراب آلي.",
                    question: "أي خريطة توفر إجراءات الوصول والحد الأدنى من مستويات الارتفاع؟",
                    options: ["خريطة الوصول القياسية (STAR)", "خريطة المغادرة (SID)", "خريطة المنطقة", "خريطة المطار"],
                    correct: 0
                },
                {
                    scenario: "يحتاج طيار لمعرفة الانحراف المغناطيسي في منطقة معينة.",
                    question: "ما هي الخطوط الموجودة على الخريطة الملاحية التي تربط بين نقاط متساوية في الانحراف المغناطيسي؟",
                    options: ["خطوط تساوي الانحراف (Isogonals)", "خطوط تساوي الضغط", "خطوط تساوي الحرارة", "خطوط تساوي سرعة الرياح"],
                    correct: 0
                }
            ]
        }
    },
    {
        id: 5,
        title: {
            es: "Unidades de Medida",
            en: "Units of Measurement",
            fr: "Unités de mesure",
            zh: "计量单位",
            ru: "Единицы измерения",
            ar: "وحدات القياس"
        },
        icon: "📏",
        description: {
            es: "Unidades de medida para las operaciones aéreas y terrestres.",
            en: "Units of measurement for air and ground operations.",
            fr: "Unités de mesure pour les opérations aériennes et au sol.",
            zh: "空地运行中使用的计量单位。",
            ru: "Единицы измерения для воздушных и наземных операций.",
            ar: "وحدات القياس للعمليات الجوية والأرضية."
        },
        questions: {
            es: [
                {
                    scenario: "Se está transmitiendo la distancia de visibilidad en pista a una aeronave.",
                    question: "¿Cuál es la unidad SI (Sistema Internacional) primaria para medir la distancia en aviación según el Anexo 5?",
                    options: ["Pies", "Metros / Kilómetros", "Millas náuticas", "Yardas"],
                    correct: 1
                },
                {
                    scenario: "Se mide la altitud de una aeronave para mantener la separación vertical.",
                    question: "¿Cuál es la unidad de medida no SI autorizada para su uso temporal en lugar de metros para la altitud?",
                    options: ["Pies", "Yardas", "Millas náuticas", "Brazas"],
                    correct: 0
                },
                {
                    scenario: "Un despacho de vuelo calcula la cantidad de combustible necesaria.",
                    question: "¿Cuál es la unidad SI recomendada para la masa de combustible?",
                    options: ["Kilogramos", "Libras", "Galones", "Litros"],
                    correct: 0
                },
                {
                    scenario: "Se informa la velocidad del viento en un mensaje METAR.",
                    question: "¿Cuál es la unidad SI para la velocidad del viento, aunque se acepten los nudos?",
                    options: ["Metros por segundo", "Kilómetros por hora", "Millas por hora", "Pies por minuto"],
                    correct: 0
                },
                {
                    scenario: "Un piloto mide la distancia horizontal entre dos aeródromos.",
                    question: "¿Qué unidad no SI se permite para la navegación a larga distancia?",
                    options: ["Milla náutica", "Milla terrestre", "Kilómetro", "Legua"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "Runway visual range distance is being transmitted to an aircraft.",
                    question: "What is the primary SI (International System) unit for measuring distance in aviation according to Annex 5?",
                    options: ["Feet", "Meters / Kilometers", "Nautical miles", "Yards"],
                    correct: 1
                },
                {
                    scenario: "An aircraft's altitude is measured to maintain vertical separation.",
                    question: "What is the non-SI unit of measurement authorized for temporary use instead of meters for altitude?",
                    options: ["Feet", "Yards", "Nautical miles", "Fathoms"],
                    correct: 0
                },
                {
                    scenario: "A flight dispatch calculates the amount of fuel required.",
                    question: "What is the recommended SI unit for fuel mass?",
                    options: ["Kilograms", "Pounds", "Gallons", "Liters"],
                    correct: 0
                },
                {
                    scenario: "Wind speed is reported in a METAR message.",
                    question: "What is the SI unit for wind speed, although knots are accepted?",
                    options: ["Meters per second", "Kilometers per hour", "Miles per hour", "Feet per minute"],
                    correct: 0
                },
                {
                    scenario: "A pilot measures the horizontal distance between two aerodromes.",
                    question: "What non-SI unit is allowed for long-distance navigation?",
                    options: ["Nautical mile", "Statute mile", "Kilometer", "League"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "La distance de visibilité sur piste est transmise à un aéronef.",
                    question: "Quelle est l'unité SI (Système International) primaire pour mesurer la distance en aviation selon l'Annexe 5 ?",
                    options: ["Pieds", "Mètres / Kilomètres", "Milles nautiques", "Yards"],
                    correct: 1
                },
                {
                    scenario: "L'altitude d'un aéronef est mesurée pour maintenir la séparation verticale.",
                    question: "Quelle est l'unité de mesure non-SI autorisée pour une utilisation temporaire à la place des mètres pour l'altitude ?",
                    options: ["Pieds", "Yards", "Milles nautiques", "Brasses"],
                    correct: 0
                },
                {
                    scenario: "Un service de régulation calcule la quantité de carburant nécessaire.",
                    question: "Quelle est l'unité SI recommandée pour la masse de carburant ?",
                    options: ["Kilogrammes", "Livres", "Gallons", "Litres"],
                    correct: 0
                },
                {
                    scenario: "La vitesse du vent est signalée dans un message METAR.",
                    question: "Quelle est l'unité SI pour la vitesse du vent, bien que les nœuds soient acceptés ?",
                    options: ["Mètres par seconde", "Kilomètres par heure", "Milles par heure", "Pieds par minute"],
                    correct: 0
                },
                {
                    scenario: "Un pilote mesure la distance horizontale entre deux aérodromes.",
                    question: "Quelle unité non-SI est autorisée pour la navigation à longue distance ?",
                    options: ["Mille nautique", "Mille terrestre", "Kilomètre", "Lieue"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "正在向航空器传送跑道视程距离。",
                    question: "根据附件5，航空领域测量距离的首选国际单位（SI）是什么？",
                    options: ["英尺", "米 / 千米", "海里", "码"],
                    correct: 1
                },
                {
                    scenario: "测量航空器的高度以保持垂直间隔。",
                    question: "获准暂时用于替代高度单位“米”的非国际单位是什么？",
                    options: ["英尺", "码", "海里", "英寻"],
                    correct: 0
                },
                {
                    scenario: "飞行签派室计算所需的燃油量。",
                    question: "建议用于燃油质量的国际单位（SI）是什么？",
                    options: ["千克", "磅", "加仑", "升"],
                    correct: 0
                },
                {
                    scenario: "在METAR报文中报告风速。",
                    question: "虽然接受“节”作为单位，但风速的国际单位（SI）是什么？",
                    options: ["米/秒", "千米/小时", "英里/小时", "英尺/分钟"],
                    correct: 0
                },
                {
                    scenario: "飞行员测量两个机场之间的水平距离。",
                    question: "长途航行中允许使用哪种非国际单位？",
                    options: ["海里", "法定英里", "千米", "里"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "Расстояние видимости на ВПП передается воздушному судну.",
                    question: "Какая основная единица СИ (Международной системы) для измерения расстояния в авиации согласно Приложению 5?",
                    options: ["Футы", "Метры / Километры", "Морские мили", "Ярды"],
                    correct: 1
                },
                {
                    scenario: "Высота полета воздушного судна измеряется для обеспечения вертикального эшелонирования.",
                    question: "Какая единица измерения, не входящая в систему СИ, разрешена для временного использования вместо метров для высоты?",
                    options: ["Футы", "Ярды", "Морские мили", "Сажени"],
                    correct: 0
                },
                {
                    scenario: "Диспетчер по обеспечению полетов рассчитывает количество необходимого топлива.",
                    question: "Какая единица СИ рекомендуется для массы топлива?",
                    options: ["Килограммы", "Фунты", "Галлоны", "Литры"],
                    correct: 0
                },
                {
                    scenario: "Скорость ветра сообщается в сводке METAR.",
                    question: "В каких единицах СИ должна указываться скорость ветра (хотя узлы также допускаются)?",
                    options: ["Метры в секунду", "Километры в час", "Мили в час", "Футы в минуту"],
                    correct: 0
                },
                {
                    scenario: "Пилот измеряет горизонтальное расстояние между двумя аэродромами.",
                    question: "Какая единица измерения, не входящая в СИ, разрешена для навигации на большие расстояния?",
                    options: ["Морская миля", "Сухопутная миля", "Километр", "Лье"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "يتم إرسال مسافة مدى الرؤية على المدرج إلى طائرة.",
                    question: "ما هي الوحدة الأساسية في النظام الدولي (SI) لقياس المسافة في الطيران وفقاً للملحق 5؟",
                    options: ["أقدام", "أمتار / كيلومترات", "أميال بحرية", "ياردات"],
                    correct: 1
                },
                {
                    scenario: "يتم قياس ارتفاع طائرة للحفاظ على الفصل العمودي.",
                    question: "ما هي وحدة القياس غير التابعة للنظام الدولي المرخص باستخدامها مؤقتاً بدلاً من الأمتار للارتفاع؟",
                    options: ["أقدام", "ياردات", "أميال بحرية", "قامات"],
                    correct: 0
                },
                {
                    scenario: "يقوم مكتب الترحيل الجوي بحساب كمية الوقود المطلوبة.",
                    question: "ما هي وحدة النظام الدولي (SI) الموصى بها لكتلة الوقود؟",
                    options: ["كيلوغرامات", "أرطال", "غالونات", "لترات"],
                    correct: 0
                },
                {
                    scenario: "يتم الإبلاغ عن سرعة الرياح في رسالة METAR.",
                    question: "ما هي وحدة النظام الدولي (SI) لسرعة الرياح، على الرغم من قبول العقدة؟",
                    options: ["أمتار في الثانية", "كيلومترات في الساعة", "أميال في الساعة", "أقدام في الدقيقة"],
                    correct: 0
                },
                {
                    scenario: "يقيس طيار المسافة الأفقية بين مطارين.",
                    question: "ما هي الوحدة غير التابعة للنظام الدولي المسموح بها للملاحة لمسافات طويلة؟",
                    options: ["ميل بحري", "ميل بري", "كيلومتر", "فرسخ"],
                    correct: 0
                }
            ]
        }
    },
    {
        id: 6,
        title: {
            es: "Operación de Aeronaves",
            en: "Operation of Aircraft",
            fr: "Exploitation technique des aéronefs",
            zh: "航空器运行",
            ru: "Эксплуатация воздушных судов",
            ar: "تشغيل الطائرات"
        },
        icon: "🛫",
        description: {
            es: "Normas para que las operaciones de vuelo sean seguras y eficientes.",
            en: "Standards to ensure flight operations are safe and efficient.",
            fr: "Normes visant à assurer que les opérations de vol soient sûres et efficaces.",
            zh: "确保飞行运行安全高效的标准。",
            ru: "Стандарты, обеспечивающие безопасность и эффективность летной эксплуатации.",
            ar: "معايير لضمان أن تكون عمليات الطيران آمنة وفعالة."
        },
        questions: {
            es: [
                {
                    scenario: "Un explotador aéreo está preparando el manual de operaciones para sus nuevas rutas.",
                    question: "¿Qué documento debe emitir el Estado para autorizar a un explotador a realizar operaciones de transporte aéreo comercial?",
                    options: ["Licencia de vuelo", "Certificado de explotador de servicios aéreos (AOC)", "Permiso de ruta", "Certificado de aeronavegabilidad"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave realiza un vuelo comercial de larga distancia.",
                    question: "¿Quién es el responsable final de la seguridad de la aeronave y sus ocupantes durante el tiempo de vuelo?",
                    options: ["El piloto al mando", "El despachador de vuelo", "El control de tránsito aéreo", "La empresa operadora"],
                    correct: 0
                },
                {
                    scenario: "Se está preparando el manifiesto de carga y centrado.",
                    question: "¿Qué documento debe llevar obligatoriamente una aeronave que indique que es apta para volar?",
                    options: ["Certificado de aeronavegabilidad", "Licencia de radio", "Plan de vuelo", "Manual de operaciones"],
                    correct: 0
                },
                {
                    scenario: "Se produce una despresurización de la cabina a gran altitud.",
                    question: "¿A partir de qué altitud de presión es obligatorio el uso de oxígeno suplementario para toda la tripulación de vuelo?",
                    options: ["10,000 pies", "13,000 pies", "8,000 pies", "15,000 pies"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave monomotor desea realizar un vuelo comercial nocturno.",
                    question: "Según el Anexo 6, ¿pueden los aviones monomotores realizar operaciones de transporte comercial de pasajeros?",
                    options: ["Sí, bajo condiciones específicas de seguridad", "No, está prohibido", "Solo en vuelos de carga", "Solo si el piloto tiene más de 5000 horas"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "An air operator is preparing the operations manual for its new routes.",
                    question: "What document must the State issue to authorize an operator to conduct commercial air transport operations?",
                    options: ["Flight license", "Air Operator Certificate (AOC)", "Route permit", "Certificate of airworthiness"],
                    correct: 1
                },
                {
                    scenario: "An aircraft is performing a long-distance commercial flight.",
                    question: "Who is finally responsible for the safety of the aircraft and its occupants during flight time?",
                    options: ["The pilot-in-command", "The flight dispatcher", "Air traffic control", "The operating company"],
                    correct: 0
                },
                {
                    scenario: "The load and balance manifest is being prepared.",
                    question: "What document must an aircraft carry that indicates it is fit to fly?",
                    options: ["Certificate of airworthiness", "Radio license", "Flight plan", "Operations manual"],
                    correct: 0
                },
                {
                    scenario: "A cabin depressurization occurs at high altitude.",
                    question: "From what pressure altitude is the use of supplemental oxygen mandatory for all flight crew?",
                    options: ["10,000 feet", "13,000 feet", "8,000 feet", "15,000 feet"],
                    correct: 1
                },
                {
                    scenario: "A single-engine aircraft wishes to conduct a night commercial flight.",
                    question: "According to Annex 6, can single-engine aircraft perform commercial passenger transport operations?",
                    options: ["Yes, under specific safety conditions", "No, it is prohibited", "Only on cargo flights", "Only if the pilot has more than 5000 hours"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "Un exploitant technique prépare le manuel d'exploitation pour ses nouvelles routes.",
                    question: "Quel document l'État doit-il délivrer pour autoriser un exploitant à effectuer des opérations de transport aérien commercial ?",
                    options: ["Licence de vol", "Certificat de transporteur aérien (CTA/AOC)", "Permis de route", "Certificat de navigabilité"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef effectue un vol commercial longue distance.",
                    question: "Qui est le responsable final de la sécurité de l'aéronef et de ses occupants pendant le temps de vol ?",
                    options: ["Le pilote commandant de bord", "Le répartiteur de vol", "Le contrôle de la circulation aérienne", "L'entreprise exploitante"],
                    correct: 0
                },
                {
                    scenario: "Le devis de masse et de centrage est en cours de préparation.",
                    question: "Quel document un aéronef doit-il obligatoirement emporter pour indiquer qu'il est apte au vol ?",
                    options: ["Certificat de navigabilité", "Licence radio", "Plan de vol", "Manuel d'exploitation"],
                    correct: 0
                },
                {
                    scenario: "Une dépressurisation de la cabine se produit à haute altitude.",
                    question: "À partir de quelle altitude de pression l'usage d'oxygène de subsistance est-il obligatoire pour tout l'équipage de conduite ?",
                    options: ["10 000 pieds", "13 000 pieds", "8 000 pieds", "15 000 pieds"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef monomoteur souhaite effectuer un vol commercial de nuit.",
                    question: "Selon l'Annexe 6, les monomoteurs peuvent-ils effectuer des opérations de transport commercial de passagers ?",
                    options: ["Oui, sous réserve de conditions de sécurité spécifiques", "Non, c'est interdit", "Uniquement pour les vols de fret", "Uniquement si le pilote a plus de 5000 heures"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "一名航空营运人正在为其新航线准备运行手册。",
                    question: "国家必须颁发什么文件来授权营运人进行商业航空运输业务？",
                    options: ["飞行执照", "航空营运人证书 (AOC)", "航路许可", "适航证"],
                    correct: 1
                },
                {
                    scenario: "一架飞机正在执行长途商业飞行。",
                    question: "飞行期间谁对飞机及其机上人员的安全负有最终责任？",
                    options: ["机长", "飞行签派员", "空中交通管制", "营运公司"],
                    correct: 0
                },
                {
                    scenario: "正在准备载重和平衡清单。",
                    question: "飞机必须携带哪种显示其具备飞行能力的文件？",
                    options: ["适航证", "电台执照", "飞行计划", "运行手册"],
                    correct: 0
                },
                {
                    scenario: "在高空发生座舱失压。",
                    question: "从什么压力高度起，所有飞行机组人员必须强制使用氧气？",
                    options: ["10,000 英尺", "13,000 英尺", "8,000 英尺", "15,000 英尺"],
                    correct: 1
                },
                {
                    scenario: "一架单发飞机希望执行夜间商业飞行。",
                    question: "根据附件6，单发飞机可以执行商业旅客运输业务吗？",
                    options: ["可以，但在特定的安全条件下", "不可以，这是禁止的", "仅限货运航班", "仅当飞行员拥有超过5000小时经验时"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "Авиаэксплуатант готовит руководство по производству полетов для своих новых маршрутов.",
                    question: "Какой документ должно выдать Государство, чтобы разрешить эксплуатанту выполнять коммерческие воздушные перевозки?",
                    options: ["Свидетельство пилота", "Сертификат эксплуатанта (AOC)", "Разрешение на маршрут", "Сертификат летной годности"],
                    correct: 1
                },
                {
                    scenario: "Воздушное судно выполняет дальний коммерческий полет.",
                    question: "Кто несет окончательную ответственность за безопасность воздушного судна и находящихся на его борту лиц в течение полетного времени?",
                    options: ["Пилот, командующий воздушным судном", "Диспетчер по обеспечению полетов", "Орган ОВД", "Авиакомпания"],
                    correct: 0
                },
                {
                    scenario: "Подготавливается манифест загрузки и центровки.",
                    question: "Какой документ должно иметь на борту воздушное судно, подтверждающий его пригодность к полету?",
                    options: ["Сертификат летной годности", "Разрешение на бортовую радиостанцию", "План полета", "Руководство по производству полетов"],
                    correct: 0
                },
                {
                    scenario: "На большой высоте произошла разгерметизация кабины.",
                    question: "Начиная с какой барометрической высоты использование дополнительного кислорода является обязательным для всего летного экипажа?",
                    options: ["10 000 футов", "13 000 футов", "8 000 футов", "15 000 футов"],
                    correct: 1
                },
                {
                    scenario: "Однодвигательное воздушное судно планирует выполнить ночной коммерческий полет.",
                    question: "Согласно Приложению 6, разрешены ли коммерческие пассажирские перевозки на однодвигательных самолетах?",
                    options: ["Да, при соблюдении определенных условий безопасности", "Нет, это запрещено", "Только для грузовых рейсов", "Только если у пилота более 5000 часов"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "يقوم مستغل جوي بإعداد دليل العمليات لمساراته الجديدة.",
                    question: "ما هي الوثيقة التي يجب أن تصدرها الدولة للسماح للمستغل بإجراء عمليات النقل الجوي التجاري؟",
                    options: ["رخصة طيران", "شهادة المستغل الجوي (AOC)", "تصريح مسار", "شهادة صلاحية الطيران"],
                    correct: 1
                },
                {
                    scenario: "تقوم طائرة برحلة تجارية لمسافة طويلة.",
                    question: "من هو المسؤول النهائي عن سلامة الطائرة ومن على متنها خلال وقت الطيران؟",
                    options: ["الطيار القائد", "مرحل الرحلات الجوية", "مراقبة الحركة الجوية", "الشركة المشغلة"],
                    correct: 0
                },
                {
                    scenario: "يتم إعداد بيان التحميل والاتزان.",
                    question: "ما هي الوثيقة التي يجب أن تحملها الطائرة إلزامياً لبيان أنها صالحة للطيران؟",
                    options: ["شهادة صلاحية الطيران", "رخصة لاسلكي الطائرة", "خطة الطيران", "دليل العمليات"],
                    correct: 0
                },
                {
                    scenario: "حدث انخفاض في ضغط المقصورة على ارتفاع عالٍ.",
                    question: "اعتباراً من أي ارتفاع ضغط يصبح استخدام الأكسجين التكميلي إلزامياً لجميع أفراد طاقم الطيران؟",
                    options: ["10,000 قدم", "13,000 قدم", "8,000 قدم", "15,000 قدم"],
                    correct: 1
                },
                {
                    scenario: "ترغب طائرة ذات محرك واحد في إجراء رحلة تجارية ليلية.",
                    question: "وفقاً للملحق رقم 6، هل يمكن للطائرات ذات المحرك الواحد إجراء عمليات نقل ركاب تجارية؟",
                    options: ["نعم، تحت شروط سلامة محددة", "لا، هذا محظور", "فقط في رحلات الشحن", "فقط إذا كان لدى الطيار أكثر من 5000 ساعة"],
                    correct: 0
                }
            ]
        }
    },
    {
        id: 7,
        title: {
            es: "Marcas de Nacionalidad y Matrícula",
            en: "Aircraft Nationality and Registration Marks",
            fr: "Marques de nationalité et d'immatriculation des aéronefs",
            zh: "航空器国籍和登记标志",
            ru: "Национальные и регистрационные знаки воздушных судов",
            ar: "علامات جنسية الطائرات وتسجيلها"
        },
        icon: "🆔",
        description: {
            es: "Normas sobre las marcas que identifican el país de origen y la aeronave.",
            en: "Standards for marks identifying the country of origin and the aircraft.",
            fr: "Normes relatives aux marques identifiant le pays d'origine et l'aéronef.",
            zh: "有关标识原产国和航空器的标志的标准。",
            ru: "Стандарты обозначений, идентифицирующих страну происхождения и воздушное судно.",
            ar: "معايير العلامات التي تحدد بلد المنشأ والطائرة."
        },
        questions: {
            es: [
                {
                    scenario: "Se está matriculando una nueva aeronave en un Estado.",
                    question: "¿Qué compone la marca de identificación de una aeronave según el Anexo 7?",
                    options: ["Solo el nombre del dueño", "Marca de nacionalidad seguida de la marca de matrícula", "Solo un número de serie", "La bandera del país únicamente"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave tiene sus marcas pintadas en las alas.",
                    question: "¿En qué parte de las alas deben colocarse las marcas de nacionalidad y matrícula?",
                    options: ["En la superficie inferior de la estructura de las alas", "En la superficie superior", "En los bordes de ataque", "En los bordes de salida"],
                    correct: 0
                },
                {
                    scenario: "Un Estado asigna una marca de nacionalidad a una aeronave.",
                    question: "¿De dónde debe obtener el Estado la marca de nacionalidad que utiliza?",
                    options: ["De la serie de símbolos de nacionalidad de la UIT", "De una lista propia del Estado", "De la OACI directamente", "De la ONU"],
                    correct: 0
                },
                {
                    scenario: "Se está determinando el tamaño de las marcas en el fuselaje.",
                    question: "¿Cuál es la altura mínima requerida para las marcas en el fuselaje (entre el ala y la cola)?",
                    options: ["30 cm", "50 cm", "20 cm", "10 cm"],
                    correct: 0
                },
                {
                    scenario: "Una aeronave cambia su registro a otro país.",
                    question: "¿Qué debe hacerse con las marcas de nacionalidad anteriores antes de aplicar las nuevas?",
                    options: ["Deben eliminarse completamente", "Pueden tacharse con una línea", "Se pueden pintar encima sin limpiar", "Deben conservarse junto a las nuevas"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "A new aircraft is being registered in a State.",
                    question: "What makes up the identification mark of an aircraft according to Annex 7?",
                    options: ["Owner's name only", "Nationality mark followed by the registration mark", "Serial number only", "The country's flag only"],
                    correct: 1
                },
                {
                    scenario: "An aircraft has its marks painted on the wings.",
                    question: "Where on the wings should the nationality and registration marks be placed?",
                    options: ["On the lower surface of the wing structure", "On the upper surface", "On the leading edges", "On the trailing edges"],
                    correct: 0
                },
                {
                    scenario: "A State assigns a nationality mark to an aircraft.",
                    question: "Where must the State obtain the nationality mark it uses?",
                    options: ["From the ITU series of nationality symbols", "From the State's own list", "Directly from ICAO", "From the UN"],
                    correct: 0
                },
                {
                    scenario: "The size of the marks on the fuselage is being determined.",
                    question: "What is the minimum height required for marks on the fuselage (between the wing and tail)?",
                    options: ["30 cm", "50 cm", "20 cm", "10 cm"],
                    correct: 0
                },
                {
                    scenario: "An aircraft changes its registration to another country.",
                    question: "What should be done with the previous nationality marks before applying new ones?",
                    options: ["They must be completely removed", "They can be crossed out with a line", "They can be painted over without cleaning", "They must be kept alongside the new ones"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "Un nouvel aéronef est immatriculé dans un État.",
                    question: "De quoi se compose la marque d'identification d'un aéronef selon l'Annexe 7 ?",
                    options: ["Seulement le nom du propriétaire", "La marque de nationalité suivie de la marque d'immatriculation", "Seulement un numéro de série", "Le drapeau du pays uniquement"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef a ses marques peintes sur les ailes.",
                    question: "À quel endroit des ailes les marques de nationalité et d'immatriculation doivent-elles être placées ?",
                    options: ["Sur la surface inférieure de la structure des ailes", "Sur la surface supérieure", "Sur les bords d'attaque", "Sur les bords de fuite"],
                    correct: 0
                },
                {
                    scenario: "Un État assigne une marque de nationalité à un aéronef.",
                    question: "Où l'État doit-il obtenir la marque de nationalité qu'il utilise ?",
                    options: ["De la série de symboles de nationalité de l'UIT", "D'une liste propre à l'État", "Directement de l'OACI", "De l'ONU"],
                    correct: 0
                },
                {
                    scenario: "On détermine la taille des marques sur le fuselage.",
                    question: "Quelle est la hauteur minimale requise pour les marques sur le fuselage (entre l'aile et la queue) ?",
                    options: ["30 cm", "50 cm", "20 cm", "10 cm"],
                    correct: 0
                },
                {
                    scenario: "Un aéronef change son immatriculation pour un autre pays.",
                    question: "Que doit-on faire des anciennes marques de nationalité avant d'appliquer les nouvelles ?",
                    options: ["Elles doivent être complètement enlevées", "Elles peuvent être barrées d'un trait", "On peut peindre par-dessus sans nettoyer", "Elles doivent être conservées à côté des nouvelles"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "一架新飞机正在某国登记。",
                    question: "根据附件7，航空器的识别标志由什么组成？",
                    options: ["仅限机主姓名", "国籍标志后随登记标志", "仅限序列号", "仅限国旗"],
                    correct: 1
                },
                {
                    scenario: "一架飞机的标志涂在机翼上。",
                    question: "国籍和登记标志应放置在机翼的什么位置？",
                    options: ["机翼结构的下表面", "上表面", "前缘", "后缘"],
                    correct: 0
                },
                {
                    scenario: "国家为航空器指定国籍标志。",
                    question: "国家必须从哪里获得其使用的国籍标志？",
                    options: ["国际电信联盟 (ITU) 的国籍符号系列", "国家自己的名单", "直接从国际民航组织 (ICAO)", "从联合国"],
                    correct: 0
                },
                {
                    scenario: "正在确定机身标志的大小。",
                    question: "机身标志（机翼与尾翼之间）所需的最小高度是多少？",
                    options: ["30 厘米", "50 厘米", "20 厘米", "10 厘米"],
                    correct: 0
                },
                {
                    scenario: "一架飞机更改了其在另一个国家的登记。",
                    question: "在涂抹新标志之前，应如何处理之前的国籍标志？",
                    options: ["必须完全清除", "可以用线划掉", "可以在不清理的情况下直接涂在上面", "必须与新标志并列保留"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "В Государстве регистрируется новое воздушное судно.",
                    question: "Из чего состоит опознавательный знак воздушного судна согласно Приложению 7?",
                    options: ["Только имя владельца", "Знак национальности, за которым следует регистрационный знак", "Только серийный номер", "Только флаг страны"],
                    correct: 1
                },
                {
                    scenario: "На крыльях воздушного судна нанесены знаки.",
                    question: "В какой части крыльев должны располагаться знаки национальности и регистрационные знаки?",
                    options: ["На нижней поверхности конструкции крыла", "На верхней поверхности", "На передних кромках", "На задних кромках"],
                    correct: 0
                },
                {
                    scenario: "Государство присваивает воздушному судну знак национальности.",
                    question: "Откуда Государство должно получить используемый им знак национальности?",
                    options: ["Из серии символов национальности МСЭ (ITU)", "Из собственного списка Государства", "Непосредственно от ИКАО", "От ООН"],
                    correct: 0
                },
                {
                    scenario: "Определяется размер знаков на фюзеляже.",
                    question: "Какова минимально требуемая высота знаков на фюзеляже (между крылом и хвостом)?",
                    options: ["30 см", "50 см", "20 см", "10 см"],
                    correct: 0
                },
                {
                    scenario: "Воздушное судно меняет регистрацию на другую страну.",
                    question: "Что следует сделать с прежними знаками национальности перед нанесением новых?",
                    options: ["Они должны быть полностью удалены", "Их можно перечеркнуть линией", "Их можно закрасить без очистки", "Их следует сохранить вместе с новыми"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "يتم تسجيل طائرة جديدة في دولة ما.",
                    question: "ما الذي يشكل علامة تحديد الطائرة وفقاً للملحق 7؟",
                    options: ["اسم المالك فقط", "علامة الجنسية تليها علامة التسجيل", "الرقم التسلسلي فقط", "علم الدولة فقط"],
                    correct: 1
                },
                {
                    scenario: "طائرة لديها علاماتها مرسومة على الأجنحة.",
                    question: "في أي جزء من الأجنحة يجب وضع علامات الجنسية والتسجيل؟",
                    options: ["على السطح السفلي لهيكل الأجنحة", "على السطح العلوي", "على الحواف الأمامية", "على الحواف الخلفية"],
                    correct: 0
                },
                {
                    scenario: "تخصص دولة علامة جنسية لطائرة.",
                    question: "من أين يجب أن تحصل الدولة على علامة الجنسية التي تستخدمها؟",
                    options: ["من سلسلة رموز الجنسية الخاصة بالاتحاد الدولي للاتصالات (ITU)", "من قائمة خاصة بالدولة", "من الإيكاو مباشرة", "من الأمم المتحدة"],
                    correct: 0
                },
                {
                    scenario: "يتم تحديد حجم العلامات على جسم الطائرة.",
                    question: "ما هو الحد الأدنى للارتفاع المطلوب للعلامات على جسم الطائرة (بين الجناح والذيل)؟",
                    options: ["30 سم", "50 سم", "20 سم", "10 سم"],
                    correct: 0
                },
                {
                    scenario: "تغير طائرة تسجيلها إلى بلد آخر.",
                    question: "ماذا يجب فعله بعلامات الجنسية السابقة قبل وضع العلامات الجديدة؟",
                    options: ["يجب إزالتها بالكامل", "يمكن شطبها بخط", "يمكن الطلاء فوقها دون تنظيف", "يجب الاحتفاظ بها بجانب الجديدة"],
                    correct: 0
                }
            ]
        }
    },
    {
        id: 8,
        title: {
            es: "Aeronavegabilidad",
            en: "Airworthiness of Aircraft",
            fr: "Certificabilité des aéronefs",
            zh: "航空器适航性",
            ru: "Летная годность воздушных судов",
            ar: "صلاحية الطائرات للطيران"
        },
        icon: "🔧",
        description: {
            es: "Certificación e inspección periódica de las aeronaves para asegurar su operación segura.",
            en: "Regular certification and inspection of aircraft to ensure safe operation.",
            fr: "Certification et inspection régulières des aéronefs pour assurer une exploitation sûre.",
            zh: "航空器定期认证和检查以确保安全运行。",
            ru: "Регулярная сертификации и инспекция воздушных судов для обеспечения их безопасной эксплуатации.",
            ar: "الاعتماد الدوري للطائرات وتفتيشها لضمان تشغيلها الآمن."
        },
        questions: {
            es: [
                {
                    scenario: "Una aeronave acaba de salir de la fábrica y se prepara para su entrega.",
                    question: "¿Qué documento garantiza que la aeronave ha sido construida según un diseño aprobado y es segura para volar?",
                    options: ["Manual de vuelo", "Certificado de Aeronavegabilidad", "Plan de mantenimiento", "Seguro de vuelo"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave ha sido sometida a una reparación mayor en su estructura.",
                    question: "¿Quién debe certificar que la aeronave sigue siendo aeronavegable después de la reparación?",
                    options: ["Una persona o entidad autorizada por el Estado de matrícula", "El piloto que realizó el último vuelo", "El fabricante de la aeronave únicamente", "El propietario de la aeronave"],
                    correct: 0
                },
                {
                    scenario: "Se está revisando el programa de mantenimiento de una flota.",
                    question: "¿Cuál es el objetivo principal del mantenimiento continuo según el Anexo 8?",
                    options: ["Asegurar que la aeronave siga cumpliendo los estándares de su certificado de tipo", "Reducir los costos operativos", "Aumentar la velocidad de crucero", "Mejorar la estética de la cabina"],
                    correct: 0
                },
                {
                    scenario: "Un Estado recibe una nueva aeronave importada.",
                    question: "¿Qué debe hacer el Estado de matrícula si encuentra que el diseño no cumple con sus estándares de seguridad?",
                    options: ["Puede denegar la emisión del Certificado de Aeronavegabilidad", "Debe aceptar el certificado del país de origen obligatoriamente", "Debe pedir permiso a la OACI para rechazarla", "Solo puede pedir una rebaja en el precio"],
                    correct: 0
                },
                {
                    scenario: "Una aeronave está en vuelo y experimenta un fallo estructural menor.",
                    question: "¿Cuál es el requisito de diseño para que una aeronave sea certificada como aeronavegable respecto a fallos estructurales?",
                    options: ["Debe ser capaz de completar el vuelo de forma segura a pesar del fallo", "Deбежать landed inmediatamente en el campo más cercano", "No debe tener ningún fallo posible", "Debe tener un paracaídas balístico"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "An aircraft has just left the factory and is being prepared for delivery.",
                    question: "What document guarantees that the aircraft has been built according to an approved design and is safe to fly?",
                    options: ["Flight manual", "Certificate of Airworthiness", "Maintenance plan", "Flight insurance"],
                    correct: 1
                },
                {
                    scenario: "An aircraft has undergone a major repair to its structure.",
                    question: "Who must certify that the aircraft remains airworthy after the repair?",
                    options: ["A person or entity authorized by the State of Registry", "The pilot who performed the last flight", "The aircraft manufacturer only", "The owner of the aircraft"],
                    correct: 0
                },
                {
                    scenario: "A fleet's maintenance program is being reviewed.",
                    question: "What is the primary objective of continuing airworthiness according to Annex 8?",
                    options: ["Ensure the aircraft continues to meet the standards of its type certificate", "Reduce operating costs", "Increase cruise speed", "Improve cabin aesthetics"],
                    correct: 0
                },
                {
                    scenario: "A State receives a new imported aircraft.",
                    question: "What must the State of Registry do if it finds that the design does not meet its safety standards?",
                    options: ["It may deny the issuance of the Certificate of Airworthiness", "It must accept the certificate from the country of origin", "It must ask ICAO for permission to reject it", "It can only ask for a price reduction"],
                    correct: 0
                },
                {
                    scenario: "An aircraft is in flight and experiences a minor structural failure.",
                    question: "What is the design requirement for an aircraft to be certified as airworthy regarding structural failures?",
                    options: ["It must be capable of completing the flight safely despite the failure", "It must land immediately in the nearest field", "It must not have any possible failure", "It must have a ballistic parachute"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "Un aéronef vient de quitter l'usine et est en cours de préparation pour la livraison.",
                    question: "Quel document garantit que l'aéronef a été construit selon une conception approuvée et peut voler en toute sécurité ?",
                    options: ["Manuel de vol", "Certificat de navigabilité", "Plan de maintenance", "Assurance de vol"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef a subi une réparation majeure de sa structure.",
                    question: "Qui doit certifier que l'aéronef demeure apte au vol après la réparation ?",
                    options: ["Une personne ou un organisme autorisé par l'État d'immatriculation", "Le pilote qui a effectué le dernier vol", "Le constructeur de l'aéronef uniquement", "Le propriétaire de l'aéronef"],
                    correct: 0
                },
                {
                    scenario: "Le programme de maintenance d'une flotte est en cours de révision.",
                    question: "Quel est l'objectif principal du maintien de la navigabilité selon l'Annexe 8 ?",
                    options: ["Garantir que l'aéronef continue de répondre aux normes de son certificat de type", "Réduire les coûts d'exploitation", "Augmenter la vitesse de croisière", "Améliorer l'esthétique de la cabine"],
                    correct: 0
                },
                {
                    scenario: "Un État reçoit un nouvel aéronef importé.",
                    question: "Que doit faire l'État d'immatriculation s'il constate que la conception ne répond pas à ses normes de sécurité ?",
                    options: ["Il peut refuser la délivrance du certificat de navigabilité", "Il doit obligatoirement accepter le certificat du pays d'origine", "Il doit demander l'autorisation à l'OACI pour le rejeter", "Il peut seulement demander une baisse de prix"],
                    correct: 0
                },
                {
                    scenario: "Un aéronef est en vol et subit une défaillance structurelle mineure.",
                    question: "Quelle est l'exigence de conception pour qu'un aéronef soit certifié apte au vol concernant les défaillances structurelles ?",
                    options: ["Il doit être capable de terminer le vol en toute sécurité malgré la défaillance", "Il doit atterrir immédiatement dans le champ le plus proche", "Il ne doit avoir aucune défaillance possible", "Il doit avoir un parachute balistique"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "一架航空器刚刚出厂，正在准备交付。",
                    question: "哪种文件保证该航空器是按核准的设计制造的，并且可以安全飞行？",
                    options: ["飞行手册", "适航证", "维修计划", "飞行保险"],
                    correct: 1
                },
                {
                    scenario: "一架航空器的结构经过了重大修理。",
                    question: "修理后谁必须证明该航空器仍具有适航性？",
                    options: ["经登记国授权的人员或机构", "执行上次飞行的飞行员", "仅限航空器制造商", "航空器机主"],
                    correct: 0
                },
                {
                    scenario: "正在审查机队的维修计划。",
                    question: "根据附件8，持续适航的主要目标是什么？",
                    options: ["确保航空器继续符合其型号合格证的标准", "降低运行成本", "提高巡航速度", "改善客舱外观"],
                    correct: 0
                },
                {
                    scenario: "一个国家收到一架新进口的航空器。",
                    question: "如果登记国发现设计不符合其安全标准，该国必须怎么做？",
                    options: ["可以拒绝颁发适航证", "必须强制接受原产国的证书", "必须征得国际民航组织 (ICAO) 的同意才能拒绝", "只能要求降价"],
                    correct: 0
                },
                {
                    scenario: "一架航空器在飞行中发生了轻微的结构故障。",
                    question: "适航认证对航空器结构故障的设计要求是什么？",
                    options: ["必须能够在发生故障的情况下安全完成飞行", "必须立即在最近的场地降落", "不得有任何可能的故障", "必须配备弹射降落伞"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "Воздушное судно только что покинуло завод и готовится к передаче.",
                    question: "Какой документ гарантирует, что воздушное судно было построено в соответствии с утвержденным проектом и безопасно для полетов?",
                    options: ["Руководство по летной эксплуатации", "Сертификат летной годности", "План технического обслуживания", "Страхование полета"],
                    correct: 1
                },
                {
                    scenario: "Воздушное судно подверглось капитальному ремонту конструкции.",
                    question: "Кто должен подтвердить, что воздушное судно остается годным к полетам после ремонта?",
                    options: ["Лицо или организация, уполномоченные Государством регистрации", "Пилот, выполнивший последний полет", "Только производитель воздушного судна", "Владелец воздушного судна"],
                    correct: 0
                },
                {
                    scenario: "Просматривается программа технического обслуживания парка ВС.",
                    question: "Какова основная цель поддержания летной годности согласно Приложению 8?",
                    options: ["Обеспечение того, чтобы воздушное судно продолжало соответствовать стандартам своего сертификата типа", "Снижение эксплуатационных расходов", "Увеличение крейсерской скорости", "Улучшение эстетики салона"],
                    correct: 0
                },
                {
                    scenario: "Государство получает новое импортированное воздушное судно.",
                    question: "Что должно сделать Государство регистрации, если обнаружит, что конструкция не соответствует его стандартам безопасности?",
                    options: ["Оно может отказать в выдаче Сертификата летной годности", "Оно обязано принять сертификат страны происхождения", "Оно должно запросить разрешение ИКАО на отказ", "Оно может только просить о снижении цены"],
                    correct: 0
                },
                {
                    scenario: "Воздушное судно находится в полете и испытывает незначительный отказ конструкции.",
                    question: "Каково требование к конструкции для сертификации воздушного судна как годного к полетам в отношении отказов конструкции?",
                    options: ["Оно должно быть способно безопасно завершить полет, несмотря на отказ", "Оно должно немедленно приземлиться на ближайшем поле", "У него не должно быть никаких возможных отказов", "Оно должно иметь баллистический парашют"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "طائرة غادرت المصنع لتوه ويجري إعدادها للتسليم.",
                    question: "ما هي الوثيقة التي تضمن أن الطائرة قد بنيت وفقاً لتصميم معتمد وأنها آمنة للطيران؟",
                    options: ["دليل الطيران", "شهادة صلاحية الطيران", "خطة الصيانة", "تأمين الطيران"],
                    correct: 1
                },
                {
                    scenario: "خضعت طائرة لإصلاح كبير في هيكلها.",
                    question: "من يجب أن يشهد بأن الطائرة لا تزال صالحة للطيران بعد الإصلاح؟",
                    options: ["شخص أو جهة مخولة من قبل دولة التسجيل", "الطيار الذي أجرى آخر رحلة", "الشركة المصنعة للطائرة فقط", "مالك الطائرة"],
                    correct: 0
                },
                {
                    scenario: "يتم مراجعة برنامج الصيانة لأسطول طائرات.",
                    question: "ما هو الهدف الرئيسي لصلاحية الطيران المستمرة وفقاً للملحق 8؟",
                    options: ["ضمان استمرار الطائرة في تلبية معايير شهادة الطراز الخاصة بها", "تقليل تكاليف التشغيل", "زيادة سرعة التحليق", "تحسين جماليات المقصورة"],
                    correct: 0
                },
                {
                    scenario: "تتلقى دولة طائرة جديدة مستوردة.",
                    question: "ماذا يجب أن تفعل دولة التسجيل إذا وجدت أن التصميم لا يلبي معايير السلامة الخاصة بها؟",
                    options: ["يمكنها رفض إصدار شهادة صلاحية الطيران", "يجب عليها قبول شهادة بلد المنشأ إلزامياً", "يجب عليها طلب إذن من الإيكاو لرفضها", "يمكنها فقط طلب تخفيض في السعر"],
                    correct: 0
                },
                {
                    scenario: "طائرة في رحلة وتواجه عطلاً هيكلياً بسيطاً.",
                    question: "ما هو متطلب التصميم لاعتماد الطائرة كصالحة للطيران فيما يتعلق بالأعطال الهيكلية؟",
                    options: ["يجب أن تكون قادرة على إكمال الرحلة بأمان رغم العطل", "يجب أن تهبط فوراً في أقرب حقل", "يجب ألا يكون بها أي عطل ممكن", "يجب أن تحتوي على مظلة باليستية"],
                    correct: 0
                }
            ]
        }
    },
    {
        id: 9,
        title: {
            es: "Facilitación",
            en: "Facilitation",
            fr: "Simplification des formalités",
            zh: "便利化",
            ru: "Упрощение формальностей",
            ar: "التسهيلات"
        },
        icon: "🛂",
        description: {
            es: "Simplificación de las formalidades de entrada y salida de aeronaves y pasajeros.",
            en: "Simplification of formalities for the entry and exit of aircraft and passengers.",
            fr: "Simplification des formalités d'entrée et de sortie des aéronefs et des passagers.",
            zh: "简化航空器和旅客的出入境手续。",
            ru: "Упрощение формальностей при прибытии и убытии воздушных судов и пассажиров.",
            ar: "تبسيط إجراءات دخول وخروج الطائرات والركاب."
        },
        questions: {
            es: [
                {
                    scenario: "Un pasajero llega a un país extranjero y se dirige al control de inmigración.",
                    question: "¿Cuál es el objetivo principal del Anexo 9 respecto al flujo de pasajeros?",
                    options: ["Hacer los trámites lo más lentos posible por seguridad", "Acelerar el despacho de pasajeros, tripulación y carga, minimizando demoras", "Cobrar impuestos de entrada", "Revisar todas las maletas manualmente"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave internacional aterriza en un aeródromo que no es su destino final por razones técnicas.",
                    question: "Según el Anexo 9, ¿qué trato deben recibir los pasajeros en tránsito si no van a salir del área de tránsito directo?",
                    options: ["Deben ser sometidos a control de inmigración completo", "No se les debe exigir visado ni otros controles de entrada", "Deben pagar una tasa aeroportuaria especial", "Deben ser custodiados por la policía"],
                    correct: 1
                },
                {
                    scenario: "Se está diseñando el flujo de pasajeros en una nueva terminal.",
                    question: "¿Cuál es el tiempo máximo recomendado por la OACI para el despacho de pasajeros que llegan, desde que bajan del avión hasta que salen de la aduana?",
                    options: ["45 minutos", "90 minutos", "30 minutos", "120 minutos"],
                    correct: 0
                },
                {
                    scenario: "Un pasajero es declarado 'inadmisible' por las autoridades de inmigración.",
                    question: "¿Quién es responsable de transportar al pasajero inadmisible de regreso a su punto de origen?",
                    options: ["El Estado que lo rechazó", "El explotador de la aeronave que lo trajo", "El propio pasajero con sus medios únicamente", "La ONU"],
                    correct: 1
                },
                {
                    scenario: "Se requiere información sobre la carga que llega en un vuelo internacional.",
                    question: "¿Cuál es el documento estándar recomendado para manifestar la carga ante las autoridades aduaneras?",
                    options: ["Manifiesto de carga", "Factura comercial", "Certificado de origen", "Lista de empaque"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "A passenger arrives in a foreign country and goes to immigration control.",
                    question: "What is the main objective of Annex 9 regarding the flow of passengers?",
                    options: ["Make formalities as slow as possible for security", "Speed up the clearance of passengers, crew, and cargo, minimizing delays", "Collect entry taxes", "Check all bags manually"],
                    correct: 1
                },
                {
                    scenario: "An international aircraft lands at an aerodrome that is not its final destination for technical reasons.",
                    question: "According to Annex 9, what treatment should transit passengers receive if they are not leaving the direct transit area?",
                    options: ["They must undergo full immigration control", "They should not be required to have a visa or other entry controls", "They must pay a special airport tax", "They must be guarded by the police"],
                    correct: 1
                },
                {
                    scenario: "The flow of passengers is being designed in a new terminal.",
                    question: "What is the maximum time recommended by ICAO for the clearance of arriving passengers, from deplaning to customs exit?",
                    options: ["45 minutes", "90 minutes", "30 minutes", "120 minutes"],
                    correct: 0
                },
                {
                    scenario: "A passenger is declared 'inadmissible' by immigration authorities.",
                    question: "Who is responsible for transporting the inadmissible passenger back to their point of origin?",
                    options: ["The State that rejected them", "The aircraft operator that brought them", "The passenger themselves with their own means only", "The UN"],
                    correct: 1
                },
                {
                    scenario: "Information is required about cargo arriving on an international flight.",
                    question: "What is the standard document recommended for manifesting cargo to customs authorities?",
                    options: ["Cargo manifest", "Commercial invoice", "Certificate of origin", "Packing list"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "Un passager arrive dans un pays étranger et se dirige vers le contrôle d'immigration.",
                    question: "Quel est l'objectif principal de l'Annexe 9 concernant le flux des passagers ?",
                    options: ["Rendre les formalités aussi lentes que possible pour la sécurité", "Accélérer l'acheminement des passagers, des équipages et du fret, en minimisant les retards", "Percevoir des taxes d'entrée", "Vérifier tous les bagages manuellement"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef international atterrit pour des raisons techniques sur un aérodrome qui n'est pas sa destination finale.",
                    question: "Selon l'Annexe 9, quel traitement les passagers en transit doivent-ils recevoir s'ils ne quittent pas la zone de transit direct ?",
                    options: ["Ils doivent être soumis à un contrôle d'immigration complet", "On ne doit pas leur exiger de visa ni d'autres contrôles d'entrée", "Ils doivent payer une taxe aéroportuaire spéciale", "Ils doivent être gardés par la police"],
                    correct: 1
                },
                {
                    scenario: "On conçoit le flux des passagers dans une nouvelle aérogare.",
                    question: "Quel est le délai maximum recommandé par l'OACI pour l'accomplissement des formalités des passagers à l'arrivée, du débarquement à la sortie de la douane ?",
                    options: ["45 minutes", "90 minutes", "30 minutes", "120 minutes"],
                    correct: 0
                },
                {
                    scenario: "Un passager est déclaré 'inadmissible' par les autorités d'immigration.",
                    question: "Qui est responsable du transport du passager inadmissible vers son point d'origine ?",
                    options: ["L'État qui l'a refusé", "L'exploitant de l'aéronef qui l'a amené", "Le passager lui-même par ses propres moyens uniquement", "L'ONU"],
                    correct: 1
                },
                {
                    scenario: "Des informations sont requises sur le fret arrivant par un vol international.",
                    question: "Quel est le document type recommandé pour déclarer le fret aux autorités douanières ?",
                    options: ["Manifeste de fret", "Facture commerciale", "Certificat d'origine", "Liste de colisage"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "一名旅客抵达外国并前往入境检查站。",
                    question: "根据附件9，关于旅客流量的主要目标是什么？",
                    options: ["出于安全考虑使手续尽可能缓慢", "加速旅客、机组人员和货物的通关，最大限度地减少延误", "收取入境税", "手动检查所有行李"],
                    correct: 1
                },
                {
                    scenario: "一架国际航班因技术原因降落在非目的地机场。",
                    question: "根据附件9，如果不离开直接过境区，过境旅客应获得何种待遇？",
                    options: ["必须接受完整的入境检查", "不应要求其持有签证或其他入境控制", "必须缴纳特殊的机场税", "必须由警察看守"],
                    correct: 1
                },
                {
                    scenario: "新航站楼正在设计旅客流程。",
                    question: "国际民航组织建议的抵达旅客通关（从下飞机到出海关）的最长时间是多少？",
                    options: ["45 分钟", "90 分钟", "30 分钟", "120 分钟"],
                    correct: 0
                },
                {
                    scenario: "一名旅客被移民当局宣布为“不准入境者”。",
                    question: "谁负责将不准入境的旅客运回其原出发地？",
                    options: ["拒绝其入境的国家", "运载其抵达的航空营运人", "仅由旅客本人自行负责", "联合国"],
                    correct: 1
                },
                {
                    scenario: "需要有关国际航班抵达货物的资料。",
                    question: "向海关当局申报货物的推荐标准文件是什么？",
                    options: ["货物舱单", "商业发票", "原产地证书", "装箱单"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "Пассажир прибывает в иностранное государство и направляется к иммиграционному контролю.",
                    question: "Какова основная цель Приложения 9 в отношении потока пассажиров?",
                    options: ["Сделать формальности как можно более медленными для обеспечения безопасности", "Ускорить оформление пассажиров, экипажа и грузов, сводя к минимуму задержки", "Собирать въездные налоги", "Проверять все сумки вручную"],
                    correct: 1
                },
                {
                    scenario: "Международное воздушное судно совершает посадку на аэродроме, не являющемся пунктом назначения, по техническим причинам.",
                    question: "Согласно Приложению 9, какой режим должен применяться к транзитным пассажирам, если они не покидают зону прямого транзита?",
                    options: ["Они должны пройти полный иммиграционный контроль", "От них не следует требовать виз или других видов контроля на въезде", "Они должны оплатить специальный аэропортовый сбор", "Они должны находиться под охраной полиции"],
                    correct: 1
                },
                {
                    scenario: "Проектируется поток пассажиров в новом терминале.",
                    question: "Какое максимальное время рекомендуется ИКАО для оформления прибывающих пассажиров (от момента выхода из самолета до выхода из таможни)?",
                    options: ["45 минут", "90 минут", "30 минут", "120 минут"],
                    correct: 0
                },
                {
                    scenario: "Государственные иммиграционные органы объявили пассажира «недопущенным к въезду».",
                    question: "Кто несет ответственность за транспортировку недопущенного пассажира обратно в пункт его отправления?",
                    options: ["Государство, которое отказало во въезде", "Эксплуатант воздушного судна, доставивший его", "Только сам пассажир за свой счет", "ООН"],
                    correct: 1
                },
                {
                    scenario: "Требуется информация о грузе, прибывающем международным рейсом.",
                    question: "Какой стандартный документ рекомендуется для заявления груза таможенным органам?",
                    options: ["Грузовая ведомость (манифест)", "Коммерческий счет-фактура", "Сертификат происхождения", "Упаковочный лист"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "يصل مسافر إلى دولة أجنبية ويتوجه إلى نقطة مراقبة الهجرة.",
                    question: "ما هو الهدف الرئيسي للملحق 9 فيما يتعلق بتدفق المسافرين؟",
                    options: ["جعل الإجراءات بطيئة قدر الإمكان للأمن", "تسريع تخليص الركاب وطاقم الطيران والشحن، وتقليل التأخير", "جمع ضرائب الدخول", "فحص جميع الحقائب يدوياً"],
                    correct: 1
                },
                {
                    scenario: "طائرة دولية تهبط في مطار ليس وجهتها النهائية لأسباب فنية.",
                    question: "وفقاً للملحق 9، ما هي المعاملة التي يجب أن يتلقاها ركاب الترانزيت إذا لم يغادروا منطقة الترانزيت المباشر؟",
                    options: ["يجب إخضاعهم لرقابة هجرة كاملة", "لا ينبغي مطالبتهم بتأشيرة ENTRY أو أي ضوابط دخول أخرى", "يجب عليهم دفع رسوم مطار خاصة", "يجب أن يخضعوا لحراسة الشرطة"],
                    correct: 1
                },
                {
                    scenario: "يتم تصميم تدفق المسافرين في مبنى ركاب جديد.",
                    question: "ما هو الوقت الأقصى الذي توصي به الإيكاو لتخليص الركاب القادمين، من مغادرة الطائرة حتى الخروج من الجمارك؟",
                    options: ["45 دقيقة", "90 دقيقة", "30 دقيقة", "120 دقيقة"],
                    correct: 0
                },
                {
                    scenario: "تم إعلان مسافر بأنه 'غير مقبول دخوله' من قبل سلطات الهجرة.",
                    question: "من المسؤول عن نقل المسافر غير المقبول دخوله مرة أخرى إلى نقطة انطلاقه؟",
                    options: ["الدولة التي رفضته", "مستغل الطائرة الذي أحضره", "المسافر نفسه بوسائله الخاصة فقط", "الأمم المتحدة"],
                    correct: 1
                },
                {
                    scenario: "مطلوب معلومات عن الشحنة القادمة في رحلة دولية.",
                    question: "ما هي الوثيقة القياسية الموصى بها لبيان الشحنة أمام سلطات الجمارك؟",
                    options: ["بيان الشحنة (المانيفست)", "فاتورة تجارية", "شهادة منشأ", "قائمة التعبئة"],
                    correct: 0
                }
            ]
        }
    },
    {
        id: 10,
        title: {
            es: "Telecomunicaciones Aeronáuticas",
            en: "Aeronautical Telecommunications",
            fr: "Télécommunications aéronautiques",
            zh: "航空电信",
            ru: "Авиационная электросвязь",
            ar: "الاتصالات الطيران"
        },
        icon: "📡",
        description: {
            es: "Normas sobre equipos de radio, navegación y frecuencias.",
            en: "Standards for radio equipment, navigation aids, and frequencies.",
            fr: "Normes relatives aux équipements radio, aux aides à la navigation et aux fréquences.",
            zh: "有关无线电设备、导航设施和频率的标准。",
            ru: "Стандарты радиооборудования, навигационных средств и частот.",
            ar: "معايير معدات الراديو والمساعدات الملاحية والترددات."
        },
        questions: {
            es: [
                {
                    scenario: "Un técnico está calibrando el sistema de aterrizaje por instrumentos (ILS).",
                    question: "¿En qué volumen del Anexo 10 se encuentran las normas sobre radioayudas para la navegación?",
                    options: ["Volumen IV", "Volumen I", "Volumen V", "Volumen II"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave está volando en una zona con cobertura de radar.",
                    question: "¿Cuál es el código estándar que debe ponerse en el transpondedor (Modo A/C) en caso de una falla total de comunicaciones de radio?",
                    options: ["7500", "7600", "7700", "2000"],
                    correct: 1
                },
                {
                    scenario: "Se está realizando una transmisión de prueba en una frecuencia de radio aeronáutica.",
                    question: "¿Cuál es la duración máxima permitida para una transmisión de prueba si no se ha coordinado previamente?",
                    options: ["10 segundos", "30 segundos", "1 minuto", "5 segundos"],
                    correct: 0
                },
                {
                    scenario: "Se requiere estandarizar los sistemas de navegación por satélite (GNSS).",
                    question: "¿En qué volumen del Anexo 10 se encuentran las especificaciones sobre el Sistema de Navegación por Satélite Global?",
                    options: ["Volumen I", "Volumen III", "Volumen IV", "Volumen V"],
                    correct: 0
                },
                {
                    scenario: "Una estación aeronáutica desea llamar a otra estación específica.",
                    question: "¿Qué debe decir la estación que llama si quiere que la otra estación repita todo el mensaje?",
                    options: ["Say again", "Repeat last", "Speak again", "What did you say"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "A technician is calibrating the instrument landing system (ILS).",
                    question: "In which volume of Annex 10 are the standards for radio navigation aids found?",
                    options: ["Volume IV", "Volume I", "Volume V", "Volume II"],
                    correct: 1
                },
                {
                    scenario: "An aircraft is flying in an area with radar coverage.",
                    question: "What is the standard code to be set on the transponder (Mode A/C) in case of a total radio communications failure?",
                    options: ["7500", "7600", "7700", "2000"],
                    correct: 1
                },
                {
                    scenario: "A test transmission is being made on an aeronautical radio frequency.",
                    question: "What is the maximum duration allowed for a test transmission if it has not been previously coordinated?",
                    options: ["10 seconds", "30 seconds", "1 minute", "5 seconds"],
                    correct: 0
                },
                {
                    scenario: "There is a need to standardize satellite navigation systems (GNSS).",
                    question: "In which volume of Annex 10 are the specifications for the Global Navigation Satellite System found?",
                    options: ["Volume I", "Volume III", "Volume IV", "Volume V"],
                    correct: 0
                },
                {
                    scenario: "An aeronautical station wishes to call another specific station.",
                    question: "What should the calling station say if it wants the other station to repeat the entire message?",
                    options: ["Say again", "Repeat last", "Speak again", "What did you say"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "Un technicien étalonne le système d'atterrissage aux instruments (ILS).",
                    question: "Dans quel volume de l'Annexe 10 se trouvent les normes relatives aux aides radio à la navigation ?",
                    options: ["Volume IV", "Volume I", "Volume V", "Volume II"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef vole dans une zone couverte par le radar.",
                    question: "Quel est le code standard à afficher sur le transpondeur (Mode A/C) en cas de panne totale des communications radio ?",
                    options: ["7500", "7600", "7700", "2000"],
                    correct: 1
                },
                {
                    scenario: "Une émission d'essai est effectuée sur une fréquence radio aéronautique.",
                    question: "Quelle est la durée maximale autorisée pour une émission d'essai si elle n'a pas été coordonnée au préalable ?",
                    options: ["10 secondes", "30 secondes", "1 minute", "5 secondes"],
                    correct: 0
                },
                {
                    scenario: "Il est nécessaire de normaliser les systèmes de navigation par satellite (GNSS).",
                    question: "Dans quel volume de l'Annexe 10 se trouvent les spécifications relatives au système mondial de navigation par satellite ?",
                    options: ["Volume I", "Volume III", "Volume IV", "Volume V"],
                    correct: 0
                },
                {
                    scenario: "Une station aéronautique souhaite appeler une autre station spécifique.",
                    question: "Que doit dire la station appelante si elle veut que l'autre station répète l'intégralité du message ?",
                    options: ["Say again", "Repeat last", "Speak again", "What did you say"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "一名技术人员正在校准仪表着陆系统 (ILS)。",
                    question: "附件10的哪一卷包含无线电导航设施的标准？",
                    options: ["第四卷", "第一卷", "第五卷", "第二卷"],
                    correct: 1
                },
                {
                    scenario: "一架航空器正在雷达覆盖区域飞行。",
                    question: "在无线电通信完全失效的情况下，应在应答机（A/C模式）上设置什么标准代码？",
                    options: ["7500", "7600", "7700", "2000"],
                    correct: 1
                },
                {
                    scenario: "正在航空无线电频率上进行试机发射。",
                    question: "如果事先未经过协调，试机发射允许的最长时间是多少？",
                    options: ["10 秒", "30 秒", "1 分钟", "5 秒"],
                    correct: 0
                },
                {
                    scenario: "需要对卫星导航系统 (GNSS) 进行标准化。",
                    question: "附件10的哪一卷包含全球卫星导航系统的规范？",
                    options: ["第一卷", "第三卷", "第四卷", "第五卷"],
                    correct: 0
                },
                {
                    scenario: "一个航空台希望呼叫另一个特定台。",
                    question: "如果呼叫台希望对方重复整个信息，应该说什么？",
                    options: ["Say again (请重复)", "Repeat last (重复最后一段)", "Speak again (再说一遍)", "What did you say (你说了什么)"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "Техник калибрует систему посадки по приборам (ILS).",
                    question: "В каком томе Приложения 10 находятся стандарты на радионавигационные средства?",
                    options: ["Том IV", "Том I", "Том V", "Том II"],
                    correct: 1
                },
                {
                    scenario: "Воздушное судно летит в зоне действия радара.",
                    question: "Какой стандартный код следует установить на ответчике (режим A/C) в случае полного отказа радиосвязи?",
                    options: ["7500", "7600", "7700", "2000"],
                    correct: 1
                },
                {
                    scenario: "Производится контрольная передача на авиационной радиочастоте.",
                    question: "Какова максимально допустимая продолжительность контрольной передачи, если она не была согласована заранее?",
                    options: ["10 секунд", "30 секунд", "1 минута", "5 секунд"],
                    correct: 0
                },
                {
                    scenario: "Требуется стандартизировать глобальные навигационные спутниковые системы (ГНСС/GNSS).",
                    question: "В каком томе Приложения 10 содержатся спецификации Глобальной навигационной спутниковой системы?",
                    options: ["Том I", "Том III", "Том IV", "Том V"],
                    correct: 0
                },
                {
                    scenario: "Авиационная станция хочет вызвать другую конкретную станцию.",
                    question: "Что должна сказать вызывающая станция, если она хочет, чтобы другая станция повторила все сообщение полностью?",
                    options: ["Say again", "Repeat last", "Speak again", "What did you say"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "يقوم فني بمعايرة نظام الهبوط بالأجهزة (ILS).",
                    question: "في أي مجلد من المجلدات الخاصة بالملحق 10 توجد معايير المساعدات الراديوية للملاحة؟",
                    options: ["المجلد الرابع", "المجلد الأول", "المجلد الخامس", "المجلد الثاني"],
                    correct: 1
                },
                {
                    scenario: "طائرة تطير في منطقة تغطية رادارية.",
                    question: "ما هو الرمز القياسي الذي يجب وضعه على جهاز الاستجابة (Transponder) في حالة الفشل التام لاتصالات الراديو؟",
                    options: ["7500", "7600", "7700", "2000"],
                    correct: 1
                },
                {
                    scenario: "يتم إجراء إرسال تجريبي على تردد راديو طيران.",
                    question: "ما هي المدة القصوى المسموح بها للإرسال التجريبي إذا لم يتم التنسيق مسبقاً؟",
                    options: ["10 ثوانٍ", "30 ثانية", "دقيقة واحدة", "5 ثوانٍ"],
                    correct: 0
                },
                {
                    scenario: "هناك حاجة لتوحيد أنظمة الملاحة عبر الأقمار الصناعية (GNSS).",
                    question: "في أي مجلد من الملحق 10 توجد المواصفات المتعلقة بالنظام العالمي للملاحة عبر الأقمار الصناعية؟",
                    options: ["المجلد الأول", "المجلد الثالث", "المجلد الرابع", "المجلد الخامس"],
                    correct: 0
                },
                {
                    scenario: "ترغب محطة طيران في مناداة محطة أخرى محددة.",
                    question: "ماذا يجب أن تقول المحطة المنادية إذا أرادت من المحطة الأخرى تكرار الرسالة بأكملها؟",
                    options: ["Say again", "Repeat last", "Speak again", "What did you say"],
                    correct: 0
                }
            ]
        }
    },
    {
        id: 11,
        title: {
            es: "Servicios de Tránsito Aéreo",
            en: "Air Traffic Services",
            fr: "Services de la circulation aérienne",
            zh: "空中交通服务",
            ru: "Обслуживание воздушного движения",
            ar: "خدمات الحركة الجوية"
        },
        icon: "🗼",
        description: {
            es: "Establecimiento y operación de los servicios de control de tránsito aéreo.",
            en: "Establishment and operation of air traffic control services.",
            fr: "Établissement et exploitation des services de la circulation aérienne.",
            zh: "空中交通管制服务的建立和运行。",
            ru: "Организация и обеспечение обслуживания воздушного движения.",
            ar: "إنشاء وتشغيل خدمات مراقبة الحركة الجوية."
        },
        questions: {
            es: [
                {
                    scenario: "Se está definiendo el espacio aéreo alrededor de un aeropuerto con mucho tráfico.",
                    question: "¿Cuál es el objetivo primordial de los servicios de tránsito aéreo según el Anexo 11?",
                    options: ["Prevenir colisiones entre aeronaves y acelerar el movimiento del tránsito", "Cobrar tarifas de aterrizaje", "Vender combustible a los aviones", "Organizar eventos aéreos"],
                    correct: 0
                },
                {
                    scenario: "Una aeronave está volando en un espacio aéreo controlado y desea cambiar su nivel de vuelo.",
                    question: "¿A quién debe solicitar permiso antes de realizar el cambio de nivel de vuelo?",
                    options: ["A la oficina de despacho", "Al control de tránsito aéreo (ATC)", "Al servicio de información de vuelo (FIS)", "No necesita permiso si no hay otros aviones"],
                    correct: 1
                },
                {
                    scenario: "Se está estableciendo un Servicio de Información de Vuelo (FIS).",
                    question: "¿Cuál es el propósito del Servicio de Información de Vuelo según el Anexo 11?",
                    options: ["Separar las aeronaves mediante instrucciones obligatorias", "Facilitar avisos e información útiles para la realización segura y eficaz de los vuelos", "Controlar el movimiento de vehículos en la plataforma", "Asignar slots de despegue"],
                    correct: 1
                },
                {
                    scenario: "Se ha declarado una 'Fase de Emergencia' para una aeronave.",
                    question: "¿Cómo se llama la fase de emergencia en la que existe una duda razonable sobre la seguridad de una aeronave y de sus ocupantes?",
                    options: ["Fase de Incertidumbre (INCERFA)", "Fase de Alerta (ALERFA)", "Fase de Peligro (DETRESFA)", "Fase de Socorro"],
                    correct: 0
                },
                {
                    scenario: "Una aeronave está volando en una Región de Información de Vuelo (FIR).",
                    question: "¿Qué entidad es responsable de proporcionar servicios de tránsito aéreo dentro de una FIR específica?",
                    options: ["Un Centro de Control de Área (ACC) o una oficina de información de vuelo", "La torre de control del aeropuerto más cercano únicamente", "La OACI directamente", "La aerolínea principal de la región"],
                    correct: 0
                }
            ],
            en: [
                {
                    scenario: "Airspace is being defined around a busy airport.",
                    question: "What is the primary objective of air traffic services according to Annex 11?",
                    options: ["Prevent collisions between aircraft and expedite the flow of traffic", "Collect landing fees", "Sell fuel to aircraft", "Organize air events"],
                    correct: 0
                },
                {
                    scenario: "An aircraft is flying in controlled airspace and wishes to change its flight level.",
                    question: "Who must permission be requested from before making the flight level change?",
                    options: ["The dispatch office", "Air Traffic Control (ATC)", "Flight Information Service (FIS)", "No permission is needed if there are no other aircraft"],
                    correct: 1
                },
                {
                    scenario: "A Flight Information Service (FIS) is being established.",
                    question: "What is the purpose of the Flight Information Service according to Annex 11?",
                    options: ["Separate aircraft through mandatory instructions", "Provide advice and information useful for the safe and efficient conduct of flights", "Control the movement of vehicles on the apron", "Assign takeoff slots"],
                    correct: 1
                },
                {
                    scenario: "An 'Emergency Phase' has been declared for an aircraft.",
                    question: "What is the name of the emergency phase where there is reasonable doubt about the safety of an aircraft and its occupants?",
                    options: ["Uncertainty Phase (INCERFA)", "Alert Phase (ALERFA)", "Distress Phase (DETRESFA)", "Rescue Phase"],
                    correct: 0
                },
                {
                    scenario: "An aircraft is flying in a Flight Information Region (FIR).",
                    question: "Which entity is responsible for providing air traffic services within a specific FIR?",
                    options: ["An Area Control Center (ACC) or a flight information office", "The closest airport control tower only", "ICAO directly", "The main airline of the region"],
                    correct: 0
                }
            ],
            fr: [
                {
                    scenario: "On définit l'espace aérien autour d'un aéroport à fort trafic.",
                    question: "Quel est l'objectif primordial des services de la circulation aérienne selon l'Annexe 11 ?",
                    options: ["Prévenir les abordages entre aéronefs et accélérer le mouvement du trafic", "Percevoir des redevances d'atterrissage", "Vendre du carburant aux avions", "Organiser des manifestations aériennes"],
                    correct: 0
                },
                {
                    scenario: "Un aéronef vole dans un espace aérien contrôlé et souhaite changer son niveau de vol.",
                    question: "À qui doit-il demander l'autorisation avant d'effectuer le changement de niveau de vol ?",
                    options: ["Au bureau de piste", "Au contrôle de la circulation aérienne (ATC)", "Au service d'information de vol (FIS)", "Il n'a pas besoin d'autorisation s'il n'y a pas d'autres avions"],
                    correct: 1
                },
                {
                    scenario: "On établit un service d'information de vol (FIS).",
                    question: "Quel est l'objet du service d'information de vol selon l'Annexe 11 ?",
                    options: ["Assurer l'espacement entre les aéronefs par des instructions obligatoires", "Donner des avis et des renseignements utiles à l'exécution sûre et efficace des vols", "Contrôler le mouvement des véhicules sur l'aire de trafic", "Assigner des créneaux de décollage"],
                    correct: 1
                },
                {
                    scenario: "Une 'phase d'urgence' a été déclarée pour un aéronef.",
                    question: "Comment appelle-t-on la phase d'urgence où il existe un doute raisonnable quant à la sécurité d'un aéronef et de ses occupants ?",
                    options: ["Phase d'incertitude (INCERFA)", "Phase d'alerte (ALERFA)", "Phase de détresse (DETRESFA)", "Phase de secours"],
                    correct: 0
                },
                {
                    scenario: "Un aéronef vole dans une région d'information de vol (FIR).",
                    question: "Quelle entité est responsable de la prestation des services de la circulation aérienne au sein d'une FIR spécifique ?",
                    options: ["Un centre de contrôle régional (ACC) ou un bureau d'information de vol", "La tour de contrôle de l'aéroport le plus proche uniquement", "L'OACI directement", "La principale compagnie aérienne de la région"],
                    correct: 0
                }
            ],
            zh: [
                {
                    scenario: "正在为交通繁忙的机场划定周围的空域。",
                    question: "根据附件11，空中交通服务的主要目标是什么？",
                    options: ["防止航空器之间碰撞并加速空中交通流量", "收取着陆费", "向飞机出售燃油", "组织航空活动"],
                    correct: 0
                },
                {
                    scenario: "一架航空器正在管制空域飞行并希望改变其飞行高度层。",
                    question: "在改变飞行高度层之前必须向谁申请许可？",
                    options: ["签派室", "空中交通管制 (ATC)", "飞行情报服务 (FIS)", "如果没有其他飞机则不需要许可"],
                    correct: 1
                },
                {
                    scenario: "正在建立飞行情报服务 (FIS)。",
                    question: "根据附件11，飞行情报服务的目的是什么？",
                    options: ["通过强制性指令使航空器保持间隔", "提供对安全和有效率地进行飞行有用的建议和情报", "管制机坪上的车辆移动", "分配起飞时段"],
                    correct: 1
                },
                {
                    scenario: "一架航空器已宣布进入“紧急阶段”。",
                    question: "对航空器及其人员的安全存在合理怀疑的紧急阶段称为什么？",
                    options: ["不明阶段 (INCERFA)", "告警阶段 (ALERFA)", "遇险阶段 (DETRESFA)", "营救阶段"],
                    correct: 0
                },
                {
                    scenario: "一架航空器正在飞行情报区 (FIR) 内飞行。",
                    question: "哪个实体负责在特定 FIR 内提供空中交通服务？",
                    options: ["区域管制中心 (ACC) 或飞行情报室", "仅限最近的机场管制塔台", "由国际民航组织直接负责", "该地区的主要航空公司"],
                    correct: 0
                }
            ],
            ru: [
                {
                    scenario: "Определяется воздушное пространство вокруг загруженного аэропорта.",
                    question: "Какова основная цель обслуживания воздушного движения согласно Приложению 11?",
                    options: ["Предотвращение столкновений между воздушными судами и ускорение потока движения", "Сбор сборов за посадку", "Продажа топлива воздушным судам", "Организация авиационных мероприятий"],
                    correct: 0
                },
                {
                    scenario: "Воздушное судно летит в контролируемом воздушном пространстве и желает изменить свой эшелон полета.",
                    question: "У кого необходимо запросить разрешение перед изменением эшелона полета?",
                    options: ["В диспетчерской службе", "У органа управления воздушным движением (УВД/ATC)", "У службы полетно-информационного обслуживания (FIS)", "Разрешение не требуется, если нет других самолетов"],
                    correct: 1
                },
                {
                    scenario: "Организуется полетно-информационное обслуживание (FIS).",
                    question: "Какова цель полетно-информационного обслуживания согласно Приложению 11?",
                    options: ["Обеспечение эшелонирования воздушных судов с помощью обязательных указаний", "Предоставление консультаций и информации, полезных для безопасного и эффективного производства полетов", "Контроль движения транспортных средств на перроне", "Назначение слотов для взлета"],
                    correct: 1
                },
                {
                    scenario: "Для воздушного судна объявлена «аварийная стадия».",
                    question: "Как называется стадия чрезвычайной ситуации, когда существуют обоснованные сомнения в отношении безопасности воздушного судна и находящихся на его борту лиц?",
                    options: ["Стадия неопределенности (INCERFA)", "Стадия тревоги (ALERFA)", "Стадия бедствия (DETRESFA)", "Стадия спасания"],
                    correct: 0
                },
                {
                    scenario: "Воздушное судно летит в районе полетной информации (РПИ/FIR).",
                    question: "Какой орган несет ответственность за обеспечение обслуживания воздушного движения в пределах конкретного РПИ (FIR)?",
                    options: ["Районный диспетчерский центр (ACC) или орган полетно-информационного обслуживания", "Только диспетчерский пункт ближайшего аэропорта", "Непосредственно ИКАО", "Основная авиакомпания региона"],
                    correct: 0
                }
            ],
            ar: [
                {
                    scenario: "يتم تحديد المجال الجوي حول مطار مزدحم.",
                    question: "ما هو الهدف الأساسي لخدمات الحركة الجوية وفقاً للملحق 11؟",
                    options: ["منع التصادم بين الطائرات وتسريع تدفق الحركة الجوية", "جمع رسوم الهبوط", "بيع الوقود للطائرات", "تنظيم الفعاليات الجوية"],
                    correct: 0
                },
                {
                    scenario: "طائرة تطير في مجال جوي خاضع للمراقبة وترغب في تغيير مستوى طيرانها.",
                    question: "ممن يجب طلب الإذن قبل القيام بتغيير مستوى الطيران؟",
                    options: ["من مكتب الترحيل", "من مراقبة الحركة الجوية (ATC)", "من خدمة معلومات الطيران (FIS)", "لا داعي للإذن إذا لم تكن هناك طائرات أخرى"],
                    correct: 1
                },
                {
                    scenario: "يتم إنشاء خدمة معلومات الطيران (FIS).",
                    question: "ما هو الغرض من خدمة معلومات الطيران وفقاً للملحق 11؟",
                    options: ["الفصل بين الطائرات من خلال تعليمات إلزامية", "تقديم المشورة والمعلومات المفيدة لإجراء الرحلات الجوية بشكل آمن وفعال", "مراقبة حركة المركبات في ساحة المطار", "تخصيص فتحات زمنية للإقلاع"],
                    correct: 1
                },
                {
                    scenario: "تم إعلان 'مرحلة طوارئ' لطائرة.",
                    question: "ما اسم مرحلة الطوارئ التي يوجد فيها شك معقول بشأن سلامة الطائرة ومن على متنها؟",
                    options: ["مرحلة الشك (INCERFA)", "مرحلة التنبيه (ALERFA)", "مرحلة الضيق (DETRESFA)", "مرحلة الإغاثة"],
                    correct: 0
                },
                {
                    scenario: "طائرة تطير في إقليم معلومات طيران (FIR).",
                    question: "ما هي الجهة المسؤولة عن تقديم خدمات الحركة الجوية داخل إقليم معلومات طيران محدد؟",
                    options: ["مركز مراقبة المنطقة (ACC) أو مكتب معلومات الطيران", "برج مراقبة أقرب مطار فقط", "الإيكاو مباشرة", "شركة الطيران الرئيسية في المنطقة"],
                    correct: 0
                }
            ]
        }
    },
    {
        id: 12,
        title: {
            es: "Búsqueda y Salvamento",
            en: "Search and Rescue",
            fr: "Recherches et sauvetage",
            zh: "搜寻与援救",
            ru: "Поиск и спасание",
            ar: "البحث والإنقاذ"
        },
        icon: "🚁",
        description: {
            es: "Organización y prestación de servicios de búsqueda y salvamento.",
            en: "Organization and provision of search and rescue services.",
            fr: "Organisation et prestation des services de recherches et de sauvetage.",
            zh: "搜寻与援救服务的组织和提供。",
            ru: "Организация и обеспечение поисково-спасательного обслуживания.",
            ar: "تنظيم وتقديم خدمات البحث والإنقاذ."
        },
        questions: {
            es: [
                {
                    scenario: "Una aeronave se declara en emergencia y se pierde el contacto radial.",
                    question: "¿Cuál es la fase de emergencia que indica una incertidumbre sobre la seguridad de una aeronave?",
                    options: ["Fase de Incertidumbre (INCERFA)", "Fase de Alerta (ALERFA)", "Fase de Peligro (DETRESFA)", "Fase de Rescate"],
                    correct: 0
                },
                {
                    scenario: "Una aeronave ha desaparecido y se requiere coordinar la búsqueda entre varios Estados.",
                    question: "¿Cómo se llama la entidad dedicada a coordinar las operaciones de búsqueda y salvamento dentro de una región determinada?",
                    options: ["Centro de Control de Área (ACC)", "Centro de Coordinación de Salvamento (RCC)", "Oficina de Notificación de Servicios de Tránsito Aéreo", "Estación de Radio Aeronáutica"],
                    correct: 1
                },
                {
                    scenario: "Se está organizando un servicio de búsqueda y salvamento en una zona marítima.",
                    question: "¿Qué debe hacer un Estado contratante respecto a los servicios de búsqueda y salvamento en las zonas de alta mar?",
                    options: ["No tiene ninguna obligación", "Debe establecerlos por acuerdos regionales de navegación aérea", "Debe cobrar a las aeronaves por el servicio", "Debe prohibir el vuelo sobre esas zonas"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave de un Estado necesita entrar en el territorio de otro Estado para participar en una operación SAR.",
                    question: "Según el Anexo 12, ¿qué deben hacer los Estados respecto a la entrada de brigadas de salvamento de otros Estados?",
                    options: ["Deben prohibir la entrada por soberanía", "Deben permitir la entrada inmediata, sujeto al control que ejerzan ellos mismos", "Deben exigir una visa diplomática previa", "Deben cobrar una tasa de entrada"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave en peligro ha aterrizado en una zona remota.",
                    question: "¿Cuál es el código de señales visuales de tierra a aire que significa 'Necesitamos ayuda'?",
                    options: ["X", "V", "Y", "N"],
                    correct: 1
                }
            ],
            en: [
                {
                    scenario: "An aircraft declares an emergency and radio contact is lost.",
                    question: "Which emergency phase indicates uncertainty about the safety of an aircraft?",
                    options: ["Uncertainty Phase (INCERFA)", "Alert Phase (ALERFA)", "Distress Phase (DETRESFA)", "Rescue Phase"],
                    correct: 0
                },
                {
                    scenario: "An aircraft has disappeared and search coordination is required between several States.",
                    question: "What is the name of the entity dedicated to coordinating search and rescue operations within a given region?",
                    options: ["Area Control Center (ACC)", "Rescue Coordination Center (RCC)", "Air Traffic Services Reporting Office", "Aeronautical Radio Station"],
                    correct: 1
                },
                {
                    scenario: "A search and rescue service is being organized in a maritime area.",
                    question: "What should a Contracting State do regarding search and rescue services in high seas areas?",
                    options: ["It has no obligation", "It must establish them through regional air navigation agreements", "It must charge aircraft for the service", "It must prohibit flight over those areas"],
                    correct: 1
                },
                {
                    scenario: "An aircraft from one State needs to enter the territory of another State to participate in a SAR operation.",
                    question: "According to Annex 12, what should States do regarding the entry of rescue units from other States?",
                    options: ["They must prohibit entry for sovereignty reasons", "They must allow immediate entry, subject to such control as they themselves exercise", "They must require a prior diplomatic visa", "They must charge an entry fee"],
                    correct: 1
                },
                {
                    scenario: "An aircraft in distress has landed in a remote area.",
                    question: "What is the ground-to-air visual signal code that means 'Require assistance'?",
                    options: ["X", "V", "Y", "N"],
                    correct: 1
                }
            ],
            fr: [
                {
                    scenario: "Un aéronef se déclare en détresse et le contact radio est perdu.",
                    question: "Quelle est la phase d'urgence qui indique une incertitude quant à la sécurité d'un aéronef ?",
                    options: ["Phase d'incertitude (INCERFA)", "Phase d'alerte (ALERFA)", "Phase de détresse (DETRESFA)", "Phase de sauvetage"],
                    correct: 0
                },
                {
                    scenario: "Un aéronef a disparu et il est nécessaire de coordonner les recherches entre plusieurs États.",
                    question: "Comment s'appelle l'organisme chargé de coordonner les opérations de recherches et de sauvetage dans une région donnée ?",
                    options: ["Centre de contrôle régional (ACC)", "Centre de coordination de sauvetage (RCC)", "Bureau de notification des services de la circulation aérienne", "Station radio aéronautique"],
                    correct: 1
                },
                {
                    scenario: "On organise un service de recherches et de sauvetage dans une zone maritime.",
                    question: "Que doit faire un État contractant concernant les services de recherches et de sauvetage dans les zones de haute mer ?",
                    options: ["Il n'a aucune obligation", "Il doit les établir par voie d'accords régionaux de navigation aérienne", "Il doit faire payer les aéronefs pour le service", "Il doit interdire le survol de ces zones"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef d'un État doit pénétrer sur le territoire d'un autre État pour participer à une opération SAR.",
                    question: "Selon l'Annexe 12, que doivent faire les États concernant l'entrée des unités de sauvetage d'autres États ?",
                    options: ["Ils doivent interdire l'entrée pour des raisons de souveraineté", "Ils doivent autoriser l'entrée immédiate, sous réserve du contrôle qu'ils exercent eux-mêmes", "Ils doivent exiger un visa diplomatique préalable", "Ils doivent percevoir une taxe d'entrée"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef en détresse a atterri dans une zone reculée.",
                    question: "Quel est le code de signaux visuels de terre à air qui signifie 'Demande d'assistance' ?",
                    options: ["X", "V", "Y", "N"],
                    correct: 1
                }
            ],
            zh: [
                {
                    scenario: "一架航空器宣布进入紧急状态，无线电联络中断。",
                    question: "显示对航空器安全存在不确定感的紧急阶段是哪一个？",
                    options: ["不明阶段 (INCERFA)", "告警阶段 (ALERFA)", "遇险阶段 (DETRESFA)", "营救阶段"],
                    correct: 0
                },
                {
                    scenario: "一架航空器失踪，需要在几个国家之间协调搜寻工作。",
                    question: "专门负责在给定区域内协调搜寻与援救行动的单位称为什么？",
                    options: ["区域管制中心 (ACC)", "搜寻援救协调中心 (RCC)", "空中交通服务报告室", "航空无线电台"],
                    correct: 1
                },
                {
                    scenario: "正在某海域组织搜寻与援救服务。",
                    question: "缔约国对于公海地区的搜寻与援救服务应如何处理？",
                    options: ["没有任何义务", "必须通过地区航行协议予以建立", "必须向航空器收取服务费", "必须禁止飞越这些地区"],
                    correct: 1
                },
                {
                    scenario: "一个国家的航空器需要进入另一个国家的领土参加搜寻与援救 (SAR) 行动。",
                    question: "根据附件12，各国对于其他国家搜寻援救部队的进入应如何处理？",
                    options: ["出于主权原因必须禁止进入", "必须准许其立即进入，但须服从该国自己行使的管制", "必须要求事先办理外交签证", "必须收取入境费"],
                    correct: 1
                },
                {
                    scenario: "一架遇险航空器降落在偏远地区。",
                    question: "地对着陆视觉信号代码中，表示“需要援助”的是哪一个？",
                    options: ["X", "V", "Y", "N"],
                    correct: 1
                }
            ],
            ru: [
                {
                    scenario: "Воздушное судно объявляет аварийную ситуацию, и радиосвязь теряется.",
                    question: "Какая фаза аварийной ситуации указывает на неопределенность в отношении безопасности воздушного судна?",
                    options: ["Фаза неопределенности (INCERFA)", "Фаза тревоги (ALERFA)", "Фаза бедствия (DETRESFA)", "Фаза спасения"],
                    correct: 0
                },
                {
                    scenario: "Воздушное судно исчезло, и требуется координация поиска между несколькими государствами.",
                    question: "Как называется орган, предназначенный для координации поисково-спасательных операций в пределах данного района?",
                    options: ["Районный диспетчерский центр (ACC)", "Координационный центр поиска и спасания (RCC)", "Пункт сбора донесений об обслуживании воздушного движения", "Авиационная радиостанция"],
                    correct: 1
                },
                {
                    scenario: "Организуется поисково-спасательная служба в морском районе.",
                    question: "Что должно предпринять Договаривающееся государство в отношении поисково-спасательного обеспечения в районах открытого моря?",
                    options: ["Оно не несет никаких обязательств", "Оно должно устанавливать их на основе региональных аэронавигационных соглашений", "Оно должно взимать плату с воздушных судов за обслуживание", "Оно должно запретить полеты над этими районами"],
                    correct: 1
                },
                {
                    scenario: "Воздушному судну одного государства необходимо войти на территорию другого государства для участия в поисково-спасательной операции (SAR).",
                    question: "Согласно Приложению 12, что должны делать государства в отношении допуска спасательных команд других государств?",
                    options: ["Они должны запрещать въезд по соображениям суверенитета", "Они должны обеспечивать немедленный допуск при условии осуществления ими самими контроля", "Они должны требовать наличия предварительной дипломатической визы", "Они должны взимать плату за вход"],
                    correct: 1
                },
                {
                    scenario: "Терпящее бедствие воздушное судно совершило посадку в отдаленном районе.",
                    question: "Какой код визуальных сигналов «земля — воздух» означает «Требуется помощь»?",
                    options: ["X", "V", "Y", "N"],
                    correct: 1
                }
            ],
            ar: [
                {
                    scenario: "طائرة تعلن حالة طوارئ وفقد الاتصال اللاسلكي بها.",
                    question: "أي مرحلة من مراحل الطوارئ تشير إلى عدم اليقين بشأن سلامة الطائرة؟",
                    options: ["مرحلة الشك (INCERFA)", "مرحلة التنبيه (ALERFA)", "مرحلة الضيق (DETRESFA)", "مرحلة الإنقاذ"],
                    correct: 0
                },
                {
                    scenario: "اختفت طائرة ومطلوب تنسيق البحث بين عدة دول.",
                    question: "ما اسم الجهة المخصصة لتنسيق عمليات البحث والإنقاذ داخل إقليم معين؟",
                    options: ["مركز مراقبة المنطقة (ACC)", "مركز تنسيق الإنقاذ (RCC)", "مكتب الإبلاغ عن خدمات الحركة الجوية", "محطة راديو طيران"],
                    correct: 1
                },
                {
                    scenario: "يتم تنظيم خدمة بحث وإنقاذ في منطقة بحرية.",
                    question: "ماذا يجب على الدولة المتعاقدة فعله فيما يتعلق بخدمات البحث والإنقاذ في مناطق أعالي البحار؟",
                    options: ["ليس عليها أي التزام", "يجب عليها إنشاؤها بموجب اتفاقيات إقليمية للملاحة الجوية", "يجب عليها تحصيل رسوم من الطائرات مقابل الخدمة", "يجب عليها حظر الطيران فوق تلك المناطق"],
                    correct: 1
                },
                {
                    scenario: "طائرة تابعة لدولة تحتاج لدخول أراضي دولة أخرى للمشاركة في عملية بحث وإنقاذ (SAR).",
                    question: "وفقاً للملحق 12، ماذا يجب على الدول فعله تجاه دخول فرق الإنقاذ من دول أخرى؟",
                    options: ["يجب عليها حظر الدخول لأسباب تتعلق بالسيادة", "يجب عليها السماح بالدخول الفوري، مع مراعاة الرقابة التي تمارسها هي نفسها", "يجب عليها طلب تأشيرة دبلوماسية مسبقة", "يجب عليها تحصيل رسوم دخول"],
                    correct: 1
                },
                {
                    scenario: "طائرة في حالة ضيق هبطت في منطقة نائية.",
                    question: "ما هو رمز الإشارات المرئية من الأرض إلى الجو الذي يعني 'نحتاج إلى مساعدة'؟",
                    options: ["X", "V", "Y", "N"],
                    correct: 1
                }
            ]
        }
    },
    {
        id: 13,
        title: {
            es: "Investigación de Accidentes",
            en: "Aircraft Accident and Incident Investigation",
            fr: "Enquêtes sur les accidents et incidents d'aviation",
            zh: "航空器事故和事故征候调查",
            ru: "Расследование авиационных происшествий и инцидентов",
            ar: "التحقيق في حوادث الطائرات"
        },
        icon: "🔎",
        description: {
            es: "Normas sobre la notificación e investigación de accidentes de aviación.",
            en: "Standards for the notification and investigation of aviation accidents.",
            fr: "Normes relatives à la notification et aux enquêtes sur les accidents d'aviation.",
            zh: "航空事故通报和调查标准。",
            ru: "Стандарты уведомления и расследования авиационных происшествий.",
            ar: "معايير الإبلاغ عن حوادث الطيران والتحقيق فيها."
        },
        questions: {
            es: [
                {
                    scenario: "Ocurre un accidente de una aeronave de matrícula extranjera en territorio nacional.",
                    question: "¿Cuál es el objetivo primordial de la investigación de accidentes según el Anexo 13?",
                    options: ["Determinar la culpa o la responsabilidad", "La prevención de futuros accidentes e incidentes", "Aplicar multas a la aerolínea", "Suspender la licencia del piloto"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave de un Estado se accidenta en el territorio de otro Estado.",
                    question: "¿Qué Estado tiene la responsabilidad primordial de iniciar la investigación del accidente?",
                    options: ["El Estado de matrícula", "El Estado del suceso", "El Estado del explotador", "El Estado de diseño"],
                    correct: 1
                },
                {
                    scenario: "Se está llevando a cabo una investigación técnica de un accidente aéreo.",
                    question: "¿Cuál es el nombre del representante designado por un Estado para participar en una investigación realizada por otro Estado?",
                    options: ["Investigador encargado", "Representante acreditado", "Asesor técnico", "Observador oficial"],
                    correct: 1
                },
                {
                    scenario: "Se ha redactado el informe final de una investigación de accidente.",
                    question: "Según el Anexo 13, ¿cuánto tiempo tiene el Estado que realiza la investigación para enviar el Informe Final a los otros Estados interesados, idealmente?",
                    options: ["6 meses", "12 meses", "24 meses", "3 meses"],
                    correct: 1
                },
                {
                    scenario: "Durante una investigación se han obtenido grabaciones de las voces en el puesto de pilotaje (CVR).",
                    question: "¿Qué trato debe darse a las grabaciones de voz en el puesto de pilotaje según el Anexo 13?",
                    options: ["Deben publicarse inmediatamente en la prensa", "No deben ponerse a disposición de nadie para fines distintos de la investigación", "Deben entregarse a los familiares de las víctimas", "Deben venderse a productoras de documentales"],
                    correct: 1
                }
            ],
            en: [
                {
                    scenario: "An accident involving a foreign-registered aircraft occurs in national territory.",
                    question: "What is the primary objective of an accident investigation according to Annex 13?",
                    options: ["To determine fault or liability", "The prevention of future accidents and incidents", "Apply fines to the airline", "Suspend the pilot's license"],
                    correct: 1
                },
                {
                    scenario: "An aircraft of one State crashes in the territory of another State.",
                    question: "Which State has the primary responsibility to initiate the accident investigation?",
                    options: ["The State of Registry", "The State of Occurrence", "The State of the Operator", "The State of Design"],
                    correct: 1
                },
                {
                    scenario: "A technical investigation of an aircraft accident is being carried out.",
                    question: "What is the name of the representative designated by a State to participate in an investigation conducted by another State?",
                    options: ["Investigator-in-charge", "Accredited representative", "Technical adviser", "Official observer"],
                    correct: 1
                },
                {
                    scenario: "The final report of an accident investigation has been drafted.",
                    question: "According to Annex 13, how long does the State conducting the investigation have to send the Final Report to the other interested States, ideally?",
                    options: ["6 months", "12 months", "24 months", "3 months"],
                    correct: 1
                },
                {
                    scenario: "During an investigation, Cockpit Voice Recorder (CVR) recordings have been obtained.",
                    question: "What treatment should be given to cockpit voice recordings according to Annex 13?",
                    options: ["They must be published immediately in the press", "They must not be made available for purposes other than the investigation", "They should be given to the families of the victims", "They should be sold to documentary production companies"],
                    correct: 1
                }
            ],
            fr: [
                {
                    scenario: "Un accident impliquant un aéronef immatriculé à l'étranger se produit sur le territoire national.",
                    question: "Quel est l'objectif primordial de l'enquête sur les accidents selon l'Annexe 13 ?",
                    options: ["Déterminer les fautes ou les responsabilités", "La prévention de futurs accidents et incidents", "Infliger des amendes à la compagnie aérienne", "Suspendre la licence du pilote"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef d'un État s'accidente sur le territoire d'un autre État.",
                    question: "Quel État a la responsabilité première d'ouvrir l'enquête sur l'accident ?",
                    options: ["L'État d'immatriculation", "L'État du lieu de l'accident", "L'État de l'exploitant", "L'État de conception"],
                    correct: 1
                },
                {
                    scenario: "Une enquête technique sur un accident d'aviation est en cours.",
                    question: "Comment appelle-t-on le représentant désigné par un État pour participer à une enquête menée par un autre État ?",
                    options: ["Enquêteur désigné", "Représentant accrédité", "Conseiller technique", "Observateur officiel"],
                    correct: 1
                },
                {
                    scenario: "Le rapport final d'une enquête sur un accident a été rédigé.",
                    question: "Selon l'Annexe 13, de quel délai l'État menant l'enquête dispose-t-il, idéalement, pour envoyer le rapport final aux autres États intéressés ?",
                    options: ["6 mois", "12 mois", "24 mois", "3 mois"],
                    correct: 1
                },
                {
                    scenario: "Au cours d'une enquête, des enregistrements des voix dans le poste de pilotage (CVR) ont été obtenus.",
                    question: "Quel traitement doit être réservé aux enregistrements des voix dans le poste de pilotage selon l'Annexe 13 ?",
                    options: ["Ils doivent être publiés immédiatement dans la presse", "Ils ne doivent pas être divulgués à des fins autres que l'enquête", "Ils doivent être remis aux familles des victimes", "Ils doivent être vendus à des sociétés de production de documentaires"],
                    correct: 1
                }
            ],
            zh: [
                {
                    scenario: "一架外国注册的航空器在领土内发生事故。",
                    question: "根据附件13，事故调查的主要目标是什么？",
                    options: ["确定过错或责任", "预防未来的事故和事故征候", "对航空公司处以罚款", "吊销飞行员执照"],
                    correct: 1
                },
                {
                    scenario: "一个国家的航空器在另一个国家的领土内失事。",
                    question: "哪个国家负有发起事故调查的主要责任？",
                    options: ["登记国", "事发国", "营运人所在国", "设计国"],
                    correct: 1
                },
                {
                    scenario: "正在对一起航空事故进行技术调查。",
                    question: "一个国家指定的参加另一个国家进行的调查的代表称为什么？",
                    options: ["负责调查员", "指定代表", "技术顾问", "官方观察员"],
                    correct: 1
                },
                {
                    scenario: "一份事故调查的最后报告已经起草。",
                    question: "根据附件13，进行调查的国家理想情况下应在多长时间内将最后报告发送给其他利害关系国？",
                    options: ["6 个月", "12 个月", "24 个月", "3 个月"],
                    correct: 1
                },
                {
                    scenario: "在调查过程中获取了驾驶舱语音记录 (CVR)。",
                    question: "根据附件13，对驾驶舱语音记录应如何处理？",
                    options: ["必须立即在新闻媒体上公布", "不得将其用于调查以外的其他目的", "应交给受害者家属", "应出售给纪录片制作公司"],
                    correct: 1
                }
            ],
            ru: [
                {
                    scenario: "Происшествие с воздушным судном иностранной регистрации произошло на национальной территории.",
                    question: "Какова основная цель расследования происшествия согласно Приложению 13?",
                    options: ["Определение вины или ответственности", "Предотвращение будущих авиационных происшествий и инцидентов", "Применение штрафов к авиакомпании", "Приостановление лицензии пилота"],
                    correct: 1
                },
                {
                    scenario: "Воздушное судно одного государства потерпело крушение на территории другого государства.",
                    question: "Какое государство несет основную ответственность за начало расследования авиационного происшествия?",
                    options: ["Государство регистрации", "Государство места события", "Государство эксплуатанта", "Государство разработчика"],
                    correct: 1
                },
                {
                    scenario: "Проводится техническое расследование авиационного происшествия.",
                    question: "Как называется представитель, назначенный государством для участия в расследовании, проводимом другим государством?",
                    options: ["Назначенный следователь", "Уполномоченный представитель", "Технический советник", "Официальный наблюдатель"],
                    correct: 1
                },
                {
                    scenario: "Подготовлен окончательный отчет по результатам расследования авиационного происшествия.",
                    question: "Согласно Приложению 13, сколько времени (в идеале) есть у государства, проводящего расследование, чтобы направить Окончательный отчет другим заинтересованным государствам?",
                    options: ["6 месяцев", "12 месяцев", "24 месяца", "3 месяца"],
                    correct: 1
                },
                {
                    scenario: "В ходе расследования были получены записи бортового речевого самописца (CVR).",
                    question: "Как следует обращаться с записями переговоров в кабине экипажа согласно Приложению 13?",
                    options: ["Они должны быть немедленно опубликованы в прессе", "Они не должны предоставляться для целей, отличных от расследования", "Их следует передать родственникам погибших", "Их следует продать компаниям по производству документальных фильмов"],
                    correct: 1
                }
            ],
            ar: [
                {
                    scenario: "وقع حادث لطائرة مسجلة في الخارج على أرض وطنية.",
                    question: "ما هو الهدف الأساسي للتحقيق في الحوادث وفقاً للملحق 13؟",
                    options: ["تحديد الخطأ أو المسؤولية", "منع وقوع حوادث ووقائع مستقبلاً", "فرض غرامات على شركة الطيران", "تعليق رخصة الطيار"],
                    correct: 1
                },
                {
                    scenario: "طائرة تابعة لدولة ما تتعرض لحادث في إقليم دولة أخرى.",
                    question: "أي دولة تتحمل المسؤولية الأساسية لبدء التحقيق في الحادث؟",
                    options: ["دولة التسجيل", "دولة الوقوع", "دولة المستغل", "دولة التصميم"],
                    correct: 1
                },
                {
                    scenario: "يتم إجراء تحقيق فني في حادث طائرة.",
                    question: "ما هو اسم الممثل المعين من قبل دولة للمشاركة في تحقيق تجريه دولة أخرى؟",
                    options: ["المحقق المسؤول", "الممثل المعتمد", "المستشار الفني", "مراقب رسمي"],
                    correct: 1
                },
                {
                    scenario: "تمت صياغة التقرير النهائي للتحقيق في حادث ما.",
                    question: "وفقاً للملحق 13، ما هي المدة التي تمتلكها الدولة التي تجري التحقيق لإرسال التقرير النهائي إلى الدول الأخرى المعنية، في الحالة المثالية؟",
                    options: ["6 أشهر", "12 شهراً", "24 شهراً", "3 أشهر"],
                    correct: 1
                },
                {
                    scenario: "أثناء التحقيق، تم الحصول على تسجيلات للأصوات في مقصورة الطيار (CVR).",
                    question: "ما هو التعامل الذي يجب أن يتم مع تسجيلات الصوت في مقصورة الطيار وفقاً للملحق 13؟",
                    options: ["يجب نشرها فوراً في الصحافة", "يجب ألا تتاح لأي أغراض أخرى غير التحقيق", "يجب تسليمها لأهالي الضحايا", "يجب بيعها لشركات إنتاج الأفلام الوثائقية"],
                    correct: 1
                }
            ]
        }
    },
    {
        id: 14,
        title: {
            es: "Aeródromos",
            en: "Aerodromes",
            fr: "Aérodromes",
            zh: "机场",
            ru: "Аэродромы",
            ar: "المطارات"
        },
        icon: "🏗️",
        description: {
            es: "Especificaciones para el diseño y las operaciones de aeródromos.",
            en: "Specifications for the design and operations of aerodromes.",
            fr: "Spécifications relatives à la conception et à l'exploitation des aérodromes.",
            zh: "机场设计和运行规范。",
            ru: "Технические требования к проектированию и эксплуатации аэродромов.",
            ar: "مواصفات تصميم وتشغيل المطارات."
        },
        questions: {
            es: [
                {
                    scenario: "Se está diseñando una nueva pista de aterrizaje.",
                    question: "¿Qué color se utiliza para las luces de borde de pista en su parte final?",
                    options: ["Blanco", "Rojo", "Verde", "Azul"],
                    correct: 1
                },
                {
                    scenario: "Una aeronave se aproxima a la cabecera de la pista.",
                    question: "¿Cómo se llama el área rectangular definida en un aeródromo terrestre preparada para el aterrizaje y el despegue de las aeronaves?",
                    options: ["Área de maniobras", "Pista", "Plataforma", "Calle de rodaje"],
                    correct: 1
                },
                {
                    scenario: "Un aeropuerto está operando de noche.",
                    question: "¿De qué color deben ser las luces de las calles de rodaje (bordes)?",
                    options: ["Verde", "Azul", "Blanco", "Amarillo"],
                    correct: 1
                },
                {
                    scenario: "Se está definiendo el área de seguridad de un aeródromo.",
                    question: "¿Cómo se llama el área que rodea la pista y que está destinada a reducir el riesgo de daños a las aeronaves que se salgan de ella?",
                    options: ["Franja de pista", "Área de seguridad de extremo de pista (RESA)", "Zona de parada", "Zona libre de obstáculos"],
                    correct: 0
                },
                {
                    scenario: "Una aeronave está rodando hacia el puesto de estacionamiento.",
                    question: "¿Cuál es el nombre del área del aeródromo donde las aeronaves permanecen para embarcar pasajeros, cargar correo o carga, o para mantenimiento?",
                    options: ["Pista", "Calle de rodaje", "Plataforma", "Área de aterrizaje"],
                    correct: 2
                }
            ],
            en: [
                {
                    scenario: "A new runway is being designed.",
                    question: "What color is used for runway edge lights in its final part?",
                    options: ["White", "Red", "Green", "Blue"],
                    correct: 1
                },
                {
                    scenario: "An aircraft approaches the runway threshold.",
                    question: "What is the name of the defined rectangular area on a land aerodrome prepared for the landing and takeoff of aircraft?",
                    options: ["Maneuvering area", "Runway", "Apron", "Taxiway"],
                    correct: 1
                },
                {
                    scenario: "An airport is operating at night.",
                    question: "What color should the lights of the taxiways (edges) be?",
                    options: ["Green", "Blue", "White", "Yellow"],
                    correct: 1
                },
                {
                    scenario: "The safety area of an aerodrome is being defined.",
                    question: "What is the name of the area surrounding the runway aimed at reducing the risk of damage to aircraft that run off it?",
                    options: ["Runway strip", "Runway End Safety Area (RESA)", "Stopway", "Clearway"],
                    correct: 0
                },
                {
                    scenario: "An aircraft is taxiing to the parking stand.",
                    question: "What is the name of the area of the aerodrome where aircraft remain to embark passengers, load mail or cargo, or for maintenance?",
                    options: ["Runway", "Taxiway", "Apron", "Landing area"],
                    correct: 2
                }
            ],
            fr: [
                {
                    scenario: "On conçoit une nouvelle piste d'atterrissage.",
                    question: "Quelle couleur est utilisée pour les feux de bord de piste dans sa partie terminale ?",
                    options: ["Blanc", "Rouge", "Vert", "Bleu"],
                    correct: 1
                },
                {
                    scenario: "Un aéronef s'approche du seuil de piste.",
                    question: "Comment appelle-t-on l'aire rectangulaire définie sur un aérodrome terrestre, aménagée pour l'atterrissage et le décollage des aéronefs ?",
                    options: ["Aire de manœuvre", "Piste", "Aire de trafic", "Voie de circulation"],
                    correct: 1
                },
                {
                    scenario: "Un aéroport fonctionne de nuit.",
                    question: "De quelle couleur doivent être les feux de bordure des voies de circulation ?",
                    options: ["Vert", "Bleu", "Blanc", "Jaune"],
                    correct: 1
                },
                {
                    scenario: "On définit l'aire de sécurité d'un aérodrome.",
                    question: "Comment appelle-t-on l'aire entourant la piste et destinée à réduire les risques de dommages aux aéronefs en cas de sortie de piste ?",
                    options: ["Bande de piste", "Aire de sécurité d'extrémité de piste (RESA)", "Prolongement d'arrêt", "Prolongement dégagé"],
                    correct: 0
                },
                {
                    scenario: "Un aéronef circule vers son poste de stationnement.",
                    question: "Quel est le nom de l'aire de l'aérodrome où les aéronefs séjournent pour l'embarquement des passagers, le chargement du courrier ou du fret, ou pour l'entretien ?",
                    options: ["Piste", "Voie de circulation", "Aire de trafic", "Aire d'atterrissage"],
                    correct: 2
                }
            ],
            zh: [
                {
                    scenario: "正在设计一条新的跑道。",
                    question: "跑道末端部分的跑道边灯使用什么颜色？",
                    options: ["白色", "红色", "绿色", "蓝色"],
                    correct: 1
                },
                {
                    scenario: "一架航空器正在接近跑道入口。",
                    question: "陆地机场上划定的、供航空器起飞和着陆使用的长方形场地称为什么？",
                    options: ["机动区", "跑道", "机坪", "滑行道"],
                    correct: 1
                },
                {
                    scenario: "机场正在夜间运行。",
                    question: "滑行道灯（边灯）应该是什么颜色？",
                    options: ["绿色", "蓝色", "白色", "黄色"],
                    correct: 1
                },
                {
                    scenario: "正在划定机场的安全区。",
                    question: "包围跑道的、旨在减少航空器冲出跑道时受损风险的场地称为什么？",
                    options: ["跑道道面/带 (Runway strip)", "跑道末端安全区 (RESA)", "停止道", "净空道"],
                    correct: 0
                },
                {
                    scenario: "一架航空器正在滑向停机位。",
                    question: "机场内供航空器停放以进行上下旅客、装卸邮件或货物，以及进行维修的场地称为什么？",
                    options: ["跑道", "滑行道", "机坪", "着陆区"],
                    correct: 2
                }
            ],
            ru: [
                {
                    scenario: "Проектируется новая взлетно-посадочная полоса.",
                    question: "Какой цвет используется для огней кромки ВПП в ее конечной части?",
                    options: ["Белый", "Красный", "Зеленый", "Синий"],
                    correct: 1
                },
                {
                    scenario: "Воздушное судно приближается к порогу взлетно-посадочной полосы.",
                    question: "Как называется определенный прямоугольный участок сухопутного аэродрома, подготовленный для посадки и взлета воздушных судов?",
                    options: ["Маневровая площадь", "Взлетно-посадочная полоса (ВПП)", "Перрон", "Рулежная дорожка"],
                    correct: 1
                },
                {
                    scenario: "Аэропорт работает в ночное время.",
                    question: "Какого цвета должны быть боковые огни рулежных дорожек?",
                    options: ["Зеленого", "Синего", "Белого", "Желтого"],
                    correct: 1
                },
                {
                    scenario: "Определяется зона безопасности аэродрома.",
                    question: "Как называется участок, окружающий ВПП и предназначенный для снижения риска повреждения воздушных судов в случае их выката за пределы ВПП?",
                    options: ["Летная полоса (ВПП)", "Концевая зона безопасности ВПП (RESA)", "Полоса торможения", "Свободная от препятствий зона"],
                    correct: 0
                },
                {
                    scenario: "Воздушное судно следует на стоянку.",
                    question: "Как называется часть аэродрома, предназначенная для размещения воздушных судов в целях посадки или высадки пассажиров, погрузки или выгрузки почты или грузов, заправки, стоянки или технического обслуживания?",
                    options: ["Взлетно-посадочная полоса", "Рулежная дорожка", "Перрон", "Площадь посадки"],
                    correct: 2
                }
            ],
            ar: [
                {
                    scenario: "يتم تصميم مدرج جديد.",
                    question: "ما هو اللون المستخدم لأضواء حافة المدرج في جزئه الأخير؟",
                    options: ["أبيض", "أحمر", "أخضر", "أزرق"],
                    correct: 1
                },
                {
                    scenario: "طائرة تقترب من بداية المدرج.",
                    question: "ما اسم المنطقة المستطيلة المحددة في المطار الأرضي والمجهزة لهبوط وإقلاع الطائرات؟",
                    options: ["منطقة المناورة", "المدرج", "ساحة المطار", "ممر التدريج"],
                    correct: 1
                },
                {
                    scenario: "مطار يعمل ليلاً.",
                    question: "ما هو اللون الذي يجب أن تكون عليه أضواء ممرات التدريج (الحواف)؟",
                    options: ["أخضر", "أزرق", "أبيض", "أصفر"],
                    correct: 1
                },
                {
                    scenario: "يتم تحديد منطقة الأمان في المطار.",
                    question: "ما اسم المنطقة المحيطة بالمدرج والمخصصة لتقليل مخاطر تعرض الطائرات لأضرار في حالة خروجها عن المدرج؟",
                    options: ["شريط المدرج", "منطقة أمان نهاية المدرج (RESA)", "طريق التوقف", "المنطقة الخالية من العوائق"],
                    correct: 0
                },
                {
                    scenario: "طائرة تتجه نحو موقف الطائرات.",
                    question: "ما اسم منطقة المطار التي تبقى فيها الطائرات لركوب المسافرين، أو تحميل البريد أو الشحن، أو للصيانة؟",
                    options: ["المدرج", "ممر التدريج", "ساحة المطار (Plateform)", "منطقة الهبوط"],
                    correct: 2
                }
            ]
        }
    },
    {
        id: 15,
        title: {
            es: "Servicios de Información Aeronáutica",
            en: "Aeronautical Information Services",
            fr: "Services d'information aéronautique",
            zh: "航行情报服务",
            ru: "Службы аэронавигационной информации",
            ar: "خدمات معلومات الطيران"
        },
        icon: "ℹ️",
        description: {
            es: "Suministro de información necesaria para la seguridad de la navegación.",
            en: "Provision of information necessary for the safety of navigation.",
            fr: "Fourniture des informations nécessaires à la sécurité de la navigation.",
            zh: "提供航行安全所需的信息。",
            ru: "Обеспечение информацией, необходимой для безопасности навигации.",
            ar: "توفير المعلومات اللازمة لسلامة الملاحة."
        },
        questions: {
            es: [
                {
                    scenario: "Se necesita informar a los pilotos sobre un obstáculo temporal en un aeropuerto.",
                    question: "¿Qué documento se emite para difundir información de carácter temporal y de importancia para la navegación?",
                    options: ["NOTAM", "AIC", "AIRAC", "PIB"],
                    correct: 0
                },
                {
                    scenario: "Se va a publicar un cambio temporal de larga duración en las instalaciones aeronáuticas.",
                    question: "¿Qué tipo de publicación se utiliza para notificar información aeronáutica de carácter temporal y de corta duración, o cambios de importancia operacional?",
                    options: ["AIC", "NOTAM", "AIRAC", "PANS"],
                    correct: 1
                },
                {
                    scenario: "Un piloto está preparando su plan de vuelo y consulta la información aeronáutica básica.",
                    question: "¿Cómo se llama la publicación que contiene información aeronáutica de carácter permanente y esencial para la navegación aérea?",
                    options: ["NOTAM", "Manual de Vuelo", "Publicación de Información Aeronáutica (AIP)", "Circular de Información Aeronáutica (AIC)"],
                    correct: 2
                },
                {
                    scenario: "Se emite una información relativa a la seguridad de vuelo, de carácter administrativo.",
                    question: "¿Qué documento se utiliza para notificar información que no reúne las condiciones para ser NOTAM o incluirse en la AIP, pero se refiere a la seguridad del vuelo o asuntos administrativos?",
                    options: ["AIC", "NOTAM", "AIRAC", "SUP-AIP"],
                    correct: 0
                },
                {
                    scenario: "Se planea un cambio importante en la red de rutas aéreas con una fecha de entrada en vigor determinada.",
                    question: "¿Qué sistema se utiliza para la notificación anticipada de cambios operacionalmente significativos, basados en fechas comunes de entrada en vigor?",
                    options: ["NOTAM", "AIRAC", "AIC", "AIP"],
                    correct: 1
                }
            ],
            en: [
                {
                    scenario: "Pilots need to be informed about a temporary obstacle at an airport.",
                    question: "What document is issued to disseminate information of a temporary nature and importance to navigation?",
                    options: ["NOTAM", "AIC", "AIRAC", "PIB"],
                    correct: 0
                },
                {
                    scenario: "A temporary change of short duration in aeronautical facilities is to be published.",
                    question: "What type of publication is used to notify aeronautical information of a temporary and short-term nature, or changes of operational importance?",
                    options: ["AIC", "NOTAM", "AIRAC", "PANS"],
                    correct: 1
                },
                {
                    scenario: "A pilot is preparing their flight plan and consults basic aeronautical information.",
                    question: "What is the name of the publication that contains aeronautical information of a permanent nature and essential for air navigation?",
                    options: ["NOTAM", "Flight Manual", "Aeronautical Information Publication (AIP)", "Aeronautical Information Circular (AIC)"],
                    correct: 2
                },
                {
                    scenario: "Information relative to flight safety, of an administrative nature, is issued.",
                    question: "Which document is used to notify information that does not qualify for NOTAM or inclusion in the AIP, but relates to flight safety or administrative matters?",
                    options: ["AIC", "NOTAM", "AIRAC", "SUP-AIP"],
                    correct: 0
                },
                {
                    scenario: "A major change in the air route network is planned with a specific effective date.",
                    question: "Which system is used for the advance notification of operationally significant changes, based on common effective dates?",
                    options: ["NOTAM", "AIRAC", "AIC", "AIP"],
                    correct: 1
                }
            ],
            fr: [
                {
                    scenario: "Il est nécessaire d'informer les pilotes d'un obstacle temporaire sur un aéroport.",
                    question: "Quel document est émis pour diffuser des informations de caractère temporaire et d'importance pour la navigation ?",
                    options: ["NOTAM", "AIC", "AIRAC", "PIB"],
                    correct: 0
                },
                {
                    scenario: "Un changement temporaire de courte durée dans les installations aéronautiques doit être publié.",
                    question: "Quel type de publication est utilisé pour notifier des informations aéronautiques de caractère temporaire et de courte durée, ou des changements d'importance opérationnelle ?",
                    options: ["AIC", "NOTAM", "AIRAC", "PANS"],
                    correct: 1
                },
                {
                    scenario: "Un pilote prépare son plan de vol et consulte les informations aéronautiques de base.",
                    question: "Comment s'appelle la publication qui contient des informations aéronautiques de caractère permanent et essentielles à la navigation aérienne ?",
                    options: ["NOTAM", "Manuel de vol", "Publication d'information aéronautique (AIP)", "Circulaire d'information aéronautique (AIC)"],
                    correct: 2
                },
                {
                    scenario: "Une information relative à la sécurité des vols, de caractère administratif, est émise.",
                    question: "Quel document est utilisé pour notifier des informations qui ne remplissent pas les conditions pour faire l'objet d'un NOTAM ou être incluses dans l'AIP, mais qui concernent la sécurité des vols ou des questions administratives ?",
                    options: ["AIC", "NOTAM", "AIRAC", "SUP-AIP"],
                    correct: 0
                },
                {
                    scenario: "Un changement important du réseau de routes aériennes est prévu à une date de mise en vigueur déterminée.",
                    question: "Quel système est utilisé pour la notification anticipée de changements opérationnellement significatifs, sur la base de dates communes de mise en vigueur ?",
                    options: ["NOTAM", "AIRAC", "AIC", "AIP"],
                    correct: 1
                }
            ],
            zh: [
                {
                    scenario: "需要向飞行员通报机场的一个临时障碍物。",
                    question: "为发布具有临时性质且对航行有重要意义的情报而发布的文字资料称为什么？",
                    options: ["航行通告 (NOTAM)", "航行情报通报 (AIC)", "航行情报定期制 (AIRAC)", "业务情报总结 (PIB)"],
                    correct: 0
                },
                {
                    scenario: "将发布航行设施的一项短期临时性变动。",
                    question: "什么类型的出版物用于通知具有临时性和短期性质的航行情报，或具有运行重要意义的变动？",
                    options: ["AIC", "NOTAM", "AIRAC", "PANS"],
                    correct: 1
                },
                {
                    scenario: "一名飞行员正在准备飞行计划并查阅基础航行情报。",
                    question: "包含具有永久性质且对航行至关重要的航行情报的出版物称为什么？",
                    options: ["NOTAM", "飞行手册", "航行情报汇编 (AIP)", "航行情报通报 (AIC)"],
                    correct: 2
                },
                {
                    scenario: "发布了一项具有行政性质的与飞行安全有关的情报。",
                    question: "哪个文件用于通知不符合发布 NOTAM 或包含在 AIP 中的条件，但与飞行安全或行政事务有关的情报？",
                    options: ["AIC", "NOTAM", "AIRAC", "SUP-AIP"],
                    correct: 0
                },
                {
                    scenario: "计划在特定的生效日期对航路网进行一项重大变动。",
                    question: "基于共同的生效日期，用于提前通知具有运行重要意义的变动的系统称为什么？",
                    options: ["NOTAM", "AIRAC", "AIC", "AIP"],
                    correct: 1
                }
            ],
            ru: [
                {
                    scenario: "Необходимо проинформировать пилотов о временном препятствии в аэропорту.",
                    question: "Какой документ издается для распространения информации временного характера, имеющей важное значение для навигации?",
                    options: ["NOTAM", "AIC", "AIRAC", "PIB"],
                    correct: 0
                },
                {
                    scenario: "Необходимо опубликовать временное изменение аэронавигационных средств на короткий срок.",
                    question: "Какой вид публикации используется для уведомления об аэронавигационной информации временного и краткосрочного характера или об изменениях, имеющих важное эксплуатационное значение?",
                    options: ["AIC", "NOTAM", "AIRAC", "PANS"],
                    correct: 1
                },
                {
                    scenario: "Пилот готовит план полета и обращается к основной аэронавигационной информации.",
                    question: "Как называется публикация, содержащая аэронавигационную информацию постоянного характера, необходимую для аэронавигации?",
                    options: ["NOTAM", "Руководство по летной эксплуатации", "Сборник аэронавигационной информации (AIP)", "Циркуляр аэронавигационной информации (AIC)"],
                    correct: 2
                },
                {
                    scenario: "Издается информация административного характера, касающаяся безопасности полетов.",
                    question: "Какой документ используется для уведомления об информации, которая не подлежит выпуску в виде NOTAM или включению в AIP, но касается безопасности полетов или административных вопросов?",
                    options: ["AIC", "NOTAM", "AIRAC", "SUP-AIP"],
                    correct: 0
                },
                {
                    scenario: "Планируется существенное изменение сети воздушных трасс с установленной датой вступления в силу.",
                    question: "Какая система используется для заблаговременного уведомления об эксплуатационно значимых изменениях, основанная на общих датах вступления в силу?",
                    options: ["NOTAM", "AIRAC", "AIC", "AIP"],
                    correct: 1
                }
            ],
            ar: [
                {
                    scenario: "يجب إبلاغ الطيارين بوجود عائق مؤقت في المطار.",
                    question: "ما هي الوثيقة التي تصدر لنشر معلومات ذات طبيعة مؤقتة وأهمية للملاحة؟",
                    options: ["نوتام (NOTAM)", "نشرة معلومات الطيران (AIC)", "نشرة (AIRAC)", "نشرة (PIB)"],
                    correct: 0
                },
                {
                    scenario: "سيتم نشر تغيير مؤقت قصير المدى في المرافق الملاحية.",
                    question: "ما هو نوع المنشور المستخدم للإخطار بمعلومات الطيران ذات الطبيعة المؤقتة والقصيرة المدى، أو التغييرات ذات الأهمية التشغيلية؟",
                    options: ["AIC", "NOTAM", "AIRAC", "PANS"],
                    correct: 1
                },
                {
                    scenario: "طيار يجهز خطة رحلته ويطلع على معلومات الطيران الأساسية.",
                    question: "ما اسم المنشور الذي يحتوي على معلومات طيران ذات طابع دائم وضرورية للملاحة الجوية؟",
                    options: ["NOTAM", "دليل الطيران", "دليل معلومات الطيران (AIP)", "نشرة معلومات الطيران (AIC)"],
                    correct: 2
                },
                {
                    scenario: "يتم إصدار معلومات تتعلق بسلامة الطيران ذات طابع إداري.",
                    question: "ما هي الوثيقة المستخدمة للإخطار بمعلومات لا تستوفي شروط (NOTAM) أو الإدراج في (AIP)، ولكنها تتعلق بسلامة الطيران أو أمور إدارية؟",
                    options: ["AIC", "NOTAM", "AIRAC", "SUP-AIP"],
                    correct: 0
                },
                {
                    scenario: "يخطط لتغيير كبير في شبكة الطرق الجوية مع تاريخ دخول حيز التنفيذ محدد.",
                    question: "ما هو النظام المستخدم للإخطار المسبق بالتغييرات الهامة تشغيلياً، بناءً على تواريخ مشتركة للدخول حيز التنفيذ؟",
                    options: ["NOTAM", "AIRAC", "AIC", "AIP"],
                    correct: 1
                }
            ]
        }
    },
    {
        id: 16,
        title: {
            es: "Protección del Medio Ambiente",
            en: "Environmental Protection",
            fr: "Protection de l'environnement",
            zh: "环境保护",
            ru: "Охрана окружающей среды",
            ar: "حماية البيئة"
        },
        icon: "🍃",
        description: {
            es: "Normas sobre el ruido de las aeronaves y las emisiones de los motores.",
            en: "Standards for aircraft noise and engine emissions.",
            fr: "Normes relatives au bruit des aéronefs et aux émissions des moteurs.",
            zh: "飞机噪音和发动机排放标准。",
            ru: "Стандарты на авиационный шум и эмиссию авиационных двигателей.",
            ar: "معايير ضوضاء الطائرات وانبعاثات المحركات."
        },
        questions: {
            es: [
                {
                    scenario: "Se está evaluando el impacto acústico de un nuevo modelo de avión.",
                    question: "¿Qué volumen del Anexo 16 trata específicamente sobre el ruido de las aeronaves?",
                    options: ["Volumen I", "Volumen II", "Volumen III", "Volumen IV"],
                    correct: 0
                },
                {
                    scenario: "Se está certificando un motor de avión en cuanto a sus emisiones.",
                    question: "¿Qué volumen del Anexo 16 trata sobre las emisiones de los motores de las aeronaves?",
                    options: ["Volumen I", "Volumen II", "Volumen III", "Volumen IV"],
                    correct: 1
                },
                {
                    scenario: "Se está estudiando el impacto del cambio climático en la aviación civil.",
                    question: "¿Qué volumen del Anexo 16 trata sobre las emisiones de CO2 de las aeronaves?",
                    options: ["Volumen I", "Volumen II", "Volumen III", "Volumen IV"],
                    correct: 2
                },
                {
                    scenario: "Se implementa un esquema de compensación de emisiones para vuelos internacionales.",
                    question: "¿Cómo se llama el esquema de compensación y reducción de carbono para la aviación internacional tratado en el Volumen IV del Anexo 16?",
                    options: ["ETS", "CORSIA", "REDD+", "SARPS"],
                    correct: 1
                },
                {
                    scenario: "Un Estado desea reducir el ruido en un aeropuerto cercano a una ciudad.",
                    question: "Según el Anexo 16, ¿cuál es el enfoque principal para gestionar el ruido de las aeronaves?",
                    options: ["Prohibir todos los vuelos nocturnos", "El enfoque equilibrado de la gestión del ruido", "Cobrar multas excesivas", "Mudar el aeropuerto"],
                    correct: 1
                }
            ],
            en: [
                {
                    scenario: "The acoustic impact of a new aircraft model is being evaluated.",
                    question: "Which volume of Annex 16 specifically deals with aircraft noise?",
                    options: ["Volume I", "Volume II", "Volume III", "Volume IV"],
                    correct: 0
                },
                {
                    scenario: "An aircraft engine is being certified regarding its emissions.",
                    question: "Which volume of Annex 16 deals with aircraft engine emissions?",
                    options: ["Volume I", "Volume II", "Volume III", "Volume IV"],
                    correct: 1
                },
                {
                    scenario: "The impact of climate change on civil aviation is being studied.",
                    question: "Which volume of Annex 16 deals with aircraft CO2 emissions?",
                    options: ["Volume I", "Volume II", "Volume III", "Volume IV"],
                    correct: 2
                },
                {
                    scenario: "An emission offset scheme for international flights is implemented.",
                    question: "What is the name of the carbon offsetting and reduction scheme for international aviation covered in Volume IV of Annex 16?",
                    options: ["ETS", "CORSIA", "REDD+", "SARPS"],
                    correct: 1
                },
                {
                    scenario: "A State wishes to reduce noise at an airport close to a city.",
                    question: "According to Annex 16, what is the primary approach for managing aircraft noise?",
                    options: ["Prohibit all night flights", "The balanced approach to noise management", "Charge excessive fines", "Relocate the airport"],
                    correct: 1
                }
            ],
            fr: [
                {
                    scenario: "On évalue l'impact acoustique d'un nouveau modèle d'avion.",
                    question: "Quel volume de l'Annexe 16 traite spécifiquement du bruit des aéronefs ?",
                    options: ["Volume I", "Volume II", "Volume III", "Volume IV"],
                    correct: 0
                },
                {
                    scenario: "On certifie un moteur d'avion quant à ses émissions.",
                    question: "Quel volume de l'Annexe 16 traite des émissions des moteurs d'aviation ?",
                    options: ["Volume I", "Volume II", "Volume III", "Volume IV"],
                    correct: 1
                },
                {
                    scenario: "On étudie l'impact du changement climatique sur l'aviation civile.",
                    question: "Quel volume de l'Annexe 16 traite des émissions de CO2 des aéronefs ?",
                    options: ["Volume I", "Volume II", "Volume III", "Volume IV"],
                    correct: 2
                },
                {
                    scenario: "Un régime de compensation des émissions pour les vols internationaux est mis en œuvre.",
                    question: "Quel est le nom du régime de compensation et de réduction de carbone pour l'aviation internationale traité dans le Volume IV de l'Annexe 16 ?",
                    options: ["ETS", "CORSIA", "REDD+", "SARPS"],
                    correct: 1
                },
                {
                    scenario: "Un État souhaite réduire le bruit sur un aéroport proche d'une ville.",
                    question: "Selon l'Annexe 16, quelle est l'approche principale pour gérer le bruit des aéronefs ?",
                    options: ["Interdire tous les vols de nuit", "L'approche équilibrée de la gestion du bruit", "Infliger des amendes excessives", "Déménager l'aéroport"],
                    correct: 1
                }
            ],
            zh: [
                {
                    scenario: "正在评估一种新机型的声学影响。",
                    question: "附件16的哪一卷专门处理飞机噪音？",
                    options: ["第一卷", "第二卷", "第三卷", "第四卷"],
                    correct: 0
                },
                {
                    scenario: "正在对一台飞机发动机的排放进行认证。",
                    question: "附件16的哪一卷处理飞机发动机排放？",
                    options: ["第一卷", "第二卷", "第三卷", "第四卷"],
                    correct: 1
                },
                {
                    scenario: "正在研究气候变化对民用航空的影响。",
                    question: "附件16的哪一卷处理飞机二氧化碳排放？",
                    options: ["第一卷", "第二卷", "第三卷", "第四卷"],
                    correct: 2
                },
                {
                    scenario: "为国际航班实施了一项排放抵消计划。",
                    question: "附件16第四卷涵盖的国际航空碳抵消和减排计划的名称是什么？",
                    options: ["ETS", "CORSIA", "REDD+", "SARPS"],
                    correct: 1
                },
                {
                    scenario: "一个国家希望减少靠近城市的机场的噪音。",
                    question: "根据附件16，管理飞机噪音的主要方法是什么？",
                    options: ["禁止所有夜间飞行", "噪音管理的均衡方法", "收取巨额罚款", "搬迁机场"],
                    correct: 1
                }
            ],
            ru: [
                {
                    scenario: "Оценивается акустическое воздействие новой модели самолета.",
                    question: "Какой том Приложения 16 конкретно посвящен шуму воздушных судов?",
                    options: ["Том I", "Том II", "Том III", "Том IV"],
                    correct: 0
                },
                {
                    scenario: "Проводится сертификация авиационного двигателя по уровню эмиссии.",
                    question: "Какой том Приложения 16 посвящен эмиссии авиационных двигателей?",
                    options: ["Том I", "Том II", "Том III", "Том IV"],
                    correct: 1
                },
                {
                    scenario: "Изучается влияние изменения климата на гражданскую авиацию.",
                    question: "Какой том Приложения 16 посвящен эмиссии CO2 воздушных судов?",
                    options: ["Том I", "Том II", "Том III", "Том IV"],
                    correct: 2
                },
                {
                    scenario: "Внедряется схема компенсации выбросов для международных рейсов.",
                    question: "Как называется Схема компенсации и сокращения выбросов углерода для международной авиации, рассматриваемая в Томе IV Приложения 16?",
                    options: ["ETS", "CORSIA", "REDD+", "SARPS"],
                    correct: 1
                },
                {
                    scenario: "Государство желает снизить уровень шума в аэропорту, расположенном вблизи города.",
                    question: "Согласно Приложению 16, какой основной подход используется для управления авиационным шумом?",
                    options: ["Запрет всех ночных полетов", "Сбалансированный подход к управлению шумом", "Взимание чрезмерных штрафов", "Перенос аэропорта"],
                    correct: 1
                }
            ],
            ar: [
                {
                    scenario: "يتم تقييم التأثير الصوتي لنموذج طائرة جديد.",
                    question: "أي مجلد من المجلدات في الملحق 16 يتعلق تحديداً بضوضاء الطائرات؟",
                    options: ["المجلد الأول", "المجلد الثاني", "المجلد الثالث", "المجلد الرابع"],
                    correct: 0
                },
                {
                    scenario: "يتم اعتماد محرك طائرة فيما يتعلق بانبعاثاته.",
                    question: "أي مجلد من الملحق 16 يتناول انبعاثات محركات الطائرات؟",
                    options: ["المجلد الأول", "المجلد الثاني", "المجلد الثالث", "المجلد الرابع"],
                    correct: 1
                },
                {
                    scenario: "يتم دراسة تأثير تغير المناخ على الطيران المدني.",
                    question: "أي مجلد من الملحق 16 يتناول انبعاثات ثاني أكسيد الكربون من الطائرات؟",
                    options: ["المجلد الأول", "المجلد الثاني", "المجلد الثالث", "المجلد الرابع"],
                    correct: 2
                },
                {
                    scenario: "يتم تنفيذ مخطط لتعويض الانبعاثات للرحلات الدولية.",
                    question: "ما اسم خطة التعويض عن الكربون والحد منه في الطيران الدولي التي يتناولها المجلد الرابع من الملحق 16؟",
                    options: ["ETS", "CORSIA", "REDD+", "SARPS"],
                    correct: 1
                },
                {
                    scenario: "ترغب دولة في تقليل الضوضاء في مطار قريب من مدينة.",
                    question: "وفقاً للملحق 16، ما هو النهج الرئيسي لإدارة ضوضاء الطائرات؟",
                    options: ["حظر جميع الرحلات الليلية", "النهج المتوازن لإدارة الضوضاء", "تحصيل غرامات باهظة", "نقل المطار"],
                    correct: 1
                }
            ]
        }
    },

    // ============================================
    // ANEXO 17 - Seguridad (AVSEC)
    // ============================================
    {
        id: 17,
        title: {
            es: "Seguridad (AVSEC)",
            en: "Security (AVSEC)",
            fr: "Sûreté (AVSEC)",
            zh: "安保 (AVSEC)",
            ru: "Безопасность (AVSEC)",
            ar: "الأمن (AVSEC)"
        },
        icon: "🛡️",
        description: {
            es: "Protección de la aviación civil internacional contra actos de interferencia ilícita.",
            en: "Protection of international civil aviation against acts of unlawful interference.",
            fr: "Protection de l'aviation civile internationale contre les actes d'intervention illicite.",
            zh: "保护国际民用航空免受非法干扰行为的侵害。",
            ru: "Защита международной гражданской авиации от актов незаконного вмешательства.",
            ar: "حماية الطيران المدني الدولي من أعمال التدخل غير المشروع."
        },
        questions: {
            es: [
                {
                    scenario: "Se ha recibido una amenaza de bomba anónima contra un vuelo específico que está en plataforma.",
                    question: "¿Cuál es el objetivo primordial de las medidas de seguridad según el Anexo 17?",
                    options: [
                        "Proteger la puntualidad de los vuelos",
                        "La seguridad de los pasajeros, la tripulación, el personal de tierra y el público en general",
                        "Evitar pérdidas económicas a la aerolínea",
                        "Capturar al responsable de la threat"
                    ],
                    correct: 1
                },
                {
                    scenario: "Se está diseñando el Programa Nacional de Seguridad de la Aviación Civil.",
                    question: "¿Cuál es el objetivo principal de la seguridad de la aviación según el Anexo 17?",
                    options: ["Garantizar la puntualidad de los vuelos", "La seguridad de los pasajeros, la tripulación, el personal de tierra y el público en general", "Aumentar las ventas de boletos", "Supervisar el mantenimiento de los motores"],
                    correct: 1
                },
                {
                    scenario: "Un pasajero intenta ingresar a una zona restringida sin autorización.",
                    question: "¿Cómo se llama el área de un aeropuerto a la que se limita el acceso y se aplican otros controles de seguridad?",
                    options: ["Zona de libre tránsito", "Zona de seguridad restringida", "Plataforma de mantenimiento", "Terminal de pasajeros"],
                    correct: 1
                },
                {
                    scenario: "Se está realizando el control de seguridad antes del embarque.",
                    question: "¿Cómo se llama la aplicación de medios técnicos o de otro tipo para identificar o detectar armas, explosivos u otros artefactos peligrosos?",
                    options: ["Inspección (Screening)", "Vigilancia", "Control de pasaportes", "Aduana"],
                    correct: 0
                },
                {
                    scenario: "Un Estado debe coordinar sus actividades de seguridad.",
                    question: "Según el Anexo 17, ¿qué debe establecer cada Estado contratante para coordinar las actividades de seguridad de la aviación civil?",
                    options: ["Una aerolínea estatal", "Un Programa Nacional de Seguridad de la Aviación Civil", "Un sindicato de pilotos", "Un sistema de libre mercado aéreo"],
                    correct: 1
                }
            ],
            en: [
                {
                    scenario: "An anonymous bomb threat has been received against a specific flight on the apron.",
                    question: "What is the primary objective of security measures according to Annex 17?",
                    options: [
                        "To protect flight punctuality",
                        "The safety of passengers, crew, ground personnel, and the general public",
                        "To avoid economic losses for the airline",
                        "To capture the person responsible for the threat"
                    ],
                    correct: 1
                },
                {
                    scenario: "The National Civil Aviation Security Program is being designed.",
                    question: "What is the primary objective of aviation security according to Annex 17?",
                    options: ["Guarantee flight punctuality", "The safety of passengers, crew, ground personnel, and the general public", "Increase ticket sales", "Supervise engine maintenance"],
                    correct: 1
                },
                {
                    scenario: "A passenger tries to enter a restricted area without authorization.",
                    question: "What is the name of the area of an airport to which access is limited and other security controls are applied?",
                    options: ["Free transit zone", "Security restricted area", "Maintenance apron", "Passenger terminal"],
                    correct: 1
                },
                {
                    scenario: "Security control is being carried out before boarding.",
                    question: "What is the name of the application of technical or other means to identify or detect weapons, explosives, or other dangerous devices?",
                    options: ["Screening", "Surveillance", "Passport control", "Customs"],
                    correct: 0
                },
                {
                    scenario: "A State must coordinate its security activities.",
                    question: "According to Annex 17, what must each Contracting State establish to coordinate civil aviation security activities?",
                    options: ["A state airline", "A National Civil Aviation Security Program", "A pilots' union", "A free air market system"],
                    correct: 1
                }
            ],
            fr: [
                {
                    scenario: "Une menace à la bombe anonyme a été reçue contre un vol spécifique qui se trouve sur l'aire de trafic.",
                    question: "Quel est l'objectif premier des mesures de sûreté selon l'Annexe 17 ?",
                    options: [
                        "Protéger la ponctualité des vols",
                        "La sécurité des passagers, de l'équipage, du personnel au sol et du public en général",
                        "Éviter les pertes économiques pour la compagnie aérienne",
                        "Capturer le responsable de la menace"
                    ],
                    correct: 1
                },
                {
                    scenario: "On élabore le programme national de sûreté de l'aviation civile.",
                    question: "Quel est l'objectif principal de la sûreté de l'aviation selon l'Annexe 17 ?",
                    options: ["Garantir la ponctualité des vols", "La sécurité des passagers, de l'équipage, du personnel au sol et du public en général", "Augmenter les ventes de billets", "Superviser l'entretien des moteurs"],
                    correct: 1
                },
                {
                    scenario: "Un passager tente de pénétrer dans une zone réglementée sans autorisation.",
                    question: "Comment s'appelle la zone d'un aéroport dont l'accès est limité et où d'autres contrôles de sûreté sont appliqués ?",
                    options: ["Zone de libre circulation", "Zone de sûreté à accès réglementé", "Aire de trafic de maintenance", "Aérogare"],
                    correct: 1
                },
                {
                    scenario: "Le contrôle de sûreté est effectué avant l'embarquement.",
                    question: "Comment appelle-t-on l'application de moyens techniques ou autres pour identifier ou détecter des armes, des explosifs ou d'autres engins dangereux ?",
                    options: ["Inspection-filtrage (Screening)", "Surveillance", "Contrôle des passeports", "Douane"],
                    correct: 0
                },
                {
                    scenario: "Un État doit coordonner ses activités de sûreté.",
                    question: "Selon l'Annexe 17, que doit établir chaque État contractant pour coordonner les activités de sûreté de l'aviation civile ?",
                    options: ["Une compagnie aérienne d'État", "Un programme national de sûreté de l'aviation civile", "Un syndicat de pilotes", "Un système de marché aérien libre"],
                    correct: 1
                }
            ],
            zh: [
                {
                    scenario: "据报有一架停放在停机坪上的特定航班收到了匿名炸弹威胁。",
                    question: "根据附件17，安保措施的主要目标是什么？",
                    options: [
                        "保护航班的准点率",
                        "乘客、机组人员、地面人员和一般公众的安全",
                        "避免航空公司的经济损失",
                        "抓获威胁负责人"
                    ],
                    correct: 1
                },
                {
                    scenario: "正在设计国家民用航空安保方案。",
                    question: "根据附件17，航空安保的主要目标是什么？",
                    options: ["保证航班准点率", "乘客、机组人员、地面人员和一般公众的安全", "增加机票销售额", "监督发动机维修"],
                    correct: 1
                },
                {
                    scenario: "一名旅客试图未经授权进入限制区域。",
                    question: "机场内限制进入并实施其他安保管制的区域称为什么？",
                    options: ["自由通行区", "安保限制区", "维修机坪", "客运航站楼"],
                    correct: 1
                },
                {
                    scenario: "登机前正在进行安保检查。",
                    question: "运用技术或其他手段来识别或发现武器、爆炸物或其他危险装置的操作称为什么？",
                    options: ["安全检查 (Screening)", "监视", "护照检查", "海关"],
                    correct: 0
                },
                {
                    scenario: "一个国家必须协调其安保活动。",
                    question: "根据附件17，每个缔约国必须建立什么来协调民用航空安保活动？",
                    options: ["国家航空公司", "国家民用航空安保方案", "飞行员工会", "自由航空市场体系"],
                    correct: 1
                }
            ],
            ru: [
                {
                    scenario: "Анонимная угроза взрыва поступила в отношении конкретного рейса, находящегося на перроне.",
                    question: "Какова основная цель мер безопасности согласно Приложению 17?",
                    options: [
                        "Защита пунктуальности полетов",
                        "Безопасность пассажиров, экипажа, наземного персонала и населения в целом",
                        "Избежание экономических потерь авиакомпании",
                        "Поимка виновного в угрозе"
                    ],
                    correct: 1
                },
                {
                    scenario: "Разрабатывается Национальная программа по безопасности гражданской авиации.",
                    question: "Какова основная цель авиационной безопасности согласно Приложению 17?",
                    options: ["Гарантия пунктуальности полетов", "Безопасность пассажиров, экипажа, наземного персонала и населения в целом", "Увеличение продаж билетов", "Надзор за техническим обслуживанием двигателей"],
                    correct: 1
                },
                {
                    scenario: "Пассажир пытается войти в зону с ограниченным доступом без разрешения.",
                    question: "Как называется зона аэропорта, доступ в которую ограничен и к которой применяются другие средства контроля безопасности?",
                    options: ["Зона свободного транзита", "Охраняемая зона ограниченного доступа", "Перрон технического обслуживания", "Пассажирский терминал"],
                    correct: 1
                },
                {
                    scenario: "Перед посадкой проводится контроль безопасности.",
                    question: "Как называется применение технических или других средств для идентификации или обнаружения оружия, взрывчатых веществ или других опасных устройств?",
                    options: ["Досмотр (Screening)", "Наблюдение", "Паспортный контроль", "Таможня"],
                    correct: 0
                },
                {
                    scenario: "Государство должно координировать свою деятельность в области безопасности.",
                    question: "Согласно Приложению 17, что должно установить каждое Договаривающееся государство для координации деятельности по обеспечению безопасности гражданской авиации?",
                    options: ["Государственную авиакомпанию", "Национальную программу безопасности гражданской авиации", "Профсоюз пилотов", "Систему свободного авиационного рынка"],
                    correct: 1
                }
            ],
            ar: [
                {
                    scenario: "تلقي تهديد بوجود قنبلة مجهول ضد رحلة محددة موجودة في ساحة الانتظار.",
                    question: "ما هو الهدف الأساسي من تدابير الأمن وفقاً للملحق 17؟",
                    options: [
                        "حماية دقة مواعيد الرحلات",
                        "سلامة الركاب وطاقم الطيران والموظفين الأرضيين والجمهور بشكل عام",
                        "تجنب الخسائر الاقتصادية لشركة الطيران",
                        "القبض على المسؤول عن التهديد"
                    ],
                    correct: 1
                },
                {
                    scenario: "يتم تصميم البرنامج الوطني لأمن الطيران المدني.",
                    question: "ما هو الهدف الرئيسي لأمن الطيران وفقاً للملحق 17؟",
                    options: ["ضمان دقة مواعيد الرحلات", "سلامة الركاب وطاقم الطيران والموظفين الأرضيين والجمهور بشكل عام", "زيادة مبيعات التذاكر", "الإشراف على صيانة المحركات"],
                    correct: 1
                },
                {
                    scenario: "مسافر يحاول دخول منطقة مقيدة بدون تصريح.",
                    question: "ما اسم المنطقة في المطار التي يكون الدخول إليها محدوداً وتطبق فيها ضوابط أمنية أخرى؟",
                    options: ["منطقة المرور الحر", "منطقة أمنية مقيدة", "ساحة الصيانة", "مبنى الركاب"],
                    correct: 1
                },
                {
                    scenario: "يتم إجراء الرقابة الأمنية قبل صعود الطائرة.",
                    question: "ما اسم تطبيق الوسائل التقنية أو غيرها لتحديد أو كشف الأسلحة أو المتفجرات أو الأجهزة الخطرة الأخرى؟",
                    options: ["التفتيش (Screening)", "المراقبة", "مراقبة جوازات السفر", "الجمارك"],
                    correct: 0
                },
                {
                    scenario: "يجب على الدولة تنسيق أنشطتها الأمنية.",
                    question: "وفقاً للملحق 17، ماذا يجب على كل دولة متعاقدة أن تنشئ لتنسيق أنشطة أمن الطيران المدني؟",
                    options: ["شركة طيران حكومية", "برنامجاً وطنياً لأمن الطيران المدني", "نقابة للطيارين", "نظاماً لسوق جوي حر"],
                    correct: 1
                }
            ]
        }
    },
    {
        id: 18,
        title: {
            es: "Mercancías Peligrosas",
            en: "The Safe Transport of Dangerous Goods by Air",
            fr: "Sécurité du transport aérien des marchandises dangereuses",
            zh: "危险品安全航空运输",
            ru: "Безопасная перевозка опасных грузов по воздуху",
            ar: "النقل الآمن للبضائع الخطرة عن طريق الجو"
        },
        icon: "☣️",
        description: {
            es: "Normas para el transporte seguro de mercancías peligrosas por vía aérea.",
            en: "Standards for the safe transport of dangerous goods by air.",
            fr: "Normes pour la sécurité du transport des marchandises dangereuses par voie aérienne.",
            zh: "危险品航空安全运输标准。",
            ru: "Стандарты безопасной перевозки опасных грузов по воздуху.",
            ar: "معايير النقل الآمن للبضائع الخطرة عن طريق الجو."
        },
        questions: {
            es: [
                {
                    scenario: "Un expedidor desea enviar baterías de litio por avión.",
                    question: "¿Qué documento debe acompañar siempre a un envío de mercancías peligrosas?",
                    options: ["Declaración del expedidor", "Certificado de nacimiento", "Ticket de equipaje", "Permiso de conducir"],
                    correct: 0
                },
                {
                    scenario: "Un operador descubre mercancías peligrosas no declaradas en el correo.",
                    question: "¿A quién debe informar el operador en caso de descubrir mercancías peligrosas no declaradas o mal declaradas?",
                    options: ["A la policía local", "A la autoridad nacional competente", "Al remitente únicamente", "A la prensa"],
                    correct: 1
                },
                {
                    scenario: "Se está preparando una carga de productos químicos inflamables.",
                    question: "¿Qué documento proporciona información detallada sobre los riesgos y el manejo seguro de un producto químico peligroso?",
                    options: ["Manifiesto de carga", "Ficha de Datos de Seguridad (SDS)", "Plan de vuelo", "Lista de pasajeros"],
                    correct: 1
                },
                {
                    scenario: "Se deben colocar etiquetas en un bulto que contiene explosivos.",
                    question: "¿Cuál es el propósito principal del etiquetado y marcado de los bultos que contienen mercancías peligrosas?",
                    options: ["Hacer que el bulto se vea más atractivo", "Identificar el contenido y advertir sobre los riesgos", "Indicar el precio del envío", "Ocultar la naturaleza del contenido"],
                    correct: 1
                },
                {
                    scenario: "Un miembro de la tripulación debe recibir formación sobre mercancías peligrosas.",
                    question: "¿Con qué frecuencia deben recibir formación de actualización los empleados que participan en el transporte de mercancías peligrosas?",
                    options: ["Cada 10 años", "A intervalos de no más de 24 meses", "Solo una vez en su carrera", "Cada semana"],
                    correct: 1
                }
            ],
            en: [
                {
                    scenario: "A shipper wishes to send lithium batteries by plane.",
                    question: "What document must always accompany a shipment of dangerous goods?",
                    options: ["Shipper's Declaration", "Birth certificate", "Baggage tag", "Driver's license"],
                    correct: 0
                },
                {
                    scenario: "An operator discovers undeclared dangerous goods in the mail.",
                    question: "Who should the operator inform in case of discovering undeclared or misdeclared dangerous goods?",
                    options: ["Local police", "The appropriate national authority", "The sender only", "The press"],
                    correct: 1
                },
                {
                    scenario: "A cargo of flammable chemicals is being prepared.",
                    question: "Which document provides detailed information on the risks and safe handling of a dangerous chemical product?",
                    options: ["Cargo manifest", "Safety Data Sheet (SDS)", "Flight plan", "Passenger list"],
                    correct: 1
                },
                {
                    scenario: "Labels must be placed on a package containing explosives.",
                    question: "What is the main purpose of labeling and marking packages containing dangerous goods?",
                    options: ["Make the package look more attractive", "Identify the contents and warn of risks", "Indicate the shipping price", "Hide the nature of the contents"],
                    correct: 1
                },
                {
                    scenario: "A crew member must receive training on dangerous goods.",
                    question: "How often must employees involved in the transport of dangerous goods receive recurrent training?",
                    options: ["Every 10 years", "At intervals of no more than 24 months", "Only once in their career", "Every week"],
                    correct: 1
                }
            ],
            fr: [
                {
                    scenario: "Un expéditeur souhaite envoyer des batteries au lithium par avion.",
                    question: "Quel document doit toujours accompagner un envoi de marchandises dangereuses ?",
                    options: ["Déclaration de l'expéditeur", "Certificat de naissance", "Étiquette de bagage", "Permis de conduire"],
                    correct: 0
                },
                {
                    scenario: "Un exploitant découvre des marchandises dangereuses non déclarées dans le courrier.",
                    question: "Qui l'exploitant doit-il informer en cas de découverte de marchandises dangereuses non déclarées ou mal déclarées ?",
                    options: ["La police locale", "L'autorité nationale compétente", "L'expéditeur uniquement", "La presse"],
                    correct: 1
                },
                {
                    scenario: "On prépare un chargement de produits chimiques inflammables.",
                    question: "Quel document fournit des informations détaillées sur les risques et la manipulation sûre d'un produit chimique dangereux ?",
                    options: ["Manifeste de fret", "Fiche de données de sécurité (FDS/SDS)", "Plan de vol", "Liste des passagers"],
                    correct: 1
                },
                {
                    scenario: "Des étiquettes doivent être apposées sur un colis contenant des explosifs.",
                    question: "Quel est l'objectif principal de l'étiquetage et du marquage des colis contenant des marchandises dangereuses ?",
                    options: ["Rendre le colis plus attrayant", "Identifier le contenu et avertir des risques", "Indiquer le prix de l'envoi", "Cacher la nature du contenu"],
                    correct: 1
                },
                {
                    scenario: "Un membre d'équipage doit recevoir une formation sur les marchandises dangereuses.",
                    question: "À quelle fréquence les employés participant au transport de marchandises dangereuses doivent-ils recevoir une formation de recyclage ?",
                    options: ["Tous les 10 ans", "À des intervalles ne dépassant pas 24 mois", "Une seule fois dans leur carrière", "Chaque semaine"],
                    correct: 1
                }
            ],
            zh: [
                {
                    scenario: "托运人希望通过飞机发送锂电池。",
                    question: "什么文件必须始终随附危险品货件？",
                    options: ["托运人宣言", "出生证明", "行李标签", "驾驶执照"],
                    correct: 0
                },
                {
                    scenario: "营运人在邮件中发现了未申报的危险品。",
                    question: "如果发现未申报或申报不当的危险品，营运人应通知谁？",
                    options: ["地方警察", "有关的国家主管当局", "仅通知发件人", "新闻界"],
                    correct: 1
                },
                {
                    scenario: "正在准备一船易燃化学品货物。",
                    question: "哪个文件提供了有关危险化学产品风险和安全处理的详细信息？",
                    options: ["载货清单", "安全数据表 (SDS)", "飞行计划", "乘客名单"],
                    correct: 1
                },
                {
                    scenario: "必须在装有爆炸物的包裹上张贴标签。",
                    question: "对装有危险品的包裹进行贴标签和标记的主要目的是什么？",
                    options: ["使包裹看起来更具吸引力", "识别内容物并警告风险", "指示运输价格", "隐藏内容物的性质"],
                    correct: 1
                },
                {
                    scenario: "机组人员必须接受危险品培训。",
                    question: "参与危险品运输的员工应多长时间接受一次复训？",
                    options: ["每 10 年一次", "间隔不超过 24 个月", "职业生涯中仅一次", "每周一次"],
                    correct: 1
                }
            ],
            ru: [
                {
                    scenario: "Отправитель желает отправить литиевые батареи самолетом.",
                    question: "Какой документ должен всегда сопровождать отправку опасных грузов?",
                    options: ["Декларация отправителя", "Свидетельство о рождении", "Багажная квитанция", "Водительское удостоверение"],
                    correct: 0
                },
                {
                    scenario: "Эксплуатант обнаруживает в почте недекларированные опасные грузы.",
                    question: "Кого должен информировать эксплуатант в случае обнаружения недекларированных или неправильно декларированных опасных грузов?",
                    options: ["Местную полицию", "Соответствующий национальный полномочный орган", "Только отправителя", "Прессу"],
                    correct: 1
                },
                {
                    scenario: "Готовится груз легковоспламеняющихся химикатов.",
                    question: "Какой документ содержит подробную информацию о рисках и безопасном обращении с опасным химическим продуктом?",
                    options: ["Грузовой манифест", "Паспорт безопасности (SDS)", "План полета", "Список пассажиров"],
                    correct: 1
                },
                {
                    scenario: "На упаковку, содержащую взрывчатые вещества, необходимо нанести маркировку.",
                    question: "Какова основная цель маркировки и нанесения знаков на упаковки, содержащие опасные грузы?",
                    options: ["Сделать упаковку более привлекательной", "Идентифицировать содержимое и предупредить о рисках", "Указать цену доставки", "Скрыть характер содержимого"],
                    correct: 1
                },
                {
                    scenario: "Член экипажа должен пройти обучение по опасным грузам.",
                    question: "Как часто сотрудники, участвующие в перевозке опасных грузов, должны проходить переподготовку?",
                    options: ["Каждые 10 лет", "С интервалом не более 24 месяцев", "Только один раз в карьере", "Каждую неделю"],
                    correct: 1
                }
            ],
            ar: [
                {
                    scenario: "يرغب شاحن في إرسال بطاريات ليثيوم بالطائرة.",
                    question: "ما هي الوثيقة التي يجب أن تصاحب دائماً شحنة من البضائع الخطرة؟",
                    options: ["إقرار الشاحن", "شهادة الميلاد", "بطاقة الأمتعة", "رخصة القيادة"],
                    correct: 0
                },
                {
                    scenario: "يكتشف المستغل بضائع خطرة غير معلن عنها في البريد.",
                    question: "بمن يجب على المستغل إبلاغه في حال اكتشاف بضائع خطرة غير معلن عنها أو مصرح عنها بشكل خاطئ؟",
                    options: ["الشرطة المحلية", "السلطة الوطنية المختصة", "المرسل فقط", "الصحافة"],
                    correct: 1
                },
                {
                    scenario: "يتم تجهيز شحنة من الكيماويات القابلة للاشتعال.",
                    question: "ما هي الوثيقة التي توفر معلومات مفصلة عن المخاطر والتعامل الآمن مع منتج كيميائي خطر؟",
                    options: ["بيان الحمولة", "صحيفة بيانات السلامة (SDS)", "خطة الطيران", "قائمة الركاب"],
                    correct: 1
                },
                {
                    scenario: "يجب وضع ملصقات على طرد يحتوي على متفجرات.",
                    question: "ما هو الغرض الأساسي من وضع الملصقات والعلامات على الطرود التي تحتوي على بضائع خطرة؟",
                    options: ["جعل الطرد يبدو أكثر جاذبية", "تحديد المحتويات والتحذير من المخاطر", "توضيح سعر الشحن", "إخفاء طبيعة المحتوى"],
                    correct: 1
                },
                {
                    scenario: "يجب أن يتلقى أحد أعضاء الطاقم تدريباً على البضائع الخطرة.",
                    question: "ما هي المدة التي يجب أن يتلقى فيها الموظفون المشاركون في نقل البضائع الخطرة تدريباً تنشيطياً؟",
                    options: ["كل 10 سنوات", "في فترات لا تتجاوز 24 شهراً", "مرة واحدة فقط في مسيرتهم", "كل أسبوع"],
                    correct: 1
                }
            ]
        }
    },
    {
        id: 19,
        title: {
            es: "Gestión de la Seguridad Operacional",
            en: "Safety Management",
            fr: "Gestion de la sécurité",
            zh: "安全管理",
            ru: "Управление безопасностью полетов",
            ar: "إدارة السلامة"
        },
        icon: "📈",
        description: {
            es: "Normas sobre la gestión de la seguridad operacional de la aviación.",
            en: "Standards for aviation safety management.",
            fr: "Normes relatives à la gestion de la sécurité de l'aviation.",
            zh: "航空安全管理标准。",
            ru: "Стандарты управления безопасностью полетов.",
            ar: "معايير إدارة سلامة الطيران."
        },
        questions: {
            es: [
                {
                    scenario: "Un Estado está implementando un marco para gestionar la seguridad operacional.",
                    question: "¿Cómo se denomina el programa de seguridad que debe establecer cada Estado?",
                    options: ["Programa Estatal de Seguridad (SSP)", "Plan de Vuelo", "Manual de Aeródromo", "Reglas del Aire"],
                    correct: 0
                },
                {
                    scenario: "Una organización de mantenimiento está identificando peligros operacionales.",
                    question: "¿Cómo se llama el enfoque sistemático para la gestión de la seguridad operacional que incluye las estructuras orgánicas, la responsabilidad, las políticas y los procedimientos necesarios?",
                    options: ["Manual de Operaciones", "Sistema de Gestión de la Seguridad Operacional (SMS)", "Plan de Emergencia", "Lista de Equipo Mínimo"],
                    correct: 1
                },
                {
                    scenario: "Se está recopilando información sobre incidentes que no resultaron en accidentes.",
                    question: "¿Cuál es el propósito principal de un sistema de notificación de sucesos de seguridad operacional?",
                    options: ["Castigar a los responsables de errores", "Recopilar datos para identificar deficiencias y prevenir futuros accidentes", "Aumentar la burocracia", "Publicar los nombres de los pilotos involucrados"],
                    correct: 1
                },
                {
                    scenario: "Se está analizando el nivel de seguridad de una aerolínea.",
                    question: "¿Qué término describe el grado de seguridad operacional que se desea alcanzar, expresado mediante indicadores y metas?",
                    options: ["Cuestionario de seguridad", "Nivel aceptable de rendimiento de la seguridad operacional (ALoSP)", "Índice de puntualidad", "Margen de beneficio"],
                    correct: 1
                },
                {
                    scenario: "Una compañía aérea promueve una cultura donde se alienta a informar errores.",
                    question: "¿Cómo se llama el entorno en el que no se castiga a las personas por acciones u omisiones acordes con su experiencia y formación, pero no se toleran las negligencias graves?",
                    options: ["Cultura del miedo", "Cultura justa (Just Culture)", "Cultura de silencio", "Cultura autoritaria"],
                    correct: 1
                }
            ],
            en: [
                {
                    scenario: "A State is implementing a framework to manage operational safety.",
                    question: "What is the name of the safety program that each State must establish?",
                    options: ["State Safety Programme (SSP)", "Flight Plan", "Aerodrome Manual", "Rules of the Air"],
                    correct: 0
                },
                {
                    scenario: "A maintenance organization is identifying operational hazards.",
                    question: "What is the systematic approach to managing operational safety that includes organizational structures, accountability, policies, and procedures?",
                    options: ["Operations Manual", "Safety Management System (SMS)", "Emergency Plan", "Minimum Equipment List"],
                    correct: 1
                },
                {
                    scenario: "Information is being collected on incidents that did not result in accidents.",
                    question: "What is the main purpose of an operational safety occurrence reporting system?",
                    options: ["To punish those responsible for errors", "Collect data to identify deficiencies and prevent future accidents", "To increase bureaucracy", "To publish the names of the pilots involved"],
                    correct: 1
                },
                {
                    scenario: "The safety level of an airline is being analyzed.",
                    question: "What term describes the desired degree of operational safety to be achieved, expressed through indicators and targets?",
                    options: ["Security questionnaire", "Acceptable Level of Safety Performance (ALoSP)", "Punctuality index", "Profit margin"],
                    correct: 1
                },
                {
                    scenario: "An airline promotes a culture where error reporting is encouraged.",
                    question: "What is the environment called where people are not punished for actions or omissions consistent with their experience and training, but gross negligence is not tolerated?",
                    options: ["Fear culture", "Just Culture", "Culture of silence", "Authoritarian culture"],
                    correct: 1
                }
            ],
            fr: [
                {
                    scenario: "Un État met en œuvre un cadre pour gérer la sécurité opérationnelle.",
                    question: "Comment s'appelle le programme de sécurité que chaque État doit établir ?",
                    options: ["Programme de sécurité de l'État (SSP)", "Plan de vol", "Manuel d'aérodrome", "Règles de l'air"],
                    correct: 0
                },
                {
                    scenario: "Un organisme de maintenance identifie des dangers opérationnels.",
                    question: "Comment s'appelle l'approche systématique de la gestion de la sécurité opérationnelle qui comprend les structures organisationnelles, les responsabilités, les politiques et les procédures nécessaires ?",
                    options: ["Manuel d'exploitation", "Système de gestion de la sécurité (SGS/SMS)", "Plan d'urgence", "Liste minimale d'équipements"],
                    correct: 1
                },
                {
                    scenario: "Des informations sont collectées sur des incidents n'ayant pas entraîné d'accident.",
                    question: "Quel est l'objectif principal d'un système de compte rendu d'événements de sécurité opérationnelle ?",
                    options: ["Punir les responsables d'erreurs", "Collecter des données pour identifier les lacunes et prévenir les futurs accidents", "Augmenter la bureaucratie", "Publier les noms des pilotes impliqués"],
                    correct: 1
                },
                {
                    scenario: "Le niveau de sécurité d'une compagnie aérienne est en cours d'analyse.",
                    question: "Quel terme décrit le degré de sécurité opérationnelle souhaité, exprimé par des indicateurs et des cibles ?",
                    options: ["Questionnaire de sécurité", "Niveau acceptable de performance de sécurité (ALoSP)", "Indice de ponctualité", "Marge bénéficiaire"],
                    correct: 1
                },
                {
                    scenario: "Une compagnie aérienne encourage une culture où le signalement des erreurs est favorisé.",
                    question: "Comment appelle-t-on l'environnement dans lequel les personnes ne sont pas punies pour des actions ou omissions conformes à leur expérience et formation, mais où les négligences graves ne sont pas tolérées ?",
                    options: ["Culture de la peur", "Culture juste (Just Culture)", "Culture du silence", "Culture autoritaire"],
                    correct: 1
                }
            ],
            zh: [
                {
                    scenario: "一个国家正在实施一个管理运行安全的框架。",
                    question: "每个国家必须建立的安全计划称为什么？",
                    options: ["国家安全方案 (SSP)", "飞行计划", "机场手册", "空中规则"],
                    correct: 0
                },
                {
                    scenario: "一家维修组织正在识别运行危险。",
                    question: "包含组织结构、问责制、政策和程序在内的运行安全管理的系统方法称为什么？",
                    options: ["运行手册", "安全管理体系 (SMS)", "应急计划", "最低设备清单"],
                    correct: 1
                },
                {
                    scenario: "正在收集有关未导致事故的事件的信息。",
                    question: "运行安全事件报告系统的主要目的是什么？",
                    options: ["惩罚对错误负责的人", "收集数据以识别缺陷并预防未来的事故", "增加官僚主义", "公布涉事飞行员的姓名"],
                    correct: 1
                },
                {
                    scenario: "正在分析一家航空公司的安全水平。",
                    question: "哪个术语描述了希望达到的、通过指标和目标表示的运行安全程度？",
                    options: ["安保问卷联络", "可接受的安全绩效水平 (ALoSP)", "准点率指数", "利润率"],
                    correct: 1
                },
                {
                    scenario: "一家航空公司提倡鼓励报告错误的文化。",
                    question: "在与其经验和培训相一致的行为或疏忽不会受到惩处，但不容忍严重过失的环境称为什么？",
                    options: ["恐惧文化", "公正文化 (Just Culture)", "沉默文化", "专制文化"],
                    correct: 1
                }
            ],
            ru: [
                {
                    scenario: "Государство внедряет структуру для управления безопасностью полетов.",
                    question: "Как называется программа безопасности, которую должно разработать каждое Государство?",
                    options: ["Государственная программа по безопасности полетов (SSP)", "План полета", "Руководство по аэродрому", "Правила полетов"],
                    correct: 0
                },
                {
                    scenario: "Организация по техническому обслуживанию выявляет эксплуатационные опасности.",
                    question: "Как называется системный подход к управлению безопасностью полетов, включающий организационную структуру, ответственность, политику и процедуры?",
                    options: ["Руководство по производству полетов", "Система управления безопасностью полетов (SMS)", "Аварийный план", "Перечень минимального оборудования"],
                    correct: 1
                },
                {
                    scenario: "Собирается информация об инцидентах, которые не привели к авиационным происшествиям.",
                    question: "Какова основная цель системы предоставления данных о событиях, связанных с безопасностью полетов (отчетности)?",
                    options: ["Наказание виновных в ошибках", "Сбор данных для выявления недостатков и предотвращения будущих происшествий", "Увеличение бюрократии", "Опубликование имен участвующих пилотов"],
                    correct: 1
                },
                {
                    scenario: "Анализируется уровень безопасности авиакомпании.",
                    question: "Какой термин описывает желаемую степень безопасности полетов, выраженную через показатели и целевые уровни?",
                    options: ["Анкета по безопасности", "Приемлемый уровень эффективности обеспечения безопасности полетов (ALoSP)", "Индекс пунктуальности", "Маржа прибыли"],
                    correct: 1
                },
                {
                    scenario: "Авиакомпания продвигает культуру, поощряющую сообщение об ошибках.",
                    question: "Как называется среда, в которой люди не подвергаются наказанию за действия или упущения, соответствующие их опыту и подготовке, но в которой не допускается грубая халатность?",
                    options: ["Культура страха", "Справедливая культура (Just Culture)", "Культура молчания", "Авторитарная культура"],
                    correct: 1
                }
            ],
            ar: [
                {
                    scenario: "تقوم دولة بتنفيذ إطار عمل لإدارة السلامة التشغيلية.",
                    question: "ما هو اسم برنامج السلامة الذي يجب على كل دولة وضعه؟",
                    options: ["برنامج سلامة الدولة (SSP)", "خطة الطيران", "دليل المطار", "قواعد الجو"],
                    correct: 0
                },
                {
                    scenario: "تقوم منظمة صيانة بتحديد المخاطر التشغيلية.",
                    question: "ما هو النهج المنهجي لإدارة السلامة التشغيلية الذي يتضمن الهياكل التنظيمية والمساءلة والسياسات والإجراءات اللازمة؟",
                    options: ["دليل العمليات", "نظام إدارة السلامة (SMS)", "خطة الطوارئ", "قائمة المعدات الدنيا"],
                    correct: 1
                },
                {
                    scenario: "يتم جمع معلومات حول الوقائع التي لم تسفر عن حوادث.",
                    question: "ما هو الغرض الأساسي من نظام الإبلاغ عن وقائع السلامة التشغيلية؟",
                    options: ["معاقبة المسؤولين عن الأخطاء", "جمع البيانات لتحديد جوانب القصور ومنع وقوع حوادث في المستقبل", "زيادة البيروقراطية", "نشر أسماء الطيارين المعنيين"],
                    correct: 1
                },
                {
                    scenario: "يتم تحليل مستوى السلامة لشركة طيران.",
                    question: "ما هو المصطلح الذي يصف درجة السلامة التشغيلية المرغوب في تحقيقها، والمعبر عنها من خلال مؤشرات وأهداف؟",
                    options: ["استبيان السلامة", "المستوى المقبول لأداء السلامة (ALoSP)", "مؤشر دقة المواعيد", "هامش الربح"],
                    correct: 1
                },
                {
                    scenario: "تشجع شركة طيران ثقافة تحث على الإبلاغ عن الأخطاء.",
                    question: "ما اسم البيئة التي لا يعاقب فيها الأشخاص على أفعال أو هفوات تتفق مع خبرتهم وتدريبهم، ولكن لا يتم التسامح فيها مع الإهمال الجسيم؟",
                    options: ["ثقافة الخوف", "الثقافة العادلة (Just Culture)", "ثقافة الصمت", "ثقافة استبدادية"],
                    correct: 1
                }
            ]
        }
    },
];

// Nota: He resumido los datos para asegurar la estabilidad del archivo.
// En futuras iteraciones se pueden añadir más preguntas y anexos.
