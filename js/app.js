
'use strict';
const S=[{"title":"PROPORCIONALIDAD","tag":"BOOT // U04","ref":"94–111","lead":"Descifra las relaciones entre cantidades. Controla recursos, velocidades, máquinas y repartos en una ciudad digital.","formula":"RAZÓN → MODELO → DECISIÓN","steps":[["01","Razones y proporciones"],["02","Proporcionalidad directa e inversa"],["03","Proporcionalidad compuesta y repartos"],["04","Geometría, retos y autoevaluación"]],"scene":"city","control":null,"quiz":null,"note":"Unidad de 2.º ESO · Adaptación de las páginas aportadas. Los modelos interactivos y los retos adicionales son ampliaciones didácticas.","extra":false,"story":"Bienvenido, operador. Soy tu guía en Ratiópolis. Esta ciudad funciona con una sola ley: la constante K. Esta mañana alguien la ha hecho añicos y la ciudad se está desajustando. Tu misión: recuperar los siete fragmentos.","sector":0,"p":{}},{"title":"De los papiros a los algoritmos","tag":"ORIGEN","ref":"94","lead":"En el antiguo Egipto, un problema del papiro Rhind plantea cómo repartir 10 litros de grasa a lo largo de un año. Calcula la ración de un día si el consumo es uniforme.","formula":"10 L ÷ 365 días ≈ 0,0274 L/día","steps":[["Egipto","Distribuir una reserva de grasa a lo largo del año."],["Grecia","Estudiar relaciones sin depender de un caso concreto."],["Renacimiento","Comercio, descuentos, deudas y plazos."],["Hoy","Dosificar recursos, dimensionar sistemas y tomar decisiones."]],"scene":"tank","control":{"label":"Días de consumo","min":1,"max":365,"value":365,"step":1},"quiz":null,"note":"Ampliación: se supone un año de 365 días y consumo uniforme; 27,4 mL por día aproximadamente. La relación entre días y consumo diario es inversa.","extra":false,"story":"Imagina que eres el escriba del faraón. Tienes 10 L de grasa para repartir. Si duplicas el número de días, ¿qué pasa con la ración diaria?","sector":0,"p":{}},{"title":"Misión de arranque: dos ciclistas","tag":"DIAGNÓSTICO","ref":"95","lead":"Marta y Samuel salen a entrenar en bicicleta. Marta recorre 5 km en 20 minutos a ritmo constante. ¿En qué minuto llegará a Baena, a 12 km?","formula":"v = 5 ÷ (20/60) = 15 km/h","steps":[["1 hora","3 × 5 = 15 km."],["1 kilómetro","20 ÷ 5 = 4 min."],["12 kilómetros","12 × 4 = 48 min."],["Otros vehículos","45 km/h → 16 min; 60 km/h → 12 min para 12 km."]],"scene":"road","control":{"label":"Tiempo transcurrido (min)","min":0,"max":60,"value":20,"step":1},"quiz":{"prompt":"¿Cuánto tarda en recorrer 9 km a 15 km/h?","opts":["36 min","45 min","135 min"],"answer":0,"why":"Cada kilómetro requiere 4 minutos: 9 × 4 = 36."},"note":"Distancia y tiempo son directamente proporcionales si la velocidad no cambia.","extra":false,"story":"Marta y Samuel pedalean al mismo ritmo en esta simulación. Avanza de 20 en 20 minutos. ¿Qué distancia se suma en cada tramo?","sector":0,"p":{}},{"title":"Razón: comparar dos cantidades","tag":"01 // RAZONES","ref":"96","lead":"La razón entre a y b es su cociente, con b ≠ 0. No es una resta: indica cuántas veces una cantidad representa a otra.","formula":"a/b     |     14/42 = 1/3","steps":[["Ejemplo","14 años frente a 42: razón 1/3."],["Simplifica","Divide numerador y denominador por un divisor común."],["Orden","La razón de a a b no suele coincidir con la de b a a."]],"scene":"ratio","control":{"label":"Multiplicador común","min":1,"max":8,"value":2,"step":1},"quiz":{"prompt":"¿Cuál es la razón simplificada de 24 y 36?","opts":["3/2","2/3","3/4"],"answer":1,"why":"Divide 24 y 36 por 12."},"note":"Ampliación: una razón puede ser un número entero, por ejemplo 12/4 = 3.","extra":false,"story":"Sector 1: el Archivo de Razones. Aquí todo se compara dividiendo, nunca restando. Una razón te dice cuántas veces cabe una cantidad en otra. Escala las dos columnas: la razón no cambia.","sector":1,"p":{"a":1,"b":3,"la":"a","lb":"b"}},{"title":"Proporción: igualdad de razones","tag":"01 // RAZONES","ref":"96","lead":"Dos razones forman una proporción cuando sus cocientes son iguales. Una misma relación se puede escribir con fracciones equivalentes.","formula":"a/b = c/d   ⇔   a·d = b·c","steps":[["Ejemplo","14/77 = 2/11."],["Extremos","a y d."],["Medios","b y c."],["Comprueba","14 × 11 = 77 × 2 = 154."]],"scene":"ratio","control":{"label":"Multiplicador común","min":1,"max":8,"value":3,"step":1},"quiz":{"prompt":"¿Qué pareja mantiene la razón 3/4?","opts":["9 y 16","12 y 16","6 y 9"],"answer":1,"why":"12/16 se simplifica a 3/4."},"note":"Los denominadores deben ser distintos de cero.","extra":false,"story":"Dos razones iguales forman una proporción. Es como el mismo mensaje escrito con números diferentes. Fíjate en el producto cruzado: es la llave maestra del archivo.","sector":1,"p":{"a":3,"b":4,"la":"a","lb":"b"}},{"title":"Descifrar la incógnita","tag":"01 // RAZONES","ref":"96","lead":"Utiliza la igualdad de los productos cruzados para hallar un término desconocido.","formula":"6/x = 15/25  →  6·25 = 15·x  →  x = 10","steps":[["Paso 1","Identifica extremos y medios."],["Paso 2","Iguala sus productos: 150 = 15x."],["Paso 3","Divide entre 15."],["Verificación","6/10 = 15/25 = 0,6."]],"scene":"cross","control":{"label":"Valor de x para comprobar","min":1,"max":20,"value":10,"step":1},"quiz":{"prompt":"1/3 = 5/x. ¿Cuánto vale x?","opts":["5","8","15"],"answer":2,"why":"1 × x = 3 × 5."},"note":"No memorices cuatro recetas: usa la misma propiedad en todas las posiciones de x.","extra":false,"story":"El archivo tiene una cerradura con un número oculto: x. La balanza solo se equilibra cuando los productos cruzados coinciden. Busca el valor que la nivela.","sector":1,"p":{}},{"title":"Detectar proporcionalidad directa","tag":"02 // DIRECTA","ref":"97","lead":"Si multiplicas una magnitud por un factor, la otra se multiplica por ese mismo factor. El cociente entre valores correspondientes permanece constante.","formula":"y = k·x     |     k = y/x","steps":[["Tabla","Tiempo (s): 1, 2, 3, 6, 24."],["Distancia (m)","3, 6, 9, 18, 72."],["Constante","k = 3 m/s: distancia por segundo."],["Gráfica (ampliación)","Recta que pasa por el origen."]],"scene":"direct","control":{"label":"Tiempo (s)","min":0,"max":24,"value":6,"step":1},"quiz":{"prompt":"Si x se triplica, ¿qué sucede con y?","opts":["Se divide entre 3","Se triplica","Aumenta en 3"],"answer":1,"why":"Se conserva el cociente y/x."},"note":"Cuando x = 0, el modelo y = kx predice y = 0, aunque el cociente no se evalúa en ese punto.","extra":false,"story":"Sector 2: la Fábrica Directa. Aquí, si una magnitud se duplica, la otra también. El cociente y/x es la constante K de la fábrica. Mientras se mantenga, todo funciona.","sector":2,"p":{"k":3}},{"title":"Reducción a la unidad","tag":"02 // DIRECTA","ref":"97","lead":"Primero calcula cuánto corresponde a una unidad. Después escala hasta la cantidad solicitada.","formula":"18 m ÷ 6 s = 3 m/s  →  20·3 = 60 m","steps":[["Datos","6 s → 18 m."],["Unidad","1 s → 3 m."],["Objetivo","20 s → 60 m."],["Otro ejemplo","12 L en 3 min → 4 L/min → 20 L en 5 min."]],"scene":"direct","control":{"label":"Tiempo objetivo (s)","min":1,"max":24,"value":20,"step":1},"quiz":{"prompt":"Tres cajas pesan 150 g. ¿Cuánto pesan diez cajas iguales?","opts":["450 g","500 g","1500 g"],"answer":1,"why":"Cada caja pesa 50 g; diez pesan 500 g."},"note":"","extra":false,"story":"Truco de ingeniero: reduce a la unidad. ¿Cuánto avanza en un segundo? Con ese dato puedes escalar a cualquier tiempo. Es el atajo más fiable de toda la ciudad.","sector":2,"p":{"k":3}},{"title":"Regla de tres directa","tag":"02 // DIRECTA","ref":"98–99","lead":"Ordena las dos magnitudes y construye una proporción con los valores correspondientes. La regla de tres es un método, no una prueba de proporcionalidad.","formula":"4/14 = 10/x  →  x = 14·10/4 = 35 kg","steps":[["Viña","4 cepas → 14 kg."],["Objetivo","10 cepas → x kg."],["Constante","3,5 kg por cepa de media."],["Comprobación","10 × 3,5 = 35 kg."]],"scene":"crop","control":{"label":"Número de cepas","min":1,"max":20,"value":10,"step":1},"quiz":{"prompt":"6 camisas requieren 7,5 m de tela. ¿80 camisas?","opts":["64 m","100 m","600 m"],"answer":1,"why":"7,5/6 = 1,25 m por camisa. 80 × 1,25 = 100."},"note":"","extra":false,"story":"Los viñedos de la fábrica: 4 cepas dan 14 kg. La regla de tres ordena los datos para que no te pierdas. Pero ojo: primero comprueba que la relación sea directa.","sector":2,"p":{}},{"title":"Laboratorio directo","tag":"02 // DIRECTA","ref":"99, 108","lead":"Aplica el mismo modelo a costes, producción, masa y distancia. Justifica qué debe mantenerse constante en cada caso.","formula":"cantidad nueva = cantidad inicial × factor","steps":[["Vacunas","325 dosis → 260 €; 180 dosis → 144 €."],["Embotelladora","750 botellas en 15 min; 1800 en 36 min."],["Camión","90 km/h durante 5 min → 7,5 km."],["Aceite","75 cL por 3,80 € → 5,07 €/L aproximadamente."]],"scene":"factory","control":{"label":"Tiempo de producción (min)","min":1,"max":45,"value":15,"step":1},"quiz":{"prompt":"Una máquina llena 50 botellas/min. ¿Cuánto tarda en llenar 1200?","opts":["24 min","60 min","150 min"],"answer":0,"why":"1200 ÷ 50 = 24 min."},"note":"Los precios unitarios y ritmos se suponen constantes.","extra":false,"story":"En la embotelladora se llenan 50 botellas por minuto. Compara el resultado a los 15 y a los 30 minutos. ¿Qué tiene que mantenerse constante?","sector":2,"p":{}},{"title":"Detectar proporcionalidad inversa","tag":"03 // INVERSA","ref":"100","lead":"Cuando una magnitud se multiplica por un factor, la otra se divide por ese mismo factor. El producto se mantiene constante.","formula":"x·y = k     |     y = k/x","steps":[["Embalse","2000 habitantes disponen de agua para 6 meses."],["Tabla","1000 → 12; 3000 → 4; 6000 → 2; 12000 → 1."],["Invariante","12 000 habitantes·mes."],["Gráfica (ampliación)","Hipérbola en el primer cuadrante."]],"scene":"inverse","control":{"label":"Habitantes (miles)","min":1,"max":12,"value":2,"step":1},"quiz":{"prompt":"Si duplicamos los habitantes, la reserva dura…","opts":["El doble","La mitad","Dos meses menos siempre"],"answer":1,"why":"Se conserva el producto habitantes × meses."},"note":"Se supone una reserva fija y consumo por habitante constante.","extra":false,"story":"Sector 3: el Depósito Inverso. Aquí las reglas se dan la vuelta: si una magnitud se duplica, la otra se reduce a la mitad. Lo que se conserva es el producto. Mira el rectángulo: cambia de forma, pero su área no varía.","sector":3,"p":{"k":12,"ux":"miles hab.","uy":"meses"}},{"title":"Reducción a la unidad inversa","tag":"03 // INVERSA","ref":"100","lead":"Tres vacas tienen forraje para 10 días. Calcula lo que duraría para una sola y después para cinco.","formula":"3·10 = 30 vaca·día  →  30/5 = 6 días","steps":[["Datos","3 vacas → 10 días."],["Unidad","1 vaca → 30 días."],["Objetivo","5 vacas → 6 días."],["Comprobación","5 × 6 = 30."]],"scene":"herd","control":{"label":"Número de vacas","min":1,"max":15,"value":5,"step":1},"quiz":{"prompt":"El mismo forraje para 6 vacas dura…","opts":["5 días","20 días","60 días"],"answer":0,"why":"30 vaca·día ÷ 6 vacas = 5 días."},"note":"","extra":false,"story":"Tres vacas, forraje para 10 días. Piensa en raciones: 30 vaca·día. Da igual cuántas vacas haya, ese total no cambia. Añade vacas y observa cómo se encogen los días.","sector":3,"p":{}},{"title":"Regla de tres inversa","tag":"03 // INVERSA","ref":"101","lead":"Para un trayecto fijo, una velocidad mayor reduce el tiempo en la misma proporción. Invierte una de las razones al formar la proporción.","formula":"20/50 = x/30  →  x = 20·30/50 = 12 min","steps":[["Ciclista","20 km/h → 30 min."],["Distancia","20 × 0,5 = 10 km."],["Motorista","50 km/h → 12 min."],["Alternativa","Iguala productos: 20 × 30 = 50 × x."]],"scene":"speed","control":{"label":"Velocidad (km/h)","min":10,"max":100,"value":50,"step":5},"quiz":{"prompt":"Tres trabajadores tardan 4 h. ¿Dos trabajadores al mismo ritmo?","opts":["2 h 40 min","6 h","8 h"],"answer":1,"why":"Trabajo total: 3 × 4 = 12 trabajador·hora. 12 ÷ 2 = 6."},"note":"El producto velocidad × tiempo representa distancia si usamos unidades compatibles.","extra":false,"story":"En la autopista del depósito, el trayecto es fijo. Más velocidad, menos tiempo, en la misma proporción. En la regla de tres inversa hay que darle la vuelta a una razón.","sector":3,"p":{"k":600}},{"title":"No todo es proporcional","tag":"03 // CLASIFICACIÓN","ref":"106–107, 110","lead":"Que dos magnitudes crezcan juntas no basta. Comprueba cocientes constantes para la directa o productos constantes para la inversa.","formula":"Directa: y/x = k  |  Inversa: x·y = k","steps":[["Directa","Entradas vendidas y recaudación si el precio es fijo."],["Inversa","Caudal y tiempo de llenado con volumen fijo."],["Ninguna","Edad y altura; páginas y precio de libros en general."],["Contraejemplo","Taxi con bajada de bandera: C = 3 + 2x; no pasa por el origen."]],"scene":"compare","control":{"label":"Valor de x","min":1,"max":10,"value":4,"step":1},"quiz":{"prompt":"Un taxi cobra 3 € de salida y 2 €/km. ¿Coste y distancia son proporcionales?","opts":["Directamente","Inversamente","No"],"answer":2,"why":"El cociente (3 + 2x)/x cambia con x."},"note":"Una relación puede ser creciente o decreciente sin ser proporcional.","extra":false,"story":"Alerta: hay impostores. Que dos magnitudes crezcan juntas NO basta para que sean proporcionales. El taxi tiene bajada de bandera y eso lo cambia todo. Compara las tres curvas.","sector":3,"p":{}},{"title":"Proporcionalidad compuesta","tag":"04 // COMPUESTA","ref":"102","lead":"Cuando intervienen más de dos magnitudes, analiza cada relación con la incógnita manteniendo las restantes fijas.","formula":"36 × (80/60) × (4/3) = 64 kg","steps":[["Comedor","60 comensales, 3 semanas → 36 kg."],["Comensales","Directa respecto a la cantidad de comida."],["Semanas","Directa respecto a la cantidad de comida."],["Objetivo","80 comensales durante 4 semanas → 64 kg."]],"scene":"compound","control":{"label":"Comensales","min":20,"max":120,"value":80,"step":10},"quiz":{"prompt":"Con 60 comensales, ¿cuántos kg en 6 semanas?","opts":["18","36","72"],"answer":2,"why":"Duplicamos el tiempo: 36 × 2 = 72 kg."},"note":"La escena fija 4 semanas y un consumo de 0,2 kg por persona y semana.","extra":false,"story":"Sector 4: el Complejo Compuesto. Aquí intervienen tres magnitudes a la vez. La técnica: congela todas menos una y analiza cada relación por separado.","sector":4,"p":{}},{"title":"Compuesta: pasar por la unidad","tag":"04 // COMPUESTA","ref":"102","lead":"La reducción a la unidad también funciona si hay tres o más magnitudes. Construye una unidad compuesta.","formula":"36 ÷ 60 ÷ 3 = 0,2 kg/(persona·semana)","steps":[["60 personas · 3 semanas","36 kg."],["60 personas · 1 semana","12 kg."],["1 persona · 1 semana","0,2 kg."],["80 personas · 4 semanas","0,2 × 80 × 4 = 64 kg."]],"scene":"compound","control":{"label":"Comensales","min":20,"max":120,"value":60,"step":10},"quiz":{"prompt":"¿Qué cantidad consume una persona durante 5 semanas?","opts":["0,2 kg","1 kg","5 kg"],"answer":1,"why":"0,2 × 5 = 1 kg."},"note":"En el panel visual se mantienen 4 semanas; en el cálculo se muestran los pasos del ejemplo.","extra":false,"story":"Otra vía: la unidad compuesta. ¿Cuánto consume UNA persona en UNA semana? Con ese dato puedes reconstruir cualquier caso.","sector":4,"p":{}},{"title":"Compuesta: directa + inversa","tag":"04 // COMPUESTA","ref":"103","lead":"Un ranchero dispone de 400 kg de cebada para 15 caballos durante 8 días. Ahora tiene 500 kg y 25 caballos.","formula":"8 × (500/400) × (15/25) = 6 días","steps":[["Cebada","Más kg → más días: directa."],["Caballos","Más caballos → menos días: inversa."],["Consumo unitario","400/(15 × 8) = 10/3 kg por caballo y día."],["Resultado","500/(25 × 10/3) = 6 días."]],"scene":"mixed","control":{"label":"Caballos","min":5,"max":50,"value":25,"step":5},"quiz":{"prompt":"Con 500 kg y 15 caballos, ¿cuánto dura la reserva?","opts":["6 días","10 días","12 días"],"answer":1,"why":"8 × (500/400) = 10 días."},"note":"En la escena la reserva permanece en 500 kg.","extra":false,"story":"Caso real: más cebada, pero también más caballos. Una relación es directa y la otra inversa. Multiplica por cada factor en el sentido correcto.","sector":4,"p":{}},{"title":"Producción industrial","tag":"04 // COMPUESTA","ref":"103, 109","lead":"Modela el trabajo como producción = rendimiento × número de máquinas × tiempo.","formula":"600/(6·10) = 10 prendas/(máquina·día)","steps":[["Datos","6 máquinas, 10 días → 600 chaquetas."],["A","5 máquinas y 15 días → 750 prendas."],["B","750 prendas en 15 días → 5 máquinas."],["C","750 prendas con 5 máquinas → 15 días."]],"scene":"machines","control":{"label":"Máquinas activas","min":1,"max":10,"value":5,"step":1},"quiz":{"prompt":"¿Cuántas prendas producen 8 máquinas en 15 días?","opts":["800","1200","1500"],"answer":1,"why":"10 × 8 × 15 = 1200."},"note":"Supone máquinas idénticas y rendimiento estable. La simulación fija 15 días.","extra":false,"story":"La planta textil: producción = rendimiento × máquinas × días. Enciende máquinas y mira crecer la producción. Este fragmento está muy bien protegido.","sector":4,"p":{}},{"title":"Reparto directamente proporcional","tag":"05 // REPARTOS","ref":"104–105","lead":"Tres personas alquilan una herramienta durante 2, 5 y 3 días; el alquiler total es de 60 €. Pagan según el tiempo de uso.","formula":"p = C/(m+n+k)     |     xᵢ = p·wᵢ","steps":[["Pesos","2 + 5 + 3 = 10 días."],["Valor de la unidad","60 ÷ 10 = 6 €/día."],["Reparto","12 €, 30 € y 18 €."],["Verificación","12 + 30 + 18 = 60."]],"scene":"split","control":{"label":"Importe total (€)","min":10,"max":200,"value":60,"step":10},"quiz":{"prompt":"Reparte 180 en razón 2:5:8.","opts":["24, 60, 96","30, 60, 90","20, 50, 80"],"answer":0,"why":"180 ÷ 15 = 12; multiplica cada peso por 12."},"note":"","extra":false,"story":"Sector 5: el Banco de Repartos. Tres socios alquilaron una herramienta. Lo justo es que pague más quien la usó más días. Reparto directo: suma las partes y calcula cuánto vale cada una.","sector":5,"p":{"w":[2,5,3],"names":["Ana","Luis","Eva"]}},{"title":"Reparto inversamente proporcional","tag":"05 // REPARTOS","ref":"104–105","lead":"Para premiar valores pequeños, asigna pesos recíprocos. Reparte 190 en partes inversamente proporcionales a 2, 4 y 5.","formula":"p = 190/(1/2+1/4+1/5) = 200","steps":[["Pesos inversos","1/2, 1/4 y 1/5."],["Suma","19/20."],["Reparto","100, 50 y 40."],["Verificación","2·100 = 4·50 = 5·40 = 200."]],"scene":"isplit","control":{"label":"Importe total","min":19,"max":380,"value":190,"step":19},"quiz":{"prompt":"Reparte 70 € inversamente a 1, 2 y 4.","opts":["10, 20, 40","40, 20, 10","20, 25, 25"],"answer":1,"why":"Los pesos son 1, 1/2, 1/4; equivalen a 4:2:1."},"note":"Los pesos originales deben ser positivos para este contexto.","extra":false,"story":"Ahora el banco premia lo pequeño: quien tiene menos, recibe más. Usa los inversos como pesos. Es contraintuitivo, y por eso cae tanto en los exámenes.","sector":5,"p":{"w":[0.5,0.25,0.2],"names":["÷2","÷4","÷5"]}},{"title":"Taller: mosaico geométrico","tag":"06 // TALLER","ref":"110","lead":"El mosaico tiene igual número de rombos y cuadrados por unidad de repetición, pero sus áreas no son iguales.","formula":"Piezas  1 : 1     ·     Áreas  4 : 5","steps":[["Piezas","Una pareja: un rombo azul y un cuadrado amarillo."],["Superficies","Rombo = 4 unidades²; cuadrado = 5 unidades²."],["Pintura","Con igual rendimiento, azul:amarillo = 4:5."],["Ampliación","La razón del número de piezas no equivale necesariamente a la razón de áreas."]],"scene":"tiles","control":{"label":"Parejas de piezas","min":1,"max":12,"value":6,"step":1},"quiz":{"prompt":"Si se utilizan 20 unidades de pintura azul, ¿cuántas de amarilla?","opts":["16","20","25"],"answer":2,"why":"20 × 5/4 = 25."},"note":"La escena representa las piezas separadas con sus áreas relativas, no reproduce exactamente el teselado del libro.","extra":false,"story":"Sector 6: el Taller del Ingenio. Un mosaico con tantos rombos como cuadrados, pero con áreas diferentes. La pintura no se reparte por número de piezas, sino por área.","sector":6,"p":{}},{"title":"Escalado: el engaño del doble","tag":"06 // TALLER","ref":"110","lead":"Dos cuadrados de madera del mismo grosor y densidad: si duplicamos el lado, la masa se cuadruplica. En cubos macizos, se multiplica por ocho.","formula":"L → λL   |   A → λ²A   |   V → λ³V","steps":[["Longitud","Factor λ."],["Área","Factor λ²."],["Volumen","Factor λ³."],["Ejemplo","Si la pieza inicial pesa 100 g y λ = 2: placa 400 g; cubo 800 g."]],"scene":"scale","control":{"label":"Factor de escala λ","min":1,"max":3,"value":2,"step":0.25},"quiz":{"prompt":"Si triplicamos la arista de un cubo macizo, ¿por cuánto se multiplica su masa?","opts":["3","9","27"],"answer":2,"why":"La masa es proporcional al volumen: 3³ = 27."},"note":"Ampliación: distingue entre proporcionalidad con la arista y proporcionalidad con el volumen.","extra":false,"story":"El engaño del doble. Si duplicas el lado de un cubo, ¿pesa el doble? No. Las áreas se multiplican por λ² y los volúmenes por λ³. Sube λ y mira cómo se dispara.","sector":6,"p":{}},{"title":"Reto encadenado: tres transportistas","tag":"06 // INGENIO","ref":"110","lead":"La mula y el caballo se reparten una carga en razón 3:2; el caballo y el burro, también 3:2. Hay que transportar 190 kg entre los tres.","formula":"M:C:B = 9:6:4","steps":[["Primera relación","M/C = 3/2 = 9/6."],["Segunda relación","C/B = 3/2 = 6/4."],["Unifica","9 + 6 + 4 = 19 partes."],["Resultado","Mula 90 kg; caballo 60 kg; burro 40 kg."]],"scene":"chain","control":{"label":"Carga total (kg)","min":19,"max":380,"value":190,"step":19},"quiz":{"prompt":"Si la carga es 95 kg, ¿cuánto lleva el caballo?","opts":["20 kg","30 kg","45 kg"],"answer":1,"why":"95 ÷ 19 = 5; el caballo recibe 6 × 5 = 30 kg."},"note":"","extra":false,"story":"Reto encadenado: mula, caballo y burro. Dos razones se encadenan y forman una sola. El caballo es el eslabón que las une.","sector":6,"p":{"w":[9,6,4],"names":["Mula","Caballo","Burro"]}},{"title":"Desafío: un coste con dos componentes","tag":"06 // INGENIO","ref":"109 · ej. 38","lead":"Una empresa cobra una cantidad proporcional al peso más otra proporcional a la distancia. Un envío de 6 kg cuesta 10,50 € a 10 km y 12 € a 15 km.","formula":"C = a·peso + b·distancia","steps":[["Cambio de distancia","5 km adicionales cuestan 1,50 €; b = 0,30 €/km."],["Componente del peso","10,50 − 0,30·10 = 7,50 €; a = 1,25 €/kg."],["Nuevo envío","8 kg, 12 km: 1,25·8 + 0,30·12."],["Resultado","13,60 €. No basta una única regla de tres si cambian ambos factores."]],"scene":"compare","control":{"label":"Distancia del envío (km)","min":0,"max":50,"step":1,"value":12},"quiz":{"prompt":"¿Qué costaría enviar 8 kg a 20 km?","opts":["14 €","16 €","18 €"],"answer":1,"why":"1,25·8 + 0,30·20 = 16 €."},"note":"La masa se fija en 8 kg. Observa cuánto sube la tarifa por cada kilómetro.","extra":true,"story":"Último enigma del taller: un coste con dos partes, una por peso y otra por distancia. Dos datos, dos incógnitas. Si lo resuelves, ya piensas como un ingeniero de K.","sector":6,"p":{"cost":true}},{"title":"Mapa de decisión","tag":"RECAP // MODELOS","ref":"96–105","lead":"Antes de calcular, identifica magnitudes, unidades, incógnita y aquello que debe permanecer constante.","formula":"¿Cociente constante?  ¿Producto constante?  ¿Varios factores?","steps":[["Directa","y₂ = y₁·(x₂/x₁)."],["Inversa","y₂ = y₁·(x₁/x₂)."],["Compuesta","Multiplica por cada factor directo o inverso."],["Repartos","Normaliza los pesos (o sus inversos) y verifica la suma."]],"scene":"compare","control":{"label":"Valor de x","min":1,"max":10,"value":3,"step":1},"quiz":null,"note":"Ampliación: comprueba las unidades y si el resultado tiene sentido antes de entregar.","extra":false,"story":"Antes del núcleo, repasa el mapa de decisión. ¿Cociente constante? Directa. ¿Producto constante? Inversa. ¿Varios factores? Compuesta. ¿Nada constante? Ni lo intentes con regla de tres.","sector":7,"p":{}},{"title":"Autoevaluación: fundamentos","tag":"07 // TEST","ref":"111","lead":"Prueba valores de M. Compara los dos modelos y observa qué ocurre con N cuando M se duplica.","formula":"RAZONES + TABLAS + CONSTANTES","steps":[["Razón 3/4","Propón tres parejas equivalentes."],["Proporciones","6/8 = 15/x; 28/8 = x/6; x/18 = 20/24."],["Tablas","Con M=1, N=20: completa para M=2,4,5 en ambos modelos."],["Identificación","M: 1,2,3,4,6; N: 48,24,16,12,8."]],"scene":"compare","control":{"label":"Magnitud M","min":1,"max":10,"value":4,"step":1},"quiz":{"prompt":"¿Cuánto vale x en 6/8 = 15/x?","opts":["12","20","24"],"answer":1,"why":"6x = 120; x = 20."},"note":"Soluciones de control: x = 20, 21, 15; directa 40,80,100; inversa 10,5,4; última tabla inversa.","extra":false,"story":"Protocolo de verificación. Las defensas del núcleo comprueban tus fundamentos. Respira y calcula.","sector":7,"p":{}},{"tag":"07 // TEST","ref":"111","extra":false,"title":"Autoevaluación: tablas y cálculo mental","lead":"Completa las tablas utilizando la constante de proporcionalidad y resuelve mentalmente los problemas de unidades.","formula":"y = k·x   |   k = 0,75","steps":[["Tabla con k = 4","A: 1, 2, 3, 5, 10, 15; B: 4, 8, 12, 20, 40, 60."],["Tabla con k = 0,75","A: 1, 3, 5, 10, 14, 28; B: 0,75; 2,25; 3,75; 7,5; 10,5; 21."],["Cálculo mental","Para recorrer 1 km, 4 km/h → 15 min; 6 km/h → 10 min. 0,75 kg por 2,40 €; 1,25 kg → 4 €."],["Reducción a la unidad","180 L en 6 min → 450 L en 15 min. 6 grifos en 50 min → 4 grifos en 75 min."]],"scene":"practice","control":{"label":"Magnitud A","min":1,"max":28,"value":10,"step":1},"quiz":{"prompt":"Con k = 0,75, ¿qué valor de A corresponde a B = 10,5?","opts":["7,875","14","15"],"answer":1,"why":"10,5 ÷ 0,75 = 14."},"note":"Los resultados aparecen como comprobación del procedimiento. En la tabla del simulador k = 0,75.","story":"Calcula de cabeza: con k = 0,75, cada valor de A tiene su pareja. El núcleo detecta las dudas.","sector":7,"p":{}},{"title":"Autoevaluación: aplicación","tag":"07 // TEST","ref":"111","lead":"Resuelve problemas combinando interpretación, unidades, proporcionalidad directa e inversa y compuesta.","formula":"PIENSA → CALCULA → COMPRUEBA","steps":[["Velocidad","70 km/h durante 6 h; regreso a 100 km/h."],["Escala","100 m en realidad ↔ 12,5 cm en plano; 4,5 cm → ?"],["Pienso","40 vacas en 7 días consumen 504 kg. ¿30 vacas en 10 días? ¿Y cuántas vacas consumen 270 kg en 5 días?"],["Repartos","Reparte 585 en partes directas e inversas a 3,4,6."]],"scene":"speed","control":{"label":"Número de vacas","min":1,"max":60,"step":1,"value":40},"quiz":{"prompt":"¿Cuánto pienso consumen 30 vacas en 10 días?","opts":["420 kg","540 kg","630 kg"],"answer":1,"why":"504/(40·7)=1,8 kg por vaca y día; 1,8·30·10=540."},"note":"Soluciones de control: 4 h 12 min; 36 m; 540 kg. Reparto directo: 135,180,270; inverso: 260,195,130. La cifra del último enunciado se interpreta como 585 por el reflejo. Para el apartado de 270 kg en 5 días: 30 vacas (270 ÷ 5 ÷ 1,8).","extra":false,"story":"Última comprobación antes del asalto. Vas a combinar todo lo que has aprendido. Lee bien el enunciado antes de elegir el modelo.","sector":7,"p":{"k":18}},{"title":"RETO FINAL: acceso al núcleo","tag":"07 // TEST","ref":"Ampliación","lead":"Supera el examen interactivo de la unidad. Las preguntas nuevas comprueban si sabes elegir el modelo, no solo aplicar fórmulas.","formula":"10 PREGUNTAS · RETROALIMENTACIÓN INMEDIATA","steps":[["Misión","Elige si quieres jugar con reloj."],["Objetivo","Resuelve preguntas de todos los bloques."],["Control","Puedes consultar tu puntuación y repetir el reto."],["Cierre","Explica un ejemplo de cada tipo de proporcionalidad."]],"scene":"city","control":null,"quiz":null,"note":"El reto final contiene preguntas originales, diseñadas como ampliación del material.","extra":false,"story":"Diez preguntas, tres escudos. Si pierdes los tres, puedes terminar la ronda como práctica. Tómate tiempo para leer cada corrección.","sector":7,"p":{}}],SEC=[{"id":"PRÓLOGO","name":"Arranque del sistema","color":"#51f3e7"},{"id":"S1","name":"Archivo de Razones","color":"#51f3e7"},{"id":"S2","name":"Fábrica Directa","color":"#6dff9b"},{"id":"S3","name":"Depósito Inverso","color":"#ff619d"},{"id":"S4","name":"Complejo Compuesto","color":"#f9dc79"},{"id":"S5","name":"Banco de Repartos","color":"#718dff"},{"id":"S6","name":"Taller del Ingenio","color":"#c88bff"},{"id":"NÚCLEO","name":"Núcleo K","color":"#ff8a3d"}],TEST=[{prompt:'Simplifica 18/24.',opts:['2/3','3/4','4/3'],answer:1,why:'Divide numerador y denominador por 6.'},{prompt:'7/5 = x/20. Halla x.',opts:['28','12','35'],answer:0,why:'5x=7·20, x=28.'},{prompt:'2 kg de arroz cuestan 5 €. ¿Cuánto cuestan 7 kg al mismo precio?',opts:['14 €','17,50 €','20 €'],answer:1,why:'Cada kg cuesta 2,50 €.'},{prompt:'6 impresoras tardan 4 horas en un trabajo. ¿3 impresoras iguales?',opts:['2 h','8 h','12 h'],answer:1,why:'6·4=3·8.'},{prompt:'Un depósito tiene volumen fijo. ¿Caudal y tiempo?',opts:['Directa','Inversa','Ninguna'],answer:1,why:'El producto caudal × tiempo es el volumen.'},{prompt:'Un aparcamiento cobra 2 € fijos más 1 €/h. ¿Coste y horas?',opts:['Directa','Inversa','Ninguna'],answer:2,why:'El coste tiene un término fijo.'},{prompt:'4 máquinas producen 240 piezas en 3 horas. ¿6 máquinas en 5 horas?',opts:['360','600','720'],answer:1,why:'240/(4·3)=20; 20·6·5=600.'},{prompt:'Reparte 120 en razón 1:2:3.',opts:['20,40,60','30,40,50','40,40,40'],answer:0,why:'120/6=20 por parte.'},{prompt:'Reparte 90 inversamente a 1 y 2.',opts:['30,60','45,45','60,30'],answer:2,why:'Los pesos inversos son 1 y 1/2, razón 2:1.'},{prompt:'Si duplicas la arista de un cubo, ¿qué factor tiene el volumen?',opts:['2','4','8'],answer:2,why:'2³=8.'}],BOOK=[{"p":94,"n":"Papiro","t":"Una reserva para todo el año","i":1,"q":"En el papiro de Rhind aparece este problema. Si 10 litros de grasa deben durar un año, ¿cuánta grasa puede usarse en un día?","a":"Si se reparte la reserva por igual entre 365 días, a cada día le corresponden 10/365 L. Convertimos primero los 10 L en 10 000 mL y dividimos entre 365. Se pueden usar unos 27,4 mL al día."},{"p":94,"n":"Comercio","t":"El préstamo en doblones","i":1,"q":"Si te presto 100 doblones durante un mes, me devolverás 106.\nSi me pides 200 doblones durante un año, me devolverás…","a":"El interés de un mes por 100 doblones es 106 − 100 = 6 doblones. Si cada mes se pagan intereses solo sobre el capital inicial, por 200 doblones son 12 al mes. En 12 meses se acumulan 12 × 12 = 144 de intereses. Se devuelven 200 + 144 = 344 doblones.\nEl enunciado no especifica cómo se acumulan los intereses. Si se añadieran al capital cada mes, habría que calcular 200 × 1,06¹² ≈ 402,44 doblones."},{"p":95,"n":"1","t":"Una hora en bicicleta","i":2,"q":"Marta y Samuel salen a entrenar en bicicleta. Marta mira su velocímetro-cuentakilómetros y hace algunos cálculos.\nSi en veinte minutos he recorrido 5 km, y sigo al mismo ritmo, ¿qué distancia recorreré en una hora?","a":"Una hora tiene 60 min. Caben 60 ÷ 20 = 3 tramos de 20 min. En cada uno recorre 5 km, así que en una hora recorrerá 3 × 5 = 15 km."},{"p":95,"n":"2","t":"Lectura del velocímetro","i":2,"q":"Marta ha recorrido 5 km en 20 minutos. ¿Qué lectura dará el velocímetro en la velocidad media?","a":"Los 20 min equivalen a 20/60 h = 1/3 h. La velocidad media es la distancia dividida por el tiempo, 5 ÷ (1/3) = 15 km/h."},{"p":95,"n":"3","t":"La ruta hasta Baena","i":2,"q":"Marta recorre 5 km en 20 minutos. A esa velocidad, ¿cuánto tardaré en recorrer un kilómetro? ¿Y en llegar al pueblo vecino, Baena, que está a 12 kilómetros?","a":"Para hacer 1 km emplea 20 ÷ 5 = 4 min. Para llegar a Baena necesita 12 × 4 = 48 min."},{"p":95,"n":"4","t":"La máquina agrícola y la furgoneta","i":2,"q":"Marta y Samuel recorren 5 km en 20 minutos. Baena está a 12 km. ¿Cuánto tardará, en el mismo recorrido que han hecho Marta y Samuel hasta el pueblo vecino, una máquina agrícola que los adelanta a una velocidad que triplica la suya? ¿Y una furgoneta que los adelanta a 60 km/h?","a":"En una hora los ciclistas recorren 15 km. La máquina va a 3 × 15 = 45 km/h. Para los 12 km necesita (12 ÷ 45) × 60 = 16 min. La furgoneta necesita (12 ÷ 60) × 60 = 12 min."},{"p":96,"n":"Ejemplo 1","t":"Marcos y su madre","i":3,"q":"Marcos tiene 14 años, su madre tiene 42 y su abuelo, 77. Calcula la razón entre la edad de Marcos y la de su madre.","a":"Dividimos la edad de Marcos entre la de su madre. La razón es 14/42 = 1/3, al dividir ambos términos entre 14."},{"p":96,"n":"Ejemplo 2","t":"Marcos y su abuelo","i":4,"q":"Marcos tiene 14 años y su abuelo, 77. Expresa la relación entre sus edades mediante una proporción.","a":"Dividimos 14 y 77 entre 7. La edad de Marcos es a la de su abuelo como 2 es a 11. Se cumple 14/77 = 2/11. Los productos cruzados coinciden, 14 × 11 = 77 × 2 = 154."},{"p":96,"n":"Ejemplo 3","t":"El término que falta","i":5,"q":"Calcula el término desconocido de la proporción 6/x = 15/25.","a":"El producto de los extremos es igual al de los medios. Por tanto, 6 × 25 = x × 15. De 150 = 15x se obtiene x = 150 ÷ 15 = 10."},{"p":96,"n":"1","t":"Elige la razón correcta","i":3,"q":"Elige la respuesta correcta en cada caso.\na) La razón de 5 y 15 es 1/2, 1/3 o 2/3.\nb) La razón de 24 y 36 es 2/3, 3/4 o 2/5.","a":"a) 5/15 = 1/3 al dividir los dos términos entre 5.\nb) 24/36 = 2/3 al dividir los dos términos entre 12."},{"p":96,"n":"2","t":"Tres parejas equivalentes","i":4,"q":"Escribe en tu cuaderno tres parejas de números cuya razón sea 2/5.","a":"Son válidas, por ejemplo, (2, 5), (4, 10) y (6, 15). Al multiplicar los dos términos por el mismo número se conserva la razón. Así, 2/5 = 4/10 = 6/15."},{"p":96,"n":"3","t":"Seis proporciones con incógnita","i":5,"q":"Calcula el término desconocido en cada proporción.\na) 1/3 = 5/x\nb) 6/9 = 10/x\nc) x/3 = 35/7\nd) 15/6 = x/14\ne) 14/x = 21/33\nf) 91/42 = x/9","a":"Iguala el producto de los extremos y el de los medios.\na) x = 3 × 5 = 15.\nb) 6x = 9 × 10, luego x = 90 ÷ 6 = 15.\nc) 7x = 3 × 35, luego x = 105 ÷ 7 = 15.\nd) 6x = 15 × 14, luego x = 210 ÷ 6 = 35.\ne) 21x = 14 × 33, luego x = 462 ÷ 21 = 22.\nf) 42x = 91 × 9, luego x = 819 ÷ 42 = 19,5."},{"p":96,"n":"4","t":"El peso de Marcos y su padre","i":5,"q":"La razón de los pesos de Marcos y su padre es de 3/5. Si Marcos pesa 45 kilos, ¿cuánto pesa su padre?","a":"La razón compara primero a Marcos con su padre. Si x es el peso del padre, 45/x = 3/5. De 3x = 45 × 5 obtenemos x = 75 kg."},{"p":97,"n":"Ejemplo 1","t":"El corredor de fondo","i":6,"q":"Un corredor de fondo avanza a la velocidad de 3 metros por segundo. Observa la distancia recorrida según pasa el tiempo y compara los cocientes.\nTiempo (s) | 1 | 2 | 3 | … | 6 | … | 24 | …\nDistancia (m) | 3 | 6 | 9 | … | 18 | … | 72 | …","a":"El cociente entre distancia y tiempo es 3/1 = 6/2 = 9/3 = 18/6 = 72/24 = 3. La constante de proporcionalidad es 3 m/s. Si multiplicas el tiempo por 8 al pasar de 3 a 24 s, la distancia pasa de 9 a 72 m."},{"p":97,"n":"Ejemplo 2","t":"El corredor de medio fondo","i":7,"q":"Un corredor de medio fondo ha avanzado 18 metros en 6 segundos. Si va a velocidad constante, ¿qué distancia recorrerá en 20 segundos?\nTiempo (s) | 1 | 6 | 20\nDistancia (m) | ? | 18 | ?","a":"En 1 segundo avanza 18 ÷ 6 = 3 m. En 20 segundos recorrerá 3 × 20 = 60 m."},{"p":97,"n":"1","t":"El grifo y las cajas de chinchetas","i":7,"q":"Copia, resuelve mentalmente y completa.\na) Un grifo arroja 12 litros de agua en 3 minutos.\nEn un minuto arroja … litros.\nEn 5 minutos arroja … litros.\nb) Tres cajas de chinchetas pesan 150 gramos.\nUna caja pesa … gramos.\n10 cajas pesan … gramos.","a":"a) En un minuto arroja 12 ÷ 3 = 4 L. En 5 minutos arroja 4 × 5 = 20 L.\nb) Una caja pesa 150 ÷ 3 = 50 g. Diez cajas pesan 50 × 10 = 500 g."},{"p":97,"n":"2","t":"Un litro de champú","i":7,"q":"¿A cómo sale el litro de champú? La botella contiene 30 cL y cuesta 2,70 €.\n1 litro = 100 cL.\nCapacidad (cL) | 30 | 10 | 100\nPrecio (€) | 2,70 | … | …","a":"Para pasar de 30 a 10 cL dividimos entre 3. Los 10 cL cuestan 2,70 ÷ 3 = 0,90 €. Al multiplicar por 10 obtenemos 100 cL y 0,90 × 10 = 9 €. El litro sale a 9 €."},{"p":98,"n":"Ejemplo 1","t":"La tabla del viñedo","i":8,"q":"Una viña produce, por término medio, 3,5 kilos de uva de cada cepa. Elige dos pares de valores. Comprueba que se forma una proporción con cualquier par de columnas.\nN.º de cepas | 1 | 2 | 3 | 4 | 5 | …\nCantidad (kg) | 3,5 | 7 | 10,5 | 14 | 17,5 | …","a":"Con 3 y 5 cepas se obtiene 3/10,5 = 5/17,5. Los productos cruzados son 3 × 17,5 = 10,5 × 5 = 52,5. También se puede escribir 3/5 = 10,5/17,5. Se cumple con cualquier par de columnas porque la cantidad de uva siempre es 3,5 veces el número de cepas."},{"p":98,"n":"Ejemplo 2","t":"Las próximas diez cepas","i":8,"q":"Una vendimiadora ha recolectado 14 kilos de uva en las 4 primeras cepas de la viña. ¿Cuántos kilos puede esperar de las próximas 10 cepas?\nN.º de cepas | Cantidad (kg)\n4 | 14\n10 | x","a":"Si el rendimiento medio se mantiene, planteamos 4/14 = 10/x. Al multiplicar en cruz obtenemos x = (14 × 10) ÷ 4 = 35. De 10 cepas puede esperar 35 kg."},{"p":99,"n":"Fija ideas 3","t":"Camisas, vacunas y botellas","i":9,"q":"Copia y completa cada uno de los esquemas.\na) En un taller de confección se han necesitado siete metros y medio de tela para confeccionar 6 camisas. ¿Cuántos metros de tela se necesitarán para cubrir un pedido de 80 camisas?\nTela (m) | N.º de camisas\n7,5 | 6\nx | 80\n7,5/x = □/□ → x = □/□ = □\nPara cubrir un pedido de 80 camisas, se necesitan … metros de tela.\nb) Un granjero ha gastado 260 € en 325 dosis de vacuna para su ganado. ¿Cuánto debe gastar aún si necesita adquirir 180 dosis más?\nN.º de dosis | Gasto (€)\n325 | …\n180 | x\n□/180 = □/x → x = □/□ = □\nc) Una embotelladora llena 750 botellas en 15 min. ¿Cuánto tardará en llenar 1 800 botellas?\nN.º de botellas | Tiempo (min)\n… | …\n… | x\n□/□ = □/x → x = □/□ = □","a":"a) 7,5/x = 6/80. Multiplicamos en cruz y despejamos x = (7,5 × 80) ÷ 6 = 100 m de tela.\nb) A 325 dosis les corresponden 260 €. Así, 325/180 = 260/x. Se deben gastar (260 × 180) ÷ 325 = 144 € más.\nc) A 750 botellas les corresponden 15 min y a 1 800, x min. De 750/1800 = 15/x resulta x = (1800 × 15) ÷ 750 = 36 min."},{"p":99,"n":"1","t":"Galletas, agua y tierra","i":7,"q":"Resuelve por reducción a la unidad.\na) Tres cajas de galletas pesan 1 200 gramos. ¿Cuánto pesan dos cajas?\nb) Un grifo tarda 40 segundos en llenar una garrafa de 5 litros. ¿Cuánto tardará en llenar un bidón de 12 litros?\nc) Una máquina excavadora ha movido 25 toneladas de tierra en 5 horas. ¿Cuántas toneladas mueve en 3 horas?","a":"a) Una caja pesa 1200 ÷ 3 = 400 g. Dos cajas pesan 2 × 400 = 800 g.\nb) Tarda 40 ÷ 5 = 8 s por litro. Para 12 L tarda 12 × 8 = 96 s, es decir, 1 min y 36 s.\nc) En una hora mueve 25 ÷ 5 = 5 t. En 3 horas mueve 3 × 5 = 15 t."},{"p":99,"n":"2","t":"Un camión a 90 km/h","i":9,"q":"Resuelve, primero por reducción a la unidad y, después, mediante la regla de tres.\nUn camión avanza por una carretera a 90 km/h. ¿Qué distancia recorrerá en los próximos 5 minutos?\na) Reducción a la unidad. En una hora (60 min) recorre 90 km. En un minuto recorre … km. En 5 minutos recorre … km.\nb) Regla de tres.\nTiempo (min) | Distancia (km)\n60 | 90\n5 | x","a":"a) En un minuto recorre 90 ÷ 60 = 1,5 km. En 5 minutos recorre 5 × 1,5 = 7,5 km.\nb) 60/5 = 90/x. Por tanto, x = (90 × 5) ÷ 60 = 7,5 km."},{"p":99,"n":"3","t":"La cosecha de 362 parras","i":8,"q":"En una viña, de la vendimia de las 10 primeras parras se han obtenido 125 kilos de uva. ¿Qué cosecha cabe esperar de toda la viña, que tiene 362 parras?","a":"Se obtienen, de media, 125 ÷ 10 = 12,5 kg por parra. Si se mantiene ese rendimiento, se pueden esperar 362 × 12,5 = 4 525 kg de uva en total."},{"p":99,"n":"4","t":"El litro de aceite","i":9,"q":"Una botella de 75 centilitros de aceite cuesta 3,80 €. ¿A cómo sale el litro?","a":"75 cL son 0,75 L. El precio por litro es 3,80 ÷ 0,75 = 5,0666… €/L. Redondeado a céntimos, sale a 5,07 €/L."},{"p":99,"n":"5","t":"Pan para el comedor escolar","i":7,"q":"En un comedor escolar con 45 comensales, se consumieron ayer 2,7 kilos de pan. ¿Cuántos kilos se consumirán hoy con 60 comensales?","a":"Cada comensal consumió de media 2,7 ÷ 45 = 0,06 kg, que son 60 g. Si se mantiene esa media, 60 comensales consumirán 60 × 0,06 = 3,6 kg."},{"p":99,"n":"6","t":"La gripe en el colegio","i":7,"q":"En un colegio que tiene 480 estudiantes, tres de cada diez han tenido gripe. ¿Cuántos estudiantes han sufrido esa enfermedad?\nEl reflejo dificulta la lectura de «tres de cada diez».","a":"Con la lectura de tres de cada diez, se forman 480 ÷ 10 = 48 grupos de diez. Habrían tenido gripe 48 × 3 = 144 estudiantes."},{"p":99,"n":"7","t":"La constante y los valores a, b y c","i":6,"q":"Obtén la constante de proporcionalidad y los valores de a, b y c en esta tabla de proporcionalidad directa.\n3 | 4 | 5 | 6\na | 1,8 | b | c\nLectura provisional de la tabla por el reflejo de la foto.","a":"Con la tabla transcrita, al dividir la fila inferior entre la superior se obtiene k = 1,8 ÷ 4 = 0,45. Multiplicamos cada dato de la primera fila por k.\na = 3 × 0,45 = 1,35.\nb = 5 × 0,45 = 2,25.\nc = 6 × 0,45 = 2,7."},{"p":99,"n":"8","t":"El coste de enviar un paquete","i":9,"q":"Una empresa de mensajería nos ha cobrado 6,40 € por llevar a cierta dirección un paquete de 2 kg. Suponiendo que el coste del servicio dependiera solo del peso y de la distancia, ¿cuánto nos habría costado trasladar el paquete si este hubiera pesado 3,75 kg?\nLectura provisional de 6,40 € y 2 kg por el reflejo de la foto.","a":"Si el trayecto es el mismo y la tarifa es directamente proporcional al peso, con esos datos el coste por kilo es 6,40 ÷ 2 = 3,20 €/kg. Enviar 3,75 kg costaría 3,75 × 3,20 = 12 €. Que el coste dependa del peso y de la distancia no garantiza por sí solo esa proporcionalidad."},{"p":100,"n":"Ejemplo 1","t":"Las reservas del embalse","q":"Un embalse tiene reservas de agua para abastecer a una población de 2 000 habitantes durante 6 meses. Veamos cómo variaría el tiempo de abastecimiento si cambiara el número de habitantes.\nN.º de habitantes | 1 000 | 2 000 | 3 000 | 4 000 | 6 000 | 12 000\nTiempo (meses) | 12 | 6 | 4 | 3 | 2 | 1","a":"La reserva da para 2 000 × 6 = 12 000 habitantes·mes. Divide 12 000 entre la población para obtener los meses. Al pasar de 2 000 a 1 000 habitantes, el tiempo se duplica. Al pasar de 1 000 a 3 000, se divide entre 3. Al pasar de 3 000 a 12 000, se divide entre 4.","i":10},{"p":100,"n":"Ejemplo 2","t":"Alfalfa para las vacas","q":"Un granjero tiene alfalfa en el almacén para alimentar a sus 3 vacas durante 10 días. ¿Cuánto le duraría el forraje si tuviera 5 vacas?\nN.º de vacas | 1 | 3 | 5\nTiempo (días) | ? | 10 | ?","a":"Una vaca tardaría 10 × 3 = 30 días en consumir el forraje. Para 5 vacas duraría 30 ÷ 5 = 6 días.\nN.º de vacas | 1 | 2 | 3 | 5 | 10 | 30\nTiempo (días) | 30 | 15 | 10 | 6 | 3 | 1\nEl producto siempre es 30. De 2 × 15 = 5 × 6 obtenemos 2/6 = 5/15 o bien 2/5 = 6/15.","i":11},{"p":101,"n":"Ejemplo","t":"Del pueblo a la aldea","q":"Un ciclista, a 20 km/h, tarda 30 minutos en ir de un pueblo a la aldea vecina. ¿Cuánto tardará un motorista, a 50 km/h?\nVelocidad (km/h) | Tiempo (min)\n20 | 30\n50 | x","a":"La distancia es la misma y el tiempo disminuye al aumentar la velocidad. Invierte una de las razones. Así, 20/50 = x/30 o bien 50/20 = 30/x. El motorista tarda x = 20 × 30 ÷ 50 = 12 minutos.","i":12},{"p":101,"n":"Fija ideas 1","t":"La descarga del camión","q":"Copia y completa, resolviendo primero por reducción a la unidad y, después, mediante la regla de tres.\nTres trabajadores descargan un camión en 4 horas. ¿Cuánto tardarían si solo fueran dos?\na) Reducción a la unidad.\nTres trabajadores tardan → 4 horas\nUn solo trabajador tardaría → 4 h × … = … h\nDos trabajadores tardarían → … h\nb) Regla de tres inversa.\nN.º de trabajadores | Tiempo (h)\n3 | 4\n2 | x\n3/2 = x/4 → x = (□ × □)/□ = □","a":"a) Un trabajador tardaría 4 × 3 = 12 h. Dos trabajadores tardarían 12 ÷ 2 = 6 h.\nb) La carga es la misma. Por proporcionalidad inversa, 3/2 = x/4 y x = 3 × 4 ÷ 2 = 6 h. Se cumplen las 12 horas de trabajo acumulado en ambos casos.","i":12},{"p":101,"n":"1","t":"Tres proporciones inversas","q":"Construye tres proporciones diferentes con los valores de esta tabla de proporcionalidad inversa.\nMagnitud A | 1 | 2 | 4 | 5\nMagnitud B | 40 | 20 | 10 | 8","a":"Invierte el orden de los valores de B al comparar dos columnas. Tres posibles proporciones son 1/2 = 20/40, 2/4 = 10/20 y 4/5 = 8/10. En cada columna, A × B = 40.","i":10},{"p":101,"n":"2","t":"Tractores en el campo","q":"Un tractor ara un campo en 15 horas.\na) ¿Cuánto tardarían dos tractores?\nb) ¿Y tres tractores?\nc) ¿Y cuatro tractores?","a":"Si todos trabajan al mismo ritmo, hacen falta 15 tractor·hora. Divide el tiempo entre el número de tractores.\na) 15 ÷ 2 = 7,5 h = 7 h 30 min.\nb) 15 ÷ 3 = 5 h.\nc) 15 ÷ 4 = 3,75 h = 3 h 45 min.","i":11},{"p":101,"n":"3","t":"Limpieza de un parque","q":"Tres operarios limpian un parque en 7 horas. ¿Cuánto tardarán en hacer el mismo trabajo 7 operarios?","a":"El trabajo requiere 3 × 7 = 21 horas de una persona. Siete operarios al mismo ritmo tardarán 21 ÷ 7 = 3 horas.","i":11},{"p":101,"n":"4","t":"El caudal del conducto","q":"Un conducto de agua, con un caudal de 3 litros por segundo, tarda 20 minutos en llenar un depósito. ¿Cuánto tardaría con un caudal de 2 litros por segundo?","a":"20 min = 1 200 s. El depósito tiene 3 × 1 200 = 3 600 L. Con 2 L/s se tarda 3 600 ÷ 2 = 1 800 s, es decir, 30 min.","i":10},{"p":101,"n":"5","t":"En coche, camión y tren","q":"Un coche, a 80 km/h, tarda 2 h en llegar a Barcelona.\na) ¿Cuánto tardaría un camión, a 40 km/h?\nb) ¿Y un tren de alta velocidad, a 160 km/h?\nEl reflejo dificulta leer las velocidades de a) y b). Se han interpretado como 40 y 160 km/h.","a":"El trayecto mide 80 × 2 = 160 km. Para una velocidad v en km/h, divide 160 entre v para obtener el tiempo en horas.\na) Si son 40 km/h, 160 ÷ 40 = 4 h.\nb) Si son 160 km/h, 160 ÷ 160 = 1 h.","i":12},{"p":101,"n":"6","t":"Mensajería urgente","q":"Una empresa de mensajería nos ha cobrado 6,40 € por un servicio con plazo de entrega estándar de una semana. Suponiendo que el coste es inversamente proporcional al plazo de entrega, ¿cuánto nos habría costado si hubiéramos contratado la entrega en 48 horas?\nEl importe se lee como 6,40 € bajo el reflejo.","a":"Una semana son 7 × 24 = 168 h. Al reducir el plazo a 48 h, multiplicamos el precio por 168/48 = 3,5. Con el importe leído, el precio sería 6,40 × 3,5 = 22,40 €.","i":12},{"p":101,"n":"7","t":"Completa la tabla inversa","q":"Copia y completa esta tabla de proporcionalidad inversa.\nMagnitud A | 1 | 2 | 3 | 4 | … | … | 10\nMagnitud B | 30 | 15 | … | … | 6 | 5 | …\nHay reflejo en las columnas centrales. La lectura de 4 y 6 es provisional.","a":"Se mantiene A × B = 1 × 30 = 2 × 15 = 30. Divide 30 entre el dato de la otra fila.\nMagnitud A | 1 | 2 | 3 | 4 | 5 | 6 | 10\nMagnitud B | 30 | 15 | 10 | 7,5 | 6 | 5 | 3","i":11},{"p":102,"n":"Ejemplo","t":"Verdura en el comedor escolar","q":"En un comedor escolar con 60 comensales se han consumido 36 kilos de verdura en tres semanas. ¿Cuántos kilos de verdura se consumirán, en cuatro semanas, con 80 comensales?\na) Primero, analiza el problema. Identifica las magnitudes que intervienen. Ordena las magnitudes, los datos y la incógnita. Identifica el tipo de proporcionalidad, directa o inversa, que liga cada magnitud con la que lleva la incógnita.\nb) A continuación, resuelve.\nc) Automatiza el proceso.","a":"a) La cantidad de verdura es directamente proporcional tanto al número de comensales como al de semanas, manteniendo fija la otra magnitud.\nComensales | Semanas | Kilos\n60 | 3 | 36\n80 | 4 | x\nb) Para 60 comensales en una semana se necesitan 36 ÷ 3 = 12 kg. Para un comensal, 12 ÷ 60 = 0,2 kg semanales. Para 80, 0,2 × 80 = 16 kg por semana. En cuatro semanas, 16 × 4 = 64 kg.\nc) (60/80) × (3/4) = 36/x. Por tanto, x = (80 × 4 × 36)/(60 × 3) = 64 kg de verdura.","i":14},{"p":103,"n":"Fija ideas 1","t":"Cebada para los caballos","q":"Revisa el proceso que se propone en el siguiente problema. Después, copia y completa.\nUn ranchero ha necesitado 400 kilos de cebada para alimentar a sus 15 caballos durante 8 días. ¿Durante cuántos días podría alimentar a 25 caballos con 500 kilos de cebada?\na) Identifica las magnitudes y las relaciones de proporcionalidad. Después, ordena los datos. Intervienen los kilos de …, el número de … y los días que dura la cebada (lleva la incógnita).\nCuantos más kilos de cebada haya, más días dura. Cuantos más caballos haya, menos días dura la cebada.\nKilos de cebada | N.º de caballos | Días\n400 | … | 8\n… | … | x\nb) Resuelve razonadamente.\nc) Automatiza el proceso.","a":"a) Los días son directamente proporcionales a los kilos de cebada e inversamente proporcionales al número de caballos.\nKilos de cebada | N.º de caballos | Días\n400 | 15 | 8\n500 | 25 | x\nb) Con 400 kg come un caballo durante 8 × 15 = 120 días. Con 100 kg, durante 120 ÷ 4 = 30 días. Con 500 kg, durante 30 × 5 = 150 días. Para 25 caballos, dura 150 ÷ 25 = 6 días.\nc) Invierte la razón de los caballos. Así, (400/500) × (25/15) = 8/x. Despejando, x = (500 × 15 × 8)/(400 × 25) = 6 días.","i":16},{"p":103,"n":"1","t":"La zanja de la excavadora","q":"Una excavadora, trabajando 10 horas al día, abre una zanja de 1 000 metros en 8 días. ¿Cuánto tardaría en abrir una zanja de 600 metros, trabajando 12 horas al día?\nTen en cuenta que para abrir más metros de zanja se necesitan más días. Trabajando más horas al día se tarda menos días.","a":"La excavadora trabaja 10 × 8 = 80 h para abrir 1 000 m. En una hora abre 1 000 ÷ 80 = 12,5 m. Necesita 600 ÷ 12,5 = 48 h. A 12 h diarias, tardará 48 ÷ 12 = 4 días.","i":16},{"p":103,"n":"2","t":"La cuadrilla de albañiles","q":"Una cuadrilla de albañiles, trabajando 10 horas al día, ha construido 600 m² de pared en 15 días. ¿Cuántos metros cuadrados construirá en 18 días trabajando 8 horas diarias?\nTen en cuenta que trabajando más días se construyen más metros de pared. Trabajando más horas al día se construyen más metros.\nEl reflejo impide confirmar el número de días. La lectura de 15 y 18 es provisional.","a":"Los metros cuadrados dependen directamente de los días y de las horas diarias. Multiplica 600 por la razón entre los días nuevos y los iniciales y por 8/10. Si los plazos son 15 y 18 días, se construyen 600 ÷ (15 × 10) = 4 m² por hora. En 18 × 8 = 144 h se construirán 144 × 4 = 576 m².","i":17},{"p":104,"n":"Ejemplo 1","t":"Alquiler de un taladro","q":"Tres amigos aficionados al bricolaje alquilan un taladro para hacer arreglos en casa. El primero lo utiliza durante dos días y se lo pasa al segundo, que lo tiene cinco días. Después lo recibe el tercero, que lo usa durante tres días y lo devuelve a la tienda. ¿Cuánto debe poner cada uno para pagar los 60 € que cuesta en total el alquiler?\nDías | 2 | 5 | 3 | 10 | 1\nCoste (€) | x | y | z | 60 | 6","a":"El taladro se usa 2 + 5 + 3 = 10 días. Cada día cuesta 60 ÷ 10 = 6 €. El primero pone 2 × 6 = 12 €, el segundo 5 × 6 = 30 € y el tercero 3 × 6 = 18 €. Se cumple 12 + 30 + 18 = 60 y también 2/12 = 5/30 = 3/18.","i":18},{"p":104,"n":"Ejemplo 2","t":"Reparto inverso de 190","q":"Repartir 190 en partes inversamente proporcionales a 2, 4 y 5.","a":"Repartimos 190 en partes directamente proporcionales a 1/2, 1/4 y 1/5. La suma es (10 + 5 + 4)/20 = 19/20. Por tanto, p = 190 ÷ (19/20) = 200. Las partes son 200 × 1/2 = 100, 200 × 1/4 = 50 y 200 × 1/5 = 40. Suman 190 y cumplen 2 × 100 = 4 × 50 = 5 × 40.","i":19},{"p":105,"n":"Fija ideas 1","t":"Dos repartos para completar","q":"Copia y completa.\na) Reparte 180 en partes directamente proporcionales a 2, 5 y 8.\n2 + 5 + 8 = 15 | 1 | 2 | 5 | 8\n180 | p | x | y | z\np = 180 ÷ 15 = …\nx = 2 × … = …\ny = … × … = 60\nz = 8 × … = …\nLas partes de 180 son, respectivamente, …, 60 y …\nb) Reparte 325 en partes inversamente proporcionales a 2, 3 y 4.\n1/2 + 1/3 + 1/4 = 13/12 | 1 | 1/2 | 1/3 | 1/4\n325 | p | x | y | z\np = 325 ÷ (13/12) = …\nx = (1/2) × … = 150\ny = … × … = …\nz = (1/4) × … = …\nLas partes de 325 son, respectivamente, 150, … y …","a":"a) p = 180 ÷ 15 = 12. Multiplica cada peso por 12. Se obtiene x = 2 × 12 = 24, y = 5 × 12 = 60 y z = 8 × 12 = 96. La suma es 180.\nb) p = 325 ÷ (13/12) = 300. Usa los inversos. Así, x = 300/2 = 150, y = 300/3 = 100 y z = 300/4 = 75. La suma es 325.","i":18},{"p":105,"n":"Fija ideas 2","t":"El pago por el buzoneo","q":"Tres amigas han trabajado esta tarde buzoneando propaganda. Ana ha distribuido cuatro paquetes, Begoña, seis, y Carmen, ocho. ¿Cómo repartirán los 90 € recibidos por el trabajo?\nEn total han repartido → 4 + 6 + 8 = … paquetes\nPor cada paquete les han pagado → 90 ÷ … = … €\nPlantilla original de la página\nAna recibirá → 4 × … = … €\nCarmen recibirá → 6 × … = … €\nBegoña recibirá → 8 × … = … €\nLa plantilla intercambia los nombres de Begoña y Carmen respecto al enunciado.","a":"Según el enunciado, han repartido 4 + 6 + 8 = 18 paquetes. Por cada uno reciben 90 ÷ 18 = 5 €. Ana cobra 4 × 5 = 20 €, Begoña 6 × 5 = 30 € y Carmen 8 × 5 = 40 €. La suma es 90 €. Para que la plantilla coincida con el enunciado, intercambia los nombres de sus dos últimas líneas.","i":18},{"p":105,"n":"Fija ideas 3","t":"Una paga extra","q":"Una madre decide repartir entre sus tres hijos una paga extra de 70 € como premio por las buenas notas obtenidas. Pero les dice que cada uno recibirá una cantidad inversamente proporcional al número de días que olvidó hacer su cama.\nDavid → 1 día\nIsabel → 2 días\nÓscar → 4 días\n¿Cuánto le tocará a cada uno?\nReparte 70 en partes directamente proporcionales a los inversos de esos números.\n1 + 1/2 + 1/4 = 7/4 | 1 | 1/2 | 1/4\n70 | x | y | z\np = … ÷ (7/4) = …\nDavid → x = 1 × … = …\nIsabel → y = (1/2) × … = …\nÓscar → z = (1/4) × … = …","a":"p = 70 ÷ (7/4) = 40 €. David recibe 1 × 40 = 40 €, Isabel (1/2) × 40 = 20 € y Óscar (1/4) × 40 = 10 €. Los tres importes suman 70 € y los productos por los días son iguales.","i":19},{"p":105,"n":"1","t":"El apartamento de la costa","q":"Tres familias alquilan conjuntamente un apartamento en la costa por 1 200 euros para 20 días. Los Rodríguez lo disfrutan durante la primera semana, los Riveiro, los 6 días siguientes y, el resto del tiempo, los Ochoa. ¿Cuánto debe pagar cada familia por la estancia?","a":"Los Rodríguez lo usan 7 días, los Riveiro 6 y los Ochoa 20 − 7 − 6 = 7 días. El coste diario es 1 200 ÷ 20 = 60 €. Pagan, respectivamente, 7 × 60 = 420 €, 6 × 60 = 360 € y 7 × 60 = 420 €.","i":18},{"p":105,"n":"2","t":"El concurso de televisión","q":"Un concurso de televisión está dotado con un premio de 22 000 € que se repartirá entre los tres primeros clasificados de forma que la cantidad asignada a cada uno sea inversamente proporcional al puesto en el que se ha clasificado, primero, segundo y tercero. ¿Cuánto se lleva cada concursante?","a":"Los inversos de los puestos son 1, 1/2 y 1/3. Multiplica los tres por 6 para obtener pesos enteros de 6, 3 y 2. Son 11 partes y cada una vale 22 000 ÷ 11 = 2 000 €. El primer concursante recibe 12 000 €, el segundo 6 000 € y el tercero 4 000 €.","i":19},{"p":106,"n":"1","t":"Parejas con la misma razón","q":"Escribe tres parejas de números en cada caso.\na) Su razón es 2/3.\nb) Están en relación de cinco a uno.\nc) Están en razón de tres a cuatro.","a":"Multiplica los dos términos de cada razón por el mismo número. Por ejemplo, por 1, por 2 y por 3.\na) (2, 3), (4, 6), (6, 9).\nb) (5, 1), (10, 2), (15, 3).\nc) (3, 4), (6, 8), (9, 12).","i":3},{"p":106,"n":"2","t":"Nueve incógnitas","q":"Calcula x en las siguientes proporciones.\na) 6/9 = 10/x\nb) 6/4 = x/6\nc) 8/x = 12/15\nd) x/21 = 4/28\ne) x/39 = 30/65\nf) 14/x = 49/42\ng) 15/24 = 55/x\nh) 42/54 = x/63\ni) 16/x = 32/16","a":"Iguala los productos cruzados y despeja x en cada caso.\na) x = 9 × 10 ÷ 6 = 15.\nb) x = 6 × 6 ÷ 4 = 9.\nc) x = 8 × 15 ÷ 12 = 10.\nd) x = 21 × 4 ÷ 28 = 3.\ne) x = 39 × 30 ÷ 65 = 18.\nf) x = 14 × 42 ÷ 49 = 12.\ng) x = 24 × 55 ÷ 15 = 88.\nh) x = 42 × 63 ÷ 54 = 49.\ni) x = 16 × 16 ÷ 32 = 8.","i":5},{"p":106,"n":"3","t":"El mayor de dos números","q":"Dos números están en relación de 3 a 5 y el menor es 12. ¿Cuál es el mayor?","a":"Tres partes valen 12. Una parte vale 12 ÷ 3 = 4, así que el mayor es 5 × 4 = 20.","i":4},{"p":106,"n":"4","t":"El menor de dos números","q":"Dos números están en relación de 2 a 5 y el mayor es 25. ¿Cuál es el menor?","a":"Cinco partes valen 25. Una parte vale 25 ÷ 5 = 5, así que el menor es 2 × 5 = 10.","i":4},{"p":106,"n":"5","t":"¿Directa, inversa o ninguna?","q":"Indica cuáles de estos pares de magnitudes guardan una relación de proporcionalidad directa, cuáles de proporcionalidad inversa y cuáles no son proporcionales.\na) La velocidad de un autobús en la autopista y la distancia que recorre en un minuto.\nb) El caudal de una fuente y el tiempo que tarda en llenar una cisterna.\nc) El número de entradas vendidas en un cine y el dinero recaudado.\nd) La edad de una persona y su altura.\ne) La altura de una persona y su peso.\nf) El tiempo que permanece abierto un grifo y la cantidad de agua que arroja.\ng) El número de páginas de un libro y su precio.","a":"a) Directa. En un minuto, el doble de velocidad da el doble de distancia.\nb) Inversa. Para una misma cisterna, caudal × tiempo = volumen.\nc) Directa si todas las entradas cuestan lo mismo.\nd) Ninguna. Al duplicar la edad, la altura no sigue un factor fijo.\ne) Ninguna. Dos personas de la misma altura pueden pesar distinto.\nf) Directa si el caudal es constante. Volumen = caudal × tiempo.\ng) Ninguna en general. El precio también depende de la edición y otros costes.","i":13},{"p":106,"n":"6","t":"Tablas directas y constantes","q":"Completa en tu cuaderno estas tablas de proporcionalidad directa. ¿Cuál es la constante de proporcionalidad en cada una?\na)\n1 | 2 | 3 | 7 | …\n5 | 10 | … | … | 60\nb)\n1 | 2 | 3 | 4 | …\n… | 5 | … | 10 | 25","a":"Divide el número de la fila inferior por el de la superior en una columna completa. Para hallar un dato de arriba, divide el de abajo entre k.\na) k = 5 ÷ 1 = 5.\n1 | 2 | 3 | 7 | 12\n5 | 10 | 15 | 35 | 60\nb) k = 5 ÷ 2 = 2,5.\n1 | 2 | 3 | 4 | 10\n2,5 | 5 | 7,5 | 10 | 25","i":6},{"p":106,"n":"7","t":"La constante 0,35","q":"Completa en tu cuaderno la tabla de proporcionalidad directa sabiendo que la constante es 0,35.\nA | 1 | 2 | 3 | 5 | 10 | 15\nB | … | … | … | … | … | …","a":"En cada columna, B = 0,35 × A.\nA | 1 | 2 | 3 | 5 | 10 | 15\nB | 0,35 | 0,70 | 1,05 | 1,75 | 3,50 | 5,25","i":26},{"p":106,"n":"8","t":"Tablas inversas","q":"Completa en tu cuaderno estas tablas de proporcionalidad inversa.\na)\n1 | 2 | 4 | 5 | …\n20 | 10 | … | … | 2\nb)\n1 | 2 | 3 | 4 | …\n… | 18 | … | 9 | 6","a":"Multiplica los dos datos de una columna completa. Divide ese producto entre el dato conocido para completar cada hueco.\na) k = 1 × 20 = 20.\n1 | 2 | 4 | 5 | 10\n20 | 10 | 5 | 4 | 2\nb) k = 2 × 18 = 36.\n1 | 2 | 3 | 4 | 6\n36 | 18 | 12 | 9 | 6","i":10},{"p":106,"n":"9","t":"Tres proporciones directas","q":"Escribe tres proporciones diferentes con los valores de esta tabla de proporcionalidad directa.\nMagnitud A | 2 | 3 | 5 | 6\nMagnitud B | 10 | 15 | 25 | 30","a":"Cada valor de B es cinco veces el de A. Si comparas dos columnas, mantén el mismo orden en las dos filas.\n2/3 = 10/15\n3/5 = 15/25\n5/6 = 25/30","i":4},{"p":106,"n":"10","t":"Tres proporciones inversas","q":"Escribe tres proporciones diferentes con los valores de esta tabla de proporcionalidad inversa.\nMagnitud A | 2 | 3 | 4 | 6\nMagnitud B | 36 | 24 | 18 | 12","a":"En todas las columnas A × B = 72. Al comparar dos columnas, invierte el orden en la segunda fila.\n2/3 = 24/36\n3/4 = 18/24\n4/6 = 12/18","i":12},{"p":106,"n":"11","t":"Verdadero o falso","q":"¿Verdadero o falso?\na) La razón de dos números no puede ser un número entero.\nb) Si la razón de a y b es la unidad, entonces a = b.\nc) La razón de a y b es igual a la razón de b y a.\nd) Una proporción es la igualdad de dos fracciones equivalentes.\ne) La proporción a/b = c/d da la misma información que d/b = c/a.\nf) En la proporción a/b = c/d, si a = d, entonces b = c.\ng) En la proporción a/b = c/d, si a = b, entonces c = d.","a":"Considera razones con denominadores distintos de cero.\na) Falso. Por ejemplo, 12/4 = 3.\nb) Verdadero. Si a/b = 1, al multiplicar por b se obtiene a = b.\nc) Falso. Por ejemplo, 2/3 ≠ 3/2.\nd) Verdadero. Las fracciones equivalentes tienen el mismo valor.\ne) Verdadero cuando ambas expresiones están definidas. Las dos equivalen a a × d = b × c.\nf) Falso. En 2/1 = 4/2 los extremos son iguales y los medios son distintos.\ng) Verdadero. Si a = b, entonces c/d = 1, por lo que c = d.","i":4},{"p":107,"n":"12","t":"Naranjas y bueyes","q":"Copia los esquemas, decide en cada caso si la proporcionalidad es directa o inversa y completa.\na) Por 3 kilos de naranjas pagamos ayer 2,40 €. ¿Cuánto pagaremos hoy por 5 kilos, si siguen al mismo precio?\nPeso (kg) | Coste (€)\n3 | 2,40\n1 | 2,40 ÷ …\n5 | … × 5\nb) Tres bueyes consumen un saco de pienso en 10 días. ¿Cuánto duraría el saco si fueran cinco bueyes?\nN.º de bueyes | Tiempo (días)\n3 | 10\n1 (más tiempo) | … × 3\n5 (menos tiempo) | … ÷ 5","a":"a) Directa. El kilo cuesta 2,40 ÷ 3 = 0,80 €. Por 5 kg pagaremos 0,80 × 5 = 4 €.\nb) Inversa. A un buey le duraría 10 × 3 = 30 días. A cinco les durará 30 ÷ 5 = 6 días.","i":11},{"p":107,"n":"13","t":"Desagües y planos","q":"Resuelve como en la actividad anterior. Decide el tipo de proporcionalidad y pasa por la unidad.\na) Una piscina tiene tres desagües iguales. Si se abren dos, se vacía en 45 minutos. ¿Cuánto tardará si se abren los tres?\nb) La longitud del salón de una vivienda mide 6 m en la realidad y 10 cm en el plano. ¿Cuál será su anchura real si en el plano mide 8 cm?","a":"a) Inversa. Un desagüe tardaría 2 × 45 = 90 min. Con los tres abiertos se tarda 90 ÷ 3 = 30 min.\nb) Directa. Cada centímetro del plano representa 6 ÷ 10 = 0,6 m. La anchura es 8 × 0,6 = 4,8 m.","i":24},{"p":107,"n":"14","t":"Una corredora y una bomba","q":"Copia cada esquema, decide si la proporcionalidad es directa o inversa y comprueba el resultado indicado.\na) Una corredora de fondo ha avanzado 3,5 kilómetros en 14 minutos. Si sigue al mismo ritmo, ¿cuánto tardará en recorrer los próximos 10 kilómetros?\nDistancia (km) | Tiempo (min)\n3,5 | 14\n10 | x\nx = (… × …) ÷ … = 40 min\nb) Una bomba que aporta un caudal de 2,4 litros por minuto tarda 12 horas en llenar un pilón. ¿Cuánto tardaría si se sustituyera por otra de 3,2 L/min?\nCaudal (L/min) | Tiempo (min)\n2,4 | 12\n3,2 | x\nx = (… × …) ÷ … = 9 h\nAtención al encabezado del tiempo en la segunda tabla. Comprueba las unidades.","a":"a) Directa. Si mantiene su ritmo, x = 10 × 14 ÷ 3,5 = 40 min.\nb) Inversa. La tabla original lleva «Tiempo (min)», aunque los datos 12 y 9 son horas. Con el encabezado corregido «Tiempo (h)», x = 2,4 × 12 ÷ 3,2 = 9 h. Si conservas los minutos, usa 720 min y obtendrás 540 min, equivalentes a 9 h.","i":12},{"p":107,"n":"15","t":"Moto, furgoneta y botellas","q":"Resuelve como en la actividad anterior. Decide el tipo de proporcionalidad y aplica la regla de tres.\na) Una moto, a 60 km/h, tarda un cuarto de hora en ir desde A hasta B. ¿Cuánto tardaría una furgoneta de reparto a 75 km/h?\nb) Una máquina embotelladora llena 450 botellas en 15 minutos. ¿Cuánto tardará en llenar 3000 botellas?","a":"a) Inversa para el mismo trayecto. Un cuarto de hora son 15 min. El tiempo es 60 × 15 ÷ 75 = 12 min.\nb) Directa a ritmo constante. Se necesitan 3000 × 15 ÷ 450 = 100 min, es decir, 1 h 40 min.","i":12},{"p":107,"n":"16","t":"Tres soluciones para el pilón","q":"Analiza y explica las distintas resoluciones del siguiente problema. Si hay errores, corrígelos.\nUna fuente ha llenado un pilón de 10 m³ en una hora y cuarto. ¿Cuánto tardaría si el pilón tuviera una capacidad de 18 m³?\nResolución 1. Para 10 m³ se emplean (1 + 1/4) h = 75 min. Se calcula el tiempo de 1 m³ dividiendo entre 10 y después se multiplica por 18.\nResolución 2. Para 10 m³ se emplean 1,25 h. Se obtiene x = 18 × 1,25 ÷ 10 = 2,25 h y se propone 2 h 25 min.\nResolución 3. Se trabaja en minutos.\nCapacidad (m³) | Tiempo (min)\n10 | 75\n18 | x\nx = 18 × 75 ÷ 10 = 135 min. Al dividir entre 60, el cociente es 2 y el resto es 15. Se propone 2 h 15 min.\nUn reflejo dificulta leer parte del desarrollo de las dos primeras resoluciones en la fotografía.","a":"Con caudal constante, tiempo y volumen son directamente proporcionales.\n1. La reducción a la unidad da 75 ÷ 10 = 7,5 min por m³. Para 18 m³ son 7,5 × 18 = 135 min.\n2. El cálculo de 2,25 h es correcto. El error está en la conversión. La fracción 0,25 h equivale a 0,25 × 60 = 15 min.\n3. La regla de tres y la conversión son correctas. El resultado es 135 min = 2 h 15 min.","i":7},{"p":108,"n":"17","t":"Dos paquetes de mensajería","q":"El peso de dos paquetes de mensajería está en razón de 2 a 5. El mayor pesa 3,75 kg. ¿Cuánto pesa el menor?","a":"Cinco partes equivalen a 3,75 kg. Una parte pesa 3,75 ÷ 5 = 0,75 kg. El paquete menor pesa 2 × 0,75 = 1,50 kg.","i":3},{"p":108,"n":"18","t":"Seis cálculos mentales","q":"Calcula mentalmente y contesta.\na) Un tren recorre 240 km en 3 horas. ¿Qué distancia recorre en 2 horas?\nb) Dos kilos de manzanas cuestan 1,80 €. ¿Cuánto cuestan tres kilos?\nc) Cuatro obreros hacen un trabajo en 3 horas. ¿Cuánto tardarían seis obreros?\nd) Cinco entradas para un concierto han costado 40 euros. ¿Cuánto cuestan cuatro entradas?\ne) Un ciclista, a 20 km/h, recorre cierta distancia en 3 horas. ¿Cuánto tardará una moto a 60 km/h?\nf) Dos kilos y medio de tomates cuestan 1,50 €. ¿Cuánto cuestan cinco kilos?","a":"a) El tren recorre 240 ÷ 3 = 80 km cada hora. En dos horas, 160 km.\nb) Un kilo cuesta 0,90 €. Tres cuestan 2,70 €.\nc) El trabajo requiere 4 × 3 = 12 horas de una persona. Seis tardan 12 ÷ 6 = 2 h al mismo ritmo.\nd) Cada entrada cuesta 40 ÷ 5 = 8 €. Cuatro cuestan 32 €.\ne) El recorrido es de 20 × 3 = 60 km. La moto tarda 60 ÷ 60 = 1 h.\nf) Cinco kilos son el doble de 2,5 kg. Cuestan 2 × 1,50 = 3 €.","i":12},{"p":108,"n":"19","t":"Una pila de folios","q":"Un paquete de 500 folios pesa 1,8 kg. ¿Cuánto pesará una pila de 850 folios?","a":"Si todos los folios son iguales, cada uno pesa 1800 ÷ 500 = 3,6 g. La pila pesa 850 × 3,6 = 3060 g = 3,06 kg.","i":7},{"p":108,"n":"20","t":"Jornadas de un tractor","q":"Un tractor, trabajando 8 horas al día, labra un campo en 9 días. ¿Cuántas horas diarias debe trabajar para realizar el trabajo en solo 6 días?","a":"El trabajo requiere 8 × 9 = 72 horas. Para acabar en 6 días, el tractor debe trabajar 72 ÷ 6 = 12 horas diarias.","i":10},{"p":108,"n":"21","t":"El precio del café","q":"Observa y calcula x e y. Por 700 gramos de café molido he pagado 5,60 €.\na) ¿Cuánto costará un paquete de 450 gramos?\nb) ¿Cuánto pesa un paquete que ha costado 8 €?\nPeso (g) | Coste (€)\n700 | 5,6\n450 | x\ny | 8","a":"La relación es directa. Cada gramo cuesta 5,60 ÷ 700 = 0,008 €.\na) x = 450 × 0,008 = 3,60 €.\nb) y = 8 ÷ 0,008 = 1000 g, es decir, 1 kg.","i":8},{"p":108,"n":"22","t":"Cadena de envasado","q":"En una cadena de envasado, se han llenado 750 latas de conservas en 18 minutos.\na) ¿Cuántas latas se llenan en hora y cuarto?\nb) ¿Cuánto se tardará en llenar 5000 latas?","a":"a) Una hora y cuarto son 75 min. Manteniendo el ritmo, se llenan 750 × 75 ÷ 18 = 3125 latas.\nb) Se necesitan 5000 × 18 ÷ 750 = 120 min = 2 h.","i":9},{"p":108,"n":"23","t":"La reserva de forraje","q":"Un ganadero tiene forraje para alimentar a sus 65 vacas durante 32 días.\na) ¿Cuánto le durarán las provisiones si compra 15 vacas más?\nb) ¿Cuántas vacas debería tener para que duraran 40 días?","a":"La reserva equivale a 65 × 32 = 2080 raciones diarias de una vaca.\na) Habrá 65 + 15 = 80 vacas. La reserva durará 2080 ÷ 80 = 26 días.\nb) Podrá alimentar a 2080 ÷ 40 = 52 vacas.","i":11},{"p":108,"n":"24","t":"Merluza al peso","q":"Una merluza de dos kilos y trescientos gramos ha costado 28,75 €.\na) ¿Cuánto pagaré por otra más pequeña de kilo y medio?\nb) ¿Cuánto pesaba una merluza que se ha vendido por 22,50 €?","a":"Dos kilos y trescientos gramos son 2,3 kg. El precio es 28,75 ÷ 2,3 = 12,50 €/kg.\na) Pagaré 1,5 × 12,50 = 18,75 €.\nb) Pesaba 22,50 ÷ 12,50 = 1,8 kg.","i":7},{"p":108,"n":"25","t":"Velocidad media del ciclista","q":"Un ciclista ha recorrido 6,3 km en 18 minutos. Expresa su velocidad media en kilómetros por hora.","a":"Convierte los 18 min en horas. Son 18 ÷ 60 = 0,3 h. La velocidad media es 6,3 ÷ 0,3 = 21 km/h.","i":2},{"p":108,"n":"26","t":"El nivel del depósito","q":"Ayer se vertieron 1800 litros de agua en un depósito vacío y el líquido alcanzó 1,35 metros de altura. Hoy, tras una nueva aportación, el nivel del agua ha subido a 2,25 metros. ¿Cuántos litros se han aportado hoy?","a":"Suponemos que el depósito tiene la misma sección a todas las alturas. El nivel ha aumentado 2,25 − 1,35 = 0,90 m. Hoy se han añadido 1800 × 0,90 ÷ 1,35 = 1200 L. El volumen total es 3000 L.","i":6},{"p":108,"n":"27","t":"Turnos en la tienda","q":"Tres socios, A, B y C, abren una tienda de bricolaje con horario ininterrumpido de 9 h a 21 h. El primero atiende desde la apertura hasta las dos de la tarde, el segundo de dos a cinco y el tercero desde las cinco hasta el cierre. Acuerdan repartir gastos y beneficios en proporción a las horas de trabajo de cada uno.\nSi durante el primer trimestre a C le han correspondido 2400 € de beneficios, ¿cuánto recibirán A y B por ese mismo periodo?","a":"A atiende 5 h, B atiende 3 h y C atiende 4 h al día. A cada hora del turno diario le corresponden 2400 ÷ 4 = 600 € del beneficio trimestral. A recibirá 5 × 600 = 3000 € y B recibirá 3 × 600 = 1800 €.","i":18},{"p":108,"n":"28","t":"El alquiler de mayo","q":"Tres vecinos alquilan una sierra eléctrica durante todo el mes de mayo por 372 €. El primero se la queda una semana, el siguiente, 15 días, y el último, el resto del mes. ¿Cuánto debe aportar cada uno para pagar el alquiler?","a":"Mayo tiene 31 días. El último vecino la usa 31 − 7 − 15 = 9 días. El coste diario es 372 ÷ 31 = 12 €. Pagan 7 × 12 = 84 €, 15 × 12 = 180 € y 9 × 12 = 108 €. La suma es 372 €.","i":18},{"p":109,"n":"29","t":"Tractores y hectáreas","q":"Resuelve mentalmente. Dos tractores aran un campo de 5 hectáreas en 6 horas.\na) ¿Cuánto tardarían dos tractores en arar un campo de 15 hectáreas?\nb) ¿Cuánto tardaría un solo tractor en arar un campo de 15 hectáreas?\nc) ¿Cuánto tardarían cuatro tractores en arar 15 hectáreas?\nd) ¿Cuántos tractores se necesitarían para arar un campo de 15 hectáreas en 6 horas?","a":"Suponemos que todos los tractores rinden igual.\na) Al triplicar la superficie se triplica el tiempo. Dos tractores tardan 6 × 3 = 18 h.\nb) Un solo tractor requiere el doble de tiempo, 36 h.\nc) Cuatro tardan 36 ÷ 4 = 9 h.\nd) Para acabar en 6 h hacen falta 36 ÷ 6 = 6 tractores.","i":16},{"p":109,"n":"30","t":"Alfalfa para terneros","q":"Cincuenta terneros consumen 4200 kilos de alfalfa a la semana.\na) ¿Cuánto duraría esa misma cantidad de alfalfa si solo fueran 10 terneros?\nb) ¿Durante cuántos días se podría alimentar a 10 terneros con 600 kilos de alfalfa?","a":"Cada ternero consume 4200 ÷ 50 ÷ 7 = 12 kg al día. Diez terneros consumen 120 kg diarios.\na) La reserva duraría 4200 ÷ 120 = 35 días, es decir, 5 semanas.\nb) Con 600 kg comerían durante 600 ÷ 120 = 5 días.","i":16},{"p":109,"n":"31","t":"Problema resuelto · El aljibe","q":"Una motobomba ha vertido 1250 metros cúbicos de agua a un aljibe en 7 horas. ¿Cuánto tardará en aportar los 1000 metros cúbicos que aún faltan para llenarlo?\nm³ | Horas\n1250 | 7\n1000 | x","a":"A caudal constante, el tiempo es directamente proporcional al volumen.\n1250/1000 = 7/x\nx = 700/125 = 5,6 h\nLa parte entera son 5 horas. Convierte la parte decimal en minutos multiplicando por 60.\n0,6 × 60 = 36 min\nTardará 5 h 36 min más.","i":8},{"p":109,"n":"32","t":"El caudal del manantial","q":"Un manantial que aporta un caudal de 3,5 litros por minuto llena un depósito en una hora y media. ¿Cuánto tardaría si el caudal aumentara a 4,5 L/min?","a":"Una hora y media son 90 min. La capacidad del depósito es 3,5 × 90 = 315 L. Con el nuevo caudal tardará 315 ÷ 4,5 = 70 min = 1 h 10 min.","i":12},{"p":109,"n":"33","t":"Dos trenes entre ciudades","q":"Un tren de mercancías, a una velocidad media de 72 km/h, realiza el trayecto entre la ciudad A y la ciudad B en 7 horas.\na) ¿Cuál debería ser la velocidad media para hacer el mismo viaje en solo 6 horas?\nb) ¿Cuánto tardaría otro tren de alta velocidad, a una media de 180 km/h?","a":"La distancia es 72 × 7 = 504 km.\na) Para recorrerla en 6 h se necesitan 504 ÷ 6 = 84 km/h.\nb) El otro tren tardará 504 ÷ 180 = 2,8 h. Como 0,8 × 60 = 48 min, son 2 h 48 min.","i":12},{"p":109,"n":"34","t":"Dos parcelas","q":"En un terreno urbanizado y puesto a la venta, se han pagado 52 500 € por una parcela de 50 m × 70 m. ¿Cuánto costará, en las mismas condiciones, una parcela de 80 m × 100 m?","a":"La primera parcela mide 50 × 70 = 3500 m². El precio por metro cuadrado es 52 500 ÷ 3500 = 15 €/m². La segunda mide 80 × 100 = 8000 m². Costará 8000 × 15 = 120 000 €.","i":21},{"p":109,"n":"35","t":"Taller de confección","q":"En un taller de confección, con 6 máquinas tejedoras, se han fabricado 600 chaquetas en 10 días.\na) ¿Cuántas prendas se fabricarían con 5 máquinas en 15 días?\nb) ¿Cuántas máquinas habría que poner en producción para fabricar 750 prendas en 15 días?\nc) Si se trabajara solamente con 5 máquinas, ¿cuántos días se tardaría en fabricar 750 prendas?","a":"Cada máquina fabrica 600 ÷ 6 ÷ 10 = 10 prendas al día.\na) Con cinco máquinas se fabrican 10 × 5 × 15 = 750 prendas.\nb) Se necesitan 750 ÷ (10 × 15) = 5 máquinas.\nc) Se tarda 750 ÷ (10 × 5) = 15 días.","i":17},{"p":109,"n":"36","t":"Tres socios y sus inversiones","q":"Meta 8.b. ¿Cómo repartirán tres socios 50 000 € de beneficios generados por su negocio si en su constitución el primero invirtió el doble de capital que el segundo y este el triple que el tercero?","a":"Toma la inversión del tercer socio como una parte. El segundo aportó 3 partes y el primero, 6. El reparto directo suma 6 + 3 + 1 = 10 partes de 50 000 ÷ 10 = 5000 €.\nEl primero recibe 30 000 €, el segundo 15 000 € y el tercero 5000 €.","i":22},{"p":109,"n":"37","t":"Un plus por asistencia","q":"La dueña de una empresa decide repartir entre sus tres empleados un plus de beneficios de 1300 €. Cada uno recibirá una cantidad inversamente proporcional a los días que haya faltado al trabajo. El dependiente ha faltado 4 días, el contable, 3, y el repartidor, 2. ¿Qué cantidad asignará a cada uno?\nDías de ausencia | 2 | 3 | 4\nPlus (€) | x | y | z\nPista del esquema. 2x = 3y = 4z.\nEl reflejo dificulta la lectura de la última cifra del enunciado. El esquema permite reconstruirla.","a":"En el orden de la tabla, los pesos 1/2, 1/3 y 1/4 equivalen a 6, 4 y 3. Hay 13 partes de 1300 ÷ 13 = 100 €. El repartidor recibe 600 €, el contable 400 € y el dependiente 300 €. Comprueba que 2 × 600 = 3 × 400 = 4 × 300 = 1200.","i":19},{"p":109,"n":"38","t":"Envío por peso y distancia","q":"Una empresa de paquetería establece el coste de sus envíos sumando una cantidad proporcional al peso del envío más otra proporcional a la distancia de entrega. Por un paquete de 6 kilos, con entrega a 10 km, factura 10,50 €, pero ese mismo servicio, a 15 km, cuesta 12 €. ¿Cuánto costará enviar un paquete de 8 kg con la entrega a 12 km?","a":"Mantén fijo el peso y compara los dos precios. Los 5 km de diferencia cuestan 12 − 10,50 = 1,50 €, así que cada kilómetro cuesta 0,30 €. En el primer envío, al peso le corresponden 10,50 − 0,30 × 10 = 7,50 €. Cada kilo cuesta 7,50 ÷ 6 = 1,25 €. El nuevo envío costará 1,25 × 8 + 0,30 × 12 = 13,60 €.","i":23},{"p":110,"n":"Lee e infórmate","t":"Proporciones en el mosaico","q":"Para construir el mosaico de la fotografía necesitas el mismo número de piezas azules que amarillas. Hay tantos rombos azules como cuadrados amarillos. La razón de sus cantidades es a/a = 1.\nObserva la partición del dibujo. La pieza central es un cuadrado y los cuatro triángulos de las esquinas forman un rombo. Para pintar el mosaico necesitarías más pintura amarilla que azul.\nCalcula la razón entre los botes de pintura azul y amarilla que necesitarías comprar, teniendo en cuenta estos datos del gráfico.\nPieza | Área\nRombo azul | 4\nCuadrado amarillo | 5\nN.º de botes azules / N.º de botes amarillos = área azul / área amarilla = área del rombo / área del cuadrado.","a":"Una pareja de piezas tiene 4 unidades cuadradas azules y 5 amarillas. Con a parejas, la razón de superficies es (4 × a)/(5 × a) = 4/5. Si los botes rinden igual, por cada 4 botes de pintura azul se necesitan 5 de amarilla.","i":20},{"p":110,"n":"Investiga","t":"Cuadrados de madera y dados","q":"Observa los dos cuadrados que ha cortado Ernesto de una plancha de madera. Uno es el doble de alto que el otro. El pequeño pesa 100 g y podríamos pensar que el grande pesará 200 g al tener el doble de lado. Sin embargo, pesa 400 g.\na) ¿Sabrías decir por qué?\nb) Teniendo eso en cuenta, si el dado pequeño de Paula pesa 100 g, ¿cuánto pesará el grande, cuya arista es el doble?","a":"a) Los cuadrados mantienen el mismo grosor. Al duplicar el lado, se duplican dos dimensiones. El área y la masa se multiplican por 2 × 2 = 4. Se obtienen 4 × 100 = 400 g.\nb) En los dados se duplican tres dimensiones. Si son macizos y del mismo material, el volumen y la masa se multiplican por 2 × 2 × 2 = 8. El dado grande pesa 8 × 100 = 800 g.","i":21},{"p":110,"n":"Échale ingenio","t":"La carga del arriero","q":"Un arriero tiene en su cuadra una mula, un burro y un caballo. Cuando lleva a trabajar la mula y el caballo, pone 3/5 de la carga en la mula y 2/5 en el caballo. Sin embargo, cuando lleva el caballo y el burro, pone 3/5 de la carga en el caballo y 2/5 en el burro. ¿Cómo distribuirá la carga hoy si lleva los tres animales y tiene que transportar 190 kg?\nObserva la pista del libro. M representa la carga de la mula, C la del caballo y B la del burro.\nM/C = 3/2 = 9/6\nC/B = 3/2 = 6/4\nPor tanto, M/9 = C/6 = B/4.","a":"Haz que el caballo represente seis partes en las dos relaciones. Así quedan 9 para la mula, 6 para el caballo y 4 para el burro. Suman 19 partes y cada una pesa 190 ÷ 19 = 10 kg.\nLa mula lleva 90 kg, el caballo 60 kg y el burro 40 kg. Juntas suman los 190 kg.","i":22},{"p":111,"n":"1","t":"La razón tres cuartos","q":"Escribe tres parejas de números cuya razón sea 3/4.","a":"Multiplica por el mismo número los dos términos. Por ejemplo, (3, 4), (6, 8) y (9, 12) cumplen 3/4 = 6/8 = 9/12.","i":3},{"p":111,"n":"2","t":"El término desconocido","q":"Halla el término desconocido en cada proporción.\na) 6/8 = 15/x\nb) 28/8 = x/6\nc) x/18 = 20/24","a":"Iguala los productos cruzados.\na) 6x = 8 × 15, luego x = 120 ÷ 6 = 20.\nb) 8x = 28 × 6, luego x = 168 ÷ 8 = 21.\nc) 24x = 18 × 20, luego x = 360 ÷ 24 = 15.","i":5},{"p":111,"n":"3","t":"Una tabla y dos modelos","q":"Completa esta tabla en tu cuaderno.\nMagnitud M | 1 | 2 | 4 | 5\nMagnitud N | 20 | … | … | …\na) Suponiendo que las magnitudes M y N son directamente proporcionales.\nb) Suponiendo que las magnitudes M y N son inversamente proporcionales.","a":"a) Si el cociente es constante, N/M = 20 y N = 20 × M.\nM | 1 | 2 | 4 | 5\nN | 20 | 40 | 80 | 100\nb) Si el producto es constante, M × N = 20 y N = 20 ÷ M.\nM | 1 | 2 | 4 | 5\nN | 20 | 10 | 5 | 4","i":25},{"p":111,"n":"4","t":"Identifica la relación","q":"Identifica si la siguiente tabla es de proporcionalidad directa o inversa.\nMagnitud M | 1 | 2 | 3 | 4 | 6\nMagnitud N | 48 | 24 | 16 | 12 | 8","a":"Es inversa. En todas las columnas se conserva el producto. Se cumple 1 × 48 = 2 × 24 = 3 × 16 = 4 × 12 = 6 × 8 = 48.","i":10},{"p":111,"n":"5","t":"Calcula la constante","q":"Completa la tabla en tu cuaderno, sabiendo que es de proporcionalidad directa.\nA | 1 | 2 | 3 | 5 | 10 | 15\nB | … | 8 | … | 20 | … | …\n¿Cuál es la constante de proporcionalidad?","a":"La constante es k = B/A = 8/2 = 20/5 = 4. Multiplica cada valor de A por 4.\nA | 1 | 2 | 3 | 5 | 10 | 15\nB | 4 | 8 | 12 | 20 | 40 | 60","i":6},{"p":111,"n":"6","t":"Completa con k = 0,75","q":"Copia y completa esta tabla de proporcionalidad teniendo en cuenta que la constante de proporcionalidad es 0,75.\n1 | … | … | 10 | … | 28\n… | 2,25 | 3,75 | … | 10,50 | …","a":"En el modelo directo, multiplica por 0,75 para pasar de arriba abajo. Para pasar de abajo arriba, divide por 0,75.\n1 | 3 | 5 | 10 | 14 | 28\n0,75 | 2,25 | 3,75 | 7,50 | 10,50 | 21","i":26},{"p":111,"n":"7","t":"Circuito y cerezas","q":"Resuelve mentalmente.\na) Caminando a razón de 4 km/h, una persona tarda 15 minutos en recorrer el circuito de entrenamiento. ¿Cuánto tarda en el mismo recorrido un corredor a 6 km/h?\nb) Por tres cuartos de kilo de cerezas he pagado 2,40 €. ¿Cuánto pagaré por un kilo y un cuarto?","a":"a) En un cuarto de hora se recorre 4 × 1/4 = 1 km. A 6 km/h se tarda 1/6 de hora, es decir, 10 min.\nb) Un cuarto de kilo cuesta 2,40 ÷ 3 = 0,80 €. Un kilo y cuarto equivale a cinco cuartos. Pagaré 5 × 0,80 = 4 €.","i":12},{"p":111,"n":"8","t":"Manantial y grifos","q":"Resuelve por reducción a la unidad.\na) Un manantial arroja 180 L de agua en 6 min. ¿Cuántos litros arrojará en un cuarto de hora?\nb) Abriendo 6 grifos, un depósito se vacía en 50 min. ¿Cuánto tardará en vaciarse abriendo solo 4?","a":"a) El caudal es 180 ÷ 6 = 30 L/min. En 15 min arrojará 30 × 15 = 450 L.\nb) Un solo grifo tardaría 6 × 50 = 300 min. Cuatro grifos iguales tardarán 300 ÷ 4 = 75 min, es decir, 1 h 15 min.","i":24},{"p":111,"n":"9","t":"Viaje de vuelta y escala","q":"Resuelve utilizando la regla de tres.\na) Un coche, a una media de 70 km/h, hace un viaje en 6 horas. ¿Cuánto tiempo invertirá en el viaje de vuelta si circula a una media de 100 km/h?\nb) La distancia de la casa al río es de 100 m en la realidad y de 12,5 cm en el plano. ¿Cuál es la anchura real del río si en el plano medimos 4,5 cm?","a":"a) Relación inversa para un trayecto fijo de 420 km. El tiempo es 70 × 6 ÷ 100 = 4,2 h. Como 0,2 × 60 = 12 min, tardará 4 h 12 min.\nb) Relación directa. La anchura es 100 × 4,5 ÷ 12,5 = 36 m.","i":12},{"p":111,"n":"10","t":"Pienso para las vacas","q":"Cuarenta vacas, en una semana, consumen 504 kg de pienso.\na) ¿Cuántos kilos de pienso se necesitan para alimentar a 30 vacas durante 10 días?\nb) ¿Cuántas vacas se pueden alimentar durante 5 días con 270 kg de pienso?","a":"Una vaca consume 504 ÷ 40 ÷ 7 = 1,8 kg al día.\na) Se necesitan 1,8 × 30 × 10 = 540 kg.\nb) Una vaca necesita 1,8 × 5 = 9 kg para 5 días. Con 270 kg se puede alimentar a 270 ÷ 9 = 30 vacas.","i":27},{"p":111,"n":"11","t":"Dos repartos de 585","q":"Reparte 585 en dos casos.\na) En partes directamente proporcionales a 3, 4 y 6.\nb) En partes inversamente proporcionales a 3, 4 y 6.\nHay un reflejo en la foto. La cifra se lee como 585.","a":"a) Los pesos suman 3 + 4 + 6 = 13. Cada parte vale 585 ÷ 13 = 45. El reparto es 135, 180 y 270.\nb) Los recíprocos 1/3, 1/4 y 1/6 equivalen a los pesos 4, 3 y 2. Cada parte vale 585 ÷ 9 = 65. El reparto es 260, 195 y 130.\nComprueba que ambos repartos suman 585 y que 3 × 260 = 4 × 195 = 6 × 130.","i":19}],PHOTOS={};
// Dos panoramas para el prólogo. Se pueden volver a dibujar con cualquier valor del control.
function historia(i,v) {
  const rep=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
  const rnd=(i)=>{const a=Math.sin(i*12.9898+7.13)*47123.81;return a-Math.floor(a)};
  const defs=(id,colors,x=0,y=1)=>`<linearGradient id="${id}" x2="${x}" y2="${y}">${colors.split(' ').map((c,j,a)=>`<stop offset="${j/(a.length-1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`;
  const stars=rep(64,j=>`<circle cx="${(rnd(j)*800).toFixed(1)}" cy="${(rnd(j*97)*104).toFixed(1)}" r="${(rnd(j+23)*1+.16).toFixed(1)}" fill="#fff9cd" opacity="${(.2+rnd(j+2)*.75).toFixed(1)}"/>`);
  const now=typeof performance==='undefined'?0:performance.now()/1000;
  const phase=(name,period,offset=0,ease='linear')=>`animation:${name} ${period}s ${ease} -${((now+offset)%period).toFixed(3)}s infinite`;
  const backGlow='<radialGradient id="hkGlow"><stop stop-color="#fff47f"/><stop offset=".35" stop-color="#ffac46" stop-opacity=".67"/><stop offset="1" stop-color="#fe4575" stop-opacity="0"/></radialGradient>';
  if(i===1){
    // Los dos recipientes tienen la misma forma. Su volumen cambia con el cubo de la escala.
    const s=Math.cbrt(1/v), dose=10000/v, rounded=Math.round(dose*10)/10;
    const ration=(Math.abs(dose-rounded)>.00001?'≈ ':'')+rounded.toLocaleString('es-ES',{maximumFractionDigits:1})+' mL';
    const pyramid=(x,y,w,h,near)=>`<g transform="translate(${x} ${y}) scale(${w/200} ${h/100})" opacity="${near?1:.75}">
      <path d="M-104 0 0-100 99 0Z" fill="url(#hkStone)"/>
      <path d="M0-100 99 0 29 0Z" fill="url(#hkShade)"/>
      <path d="M-104 0 0-100 29 0" fill="none" stroke="#ffe8a3" stroke-width="1.5"/>
      <path d="${rep(19,k=>{let t=(k+1)/20;return 'M'+(-104*t)+' '+(100*t-100)+'h'+(203*t)})}" fill="none" stroke="#803e54" stroke-opacity=".35" stroke-width="1"/>
      <path d="M-13-88 0-100 12-88Z" fill="#fff7ac"/><path d="M0-100 12-88H3Z" fill="#de8a37"/>
    </g>`;
    const palm=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}">
      <path d="M-4 0Q5-40-5-80H-2Q10-36 4 0Z"/>
      <g transform="translate(-4 -79)">${rep(8,j=>`<path transform="rotate(${j*31-115}) scale(${j%3===0?.75:1})" d="M-2 2Q2-31 34-28Q19-24 15-15L14-18 12-12 11-15 7-6 7-10 1 4Z"/>`)}</g>
    </g>`;
    const pillar=(x,y,flip)=>`<g transform="translate(${x} ${y}) scale(${flip} 1)">
      <path d="M-26 0H82V15H73V24H60Q57 54 44 66L41 273H53V288H-26Z" fill="url(#hkColumn)"/>
      <path d="M-2 25H60Q55 54 44 65H-1M-1 75H44M-1 82H44M-1 251H42M-1 256H42M-1 270H42" fill="none" stroke="#a67747" stroke-width="3"/>
      <path d="M-1 26 18 63 26 25 36 61 47 25 45 58 59 26M10 26 18 47 18 26M30 26 36 45 41 26M-1 10H82" fill="none" stroke="#c19360" stroke-width="2"/>
      <path d="M14 85V248M34 85V248M18 97H30L24 105ZM18 110H30L24 118ZM24 126C13 128 21 139 24 141 27 139 35 128 24 126M24 141V157M17 145H31M17 171Q24 164 30 171Q24 178 17 171 M24 171V180M19 190H29L19 207H30M18 220 24 216 29 220 24 224ZM18 229 24 225 29 229 24 233Z" fill="none" stroke="#d19553" opacity=".74" stroke-width="1.7"/>
      <path d="M42 271 44 67Q58 54 60 25H73V16H82" stroke="#ffc970" stroke-width="2" fill="none"/>
    </g>`;
    return `
    <defs>
      ${defs('hkSky','15224a 923e65 f77f54 ffdc7c')}
      ${defs('hkSun','ffffcf ffde72')}
      ${defs('hkRiver','ffe385 60d5be 178a98 104773')}
      ${defs('hkStone','ffc359 e58a42 ac5352')}
      ${defs('hkShade','be5a49 723753 552749')}
      ${defs('hkFloor','ffce7b a95b51 482742 131833')}
      ${defs('hkColumn','0b142d 142741 28425c 111b32',1,0)}
      ${defs('hkGold','67312d de8330 ffd673 ffe996 a75322',1,0)}
      ${defs('hkSkin','7d3035 c6592e ff9850',1,0)}
      ${defs('hkCloth','418da0 fff9be fff5d7',1,.2)}
      ${defs('hkPot','083449 087385 1eb8ac 46d5bf 0a647b 0b2b4c',1,0)}
      ${backGlow}
      <g id="hkJar" stroke-linejoin="round">
        <path d="M-16-98Q-25-40-15-30L-30-78C-73-118-72-47-24-40M16-98Q25-40 15-30L30-78C73-118 72-47 24-40" fill="none" stroke="#4a2641" stroke-width="10"/>
        <path d="M-16-98Q-25-40-15-30L-30-78C-73-118-72-47-24-40M16-98Q25-40 15-30L30-78C73-118 72-47 24-40" fill="none" stroke="url(#hkGold)" stroke-width="6"/>
        <path d="M-19-104H19C11-78 35-84 39-66 46-40 22-27 15-10L20-2Q0 3-20-2L-15-10C-22-27-46-40-39-66-35-84-11-78-19-104Z" fill="url(#hkPot)" stroke="#2d263a" stroke-width="3"/>
        <path d="M-16-83Q0-80 16-83Q27-77 37-72Q0-65-37-72Q-27-77-16-83M-15-13Q0-9 15-13L21-2Q0 3-21-2Z" fill="url(#hkGold)"/>
        <path d="M-39-67Q0-59 39-67M-35-44Q0-36 35-44M-30-37Q0-31 30-37M-26-31Q0-25 26-31" fill="none" stroke="#ffd971" stroke-width="2"/>
        <path d="M-33-61-27-48-20-58-10-44 0-57 10-44 20-58 27-48 33-61" fill="none" stroke="#ffe289" stroke-width="3"/>
        <path d="M-13-99V-92H13V-99M-22-107H22V-100Q0-97-22-100Z" fill="url(#hkGold)" stroke="#633926"/>
        <ellipse cy="-107" rx="22" ry="5" fill="#ffe895"/><ellipse cy="-107" rx="18" ry="3" fill="#943f24"/><ellipse cy="-106" rx="15" ry="2" fill="#ffbf3d"/>
        <path d="M-27-71C-44-57-25-35-17-24" fill="none" stroke="#ceffe6" stroke-linecap="round" stroke-width="6" opacity=".28"/>
      </g>
    </defs>
    <style>
      @keyframes hkSkiff{0%,100%{transform:translate(-29px,0)}50%{transform:translate(31px,1px)}}
      @keyframes hkFoam{0%,100%{opacity:.27;transform:translate(-5px,0)}50%{opacity:.87;transform:translate(5px,0)}}
      @keyframes hkPen{0%,45%,100%{transform:translate(0,0) rotate(-5deg)}25%,75%{transform:translate(5px,-3px) rotate(4deg)}}
      @keyframes hkDrops{0%{transform:translate(0,0) scale(.5);opacity:0}18%{opacity:1}90%{opacity:1}100%{transform:translate(0,${Math.max(3,141-s*112).toFixed(1)}px) scale(.85);opacity:0}}
      @keyframes hkDust{0%,100%{opacity:.18}48%{opacity:.96;transform:translate(5px,-6px)}}
      @media(prefers-reduced-motion:reduce){.hkAncient *{animation:none!important}}
    </style>
    <g class="hkAncient">
    <rect width="800" height="202" fill="url(#hkSky)"/>${stars}
    <circle cx="417" cy="93" r="209" fill="url(#hkGlow)"/>
    <circle cx="417" cy="93" r="56" fill="url(#hkSun)"/>
    <g stroke="#ffe983" fill="none" opacity=".56">
      <circle cx="417" cy="93" r="62"/><circle cx="417" cy="93" r="68" stroke-dasharray="1 9" stroke-width="6"/>
      <path d="M417 14V8 M358 36 349 27 M474 35 482 27 M323 93H339M494 93H507"/>
    </g>
    <path d="M93 70H323L191 66 155 59 109 64ZM516 93H756L673 87 601 86ZM561 47H800L697 43 638 36 608 43ZM495 73H602L567 69 537 71Z" fill="#ffc979" opacity=".37"/>
    <path d="M0 141Q48 116 140 132T312 137T490 121T664 112T800 121V186H0Z" fill="#d67153"/>
    <path d="M215 163Q337 125 493 150T800 132V188H215Z" fill="#ef9553"/>
    ${pyramid(524,165,148,69,false)}${pyramid(225,166,155,72,false)}${pyramid(337,163,219,108,true)}
    <path d="M0 165Q97 175 232 156Q319 161 415 166Q534 147 702 161L800 164V188H0Z" fill="#fcb64e"/>
    <path d="M0 159Q81 140 166 171Q231 161 384 176Q467 161 590 168T800 158V186H0Z" fill="#af5242"/>
    <path d="M0 152Q107 151 174 175L358 181 440 179 637 164 800 164V186H0Z" fill="#5b3048"/>
    ${[[95,179,.63],[120,180,.45],[202,179,.31],[217,179,.19],[466,179,.21],[481,177,.29],[564,175,.42],[584,178,.45],[608,172,.2],[685,168,.64],[717,168,.44]].map(([x,y,a])=>palm(x,y,a,'#472d4a')).join('')}
    <g fill="#4a2541">${[[511,45,1.3],[543,51,.88],[557,39,.63],[215,94,.66],[238,90,.5]].map(([x,y,a])=>`<path transform="translate(${x} ${y}) scale(${a})" d="M-13-2Q-4-4 0 1Q4-6 14-7Q5-4 1 5Q-4 0-13-2"/>`).join('')}</g>
    <path d="M0 181H800V270H0Z" fill="url(#hkRiver)"/>
    <path d="M383 181H455L428 189 467 193 420 198 441 202 391 205 413 201 377 198 407 195 362 190 400 187Z" fill="#fff7a4" opacity=".75"/>
    ${rep(3,k=>`<g stroke="${k===1?'#83ffe8':'#fff2a1'}" stroke-linecap="round" style="${phase('hkFoam',3.6,k*1.1,'ease-in-out')}">${rep(20,j=>`<path d="M${Math.round(rnd(j*17+k)*761)} ${185+Math.round(rnd(j+k*31)*73)}h${Math.round(7+30*rnd(j*k+k))}" stroke-width="${j%2+1}"/>`)}</g>`)}
    <g style="${phase('hkSkiff',24,0,'ease-in-out')}">
      <path d="M359 206Q402 215 438 203L425 215H375Z" fill="#482c49"/>
      <path d="M361 206Q400 213 438 203M399 209V140" fill="none" stroke="#6c3740" stroke-width="3"/>
      <path d="M397 146Q387 181 357 198L397 200ZM404 156V200L431 196Q412 185 404 156" fill="#fff8b6"/>
      <path d="M399 139 412 144 399 147" fill="#dc394c"/>
      <path d="M363 220H435M390 225H423M366 228H404" fill="none" stroke="#a8f9db" stroke-width="2"/>
    </g>
    ${palm(749,250,1.83,'#13253c')}${palm(733,242,1.17,'#24314b')}${palm(70,259,1.34,'#1c2b43')}
    <path d="M0 249H800V320H0Z" fill="url(#hkFloor)"/>
    <path d="M0 252H800M0 269H800M0 296H800M92 250 0 307M221 250 163 309M340 250 319 308M461 250 476 308M565 250 618 308M694 250 800 309" fill="none" stroke="#7d3848" stroke-opacity=".56" stroke-width="2"/>
    ${pillar(0,-4,1)}${pillar(800,-4,-1)}
    <g fill="#2c1e39" opacity=".77">
      <ellipse cx="145" cy="298" rx="112" ry="10"/><ellipse cx="671" cy="291" rx="108" ry="11"/>
      <ellipse cx="297" cy="295" rx="67" ry="7"/><ellipse cx="507" cy="295" rx="${10+57*s}" ry="6"/>
    </g>
    <!-- El faraón, con el nemes rayado y el cayado. -->
    <g transform="translate(137 57)" stroke-linejoin="round">
      <g stroke="#381e36" stroke-width="2">
        <path d="M-33 143 -12 143 -22 180 -30 223 -8 232Q-1 235-5 239H-49L-45 227-43 189Z" fill="#903739"/>
        <path d="M-3 149 16 145 22 179 35 223 55 232Q63 235 58 239H15L16 227 3 197Q-2 186 0 176Z" fill="url(#hkSkin)"/>
        <path d="M-40 213H-28L-30 223H-42ZM13 215H33L35 225H16Z" fill="url(#hkGold)"/>
        <path d="M-13 57Q-40 51-45 67L-49 114-43 144-33 141-30 109-24 84 7 125 17 94 32 119 74 105 73 94 39 100 19 63 9 57V45H-12Z" fill="url(#hkSkin)"/>
        <path d="M-29 71Q-24 106-31 115L14 119Q8 102 20 85L15 69Z" fill="url(#hkSkin)"/>
        <path d="M-34 111 13 113 40 158 11 168-40 163Z" fill="url(#hkCloth)"/>
        <path d="M-34 110 11 112 18 122-35 121Z" fill="url(#hkGold)"/>
        <path d="M-5 118 18 121 32 169 4 166Z" fill="#134d71" stroke="#f8c763" stroke-width="3"/>
        <path d="M-34 55Q-16 46-11 47L16 55 28 79Q-9 106-39 72Z" fill="#063c62" stroke="#ffc15b" stroke-width="4"/>
        <path d="M-29 57Q-14 86 23 68M-35 63Q-14 94 26 75" stroke="#45dac3" stroke-width="4" fill="none"/>
        <path d="M-14 11Q16-9 27 14L27 25 34 32 28 34 28 43Q26 48 10 46L5 56Q-9 63-17 55Z" fill="url(#hkSkin)"/>
        <path d="M16 46 27 45 31 63 24 65Z" fill="#103452" stroke="#ce8137"/>
        <path d="M-31 4Q-9-24 28 4L29 14 2 17 11 78-22 75-25 47-49 69-42 14Z" fill="#12396b" stroke="#ffc24a" stroke-width="3"/>
      </g>
      <path d="M-31 6Q-8-16 25 5M-38 13Q-7-8 26 10M-41 19Q-20 8-11 10L1 14M-42 27Q-22 16-9 18L1 21M-42 35Q-20 24 3 29M-44 44Q-29 35-23 35H4M-46 54-26 44H5M-24 50H5M-23 58H6M-22 65H8M-22 71H9" fill="none" stroke="#e9a845" stroke-width="4"/>
      <path d="M-8 15H31M-38 206H-24M10 206H31M-41 87H-28M-41 93H-28M24 93 37 88M54 98 57 108M-46 126H-32M-7 125 20 127M-4 135 22 137M0 147 26 150M3 158 28 160" fill="none" stroke="#ffe083" stroke-width="4"/>
      <path d="M29 12Q18-8 28-14Q31-17 34-15L36-9 31-10 32-4Z" fill="#ffce50" stroke="#8c4720"/>
      <path d="M7 22Q18 16 25 21M6 23 24 25Q20 30 14 27Z" fill="#101e36" stroke="#101e36" stroke-width="1.3"/>
      <circle cx="20" cy="25" r=".9" fill="#fff6c1"/>
      <path d="M20 38H28" stroke="#652331" stroke-width="2"/>
      <path d="M-26 128-34 157M-17 126-26 159M-8 126-16 161" stroke="#528591" stroke-width="2"/>
      <path d="M-44 143C-49 147-50 154-44 154S-37 147-44 143V168M-51 157H-37" fill="none" stroke="#ffdf71" stroke-width="3"/>
      <path d="M72 241V48C72 30 94 30 93 49L90 58" stroke="#342237" fill="none" stroke-width="9"/>
      <path d="M72 241V48C72 30 94 30 93 49L90 58" stroke="#ffc748" fill="none" stroke-width="5"/>
      <path d="M72 236V47" stroke="#14638c" fill="none" stroke-width="5" stroke-dasharray="4 11"/>
      <path d="M63 97Q69 89 78 92V103L66 106Z" fill="#e67638" stroke="#70263b" stroke-width="2"/>
      <path d="M-49 238H-5M15 238H59" stroke="#ffc24a" stroke-width="3"/>
    </g>
    <!-- El escriba mide la ración y anota el reparto en un papiro. -->
    <g transform="translate(670 117)">
      <g stroke="#3b1935" stroke-width="2.5" stroke-linejoin="round">
        <path d="M-22 107Q-53 96-74 125Q-83 140-71 161L68 173 74 160 19 148 2 118" fill="#903438"/>
        <path d="M-10 91Q-25 107-55 114L-30 157Q4 165 44 156Q50 127 26 97Z" fill="url(#hkCloth)"/>
        <path d="M36 140Q24 150-10 149L-66 133Q-83 130-86 143C-92 173-35 169-10 169L41 174Q70 175 71 162Q70 153 46 155Z" fill="url(#hkSkin)"/>
        <path d="M-17 34Q-35 43-59 54L-94 32-102 44-68 69Q-59 76-47 71L-16 57-10 95 26 100 19 65Q25 37-4 32Z" fill="url(#hkSkin)"/>
        <path d="M-15 39Q-29 42-29 20L-35 18-27 7Q-29-12-10-12C12-17 26 4 11 25L8 40-17 44Z" fill="#ce5a2c"/>
        <path d="M-35 3Q-34-21-9-24C15-28 33-12 29 12L37 39 29 37 21 43-8 38-9 11Z" fill="#13213c"/>
        <path d="M-21 45Q-12 40-9 34L14 36 25 48Q-7 71-25 49Z" fill="#0d536e" stroke="#ffd665" stroke-width="4"/>
        <path d="M-12 89 24 93 30 104-14 99Z" fill="#0e4667" stroke="#ffa94d" stroke-width="3"/>
        <path d="M-92 92-26 104-17 136-81 125Z" fill="#fff4bc"/>
        <path d="M-90 87-97 87-85 127-77 128ZM-30 100-23 100-12 138-18 138Z" fill="#ffce82"/>
        <path d="M20 48Q31 55 26 67L10 106Q7 116-6 116L-41 111-44 100-8 97 4 57" fill="url(#hkSkin)"/>
      </g>
      <path d="M-82 143Q-80 155-52 155M-21 102-13 124M-8 105-1 134M9 107 12 141M24 112 27 139" fill="none" stroke="#77534a" stroke-opacity=".6" stroke-width="2"/>
      <path d="M-27 12Q-22 8-15 11L-22 14Z" fill="#161c33"/><path d="M-24 25H-29" stroke="#802332" stroke-width="2"/>
      <path d="M-32-3Q0-13 30 4M-31 3Q1-5 31 11M-50 51-43 65M-85 36-92 48M5 64 25 71M-19 97-20 113M27 155 25 171" stroke="#ffd754" fill="none" stroke-width="4"/>
      <path d="M-2 3 4 31M7 6 13 35M17 9 22 36" stroke="#364362" stroke-width="3"/>
      <path d="M-75 102  -63 104M-74 108-54 111M-72 114-49 118" stroke="#904232" stroke-width="2"/>
      <g style="transform-origin:-43px 104px;${phase('hkPen',2.4,0,'ease-in-out')}">
        <path d="M-52 116-33 76" stroke="#331c2d" stroke-width="3.5"/>
        <path d="M-35 98Q-48 89-50 102L-48 109-36 109" fill="#f4884d" stroke="#642e30" stroke-width="2"/>
      </g>
      <path d="M-168 29Q-158 54-139 39L-98 43-97 36-139 32Z" fill="url(#hkGold)" stroke="#77351e" stroke-width="2"/>
      <path d="M-88 34Q-105 27-106 37L-103 44-92 45Z" fill="#ed8246" stroke="#802b24" stroke-width="2"/>
    </g>
    <use href="#hkJar" transform="translate(297 295)"/>
    ${v>1?'<path d="M485 188H529M489 191Q494 210 478 215C451 228 474 262 490 283L486 294H528L524 283C540 262 563 228 536 215Q520 210 525 191" fill="#0e3646" fill-opacity=".29" stroke="#fff4b1" stroke-width="2" stroke-dasharray="4 6"/>':''}
    ${rep(3,j=>`<g transform="translate(507 154)"><path d="M0-7Q-7 3 0 5Q7 3 0-7" fill="#ffe574" stroke="#ff9e22" style="${phase('hkDrops',1.8,j*.6,'ease-in')}"/></g>`)}
    <use href="#hkJar" transform="translate(507 295) scale(${s})"/>
    ${rep(3,k=>`<g fill="#ffe78d" style="${phase('hkDust',4.2,k*1.4,'ease-in-out')}">${rep(6,j=>`<circle cx="${Math.round(56+rnd(18*k+j)*675)}" cy="${Math.round(115+rnd(k+j*4)*163)}" r="${.7+rnd(j)}"/>`)}</g>`)}
    <path d="M0 306H800V360H0Z" fill="#0c1932"/><path d="M0 306H800M0 312H800M397 319V352" stroke="#a97242" stroke-width="2"/>
    <g fill="#e5aa50">${rep(6,j=>`<path d="M${17+21*j} 336l7 -8 7 8-7 8ZM${664+21*j} 336l7 -8 7 8-7 8Z"/>`)}</g>
    <g text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="23">
      <text x="267" y="344" fill="#ffdc83">Reserva · 10 L</text>
      <text x="524" y="344" fill="#77fbe3">${ration}/día</text>
    </g>
    </g>`;
  }
  // En perspectiva, el carril del fondo está desplazado el mismo tramo que las marcas del asfalto.
  const start=142,metresPerPx=15000/552,x=start+(v*250)/metresPerPx,distance=(v/4).toLocaleString('es-ES');
  // Se resuelve la posición de cada rodilla para dos segmentos de longitud fija.
  // Las dos piernas recorren el mismo ciclo con un desfase de media vuelta.
  const degree=180/Math.PI, fix=n=>Number(n.toFixed(2));
  function pedal(a){
    const [hx,hy]=[-15,-87],ax=-6+14*Math.cos(a),ay=-39+14*Math.sin(a),dx=ax-hx,dy=ay-hy;
    const len=Math.hypot(dx,dy),off=Math.sqrt(35*35-len*len/4)/len;
    const kx=hx+dx/2+dy*off,ky=hy+dy/2-dx*off;
    const rot=(x,y,n=0)=>`translate(${fix(x)}px,${fix(y)}px) rotate(${fix(n)}deg)`;
    return [rot(hx,hy,degree*Math.atan2(ky-hy,kx-hx)),rot(kx,ky,degree*Math.atan2(ay-ky,ax-kx)),rot(ax,ay)];
  }
  const poses=Array.from({length:25},(_,j)=>pedal(j*Math.PI/12));
  const legStyles=rep(3,k=>`@keyframes hkLeg${k}{${rep(25,j=>`${fix(j*100/24)}%{transform:${poses[j][k]}}`)}}`);
  function bike(main) {
    const interval=main?1.18:1.26, delay=main?.23:.58;
    const [light,mid,dark,jersey,skin,shade,helmet]=main?['#fff8c6','#4bd296','#df8b22','#ffd737','#fca068','#bf5144','#ff4039']:['#fff5b0','#ffdc49','#a22742','#f3454a','#c76a43','#843941','#79d533'];
    const wheel=(cx)=>`<g transform="translate(${cx} -31)">
      <circle r="28" fill="#060d20" fill-opacity=".26" stroke="#070f23" stroke-width="6"/>
      <circle r="26" fill="none" stroke="${light}" stroke-width="1.5"/>
      <circle r="30" fill="none" stroke="${mid}" stroke-width="1"/>
      <g style="${phase('hkRoll',interval/2.5,delay)}">
        <path d="${rep(10,j=>`M${fix(Math.cos(j*Math.PI/10)*25)} ${fix(Math.sin(j*Math.PI/10)*25)}L${fix(-Math.cos(j*Math.PI/10)*25)} ${fix(-Math.sin(j*Math.PI/10)*25)}`)}" stroke="#abbedd" opacity=".58" stroke-width="1"/>
        <circle r="27.5" fill="none" stroke="${mid}" stroke-width="2.6" stroke-dasharray="16 70.394"/>
        <circle r="23" fill="none" stroke="white" opacity=".8" stroke-dasharray="4 32.128"/>
      </g>
      <circle r="4" fill="#e1efff" stroke="#152448" stroke-width="2"/>
    </g>`;
    const leg=(front)=>{
      const style=k=>'transform:'+poses[front?0:12][k]+';'+phase('hkLeg'+k,interval,delay+(front?0:interval/2));
      const border='#0b152d',color=front?skin:shade;
      return `<g>
        <g style="${style(0)}">
          <path d="M0-10Q8-13 34-6C43-5 43 6 35 6L0 11Q-14 3 0-10" fill="${color}" stroke="${border}" stroke-width="2"/>
          <path d="M-1-12Q10-13 22-10L24 9 2 12Q-10 13-11 0Q-10-10-1-12" fill="${front?'#202650':'#11172e'}" stroke="${border}" stroke-width="2"/>
          <path d="M18-9 20 9" stroke="${mid}" stroke-width="4"/>
          <path d="M-4-7Q2-9 13-7" stroke="#5364a3" fill="none" stroke-width="2"/>
        </g>
        <g style="${style(1)}">
          <path d="M2-6Q12-8 20-5L35-4V4L13 7 2 6" fill="${color}" stroke="${border}" stroke-width="2"/>
          <path d="M22-5H36V5L22 6Z" fill="${front?'#fff5d5':'#8185b2'}"/>
          <path d="M24-5V5" stroke="${mid}" stroke-width="3"/>
        </g>
        <g style="${style(2)}">
          <path d="M-6-4-2-2 4-5 12 0Q17 0 16 6H-7Z" fill="${front?light:'#7d82ae'}" stroke="${border}" stroke-width="2"/>
          <path d="M-4 0 6 2M0 5H14" stroke="${dark}" stroke-width="2"/>
          <path d="M0 7H13" stroke="#0a1229" stroke-width="3.2"/>
        </g>
      </g>`;
    };
    return `<g stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="0" cy="0" rx="88" ry="5.5" fill="#050b1a" opacity=".78"/>
      <path d="M-89-37H-108M-66-58H-102M-74-66H-89M-79-11H-118" stroke="${light}" stroke-width="1.8" opacity=".85"/>
      ${wheel(-49)}${wheel(51)}
      ${leg(false)}
      <g fill="none">
        <path d="M-49-31-13-72 38-73 0-34-49-31M0-34-18-83M51-31 34-86 49-87Q58-89 59-80Q59-73 49-72" stroke="#09112a" stroke-width="7.5"/>
        <path d="M-49-31-13-72 38-73 0-34-49-31M0-34-18-83M51-31 34-86 49-87" stroke="${mid}" stroke-width="4.3"/>
        <path d="M-49-33-14-73 38-74M3-40 24-62M51-33 41-69" stroke="${light}" stroke-width="1.8"/>
        <path d="M51-86Q61-84 56-77Q53-73 49-73M-29-82H-7" stroke="#cedafc" stroke-width="3"/>
        <path d="M-49-36-2-44Q10-45 10-35Q10-25 0-25L-49-27Q-56-32-49-36" stroke="#92a1c9" stroke-width="1.5"/>
        <circle cy="-34" r="9" stroke="#0b1635" stroke-width="4"/>
        <circle cy="-34" r="6.5" stroke="#ccd7ed" stroke-width="2"/>
        <g transform="translate(0 -34)"><path d="M-14 0H14" stroke="#c1cde3" stroke-width="4" style="${phase('hkRoll',interval,delay)}"/></g>
        <path d="M-29-84L-18-82H-7" stroke="#090f23" stroke-width="5"/>
      </g>
      <g style="${phase('hkRide',interval/2,delay,'ease-in-out')}">
        <path d="M14-112 20-96 43-82" fill="none" stroke="#111733" stroke-width="12"/>
        <path d="M14-112 20-96 43-82" fill="none" stroke="${shade}" stroke-width="8"/>
        <path d="M-23-94Q-17-111 10-123Q23-129 30-120C37-110 25-104 18-100L-9-83Z" fill="${jersey}" stroke="#11132d" stroke-width="2.4"/>
        <path d="M-21-99-9-109Q-5-101 4-96L-8-86Z" fill="${dark}"/>
        <path d="M-22-97-8-85M-3-112 4-102M4-117 12-106" fill="none" stroke="${light}" stroke-width="3"/>
        <path d="M-12-108Q3-121 17-122" fill="none" stroke="#fff1bc" stroke-width="2"/>
        <path d="M23-120 31-134 42-125 33-113Z" fill="${shade}" stroke="#21213e" stroke-width="2"/>
        ${main?`<g transform="translate(29 -137)"><path d="M0 1Q-9-12-20-4T-48 1Q-40 9-22 5T-4 5Z" fill="#562340" stroke="#160f2b" stroke-width="2" style="transform-origin:0 0;${phase('hkHair',1.8,delay,'ease-in-out')}"/></g>`:''}
        <path d="M29-135Q43-153 53-133L57-125 53-124Q52-113 45-115L35-120 28-126Z" fill="${skin}" stroke="#14132e" stroke-width="2"/>
        <path d="M26-133Q26-120 34-121L36-129 46-135Z" fill="#381e35"/>
        <path d="M38-132 46-117" stroke="#321e36" stroke-width="2"/>
        <path d="M20-135Q25-152 45-150Q56-147 57-139L50-137 35-131 26-130Z" fill="${helmet}" stroke="#191632" stroke-width="2"/>
        <path d="M23-136Q42-147 54-142L50-138 34-132Z" fill="${main?'#c22f42':'#2e914d'}"/>
        <path d="M30-141 39-145M44-146H48" stroke="#202040" stroke-width="2.5"/>
        <path d="M39-132 56-136 53-129 46-127Z" fill="#102749" stroke="#11112b" stroke-width="1.8"/>
        <path d="M46-132 53-133" stroke="#73f5fe" stroke-width="2"/>
        <path d="M23-114 29-97 48-86" stroke="#16172f" stroke-width="13" fill="none"/>
        <path d="M23-114 29-97 48-86" stroke="${skin}" stroke-width="9" fill="none"/>
        <path d="M24-114 26-106" stroke="${dark}" stroke-width="15"/>
        <path d="M20-102 33-106" stroke="${light}" stroke-width="3"/>
        <path d="M44-89 50-86" stroke="#122443" stroke-width="10"/>
        <path d="M46-91 51-89" stroke="${mid}" stroke-width="3"/>
      </g>
      ${leg(true)}
    </g>`;
  }
  const city=(base,offset,n,w,c,lit)=>rep(n,j=>{
    const k=j+offset,bw=fix(w*.5+w*.55*rnd(k)),h=fix(9+rnd(2*k+9)*44+rnd(k*4+7)*37),xx=fix(j*w-w*.28);
    return `<g transform="translate(${xx} ${base-h})">
      <path d="M0 ${h}V0L${bw*.5} -4H${bw}V${h}" fill="${c}"/>
      <path d="M0 0L${bw*.5} -4V${h}H0Z" fill="#b785ce" opacity=".2"/>
      ${k%5===0?`<path d="M${bw*.66} 0v-17" stroke="${c}" stroke-width="3"/><circle cx="${bw*.66}" cy="-18" r="1.7" fill="#ffb584"/>`:''}
      ${lit?`<path d="M2 5V${h-4}M${bw*.32} 7V${h-4}M${bw*.69} 3V${h-4}" stroke="${k%4?'#5ad6ee':'#ffc489'}" stroke-width="2.1" opacity=".64" stroke-dasharray="${k%3?'3 5':'7 8'}"/>`:''}
    </g>`;
  });
  const badge=x+15;
  return `
    <defs>
      ${defs('hkViolet','151a47 5c559d eb7392 fdb887')}
      ${defs('hkOrange','fff8a5 ff9043 ff3f6b')}
      ${defs('hkBay','eac079 6275b8 128597')}
      ${defs('hkTarmac','304674 1c2b54 27365a 101d3c')}
      ${defs('hkLine','fb4778 ffbe75',1,0)}
      ${backGlow}
    </defs>
    <style>
      ${legStyles}
      @keyframes hkRoll{to{transform:rotate(360deg)}}
      @keyframes hkRide{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.8px)}}
      @keyframes hkHair{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}
      @keyframes hkWave{0%,100%{opacity:.22}50%{opacity:.9}}
      @media(prefers-reduced-motion:reduce){.hkRoad *{animation:none!important}}
    </style>
    <g class="hkRoad">
      <path d="M0 0H800V184H0Z" fill="url(#hkViolet)"/>${stars}
      <circle cx="550" cy="105" r="217" fill="url(#hkGlow)"/>
      <circle cx="550" cy="105" r="66" fill="url(#hkOrange)"/>
      <path d="M473 88H626M469 96H630M469 106H630M472 119H629M478 133H622" stroke="#e26486" stroke-width="3" opacity=".68"/>
      <path d="M43 40H200L151 35 128 35 114 30 88 35ZM107 61H333L288 58 263 49 231 55 189 56ZM597 46H777L714 37 676 39 662 43Z" fill="#ffb3af" opacity=".4"/>
      <path d="M0 146 84 78 132 95 235 59 288 102 319 95 398 114 434 104 504 128 591 105 655 62 690 84 768 57 800 72V172H0Z" fill="#9c6194"/>
      <path d="M0 138 53 89 91 124 201 95 243 108 291 86 354 114 458 137 553 118 583 130 679 91 701 105 800 54V179H0Z" fill="#684e88"/>
      ${city(169,39,35,24,'#534678',false)}
      ${city(177,6,18,23,'#243260',true)}
      <g transform="translate(624 11)">${city(165,69,10,20,'#243260',true)}</g>
      <path d="M0 151H800V199H0Z" fill="url(#hkBay)"/>
      <path d="M512 152H600L555 158 590 160H518L555 156Z" fill="#ffe895"/>
      ${rep(4,k=>`<path d="${rep(12,j=>`M${fix(rnd(j*19+k)*774)} ${fix(154+rnd(j+k*7)*24)}h${fix(7+rnd(j*13+k)*22)}`)}" stroke="${k%2?'#ffcd98':'#7bfff8'}" stroke-width="2" style="${phase('hkWave',3.3,k*.8,'ease-in-out')}"/>`)}
      <g fill="#17264c" stroke="#132045">
        <path d="M392 151 400 69H407L414 151H408L404 104 399 151ZM624 151 632 69H639L646 151H640L636 104 631 151Z"/>
        <path d="M284 138Q352 137 403 74Q519 202 635 74Q680 133 752 138" stroke-width="2.2" fill="none"/>
        <path d="${rep(17,j=>{const t=(j+1)/18;return `M${fix(403+232*t)} ${fix(74+256*t*(1-t))}V142`})}" stroke-width="1.5"/>
        <path d="M310 143H700" stroke-width="7"/><path d="M310 139H700" stroke="#ffc177" stroke-width="2"/>
        <circle cx="403" cy="67" r="3" fill="#ffdf91"/><circle cx="635" cy="67" r="3" fill="#ffdf91"/>
      </g>
      <path d="M0 170H800V194H0Z" fill="#0c1937"/>
      <path d="M0 171H800" stroke="#6bdeec" stroke-width="2.5"/>
      <path d="M0 180H800" stroke="#2d436b" stroke-width="7" stroke-dasharray="26 5"/>
      <path d="M0 187H800V299H0Z" fill="url(#hkTarmac)"/>
      <path d="M0 191H800M0 285H800" stroke="#8db5cb" stroke-width="3"/>
      <path d="M0 242H800" stroke="#d3d9d4" stroke-width="3" stroke-dasharray="52 23" opacity=".82"/>
      <path d="${rep(16,j=>`M${fix(start+36.8*j-99)} 190l96 101`)}" stroke="#9cdaf6" opacity=".13" stroke-width="1"/>
      <path d="${rep(4,j=>`M${start+184*j-99} 190l96 101`)}" stroke="#bce9f8" stroke-dasharray="6 6" opacity=".66" stroke-width="2"/>
      <path d="M${start-65} 214H${x-65}" stroke="#52f4dd" stroke-linecap="round" stroke-width="4"/>
      <path d="M${start} 280H${x}" stroke="url(#hkLine)" stroke-linecap="round" stroke-width="5"/>
      <g transform="translate(${x-65} 214) scale(.85)">${bike(false)}</g>
      <g transform="translate(${x} 280)">${bike(true)}</g>
      <g transform="translate(${badge} 38)">
        <path d="M19 18 24 78" stroke="#fff1b1" stroke-dasharray="4 6" stroke-width="2"/>
        <circle cx="24" cy="78" r="3" fill="#fff1b1"/>
        <rect x="-89" y="-22" width="178" height="43" rx="12" fill="#0b132b" stroke="#ff8098" stroke-width="2"/>
        <text y="7" fill="#ffe17f" font-family="system-ui,sans-serif" font-size="20" font-weight="700" text-anchor="middle">Marta<tspan fill="#ffefc2"> · ${distance} km</tspan></text>
      </g>
      <path d="M0 294H800V360H0Z" fill="#0b172e"/>
      <path d="M${start} 305H${start+552}" stroke="#405478" stroke-width="5" stroke-linecap="round"/>
      <path d="M${start} 305H${x}" stroke="#ff6189" stroke-width="5" stroke-linecap="round"/>
      ${rep(16,j=>`<path d="M${fix(start+j*36.8)} 301v${j%5===0?13:8}" stroke="${j*4<=v?'#ffe899':'#81a4c4'}" stroke-width="${j%5===0?4:2}"/>`)}
      <path d="M${x} 284v23" stroke="#fff0b0" stroke-width="3"/>
      <circle cx="${x}" cy="305" r="7" stroke="#fff0b0" stroke-width="3" fill="#fd4877"/>
      <g text-anchor="middle" fill="#c8e5fc" font-family="system-ui,sans-serif" font-weight="700" font-size="22">${rep(4,j=>`<text x="${start+184*j}" y="341">${j*5} km</text>`)}</g>
      <g text-anchor="middle" fill="#ffdf81" font-family="system-ui,sans-serif" font-weight="700" font-size="18"><text x="584" y="328">Baena</text><text x="584" y="348">12 km</text></g>
    </g>`;
}

// Ilustraciones en coordenadas 800 × 360. Las cantidades se calculan con el mismo valor del control.
function contexto(i,v) {
  v=Number(v);
  const cian='#6bffed', rosa='#ff709e', oro='#ffdd83', blanco='#f0fbff', noche='#091a32', azul='#2d538a';
  const serie=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
  const num=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2});
  const valor=n=>(Math.abs(n*100-Math.round(n*100))>1e-7?'≈ ':'')+num(n);
  const r=(x,y,w,h,f,q=0,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${a}/>`;
  const o=(x,y,t,f,a='')=>`<circle cx="${x}" cy="${y}" r="${t}" fill="${f}" ${a}/>`;
  const e=(x,y,rx,ry,f,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a}/>`;
  const p=(d,f,s='none',w=1,a='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
  const l=(d,f,w=2,a='')=>p(d,'none',f,w,a);
  const tx=(x,y,t,f=blanco,size=23,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="font:700 ${size}px system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:0;fill:${f}">${t}</text>`;
  const g=(x,y,s,body,a='')=>`<g transform="translate(${x} ${y}) scale(${s})" ${a}>${body}</g>`;
  const defs=(name,b)=>`<defs><g id="ct${name}">${b}</g></defs>`;
  const u=(name,x,y,s=1,a='')=>`<use href="#ct${name}" transform="translate(${x} ${y}) scale(${s})" ${a}/>`;
  const glass=(x,y,w,h)=>r(x,y,w,h,'#071931',12,'opacity=".91" stroke="#8bdffd" stroke-opacity=".38" stroke-width="1.5"');
  const tag=(x,y,t,w,f=blanco)=>glass(x-w/2,y-22,w,44)+tx(x,y+8,t,f);
  const anim=(b,name,d,delay=0,ease='ease-in-out',origin='0 0')=>`<g style="transform-origin:${origin};animation:ct${name} ${d}s ${ease} ${delay}s infinite">${b}</g>`;
  const grad=(name,colors,hor=false)=>`<linearGradient id="ct${name}" x2="${hor?1:0}" y2="${hor?0:1}">${colors.map((c,j)=>`<stop offset="${j/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const base=`<defs>${grad('sky',['#091831','#25468e','#8764b0','#ffaf80'])}${grad('land',['#258184','#16526b','#092943'])}${grad('pool',['#47e3dd','#13679c','#092c59'])}${grad('steel',['#6dbfcf','#33739d','#183053'])}${grad('sun',['#fffaca','#ffb76a','#ec648b'])}${grad('track',['#182542','#13223c','#0a152c'])}${grad('wall',['#091b38','#143566','#0a1c37'])}${grad('stripe',['#9fffe9','#22dacf','#147b9a'])}${grad('coat',['#a0fffe','#49cde0','#1b77aa'])}
    <radialGradient id="ctglow"><stop stop-color="#fff5a2" stop-opacity=".85"/><stop offset="1" stop-color="#ff9765" stop-opacity="0"/></radialGradient>
    <pattern id="ctglass" width="13" height="14" patternUnits="userSpaceOnUse"><rect width="7" height="5" x="2" y="2" rx="1" fill="#70fced" opacity=".53"/></pattern>
    <pattern id="ctgrid" width="19" height="19" patternUnits="userSpaceOnUse" x="528" y="48"><path d="M19 0H0V19" stroke="#bbfaff" stroke-width="1.5" fill="none"/></pattern>
    </defs>
    <style>
    @keyframes ctfloat{50%{transform:translateY(-3px)}}
    @keyframes ctwater{50%{transform:translateX(14px)}}
    @keyframes ctspin{to{transform:rotate(360deg)}}
    @keyframes ctwave{50%{transform:rotate(9deg)}}
    @keyframes ctsway{50%{transform:rotate(-8deg)}}
    @keyframes ctlight{50%{opacity:.42}}
    @keyframes ctsteam{0%{opacity:0}50%{opacity:.84}100%{transform:translate(6px,-18px);opacity:0}}
    @keyframes ctneedle{50%{transform:translateY(12px)}}
    @keyframes ctflow{to{stroke-dashoffset:-26}}
    </style>`;
  function sky(h=185,sx=590,rad=57) {
    return r(0,0,800,h,'url(#ctsky)')+serie(39,j=>o((j*193+71)%800,(j*71+13)%(h*.62),j%7?1:2,blanco,'opacity=".68"'))+
      o(sx,h*.54,rad*2.7,'url(#ctglow)')+o(sx,h*.54,rad,'url(#ctsun)')+
      serie(7,j=>p(`M${j*147%780} ${h*(.2+.07*j)}l53 -3 25 -4 54 7Z`,'#ffb4c6','none',1,'opacity=".38"'))+
      p(`M0 ${h}v-37l84 -56 66 44 45 -22 38 13 77 -47 86 55 65 -9 93 27 88 -49 40 14 24 -13 94 32V${h}Z`,'#37427e')+
      p(`M0 ${h}v-37l84 -56 -26 39 33 12 -23 42ZM205 ${h-10}l105 -95 -9 32 -25 18 -15 20Z`,'#5c578f')+
      p(`M0 ${h}v-24Q71 ${h-76} 215 ${h-22}T446 ${h-34}Q572 ${h-12} 668 ${h-35}T800 ${h-36}V${h}Z`,'#163760');
  }
  function city(h) {
    return sky(h)+serie(28,j=>{
      let a=j*31-10,b=h-(25+(67*j)%77),w=26+j%4*3;
      return r(a,b,w,h-b,'#132d54')+r(a+2,b+3,w*.7,h-b-3,'url(#ctglass)')+l(`M${a} ${b}h${w}`,j%3?cian:rosa,1.8);
    })+serie(8,j=>{
      let a=j*136-9,b=h-[91,134,54,110,37,77,121,90][j];
      return p(`M${a} ${h}V${b}h14v-13l18 -6v19h15V${h}Z`,noche)+r(a+4,b+5,28,h-b-5,'url(#ctglass)')+
        l(`M${a+41} ${b+1}v${h-b-8}`,j%2?rosa:cian,3)+l(`M${a+25} ${b-13}v-16`,'#8dc9d6')+anim(o(a+25,b-31,2.4,rosa),'light',2,-j*.31);
    })+r(0,h-8,800,8,'#0d2347')+r(0,h-9,800,2,cian);
  }
  function field(h=152,sx=560) {
    return sky(h,sx)+r(0,h,800,360-h,'url(#ctland)')+
      p(`M0 ${h+45}Q243 ${h-52} 495 ${h+18}Q651 ${h+44} 800 ${h-7}V222Q444 173 0 249Z`,'#1c6973')+
      g(89,h-6,.91,p('M-42 0v-44l40 -36 38 36V0Z','#7f3c58')+p('M-42 -45l43 -31 36 32H68L20 -82H-3Z','#183a60')+p('M36 -44H68V0H36Z','#492e4a')+l('M-45 -43l42 -40 41 39M-26 0v-31h36V0M-26 -31L10 0M-26 0L10 -31','#ffcf90',3)+r(-10,-54,13,11,oro))+
      serie(10,j=>g(135+((j*111)%670),h+4+j%3*8,.55+j%4*.13,p('M-16 0L0 -52 16 0Z','#103857')+p('M-16 0L0 -52 -4 0Z','#206575')))+
      serie(15,j=>g(j*57,h+18,1,l('M0 8V-16M0 -10H57M0 1H57','#82a984',3)))+
      serie(48,j=>g(j*193%800,h+40+j*79%(310-h),1,l('M0 0l-3 -5M0 0l4 -6M12 -3h6','#5ab9a0',2),'opacity=".5"'));
  }
  function ruler(max,step,x0,width,y,unit,f=cian){
    let active=x0+v/max*width;
    return r(x0,y-3,width,6,'#355071',3)+r(x0,y-3,Math.max(0,active-x0),6,f,3)+
      serie(max/step+1,j=>o(x0+j*step*width/max,y,5,j*step<=v?f:'#aebcd3')+tx(x0+j*step*width/max,y+37,`${j*step} ${unit}`,blanco,21))+
      o(active,y,10,noche,`stroke="${f}" stroke-width="4"`);
  }
  if(i===6||i===7) {
    const x=76+27*v, f=i===6?cian:oro;
    const stride=(b,front,arm=false)=>{
      if(v===0)return front?b:`<g transform="rotate(${arm?-15:12})">${b}</g>`;
      const angle=arm?(front?35:-32):(front?-16:46);
      return anim(b,arm?'arm':'hip',.81,(front!==arm)?-.405:0).replace('<g ',`<g transform="rotate(${angle})" `);
    };
    const leg=front=>stride(l('M0 0L14 38',front?'#31548b':'#152b4f',20)+l('M2 5L13 34',front?f:'#477791',3)+
      g(14,38,1,v===0?shin(front):anim(shin(front),'knee',.81,(front?-.405:0)-.16)),front);
    const shin=front=>l('M0 0L-14 40',front?'#f0aa82':'#c77d66',12)+l('M-10 30L-14 40',blanco,12)+p('M-22 36L-7 39 4 46Q9 51 -2 51H-23Z',front?rosa:'#a23969',blanco,2);
    const arm=front=>stride(l('M0 0L-6 28 18 19',front?'#f1ae83':'#c37e6e',10)+l('M0 0L-3 15',front?f:'#3a6a85',17)+o(20,18,6,front?'#ffd4ab':'#c37e6e'),front,true);
    let runner=leg(false)+g(12,-36,1,arm(false))+leg(true)+
      p('M-13 -2L-3 -36Q3 -52 21 -43Q30 -35 19 -16L13 2Z',f,'#0c2945',2)+p('M-12 -3L-2 -32 0 -12 16 -9 11 2Z','#226897')+
      l('M15 -43L21 -56','#ee996b',13)+p('M9 -67Q13 -83 30 -76L35 -64 39 -60 34 -58 33 -50 24 -50 13 -58Z','#ffc595')+
      p('M35 -72Q31 -84 15 -80Q-2 -77 8 -55L16 -51 17 -65Z','#151936')+
      p('M15 -72Q11 -84 -8 -74T-32 -82Q-33 -55 -8 -63T11 -57Z','#171e38')+
      l('M4 -66L33 -72',rosa,5)+o(30,-62,1.8,noche)+g(8,-38,1,arm(true));
    return base+`<style>@keyframes cthip{0%,100%{transform:rotate(45deg)}50%{transform:rotate(-39deg)}75%{transform:rotate(6deg)}}@keyframes ctknee{0%,100%{transform:rotate(12deg)}35%{transform:rotate(52deg)}65%{transform:rotate(-16deg)}}@keyframes ctarm{0%,100%{transform:rotate(49deg)}50%{transform:rotate(-47deg)}}</style>`+
      city(202)+r(0,202,800,158,'url(#cttrack)')+l('M0 215H800M0 287H800','#456293',2)+
      serie(24,j=>r(78+j*27,260,23,11,j<v?f:'#263856',2))+
      l(`M76 250H${x}`,f,4,'opacity=".68"')+e(x,250,51,7,'#050e20')+
      g(x,163,1,v?anim(runner,'float',.405):runner)+
      tag(Math.min(716,Math.max(84,x)),44,`${3*v} m`,115,f)+
      ruler(24,6,76,648,299,'s',f);
  }
  if(i===8) {
    const bunch=serie(10,j=>{let [x,y]=[[-10,1],[9,1],[0,2],[-7,10],[6,10],[0,11],[-5,18],[4,18],[0,23],[0,30]][j];return o(x,y,6.6,j%2?'#814bd4':'#ae5eea','stroke="#452e8b" stroke-width="1.3"')+o(x-2,y-2,2,'#fcc7ff')});
    const vine= e(0,0,30,4,'#102b42')+l('M1 -1L-3 -28 4 -52M-3 -22L-16 -46M1 -36L18 -52','#ac6d4d',7)+
      p('M-5 -52Q-33 -77 -35 -49L-28 -50 -25 -37 -14 -40 -8 -46Z','#189d75','#a6f2a0')+
      p('M-5 -51Q-9 -87 15 -74L13 -67 24 -68Q15 -48 -5 -51Z','#8ddd6b')+
      p('M7 -46Q19 -74 35 -56L31 -51 37 -42 19 -41Z','#2bc980')+
      l('M-4 -46L10 -64M-23 -52L-5 -45M10 -49L25 -52','#c0f883',2)+
      g(-13,-45,.89,bunch)+g(14,-46,1,bunch);
    return base+field(127,492)+defs('vine',vine)+
      serie(2,k=>g(0,225+103*k,1,l('M20 -51H780M20 -30H780','#78b8b2',2)+
        serie(11,j=>l(`M${20+76*j} 0v-71`,'#856855',5))+
        serie(10,j=>10*k+j<v?u('vine',58+76*j,0,1.1,`style="transform-origin:0 0"`):e(58+76*j,0,17,5,'#112743'))))+
      anim(g(310,88,1,l('M0 0q7 -10 14 0q7 -10 14 0M38 -21q4 -7 10 0q6 -7 10 0',noche,3)),'water',4)+
      tag(154,44,`${v} ${v===1?'cepa':'cepas'}`,182,cian)+tag(675,44,`${num(v*3.5)} kg`,190,oro)+
      anim(l('M265 44H550m-13 -8 13 8 -13 8',cian,3,'stroke-dasharray="14 12"'),'flow',1.8,0,'linear');
  }
  function inside(){
    return r(0,0,800,360,'url(#ctwall)')+serie(12,j=>p(`M${j*80} 0V255l${(j-5)*22} 105`,'none','#21456e',2))+
      r(0,244,800,116,'#091830')+serie(11,j=>r(j*80-5,10,57,4,'#497997',2))+r(0,26,800,4,'#2f6698')+
      serie(2,j=>r(j*422+49,38,310,191,'url(#ctsteel)',6,'opacity=".32"')+r(j*422+60,43,288,4,'#65ffe8',2,'opacity=".62"')+r(j*422+72,54,260,162,'url(#ctglass)',0,'opacity=".32"'));
  }
  if(i===9) {
    const bottle=f=>p('M-11 -107V-84Q-11 -80 -21 -72L-23 -67V-8Q-23 0 -15 0H15Q23 0 23 -8V-67L21 -72Q11 -80 11 -84V-107Z','#14385b','#a1eaee',3)+
      r(-19,-67,38,63,f,5)+r(-14,-73,5,62,blanco,2,'opacity=".5"')+
      r(-23,-53,46,36,'#244774',3)+p('M0 -48Q-20 -24 0 -23Q19 -24 0 -48Z',cian)+r(-13,-109,26,7,'#acecff',2);
    return base+inside()+defs('bottle',bottle('#23afa9')+r(-14,-114,28,12,oro,3))+
      r(0,248,430,51,'url(#ctsteel)',12)+r(0,249,430,8,cian,3)+
      serie(8,j=>g(j*53+19,277,1,o(0,0,17,'#14223a')+anim(l('M0 -11V11M-11 0H11','#609bb9',5),'spin',3,0,'linear')))+
      g(40,244,1,bottle('#1a4c73'))+
      p('M112 12H186V82H164V99H136V82H112Z','url(#ctsteel)','#83c5da',3)+
      r(130,26,38,36,noche,6)+anim(o(149,43,9,cian),'light',1.6)+
      anim(r(139,91,22,25,'#b4e5e9',4),'needle',2)+
      l('M150 120V193',cian,6,'stroke-dasharray="21 5" style="animation:ctflow .55s linear infinite"')+
      g(150,244,1,bottle('#23afa9'))+u('bottle',257,244)+u('bottle',364,244)+
      glass(444,19,333,319)+tx(610,60,`${num(50*v)} botellas`,cian,28)+
      serie(45,j=>g(477+j%9*33,84+Math.floor(j/9)*42,1,r(0,0,27,34,j<v?'url(#ctstripe)':'#213f61',4)+r(4,5,19,4,j<v?'#dcfff5':'#3e5e79',2)))+
      tx(611,319,'1 lote = 50 botellas',oro,21)+tx(211,335,'50 botellas por minuto',blanco,23);
  }
  if(i===10) {
    const h=228/v,w=19*v;
    return base+sky(174,240)+r(0,172,800,188,'url(#ctpool)')+
      serie(5,j=>anim(g(0,186+j*31,1,serie(5,k=>r((k*107+j*37)%418,0,12+(j*k*19)%58,2.5,'#85ebe6',1))),'water',2+j*.25,-j))+
      p('M-6 113L66 159L93 360H0Z','#0d2e4a')+
      p('M337 163L455 125V360H301Z','#102b4c')+p('M329 158L431 133 379 301 300 317Z','#355377')+
      l('M334 164L425 143M322 229L401 216','#9bcbc9',4)+
      serie(12,j=>g(115+31*(j%6),140+30*Math.floor(j/6),.82,p('M-14 0V-21L0 -35 14 -21V0Z',j<v?'#fff5cd':'#264e72')+p('M-19 -19L0 -37 19 -19Z',j<v?rosa:'#243a64')+r(-8,-15,6,9,j<v?'#1f5072':'#456d8c')+r(2,-13,7,13,'#203853')))+
      tag(202,48,'1 casa = 1000 hab.',277)+tag(202,298,'Reserva fija',214,oro)+
      glass(422,14,361,332)+r(528,48,228,228,'#132b49')+
      r(528,276-h,w,h,'url(#ctpool)',0,'stroke="#6bffed" stroke-width="2"')+r(528,48,228,228,'url(#ctgrid)')+
      l('M528 48V276H756','#c1deed',2)+
      tx(474,119,'Meses',blanco,20)+tx(474,151,valor(12/v),oro,22)+
      tx(605,319,`${v*1000} habitantes`,cian,23);
  }
  // Los perfiles de los animales se reutilizan en la granja y en el reparto de carga.
  function cow(){
    return e(0,0,49,5,'#0c2940')+
      anim(p('M-28 -44Q-42 -53 -43 -21L-48 -13 -50 -24 -46 -23Q-42 -60 -28 -48Z','#f4e3bf'),'wave',2.2,-.4,'ease-in-out','-33px -44px')+
      p('M-31 -28L-33 -5 -25 -5 -18 -27M10 -25L16 -4H24L19 -29Z','#7e91a4')+
      e(-13,-20,11,7,'#ffb3a5')+
      p('M-36 -45Q-28 -56 -13 -52L16 -52Q27 -53 29 -41L26 -26 20 -21 20 -4H12L10 -22 -12 -20 -21 -24 -24 -4H-33L-31 -26Q-41 -33 -36 -45Z','#ecf7f1','#092d47',1.8)+
      p('M-36 -42Q-31 -55 -13 -51L-10 -40 -18 -34 -19 -28 -30 -26Q-39 -29 -36 -42M-2 -23Q-8 -36 2 -38L11 -31 9 -23M9 -52Q22 -55 24 -41L14 -38 8 -44Z','#193457')+
      r(-34,-6,11,6,noche,1)+r(11,-6,10,6,noche,1)+
      anim(p('M26 -53L13 -61Q7 -58 12 -52L25 -48M41 -53Q56 -64 55 -55L52 -49 41 -48Z','#1a3055',blanco,1.3)+
        p('M22 -53L19 -65 30 -55M40 -54L47 -65 46 -53Z',oro)+
        p('M20 -51Q32 -65 46 -51L44 -31 22 -31Z','#fff8dc',noche,1.6)+
        p('M22 -52Q29 -59 34 -56L29 -44 21 -44Z','#17345b')+
        e(33,-32,13,7,'#ffa690',`stroke="${noche}" stroke-width="1.7"`)+o(28,-33,1.5,noche)+o(39,-33,1.5,noche)+o(27,-45,2,noche)+o(40,-45,2,noche)+l('M22 -26L30 -20',rosa,4)+o(29,-19,3,oro),'wave',3.3,-1,'ease-in-out','20px -45px');
  }
  function equine(k=1){
    let c=['#b97752','#ec9554','#b9bec5'][k],s=['#7b4547','#994738','#5c7491'][k],a=['#542c45','#43213b','#314359'][k],h=[22,10,31][k];
    return e(0,0,61,5,'#0a2740')+
      anim(p('M-31 -60Q-50 -67 -52 -41T-65 -15Q-45 -8 -44 -33T-29 -56Z',a)+l('M-33 -59Q-50 -57 -50 -40L-53 -28',s,2),'wave',2.1,-.5,'ease-in-out','-31px -60px')+
      p('M-26 -45L-16 -23 -25 -6 -20 -3 -12 -5 -8 -23 -11 -42M11 -40L21 -6 33 -4 28 -12 23 -39Z',s)+
      p('M-36 -61Q-25 -69 -10 -63Q8 -60 18 -67L27 -88Q36 -99 49 -88L32 -59Q29 -43 21 -39L17 -6 21 -3 10 -3 9 -37Q-8 -33 -21 -42L-31 -26 -37 -5 -45 -6 -40 -27 -36 -41Q-44 -52 -36 -61Z',c,noche,1.5)+
      p('M-37 -56Q-30 -64 -19 -62L-29 -57 -34 -40 -39 -27 -43 -9 -45 -9 -40 -28 -36 -42ZM-22 -48Q-13 -39 10 -45L17 -59 13 -41 12 -8 10 -8 9 -37Q-5 -32 -22 -41Z',s)+
      p('M-45 -8L-37 -8 -34 -2 -46 -2ZM9 -8L17 -8 22 -2 9 -2M-22 -8L-17 -8 -12 -2 -23 -2M22 -8H28L35 -2H22Z',a)+
      p('M9 -65L18 -73 15 -75 25 -90Q34 -99 44 -92L30 -83 23 -62 20 -69 12 -60Z',a)+
      anim(g(40,-84,1,p(`M-8 -4Q-16 -${h+11} -12 -${h+8}L1 -8M-1 -5L4 -${h+11}Q10 -${h+2} 7 -5Z`,c,a,1.7)+
        p('M-12 -1Q-6 -15 7 -9Q13 -6 18 5L28 17 24 24 16 24 6 16 -6 10Z',c,noche,1.5)+
        p('M-10 -7Q-2 -15 13 -7L9 -4 0 -7 -8 -1Z',a)+p('M13 18L24 12 28 17 24 24 16 24Z','#ffe4b9')+
        o(6,1,2.4,noche)+o(24,18,1.8,noche)+l('M11 17L21 10M16 13L-7 -4',k===1?'#da3e69':'#278b95',2.5)),'wave',2.5+k*.25,-k,'ease-in-out','35px -80px');
  }
  function sack(){
    return e(0,1,51,6,'#0a1a2e')+p('M-14 -74L-23 -88 -8 -84 -2 -91 10 -86 23 -89 14 -74Q47 -51 44 -9Q42 1 32 0H-30Q-48 0 -44 -24Q-43 -55 -14 -74Z','#edb964','#513552',2)+
      p('M-13 -73Q-51 -19 -24 -8L23 -6 44 -22 44 -9Q39 0 31 0H-34Q-49 -1 -43 -27Q-42 -57 -13 -73Z','#c37c4a')+
      p('M9 -70L30 -47 16 -52 23 -38 6 -54Z','#ffe5a0')+l('M-15 -76H16M-17 -72H16','#fc6a69',4)+
      l('M-1 -16v-35M-1 -23l-11 -7M-2 -34l-9 -7M0 -23l11 -7M0 -34l9 -7','#7f4645',5);
  }
  if(i===11||i===16||i===27) {
    let horse=i===16,many=i===27,n=horse?v/5:v,cols=many?10:5,rows=horse?2:many?6:3;
    let first=horse?212:many?143:187,step=horse?107:many?37:67;
    let days=horse?150/v:30/v, prop=many?v/60:days/30;
    return base+field(many?111:135,382)+defs('beast',horse?equine():cow())+
      serie(rows*cols,j=>{
        let x=(j%cols+.5)*540/cols+9,y=first+Math.floor(j/cols)*step;
        return j<n?u('beast',x,y,horse?.74:many?.47:.94):e(x,y,horse?25:many?9:17,2.5,'#0f3851','opacity=".79"');
      })+
      tag(174,38,horse?'1 figura = 5 caballos':`${v} ${v===1?'vaca':'vacas'}`,horse?298:196,cian)+
      glass(561,19,217,320)+tx(670,58,horse?'Cebada':many?'Pienso':'Forraje',blanco,24)+
      g(669,184,1.17,sack())+tx(670,222,horse?'500 kg':many?'10 días':'30 vaca·día',oro,23)+
      r(582,249,175,15,'#2e426b',5)+r(582,249,175*prop,15,'url(#ctstripe)',4)+
      tx(669,308,many?`${num(v*18)} kg`:`${valor(days)} días`,cian,25);
  }
  if(i===22){
    return base+field(168,588)+serie(3,j=>{
      let parts=[9,6,4][j],kg=v/19*parts,f=[cian,oro,rosa][j],h=kg*.375,x=139+260*j,s=[1.52,1.76,1.39][j];
      return g(x,247,s,equine(j)+
        p('M-31 -66H12L9 -42H-29Z',f,noche,2)+l('M-24 -44H3',noche,3)+
        g(-9,-67,1/s,r(-30,-h,60,h,f,1.6)+l(`M-14 0V${-h}M14 0V${-h}`,'#364769',3)))+
        tag(x,42,['Mula','Caballo','Burro'][j],158,f)+
        g(x,284,1,glass(-106,-13,212,72)+serie(parts,k=>r(-9*parts+k*18,-2,15,12,f,2))+tx(0,45,`${kg} kg`,f,25));
    });
  }
  function wheel(x,y,radius,thick,f,t=1.3) {
    return g(x,y,1,o(0,0,radius,'#091830',`stroke="#081225" stroke-width="${thick}"`)+
      o(0,0,radius-thick*.45,'#152c49',`stroke="${f}" stroke-width="2"`)+anim(
        serie(4,j=>l(`M0 -${radius-thick/2}V${radius-thick/2}`,'#8eacbf',2,`transform="rotate(${45*j})"`))+
        o(0,0,radius*.34,'#315875')+o(0,0,radius*.15,blanco),'spin',t,0,'linear'));
  }
  function rider(bike) {
    let f=bike?cian:rosa,a=bike?'#083e59':'#682b58',t=bike?1.5:30/v;
    const body=l('M-16 -23L6 -46 21 -49',f,18)+p('M-28 -27L-8 -51 11 -60 22 -41 -4 -28Z',f)+
      p('M-14 -42L-2 -51 13 -52 -4 -42Z',blanco)+
      l('M11 -48L20 -27 43 -28','#ffb17a',7)+l('M11 -48L16 -36',a,11)+o(42,-28,6,noche)+
      p('M17 -51L21 -70 37 -66 41 -56 37 -55 35 -47 26 -49 22 -41Z','#fea977')+
      (bike?p('M13 -60Q9 -82 34 -76L45 -65Z','#f4f4fd',noche,2)+l('M14 -63L37 -68',f,4)+l('M30 -59L39 -61',noche,4):
       o(28,-61,18,'#deeafe',`stroke="${noche}" stroke-width="3"`)+p('M18 -64L45 -67 46 -54 30 -53Z',noche)+l('M30 -62L44 -63',cian,2)+l('M13 -67Q20 -83 37 -75',rosa,5));
    const leg=bike?anim(l('M-17 -21L11 0 -7 18','#ecb386',9)+l('M-18 -21L4 -5',azul,14)+l('M-10 18H2',oro,7),'sway',1.5,0,'ease-in-out','-17px -21px'):
      l('M-19 -19L4 -1 -9 16',azul,12)+l('M-13 18H3',oro,7);
    return e(0,37,78,5,'#030e21')+wheel(-45,12,22,bike?4:9,f,t)+wheel(45,12,22,bike?4:9,f,t)+
      (bike?l('M-45 12L-17 -23 -3 13 -45 12M-17 -20L31 -20 -3 13M45 12L29 -30H42M-25 -23H-9',f,4)+o(-3,12,8,'none',`stroke="${oro}" stroke-width="2"`):
      p('M-66 -28L-4 -21Q11 -34 26 -22L35 -34 55 -12 29 -6 22 17 -17 19 -28 -7 -61 -16Z',f,noche,2)+p('M-25 -7L23 0 15 13 -19 13Z',a)+
      l('M-45 12L-15 6M45 12L30 -21','#a5bfcd',7)+l('M-61 -14L-51 -12',rosa,4)+l('M47 -15L53 -11',oro,5))+
      anim(body,'float',t)+leg;
  }
  if(i===12) {
    const slow=Math.min(20,v),speed=j=>j?v:20,finish=j=>82*slow/speed(j);
    // Las dos carreras duran lo mismo en pantalla. El que llega primero espera en meta.
    return base+`<style>${serie(2,j=>`@keyframes cttravel${j}{0%{transform:translateX(0)}${finish(j)}%,100%{transform:translateX(448px)}}`)}</style>`+
      city(138)+r(0,137,800,223,'url(#cttrack)')+
      l('M0 217H800','#7186a4',3,'stroke-dasharray="27 18"')+l('M0 347H800','#48628a',4)+
      serie(14,j=>r(715+j%2*10,74+19*j,10,19,blanco)+r(725-j%2*10,74+19*j,10,19,noche))+
      tag(699,34,'10 km',133,oro)+
      serie(2,j=> {
        let y=165+130*j,f=j?rosa:cian;
        return glass(15,y-77,179,110)+tx(104,y-35,`${speed(j)} km/h`,f,23)+tx(104,y+9,`${valor(600/speed(j))} min`,blanco,21)+
          g(268,y,1,anim(rider(!j),'travel'+j,9,0,'linear'));
      });
  }
  function vehicle(taxi) {
    let f=taxi?oro:cian;
    const cabin=taxi?p('M-95 0V-29L-74 -36 -48 -66Q-18 -73 27 -67L60 -39 89 -33 97 -20V0Z','#f6ad3a',noche,3)+
      p('M-64 -37L-44 -61 -19 -62V-37ZM-11 -62H24L50 -38H-11Z','#1b395c',blanco,2)+
      p('M-42 -61H-32L-46 -38H-56ZM17 -61H24L10 -39H3Z','#386f8b')+
      r(-33,-83,51,17,oro,3)+tx(-8,-70,'TAXI',noche,13)+r(-94,-32,185,10,'#ffe273',3)+
      serie(9,j=>r(-38+j*9,-28+(j%2)*6,9,6,noche))+l('M-11 -34V-5M-26 -21H-20',noche,2):
      r(-98,-94,124,91,'url(#ctsteel)',5,`stroke="${f}" stroke-width="3"`)+p('M31 -67H66L92 -38V-5H31Z',cian,noche,2)+p('M41 -60H64L82 -38H41Z','#163456')+
      l('M40 -29H50',noche,4)+r(-90,-87,108,76,'#123356',3)+p('M-71 -68L-38 -79 -4 -68 -5 -33 -38 -19 -71 -33Z','#da8050')+
      p('M-71 -68L-38 -79 -4 -68 -38 -56Z','#ffde87')+p('M-38 -56L-4 -68 -5 -33 -38 -19Z','#faab51')+
      l('M-58 -72L-23 -61V-50',blanco,5);
    return e(0,17,105,6,'#08132a')+anim(cabin,'float',1.3)+r(-99,-19,10,9,rosa,2)+r(82,-24,14,9,blanco,2)+
      p('M96 -23L211 -28 211 9 96 -16Z','#fff2a1','none',1,'opacity=".17"')+
      r(-100,-7,199,8,'#274465',2)+wheel(-62,0,16,7,f)+wheel(59,0,16,7,f);
  }
  if(i===13||i===23){
    let taxi=i===13,max=taxi?10:50,f=taxi?oro:cian,x=118+v/max*564;
    return base+city(201)+r(0,201,800,159,'url(#cttrack)')+l('M0 232H800','#657697',3,'stroke-dasharray="37 21"')+
      r(0,267,800,3,'#405878')+l(`M118 249H${x}`,f,3)+g(x,231,1.05,vehicle(taxi))+
      tag(179,43,taxi?'Salida · 3 €':'8 kg · 10 €',232,oro)+tx(400,55,'+',blanco,38)+
      tag(619,43,`${v} km · ${taxi?v*2:(v*.30).toFixed(2).replace('.',',')} €`,251,cian)+
      ruler(max,max/5,118,564,295,'km',f);
  }
  function diner(j){
    let skin=['#b96c57','#ffcb92','#ee9966','#ab5e48','#ffb787'][j%5],coat=[cian,rosa,oro,'#8095ed','#a985ff'][j%5],hair=['#39243e','#121f43','#71274b','#1d1930'][j%4];
    return r(-36,-55,72,65,'#143861',11,'stroke="#4896ad" stroke-width="2"')+
      p('M-34 2Q-34 -40 -17 -41L19 -41Q32 -37 34 1Z',coat)+
      l('M0 -47V-37',skin,13)+
      (j%2?e(0,-62,26,28,hair):'')+
      anim(o(0,-64,21,skin)+o(-20,-59,4,skin)+o(20,-59,4,skin)+
        (j%3===0?p('M-22 -62Q-28 -91 -3 -88Q25 -89 21 -62L12 -78Q1 -68 -12 -70Z',hair)+o(12,-85,11,hair):
        j%3===1?p('M-21 -61Q-27 -85 -12 -83Q-6 -96 3 -87Q24 -93 20 -64L11 -73Q-1 -70 -15 -73Z',hair):
        p('M-22 -60Q-27 -84 -9 -86Q22 -94 22 -61L11 -77 -13 -73Z',hair))+
        o(-7,-61,2,noche)+o(7,-61,2,noche)+l('M-5 -54Q0 -49 5 -54','#813d45',2),'float',2.4,-j*.3)+
      l('M-25 -9L-17 -23M25 -9L15 -19',skin,9)+l('M14 -10L19 -31',blanco,3)+e(20,-33,3,5,blanco)+
      e(0,0,20,5,'#153e56')+e(0,-11,18,8,'#ffe7b5')+o(-4,-15,4,'#ff815e')+o(6,-15,4,'#8dc451')+
      p('M-19 -12H19Q18 3 0 2T-19 -12Z',blanco)+l('M-15 -8H15',azul,3)+
      anim(l('M-6 -23q-6 -6 0 -12M0 -26q-4 -5 1 -11',blanco,2),'steam',3,-.25*j);
  }
  if(i===14||i===15){
    let n=v/10;
    return base+inside()+serie(3,j=>g(102+172*j,0,1,l('M0 0V30','#87a9cb',4)+p('M-28 43L-14 21H14L28 43Z','#55749f')+o(0,45,7,oro)+o(0,45,57,'url(#ctglow)')))+
      serie(2,k=>g(0,145+k*125,1,r(18,-12,504,25,'#9b6161',5)+r(18,-12,504,8,'#efaa6e',3)+
        serie(6,j=>j+6*k<n?g(60+j*84,0,.98,diner(j+6*k)):r(27+84*j,-49,66,34,'#0e2643',7,'stroke="#446587"'))))+
      glass(535,19,244,326)+tx(657,56,`${v*.8} kg`,oro,28)+defs('saco',sack())+
      serie(n,j=>u('saco',586+j%3*70,283-52*Math.floor(j/3),.61))+
      tx(658,323,'1 saco = 8 kg',oro,21)+
      tx(268,329,'1 figura = 10 comensales',cian,23);
  }
  if(i===17){
    const jacket=p('M-9 -32L-25 -26 -38 3 -26 9 -20 -6 -20 31 20 31 20 -6 26 9 38 3 25 -26 9 -32Z','url(#ctcoat)',noche,2)+
      p('M-10 -32L0 -14 10 -32 14 -21 0 -6 -14 -21Z','#e7ffff')+
      l('M0 -12V30M-15 9H-6M6 9H15',azul,2)+serie(3,j=>o(4,-4+j*11,1.8,blanco));
    const machine= r(-56,-11,112,12,'url(#ctsteel)',4)+r(-43,-58,78,21,'url(#ctcoat)',6)+
      p('M-44 -52Q-42 -62 -28 -61H-10L-7 -40Q-22 -38 -18 -27L-14 -10H-48Z','url(#ctsteel)',cian,2)+
      r(-21,-70,8,16,'#bcdde8',2)+r(-28,-73,22,12,rosa,3)+l('M-18 -71L23 -63V-53',oro,1.5)+
      r(15,-55,24,24,'#246590',4)+r(-8,-53,18,9,noche,3)+o(4,-48,3,cian)+
      o(-34,-43,12,noche)+anim(l('M-34 -52V-34M-43 -43H-25','#85dce5',3),'spin',1,0,'linear','-34px -43px')+
      p('M-4 -15H43L53 -6 38 6 16 -4Z',rosa)+
      anim(l('M27 -36V-22',blanco,3),'needle',.56)+l('M-50 -4H47',cian,2);
    return base+inside()+l('M20 30H780','#7bbdd9',4)+
      serie(v,j=>g(53+j*77,84,.87,l('M0 -61V-36L-20 -24H20L0 -36',oro,3)+anim(jacket,'sway',4,-j*.7,'ease-in-out','0 -30px')))+
      serie(2,k=>g(0,202+92*k,1,r(19,-4,762,15,'#2f5781',4)+r(23,-4,754,4,'#73aac3',2)+
        serie(5,j=>g(91+154*j,0,1.04,machine,j+5*k<v?'':'opacity=".22" style="filter:grayscale(1)"'))))+
      tx(400,344,'1 chaqueta = 150 prendas en 15 días',oro,22);
  }
  return '';
}

// Viñetas del cuaderno, páginas 94–99. Cada ilustración muestra únicamente la situación inicial.
function extras1(e) {
  const {p,n}=e;
  const times=(count,f)=>Array.from({length:count},(_,j)=>f(j)).join('');
  const ink='#0b1831',gold='#ffd773',ice='#67f8e3',rose='#ff7097',white='#efffff';
  const g=(x,y,s,b)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
  const anim=(b,k,d=2.5,delay=0,mode='ease-in-out')=>`<g style="animation:hx${k} ${d}s ${mode} ${delay}s infinite">${b}</g>`;
  const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const o=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c='none',s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const l=(d,s,w=2)=>path(d,'none',s,w);
  const grad=(id,c)=>`<linearGradient id="hx${id}" x2="0" y2="1">${c.map((v,j)=>`<stop offset="${j/(c.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  const frame=(body,view='0 0 800 360',x=0,w=800)=>{
    const xml=body.replace(/(id="|href="#|url\(#)(ct|hk)/g,'$1hx'+x+'$2');
    return `<svg x="${x}" y="0" width="${w}" height="240" viewBox="${view}" preserveAspectRatio="xMidYMid slice" overflow="hidden">${xml}</svg>`;
  };
  const clean=body=>body.replace(/<text\b[^>]*>[\s\S]*?<\/text>/g,'').replace(/<rect [^>]+fill="#071931"[^>]+\/>/g,'');
  const css=`<defs>${grad('sky',['#151d48','#75589d','#ffac79'])}${grad('blue',['#3b83b2','#234b80','#132746'])}${grad('metal',['#d5fdff','#5fb7d2','#376493'])}${grad('lime',['#d3fa82','#338e68','#08505a'])}</defs>
    <style>
    @keyframes hxBob{50%{transform:translateY(-4px)}}
    @keyframes hxTurn{to{transform:rotate(360deg)}}
    @keyframes hxSwing{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(8deg)}}
    @keyframes hxWater{from{transform:translateY(-5px);opacity:0}20%,80%{opacity:1}to{transform:translateY(79px);opacity:0}}
    @keyframes hxLight{50%{opacity:.42}}
    @keyframes hxCoins{0%{opacity:0;transform:translate(-47px,33px)}30%{opacity:1}55%{transform:translate(0,-31px)}80%{opacity:1}100%{opacity:0;transform:translate(53px,35px)}}
    @keyframes hxSteam{0%,100%{opacity:0}55%{opacity:.9;transform:translateY(-8px)}95%{transform:translateY(-17px)}}
    @media(prefers-reduced-motion:reduce){.hxScene *{animation:none!important}}
    </style>`;
  const scene=b=>css+'<g class="hxScene">'+b+'</g>';
  const sky=box(0,0,800,195,'url(#hxsky)')+times(42,j=>o((j*207+81)%800,(j*17+2)%100,1.1,'#ffecbc'))+o(623,91,55,'#ffdf89')+
    path('M0 166 75 110 112 139 231 75 319 119 365 98 442 145 522 87 601 142 740 85 800 136V197H0Z','#3e4480')+
    path('M0 152Q183 122 292 160T589 151T800 140V211H0Z','#11737b')+
    times(14,j=>g(j*64-11,181-((j*31)%16),.6+j%3*.2,path('M-25 0 0-67 25 0Z','#112d53')+path('M0-67-11 0-25 0Z','#24928c')))+box(0,182,800,58,ink)+box(0,182,800,4,ice);
  const lab=box(0,0,800,240,'url(#hxblue)')+times(5,j=>box(10+160*j,11,140,159,'#142d52',5)+box(18+160*j,18,124,145,'url(#hxblue)',4)+box(25+160*j,24,110,4,ice,2))+box(0,178,800,62,'#0c1932')+box(0,181,800,7,'#5d85ae');
  function wheel(x,y,r){
    return g(x,y,r/22,o(0,0,22,'#061123')+o(0,0,15,'#42678b')+anim(l('M-12 0H12M0-12V12M-8-8 8 8M-8 8 8-8','#c7e9ef',4),'Turn',1.8,0,'linear')+o(0,0,5,'#132747'));
  }
  function van(parcel){
    return anim(path('M-99-9V-82Q-98-93-84-93H26Q45-92 59-66L73-41 95-32 99-2H-99Z',parcel?ice:white,ink,3)+path('M29-82H41L63-44H29Z','#1b3d64',ink,3)+path('M-99-34H21V-9H-97Z',parcel?'#127398':'#4b7fbc')+
      l('M22-89V-10M31-34H42',ink,3)+box(-95,-31,10,12,rose,2)+box(83,-29,13,9,gold,2)+
      (parcel?path('M-71-64-39-78-7-64V-35L-39-21-71-35Z','#d17940',ink,2)+path('M-71-64-39-78-7-64-39-50Z','#ffde87')+path('M-39-50-7-64V-35L-39-21Z','#f4ac52')+l('M-57-70-25-57V-45',white,5):l('M-82-47H-1M-82-55H-37','#95b8cf',4)),'Bob',1.65)+box(-99,-8,202,9,'#24476a')+wheel(-62,0,20)+wheel(63,0,20);
  }
  function tractor(){
    return anim(path('M-79-29V-107H-15L1-65H73L80-31 70-12H-65Z','#e35448',ink,4)+path('M-68-99H-22L-7-66H-68Z','#65cae0',ink,2)+path('M-58-98H-43L-58-66H-67Z','#c6f7fa')+
      box(-87,-113,82,10,gold,3)+box(43,-96,9,33,ink,3)+box(71,-59,9,30,ink)+l('M0-48H60',gold,5)+o(66,-53,6,'#ffef9a'),'Bob',1.3)+wheel(-52,-16,36)+wheel(57,0,20);
  }
  if(p===94 && n==='Papiro')return frame(clean(historia(1,365)));
  if(p===95){
    const body=clean(historia(2,20).replace(/<g transform="translate\(341 38\)">[\s\S]*?<\/g>/,''));
    return scene(frame(body+(n==='4'?g(493,258,.8,van(false))+g(681,257,.94,tractor()):'')));
  }
  if(p===97 && n.startsWith('Ejemplo'))return frame(clean(contexto(n==='Ejemplo 1'?6:7,6)));
  if(p===98 || (p===99 && n==='3'))return frame(clean(contexto(8,p===99?10:n==='Ejemplo 1'?5:4)));
  if(p===99 && (n==='8'||n==='2')){
    if(n==='8')return frame(clean(contexto(23,25)).replace(/<path d="M118 249H[^>]+\/>/,'').replace(/<rect x="118" y="296"[\s\S]*$/,''));
    return scene(sky+times(11,j=>box(j*82,222,44,4,white))+
      g(395,185,1.24,anim(box(-163,-92,186,87,ice,6)+box(-155,-86,171,74,'#17506e',5)+times(9,j=>box(-145+j*18,-82,6,66,'#387597',2))+path('M29-78H67L99-40V-4H29Z',rose,ink,3)+path('M39-70H63L85-43H39Z','#214375',white,3)+box(85,-28,14,9,gold,2),'Bob',1.3)+box(-165,-7,267,9,'#132947')+wheel(-122,0,18)+wheel(-81,0,18)+wheel(66,0,18)));
  }
  if(p===94){
    const coin=o(0,0,22,'#b57331')+o(0,-3,21,gold)+o(0,-3,16,'#e69a3c')+path('M0-17 4-7 14-4 4 0 0 12-4 0-14-4-4-7Z','#fff2ab');
    return scene(sky+g(212,178,1,path('M-51-121-23-114-2-138 27-118 50-127 26-86Q121 11 43 20H-51Q-109 13-27-86Z','#b55d43',ink,4)+path('M-20-86Q-95 1-30 7H38Q68 3 55-17L15-79Z','#df8b4e')+l('M-33-85H32M-36-80H34',gold,7)+coin)+
      g(579,169,1,box(-94,-72,188,112,'#8e4a43',7)+path('M-95-69Q-96-118-60-118H61Q92-117 95-69Z','#c87c49',ink,4)+l('M-65-115V38M65-115V38M-95-68H95',gold,11)+box(-15,-74,30,36,gold,5)+o(0,-60,5,ink))+
      times(3,j=>g(400,105,.92,anim(coin,'Coins',3,-j)))+times(5,j=>g(327+j*35,201-(j%2)*14,.81,coin)));
  }
  function person(j,kind=0){
    const hair=['#452846','#a43943','#dfe7ed','#241931','#642744'][j%5],skin=['#ffc197','#e99564','#db8359','#b5664e','#ffcb92'][j%5],coat=[gold,rose,ice,'#8097f8','#56cdc0'][j%5];
    return (kind===1?box(-34,-140,68,70,hair,20):'')+
      l('M-15-58-17-4M15-58 17-4','#324c81',19)+l('M-23-3H-9M11-3H25',white,8)+
      path('M-30-94Q-21-112 0-110Q20-113 30-97L39-47H-39Z',coat,ink,3)+
      path('M-24-94-18-62 28-68 35-49H-36Z','#184f81')+
      l('M-26-94-38-64M26-94 38-64',skin,11)+l('M-27-94-34-79M27-94 34-79',coat,15)+
      anim(o(0,-131,28,skin)+o(-26,-127,5,skin)+o(26,-127,5,skin)+
        path('M-27-126Q-36-151-18-158Q-9-172 6-160Q29-164 28-127L17-144Q0-131-16-138Z',hair)+
        (kind===2?l('M-25-130H24',ink,3)+o(-11,-127,10,'#b4e7ef')+o(11,-127,10,'#b4e7ef'):'')+
        o(-10,-127,2.7,ink)+o(10,-127,2.7,ink)+l('M-6-116Q0-110 6-116','#873743',3),'Bob',2.2,-.4*j)+
      (kind===2?l('M39-63Q54-72 54-55V0','#9c643f',5):'');
  }
  if(p===96){
    if(!['Ejemplo 1','Ejemplo 2','4'].includes(n))return '';
    const k=n==='4'?3:n==='Ejemplo 1'?1:2;
    return scene(sky+g(315,210,.88,person(0))+g(476,210,1.16,person(k,k)));
  }
  function tap(){
    return path('M-94-7V-109Q-94-136-66-136H4Q29-136 29-112V-94H7V-109Q7-116 1-116H-62Q-73-116-73-105V-7Z','url(#hxmetal)',ink,3)+
      box(-55,-151,15,20,ice)+box(-73,-156,51,10,rose,5)+box(3,-101,30,10,ice,3)+
      times(4,j=>g(18,-90,1,anim(path('M0-6Q-10 5 0 8Q10 5 0-6',ice),'Water',1,-j*.25,'linear')))+
      path('M-26-52H62L51 9H-13Z','#1e6688',white,3)+path('M-17-34Q-7-40 12-34T54-34L48 4H-9Z','#1bc5d0')+l('M-15-34H51',ice,3);
  }
  function pack(cookie){
    const logo=cookie?o(0,0,16,'#ed9848')+times(5,j=>o((j*11)%21-10,(j*7)%17-7,3,'#762d41')):path('M-8-13H8L5 0 11 4H-11L-5 0Z',rose,ink,1.5)+l('M0 5V15',white,2);
    return path('M-35-42-10-60 39-55 39-8 16 6-35 2Z','#ad633c',ink,2)+path('M-35-42-10-60 39-55 16-38Z',gold)+path('M-35-42 16-38V6L-35 2Z','#23659b')+g(-10,-18,1,logo);
  }
  if(p===97 && n==='1'||p===99 && n==='1'){
    const cookies=p===99;
    return scene(lab+g(cookies?124:231,191,1,tap())+g(cookies?365:560,190,1.12,g(-43,0,1,pack(cookies))+g(40,0,1,pack(cookies))+anim(g(0,-65,1,pack(cookies)),'Bob',2.3))+
      (cookies?g(637,173,.88,box(-86,-14,136,47,ink,18)+times(4,j=>wheel(-64+j*30,9,17))+
        box(-86,-46,116,43,gold,6)+path('M-68-47V-95H-14L1-47Z','#4384ad',gold,8)+
        anim(l('M20-26 65-121 132-33',ink,23)+l('M20-26 65-121 132-33',gold,15)+o(65,-121,7,rose)+path('M131-33 156 5H100Q97-16 131-33Z','#5d7384',ink,3),'Swing',4)):'')); 
  }
  if((p===97&&n==='2')||(p===99&&n==='4')){
    const oil=p===99;
    const bottle=box(-16,-174,32,49,oil?gold:ice,8)+box(-20,-182,40,21,oil?'#0c5359':rose,5)+path('M-15-145H15Q16-132 31-121Q46-109 45-85V-15Q45 0 32 0H-32Q-45 0-45-15V-85Q-46-109-31-121Q-16-132-15-145Z',oil?'url(#hxlime)':'url(#hxmetal)',white,3)+box(-44,-95,88,68,oil?'#f5d875':'#1c5884',7)+l('M-33-110V-46',white,4)+
      (oil?l('M-18-45 18-78','#376340',4)+path('M-8-56Q-30-86-3-61Q2-89 8-70Q34-62 5-59Q12-32-8-56','#297456'):path('M0-84Q-30-39 0-38Q30-39 0-84',ice));
    return scene(lab+g(328,211,1,bottle)+g(509,210,1,path('M-55-133H61L49-108V0H-49V-115Z','#295a91','#d8f6ff',3)+box(-43,-45,86,40,oil?gold:ice,3)+times(8,j=>l('M-46 '+(-15-j*14)+'h'+(j%2?25:14),white,3)))+
      times(4,j=>g(224+j*117,36+j%3*25,1,anim(path('M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2Z',white),'Light',2,j*.43))));
  }
  if(p===99&&n==='Fija ideas 3'){
    const vial=box(-23,-77,46,78,'url(#hxmetal)',8)+box(-15,-90,30,17,white,3)+box(-19,-98,38,12,rose,3)+box(-23,-58,46,39,white,3)+l('M0-51V-27M-12-39H12','#10918a',7);
    return scene(lab+frame(clean(contexto(17,6)),'25 48 250 238',0,269)+g(400,196,1,g(-61,0,1,vial)+anim(g(0,-28,1,vial),'Bob')+g(61,0,1,vial))+frame(clean(contexto(9,15)),'10 33 310 280',532,268));
  }
  if(p===99&&(n==='5'||n==='6')){
    const school=n==='6';
    const schoolhouse=box(174,77,452,111,'#cd7975')+path('M147 78 402 16 653 78Z','#3f3862',gold,3)+times(7,j=>box(189+62*j,99,44,61,'#304775',4)+box(196+62*j,105,30,46,'#77c1d5',3))+box(360,80,81,106,'#875076')+box(377,106,46,80,ink)+o(400,60,21,white)+l('M400 46V60L410 65',ink,3);
    const counter=box(57,158,686,52,'#965859',5)+box(57,158,686,11,'#edb36f',5)+box(80,202,19,38,'#433552')+box(702,202,19,38,'#433552')+
      times(4,j=>g(150+j*168,160,.8,box(-58,-4,115,8,white,4)+path('M-47-7Q-44-44-5-42Q34-43 47-7Z','#e08b36',gold,3)+l('M-27-17-17-35M-9-16 0-35M11-16 19-33','#ffdd8e',5)+anim(l('M-7-49Q-16-55-7-65M8-52Q0-56 7-64',white,3),'Steam',2.7,-j*.53)));
    return scene((school?sky+schoolhouse:lab)+times(school?6:4,j=>g((school?78:150)+j*(school?128:168),school?211:195,school?.74:.93,person(j)))+(school?'':counter));
  }
  return '';
}

// Viñetas del cuaderno, páginas 100–105. Las escenas del tema se muestran con los datos iniciales.
function extras2(e) {
  const N=+e.n,P=e.p;
  if(!(P>=100&&P<=105)||P===101&&(N===1||N===7)||P===104&&e.i===19||P===105&&e.i===18&&!N&&!e.q.includes('buzoneando'))return '';
  const f='#70ffec',a='#ffca64',b='#fff8e4',m='#ff648e',d='#071830',t='#2b587c',z='#647bf1';
  const count=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
  const g=(x,y,k,u,at='')=>`<g transform="translate(${x} ${y}) scale(${k})" ${at}>${u}</g>`;
  const c=(x,y,s,col,at='')=>`<circle cx="${x}" cy="${y}" r="${s}" fill="${col}" ${at}/>`;
  const r=(x,y,w,h,col,rx=0,at='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${col}" ${at}/>`;
  const p=(s,col,line='none',w=1,at='')=>`<path d="${s}" fill="${col}" stroke="${line}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${at}/>`;
  const l=(s,col,w=2,at='')=>p(s,'none',col,w,at);
  const motion=(name,u,duration=3,origin='0 0',delay=0,ease='ease-in-out')=>`<g style="transform-origin:${origin};animation:exb${name} ${duration}s ${ease} ${delay}s infinite">${u}</g>`;
  const grad=(id,colors)=>`<linearGradient id="exb${id}" x2="0" y2="1">${colors.map((co,k)=>`<stop offset="${k/(colors.length-1)}" stop-color="${co}"/>`).join('')}</linearGradient>`;
  const bg=`<defs>${grad('sky',['#0a1a39','#2f5589','#806599','#f9a27b'])}${grad('field',['#30737b','#193e54','#102741'])}${grad('night',['#0b2144','#22416a','#112135'])}${grad('steel',['#6afaea','#32b9be','#177cab'])}${grad('gold',['#ffe893','#ffb751','#e87650'])}${grad('water',['#57f2e7','#178ac7','#123869'])}
    <radialGradient id="exbhalo"><stop stop-color="#ffe482" stop-opacity=".85"/><stop offset="1" stop-color="#fc935a" stop-opacity="0"/></radialGradient>
    <style>
    @keyframes exbfloat{50%{transform:translateY(-4px)}}
    @keyframes exbturn{to{transform:rotate(360deg)}}
    @keyframes exbstep{50%{transform:translateX(42px)}}
    @keyframes exbarm{50%{transform:rotate(-18deg)}}
    @keyframes exblift{50%{transform:rotate(-12deg)}}
    @keyframes exbbrush{50%{transform:rotate(23deg)}}
    @keyframes exbcloud{50%{transform:translate(20px,-12px);opacity:.2}}
    @keyframes exbdrop{0%{transform:translateY(-22px);opacity:0}50%{opacity:1}100%{transform:translateY(25px);opacity:0}}
    @keyframes exbglint{50%{opacity:.42}}
    @keyframes exbroll{from{transform:translateX(-610px)}to{transform:translateX(610px)}}
    @keyframes exbflow{to{stroke-dashoffset:-24}}
    @keyframes exbfill{0%{transform:scaleY(.07)}80%,100%{transform:scaleY(1)}}
    </style></defs>`;
  const steel='url(#exbsteel)',gold='url(#exbgold)',water='url(#exbwater)',night='url(#exbnight)';
  function landscape(city=false,h=141){
    return r(0,0,800,h,'url(#exbsky)')+count(28,j=>c((j*193+71)%800,(j*71+13)%(h*.62),j%7?1:2,b,'opacity=".68"'))+
      c(556,h*.56,134,'url(#exbhalo)')+c(556,h*.56,44,gold)+
      motion('step',p('M35 42l84 -5 22 -6 63 8 -40 3ZM227 60l42 -6 19 -3 60 8ZM662 38l89 -7 33 7Z','#ffdad0','none',1,'opacity=".5"'),11)+
      p(`M0 ${h}v-22l72 -38 96 24 72 -35 91 45 38 -10 97 24 33 -20 36 8 117 -56 57 39 91 -13V${h}Z`,'#384275')+
      (city?count(22,j=>{
        let x=j*38,y=h-10-(23+j*31%81);
        return r(x,y,34,h-y,d)+r(x+1,y,29,2,j%2?f:m)+count(4,k=>l(`M${x+5+7*k} ${y+6}V${h-4}`,j%3?'#437998':'#be85a4',4,'stroke-dasharray="3 7"'));
      }):p(`M0 ${h}v-35Q99 ${h-77} 198 ${h-24}T406 ${h-29}Q617 ${h-14} 800 ${h-48}V${h}Z`,'#12506b')+
        count(16,j=>g(j*57,h-4,.44+(j%4)/7,p('M-16 0L0 -47 16 0Z','#102e48')+p('M-16 0L0 -47 -3 0Z','#1b6571'))))+
      r(0,h,800,240-h,city?night:'url(#exbfield)')+
      (city?l(`M0 ${h}H800`,f,2):count(46,j=>g(j*177%800,h+7+j*43%(229-h),1,l('M0 0l-3 -5M0 0l4 -6M12 -3h6','#5ab9a0',2),'opacity=".5"')));
  }
  // El recorte ancho usa el fondo de la propia ilustración como márgenes.
  if(P===100||P===101&&e.i===12&&e.n==='Ejemplo'||P===102||P===103&&e.i===16&&!N) {
    let scene=contexto(e.i,({10:2,11:3,12:50,14:60,16:15})[e.i]);
    if(e.i===11||e.i===16)scene=scene.replace(/<rect x="582" y="249"[^>]*\/>/g,'');
    if(e.i===11)scene=scene.replace('30 vaca·día','Alfalfa');
    if(e.i===16)scene=scene.replace('500 kg','400 kg').replace('10 días','8 días');
    if(e.i===12)scene=scene.replace('12 min','? min');
    if(e.i===14)scene=scene.replace('48 kg','36 kg').replace('1 saco = 8 kg','3 semanas');
    scene=scene.replace(/\bct(?=[a-zA-Z0-9])/g,'exbc');
    return `<svg x="0" y="0" width="800" height="240" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice">${bg}${g(0,60,1,landscape(e.i===12||e.i===14))}${g(133.3,60,2/3,scene)}${l('M133 60V300M667 60V300','#3d767e',2)}</svg>`;
  }
  function wheel(x,y,s){
    return g(x,y,s,c(0,0,26,d)+c(0,0,22,'none',`stroke="${t}" stroke-width="4" stroke-dasharray="6 4"`)+c(0,0,15,t)+motion('turn',l('M0 -12V12M-12 0H12M-8 -8L8 8M-8 8L8 -8','#b4d2ec',3),4,'0 0',0,'linear')+c(0,0,6,a));
  }
  function crate(x,y,s=1){
    return g(x,y,s,p('M-25 -5V-42L0 -51 24 -42V-5L0 3Z','#c0744b',d,1.8)+p('M-25 -42L0 -51 24 -42 0 -33Z','#ffdf94')+p('M0 -33L24 -42V-5L0 3Z','#ffad61')+l('M-14 -46L11 -38V-22',b,6)+r(-19,-20,13,9,b,1));
  }
  function truck(){
    return r(-143,-123,179,117,night,5,`stroke="${f}" stroke-width="3"`)+r(-133,-111,159,94,steel,4)+
      p('M44 -91H99L131 -51V-6H44Z',gold,d,3)+p('M56 -80H94L119 -49H56Z',d,b,2)+p('M65 -78H84L70 -51H58Z',t)+l('M58 -36H74',d,5)+
      l('M-141 -11H134',t,10)+r(119,-30,16,7,b,3)+r(-142,-25,8,7,m,3)+
      wheel(-100,0,1.06)+wheel(-39,0,1.06)+wheel(90,0,1.06)+
      g(-53,-63,1,p('M-44 -17H44V23H-44Z',b,d,3)+p('M-44 -17L0 12 44 -17Z',b,d,3));
  }
  function person(j,kind) {
    let shirt=[f,m,a][j],skin=['#ffcd97','#c37b55','#f6af83'][j];
    return l('M-6 -41L-12 -6H-4M7 -41L13 -6H20','#12223d',11)+l('M-16 -4H-4M9 -4H20',b,4)+
      r(-17,-82,35,48,shirt,9)+l('M-13 -50H14',b,4)+
      motion('float',c(0,-95,17,skin)+p('M-17 -90Q-24 -113 -6 -115Q12 -120 17 -104L5 -106 -5 -99 -13 -93Z',d)+
        c(9,-95,1.8,d)+l('M5 -87L9 -87','#994836',2)+(kind==='worker'?p('M-21 -102Q-20 -123 0 -123T21 -102H29V-97H-21Z',a,d,2):kind==='mail'?c(-18,-105,11,d):''),2.6,'0 0',-.43*j)+
      motion(kind==='broom'?'brush':'arm',l('M-10 -69L-3 -54 25 -63',skin,9)+l('M-11 -71L-5 -56',shirt,12)+
      (kind==='worker'?crate(32,-37,.87):kind==='broom'?l('M18 -86L44 -19',a,4)+p('M39 -24L50 -28 66 -12 32 -2Z',gold,d,1.7)+l('M42 -13L40 -6M48 -16L50 -8',d,1.6):
        kind==='mail'?p('M18 -79H55V-55H18Z',b,t,1.5)+l('M18 -79L36 -65 55 -79',m,2.5):''),3,'0 -63px',-j*.57);
  }
  function tractor(){
    return l('M-128 8L-35 -7','#c5d5ed',6)+count(4,j=>g(-129+j*15,6,1,p('M0 0L6 20 15 0Z',a)))+
      p('M-62 -15V-44L-52 -96H8L15 -56 69 -46 76 -14Z',steel,d,3)+p('M-49 -54L-43 -88H0L7 -55Z',d)+
      l('M-59 -97H13',a,8)+l('M41 -51V-76H44',d,8)+c(67,-37,5,b)+l('M23 -38H52M23 -29H52',t,4)+
      c(-21,-71,9,'#ffb680')+l('M-23 -61L-17 -54H1',a,6)+wheel(-39,0,1.37)+wheel(51,10,.88)+
      motion('cloud',c(49,-91,6,'#adceea','opacity=".6"')+c(62,-102,11,'#ebf2ff','opacity=".25"'));
  }
  function house(x,y,s=1){
    return g(x,y,s,r(-81,-117,162,117,'#f3bf98')+r(44,-116,36,116,'#cd7069')+p('M-96 -110L-59 -147 32 -147 94 -110Z','#953f61',d,3)+l('M-94 -111H92',a,5)+
      count(6,j=>g(-63+j%3*39,-101+49*Math.floor(j/3),1,r(0,0,30,31,night,1)+l('M15 0V31M0 16H30',f,2)+r(-4,31,38,5,b,1)))+r(46,-43,26,43,d)+c(66,-21,2.2,a));
  }
  if(P===101&&!N)return bg+landscape(true)+g(595,194,1.25,truck())+
    count(3,j=>g(64+j*117,211,1.18,person(j,'worker')))+crate(400,216,1.18)+crate(400,157);
  if(P===101&&N===2)return bg+landscape()+p('M0 148H800V240H0Z','#5d3b4d')+
    count(8,j=>l(`M0 ${150+j*13}H800`,'#bc695f',5))+
    count(3,j=>g(129+j*144,134,.61,tractor()))+g(604,189,1.36,motion('step',tractor(),7));
  if(P===101&&N===3)return bg+landscape()+count(6,j=>g([36,89,293,493,711,776][j],152,1,r(-6,-56,12,56,'#9b6154')+c(0,-84,36,'#1b806e')+c(-21,-69,23,'#245d68')+c(14,-85,20,'#48b688')))+
    p('M0 176Q277 148 800 165V222Q352 196 0 231Z','#b0775d')+
    count(3,j=>g(169+j*224,204,1.2,person(j,'broom')))+count(16,j=>g((119*j+100)%800,173+(31*j)%43,1,p('M0 0L8 -4 13 0 2 4Z',j%3?m:a)));
  if(P===101&&N===4)return bg+landscape()+r(0,35,275,32,'#234062',13)+r(0,37,278,10,'#9ef7ed',4)+
    p('M265 35H327Q361 35 361 68V89H320V72H265Z',steel,d,3)+l('M159 30V20M126 17H192',m,11)+r(319,79,44,12,'#b5f5ee',3)+
    r(276,112,290,104,night,6)+motion('fill',r(283,118,276,90,water,4),7,'283px 208px')+
    l('M341 92V189',f,13,'stroke-dasharray="19 5" style="animation:exbflow .53s linear infinite"')+
    l('M276 112V216H566V112','#cbfaff',7)+count(6,j=>l(`M540 ${128+j*14}h20`,b,2));
  if(P===101&&N===5) {
    let train=p('M-170 -51H90Q132 -51 175 -15L181 -5H-170Z',b,d,3)+p('M102 -42Q129 -41 160 -16H119Z',d)+l('M-166 -11H164',m,6)+
      count(8,j=>r(-156+31*j,-43,24,16,night,2))+count(4,j=>wheel(-151+85*j,0,.24));
    let car=p('M-76 -7V-27L-51 -34 -31 -52 20 -52 47 -30 74 -24 78 -6Z',m,d,2)+p('M-42 -32L-27 -45H-8V-32ZM-1 -45H17L35 -32H-1Z',night)+wheel(-47,-3,.5)+wheel(48,-3,.5);
    return bg+landscape(true,116)+r(0,125,800,115,night)+l('M0 149H800M0 203H800','#6589a0',3,'stroke-dasharray="32 24"')+l('M0 227H800',b,4)+
      g(400,110,1,motion('roll',car,10,'0 0',-5,'linear'))+g(400,168,1,motion('roll',g(0,0,.62,truck()),20,'0 0',-8,'linear'))+
      g(400,218,1,motion('roll',train,5,'0 0',-3,'linear'));
  }
  if(P===101&&N===6)return bg+landscape(true)+motion('step',g(286,187,1.15,truck()),6)+
    g(605,109,1,c(0,0,88,d,`stroke="${f}" stroke-width="6"`)+
      count(12,j=>l('M0 -70V-76',b,5,`transform="rotate(${j*30})"`))+
      motion('turn',l('M0 0V-56',a,5),10,'0 0',0,'linear')+l('M0 0L27 17',m,8)+c(0,0,7,b));
  if(P===103&&N===1) {
    let arm=p('M0 0L83 -103 179 -41 167 -29 91 -73 23 14Z',gold,d,3)+
      l('M11 -14L58 -67M98 -79L157 -40',b,6)+c(89,-89,7,d)+c(170,-32,7,d)+
      g(169,-34,1,motion('brush',p('M-7 0H7L18 91 0 96Z',gold,d,3)+
        p('M17 81Q46 135 -33 115L-39 99 -5 102 -1 79Z',t,d,4)+l('M-36 106H-10',a,5),4));
    return bg+landscape()+p('M0 190L86 172 149 194 418 187 551 170 591 195 666 157 723 143 800 177V240H0Z','#7e4f4d')+
      p('M385 190H739L652 240H302Z','#372035')+p('M385 190H739L697 215H348Z','#553342')+
      r(148,162,243,50,d,23)+count(7,j=>wheel(174+j*31,186,.67))+r(132,109,265,54,gold,9)+r(147,118,67,34,'#1c344f',4)+count(5,j=>r(153+j*12,124,6,22,t,2))+
      p('M225 125V55H306L332 122Z',d,a,7)+p('M275 61H298L317 113H279Z',t)+l('M266 61V120',a,5)+
      c(247,83,10,'#ffc586')+l('M235 78H262',a,7)+l('M247 99V122',f,14)+
      g(369,131,1,motion('lift',arm,5))+c(375,132,14,t,`stroke="${d}" stroke-width="4"`)+
      count(15,j=>g(673+j*41%118,159+j*23%37,1,p('M-8 0L-1 -6 7 -4 12 0Z',j%3?'#ac6b50':'#603a42')));
  }
  if(P===103&&N===2)return bg+landscape(true)+
    r(97,183,623,21,night)+count(7,j=>g(106,183-20*j,1,count(11-j,k=>r(k*49+(j%2?24:0),-19,47,18,j%2?'#c86d58':'#e9875f',2))))+
    l('M291 207L348 43M351 207L408 43',b,7)+count(7,j=>l(`M${295+j*8} ${190-j*22}h58`,a,6))+
    g(64,203,1.3,person(0,'worker'))+g(683,204,'-1.26 1.26',person(1,'worker'))+
    motion('float',g(506,102,.79,person(2,'worker')),4)+
    count(4,j=>g(178+j*62,216,1,r(0,-17,60,17,'#e88055',3)+r(0,-35,60,17,'#fe9266',3)));
  if(P===104) {
    let drill=p('M-92 -45L55 -53 80 -42 84 -6 71 9 44 12 40 77 -14 77 -3 7 -92 -7Z',steel,d,4)+
      p('M10 8L31 12 27 66H1Z',night)+r(-24,71,77,29,d,6)+r(-15,77,57,4,m,2)+r(-28,4,22,17,m,3)+
      r(-116,-49,48,48,d,7)+count(4,j=>l(`M${-110+j*10} -40v30`,t,5))+
      p('M-140 -30L-116 -44V-7L-140 -20Z',t)+l('M-196 -25H-135',b,7)+
      l('M-196 -25H-139',z,8,'stroke-dasharray="6 6" style="animation:exbflow 1.2s linear infinite"')+
      count(4,j=>l(`M${27+j*10} -38l4 15`,d,5));
    return bg+landscape(true)+house(99,191,.9)+house(705,191,.9)+
      g(399,94,.96,motion('float',drill,3))+
      [174,504,601].map((x,j)=>g(x,217,1.1,person(j,'friend'))).join('');
  }
  if(P===105&&e.q.includes('buzoneando'))return bg+landscape(true)+
    count(3,j=>g(128+j*263,202,1,r(-97,-164,194,163,'#203c60',8)+r(-90,-157,180,156,'#112440',6)+
      r(-75,-141,67,34,t,3)+r(8,-141,67,34,t,3)+r(30,-100,55,43,steel,4)+r(37,-88,42,9,d,4)+c(72,-65,3,a)+
      g(-25,7,1.2,person(j,'mail'))+motion('step',g(14,-70,.9,p('M-16 -23H18V-2H-16Z',b,d,1)+l('M-16 -23L1 -8 18 -23',m,2)),3,'0 0',-.53*j)));
  if(P===105&&!N&&e.i===19)return bg+r(0,0,800,240,night)+
    count(3,j=>g(140+j*260,128,1,r(-119,-118,238,215,'#102440',11)+r(-100,-108,72,80,'url(#exbsky)',4)+
      c(-64,-72,21,gold)+l('M-100 -64H-28M-64 -108V-28',t,5)+r(-99,-27,199,78,'#8e4c4a',6)+
      r(-105,11,210,59,'#683547',9)+r(-103,-13,206,62,b,12)+r(-88,-6,57,32,'#d1ebed',11)+
      p('M-20 -13L101 -8V43H-25Z',[f,m,a][j])+l('M-8 -11L-11 45',b,8)+
      r(-91,68,17,14,t)+r(79,68,17,14,t)+motion('float',g(27,-64,1,c(0,0,26,d,`stroke="${a}" stroke-width="4"`)+l('M0 -16V0L12 8',b,4)),3,'0 0',-.5*j)+
      motion('glint',p('M80 -97L84 -84 98 -81 84 -77 80 -63 76 -77 62 -81 76 -84Z',f),1.85,'0 0',-.5*j)));
  if(P===105&&N===1)return bg+landscape(false,129)+r(0,125,800,115,water)+
    motion('step',count(19,j=>r(32+j*157%761,132+j*37%100,23+j%5*9,2,'#90f6e8',1)),5)+
    p('M0 145Q400 121 519 212L603 240H0Z','#efb96d')+house(213,188,1.07)+house(385,184,.91)+house(83,189,.7)+
    g(483,181,1,l('M0 0Q18 -49 -2 -94','#905452',13)+motion('arm',p('M-3 -94Q-49 -143 -70 -77Q-44 -95 -4 -89Q-33 -98 -27 -52Q-16 -77 -2 -88Q25 -82 42 -56Q41 -90 5 -96Q41 -107 65 -81Q67 -124 13 -122Q12 -154 -2 -142Z','#127464','#8cc767',2),6,'0 -94px'))+
    g(673,176,1,motion('float',p('M-43 0H47L28 17H-26Z',m,d,2)+p('M-2 -66L-7 -7H-36Z',b)+p('M4 -57L8 -8H38Z',a)+l('M0 -70V0',d,3),3));
  if(P===105&&N===2)return bg+r(0,0,800,240,night)+count(4,j=>g(92+j*200,0,1,
    motion(j%2?'arm':'brush',p('M-13 0H13L94 236H-80Z',j%2?'#ffe383':'#5ff8fa','none',1,'opacity=".15"'),7,'0 0',-j)))+
    count(28,j=>motion('drop',r(61+j*163%676,48+j*113%138,6,10,[f,m,a][j%3],1),3,'0 0',-.8*j))+
    [2,1,3].map((rank,j)=>{
      let x=400+165*(j-1),h=[0,93,67,50][rank];
      return g(x,225,1,r(-78,-h,156,h,rank===1?gold:rank===2?steel:'#e48871',7)+
      `<text x="0" y="${-h+37}" text-anchor="middle" style="font:900 32px system-ui;fill:${d}">${rank}</text>`+
      g(0,-h,1,person(j,'friend'))+l(`M-12 ${-h-77}l12 18 12 -18`,d,4)+c(0,-h-55,9,a,`stroke="${d}" stroke-width="2"`));
    }).join('');
  return '';
}

// Viñetas del cuaderno. Las ilustraciones no muestran los cálculos resueltos.
function extras3(e) {
  const page=+e.p,n=String(e.n);
  if(!((page===106&&n==='5')||(page===107&&+n>=12&&+n<=16)||(page===108&&+n>=17&&+n<=28)||(page===109&&+n>=29&&+n<=38)||page===110||(page===111&&+n>=7&&+n<=10)))return '';
  const id=page*100+(+n||['Lee e infórmate','Investiga','Échale ingenio'].indexOf(n)+1);
  const c='#66ffec',a='#ff799c',y='#ffdc7f',w='#f1f7ff',b='#162d54',d='#071830',t='#2b6386',f='#a47ee8';
  const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=(p,col,s='none',sw=1,attr='')=>`<path d="${p}" fill="${col}" stroke="${s}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`;
  const line=(p,s,sw=3,attr='')=>path(p,'none',s,sw,attr);
  const rect=(x,top,width,height,col,rx=0,attr='')=>`<rect x="${x}" y="${top}" width="${width}" height="${height}" rx="${rx}" fill="${col}" ${attr}/>`;
  const dot=(x,top,r,col,s='none',width=1)=>`<circle cx="${x}" cy="${top}" r="${r}" fill="${col}" stroke="${s}" stroke-width="${width}"/>`;
  const el=(x,top,r,h,col)=>`<ellipse cx="${x}" cy="${top}" rx="${r}" ry="${h}" fill="${col}"/>`;
  const group=(x,top,s,art)=>`<g transform="translate(${x} ${top}) scale(${s})">${art}</g>`;
  const move=(kind,art,s=4,delay=0,mode='ease-in-out')=>`<g style="transform-origin:0 0;animation:x3${kind} ${s}s ${mode} ${delay}s infinite">${art}</g>`;
  const rot=(art,angle)=>`<g transform="rotate(${angle})">${art}</g>`;
  const grad=(name,...colors)=>`<linearGradient id="x3${name}" x2="0" y2="1">${colors.map((col,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${col}"/>`).join('')}</linearGradient>`;
  const fill=name=>'url(#x3'+name+')';
  const style=`<defs>${grad('sky','#0e244a','#624e9d','#fe95a5','#ffc887')}${grad('bay','#45e8d2','#227292','#113656')}${grad('slate','#163c64','#0c1a39')}${grad('glass','#9bf6f0','#4fa3c0','#1b4973')}${grad('gold','#fff5a0','#fca54b','#f96664')}${grad('ice','#f7ffff','#85dbf9','#2887bc')}${grad('jewel','#ffacc0','#ea527d','#962154')}${grad('grass','#63c588','#1c7876','#134968')}</defs>
    <style>
    @keyframes x3lift{50%{transform:translateY(-7px)}}
    @keyframes x3glint{50%{opacity:.3}}
    @keyframes x3spin{to{transform:rotate(360deg)}}
    @keyframes x3dart{50%{transform:translate(78px,-8px)}}
    @keyframes x3tail{50%{transform:scaleX(.46) skewY(9deg)}}
    @keyframes x3roll{50%{transform:translateX(110px)}}
    @keyframes x3puff{0%{opacity:0}40%{opacity:.85}100%{opacity:0;transform:translate(17px,-27px)}}
    @keyframes x3run{to{stroke-dashoffset:-56}}
    @keyframes x3track{to{transform:translateX(-96px)}}
    @keyframes x3level{0%,20%{transform:scaleY(.6)}70%,100%{transform:scaleY(1)}}
    @keyframes x3tile{50%{transform:translateY(-8px)}}
    @keyframes x3ship{to{transform:translateX(92px)}}
    @keyframes x3come{50%{transform:translate(22px,0)}}
    </style>`;
  const sea=(h=147)=>rect(0,h,800,240-h,fill('bay'))+rep(4,j=>move('come',rep(12,k=>rect(k*71+(29*j)%41,h+12+j*21,10+(k*31+j*4)%39,2.4,(k+j)%5?'#99ece2':y,2)),3+j*.37,-j));
  const sky=(h=150)=>rect(0,0,800,h,fill('sky'))+rep(54,i=>dot((43*i+32)%800,(37*i+9)%68,i%9===0?1.9:1,'#c7e9fd'))+
      dot(595,73,71,'#ffb47839')+dot(595,73,46,fill('gold'))+
      move('come',path('M44 54h158l-38 -5 -17 -7 -23 2 -23 -9 -19 13ZM477 85h229l-63 -10 -25 2 -31 -7 -28 6 -29 1Z','#ffcbcd94'),12)+
      group(0,h,1,path('M0 0v-52l39 -16 76 24 72 -56 60 44 38 -18 98 50 42 -18 87 7 11 -16 42 13 55 -29 52 15 34 -35 87 42 27 -17V0Z','#604f94')+
      path('M76 -15l111 -85 -27 43 -28 1ZM649 -28l57 -59 17 42 -18 -14Z','#9772ab')+
      path('M0 0v-49q76 9 120 33 104 -50 221 -21t210 3q38 -28 143 -13L800 -60V0Z','#22456f'));
  const lane=()=>sky(153)+rect(0,153,800,87,fill('slate'))+line('M0 154H800M0 231H800',t,5)+
      move('track',rep(10,i=>rect(96*i,209,59,5,'#fff5b4',2)+rect(96*i,153,6,6,a,1)),1.18,0,'linear');
  const field=()=>sky(133)+rect(0,133,800,107,fill('grass'))+path('M0 145Q160 120 344 160T800 143V175Q402 233 0 174Z','#1e8980')+
      rep(11,i=>group(i*84,143,1,line('M0 8V-21M0 -15H84M0 -6H84','#e7ba78',3)))+
      rep(33,i=>group((i*37+18)%800,168+(23*i%69),1,line('M0 0l-3 -5M0 0l4 -6M12 -3h6','#82cfa2',2)));
  const room=()=>rect(0,0,800,240,fill('slate'))+rep(15,i=>line(`M${i*60} 0v183l${(i-7)*18} 57`,'#2b4a75',1.8))+
      rect(0,167,800,73,'#142944')+rect(0,168,800,4,t)+rep(6,i=>rect(28+i*130,25,94,5,'#5171a8',2)+move('glint',rect(28+i*130,24,46,4,i%2?c:a,2),3,-i*.63));
  const shadow=(x=0,top=0,r=86)=>el(x,top,r,9,'#0611248a');
  const wheel=(r=22,accent=y,thick=6)=>dot(0,0,r,d,'#081124',3)+move('spin',dot(0,0,r-1,'none','#2f4564',thick)+dot(0,0,r-thick-2,b,accent,2)+rep(6,j=>rot(line(`M0 0V${-r+thick+2}`,'#9cc7dd',3),j*60))+dot(0,0,r*.31,accent)+dot(0,0,r*.13,b),r*.066,0,'linear');
  const ribbon=(x,top,width,height,color)=>rect(x,top,width,height,color,3)+line(`M${x+7} ${top+6}h${width-14}`,w,2);
  // Cambiamos el encuadre de los dibujos compartidos para dejar fuera las cifras del simulador.
  function frame(svg,x=0,top=60,width=800,left=0,size=800) {
    const k=800/width,prefix='ex'+id+'-';
    const clean=svg.replace(/<text\b[\s\S]*?<\/text>/g,'').replace(/\b(id="|href="#|url\(#)(ct|hk)/g,'$1'+prefix+'$2');
    return `<svg x="${left}" y="0" width="${size}" height="240" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" overflow="hidden">${group(-x*k,(size===800?60:180-120*800/size)-top*k,k,clean)}</svg>`;
  }
  const panel=(x,width,svg,sceneX=0)=>`<svg x="${x}" y="0" width="${width}" height="240" viewBox="${sceneX} 0 ${width} 240" overflow="hidden">${svg}</svg>`;
  const split=(a,b,x=440)=>panel(0,x,a)+panel(x,800-x,b)+line(`M${x} 0V240`,d,7)+line(`M${x} 0V240`,c,1.4);
  const show=art=>style+art;
  const run=()=>frame(contexto(7,6).replace(/<rect [^>]+fill="#071931"[^>]+>/g,'').replace(/<rect [^>]+y="260"[^>]+>/g,''),0,66,736);
  const van=()=>frame(contexto(23,12).split('<rect x="63" y="21"')[0],0,81,676);
  // Los retratos y las gotas tienen movimiento independiente del desplazamiento de la escena.
  function person(j){
    const skin=['#ffc491','#d88d64','#99534b'][j],hair=['#211940','#502949','#162439'][j],shirt=[a,c,y][j];
    return shadow(0,7,67)+path('M-54 0Q-48 -60 -14 -60H14Q48 -60 54 0Z',shirt,d,3)+
      line('M-38 -23L-41 -1M38 -23L40 -1',b,3)+line('M0 -63v10',skin,20)+
      move('lift',dot(0,-88,36,hair)+(j===0?dot(21,-116,15,hair)+el(0,-68,37,35,hair):'')+
      dot(0,-86,28,skin)+dot(-27,-82,6,skin)+dot(27,-82,6,skin)+path('M-29 -89Q-39 -115 -8 -119Q20 -126 30 -94L7 -106Q2 -97 -14 -98Z',hair)+
      dot(-10,-84,2.5,d)+dot(11,-84,2.5,d)+line('M-6 -73Q1 -67 8 -73','#6f3656',2.4)+
      (j===1?line('M-24 -90h19v12h-17ZM5 -90h19l-2 12H5ZM-4 -87H4',d,2.8):''),4,-j*.6)+
      path('M-16 -57L0 -39 15 -57 8 -29H-8Z',w)+line('M-8 -36L-2 -18 4 -36',b,2);
  }
  function coin(x,top,k=1){
    return group(x,top,k,el(0,3,33,12,'#ba5840')+el(0,-2,33,11,y)+el(0,-3,24,8,'#dc914b')+path('M-11 -3L0 -8 12 -3 0 2Z','#ffeea7'));
  }
  const clock=(x,top,k=1)=>group(x,top,k,dot(0,0,56,d,c,4)+dot(0,0,49,b,'#387698',2)+rep(12,i=>rot(line('M0 -39V-44',i%3?w:y,3),i*30))+
      rot(line('M0 4V-24',a,6),-55)+move('spin',line('M0 7V-34',y,3.8),22,0,'linear')+dot(0,0,4,w));
  const box=(k=1)=>group(0,0,k,path('M-58 -86L0 -110 59 -86 59 -20 0 4 -58 -20Z','#c67543',d,2.5)+path('M0 -61L59 -86V-20L0 4Z','#f3ac5c')+
     path('M-58 -86L0 -110 59 -86 0 -61Z','#ffe195')+path('M-41 -94L-19 -102 41 -78V-47L21 -39V-70Z','#fff7cd')+
     path('M-46 -65L-14 -53V-28L-46 -40Z','#fffae7')+line('M-41 -58L-22 -51M-41 -51L-28 -46','#754453',3));
  function tractor(){
    return shadow(0,18,125)+path('M-130 -10h235l19 13H-129Z','#0a2141')+line('M-78 -33L-126 11H-174M-166 11l-9 13M-147 11l-9 13M-128 11l-9 13','#b0e2e8',5)+
      path('M-94 -54L-69 -122H19L44 -59 94 -50 100 -13H-88Z','#0f6977',d,4)+
      path('M-55 -112H8L28 -62H-68Z',fill('glass'),b,3)+line('M-28 -111V-58M22 -78L19 -64',b,5)+
      ribbon(-82,-128,108,14,y)+line('M60 -54V-95H68',b,9)+rep(4,i=>move('puff',dot(67,-102,6+(i%2)*2,'#d7eaff9c'),2,-i*.5,'linear'))+
      rect(-9,-54,113,36,'#37d39c',7)+rect(1,-52,101,7,'#c1ffc5',3)+rep(5,i=>line(`M${45+i*6} -39v14`,'#14626c',3))+
      dot(94,-35,7,y)+path('M-118 -19Q-113 -83 -63 -79Q-19 -79 -12 -38L-21 -35Q-50 -78 -93 -47L-104 -15Z',c,d,2)+
      group(-66,-20,1,wheel(46,y,12))+group(73,-5,1,wheel(30,y,9));
  }
  function train(){
    return line('M0 175H800M0 214H800',d,7)+line('M0 176H800M0 215H800','#87d5de',3)+move('track',rep(28,j=>line(`M${32*j} 182l-18 25`,'#965767',8)),.66,0,'linear')+
      group(0,0,1,shadow(267,176,399)+rep(4,j=>group(-183+j*167,151,1,rect(0,-60,162,63,'#31989f',7)+rect(0,-60,162,9,y,4)+
      rep(6,k=>line(`M${17+25*k} -45v39`,'#136c81',4))+line('M0 2H169',d,7)+group(29,9,1,wheel(14,c,4))+group(129,9,1,wheel(14,c,4))))+
      group(493,150,1,path('M0 -74h92L133 -43H170L195 -9V5H0Z',fill('ice'),d,3)+path('M2 -66H88L119 -44H2Z',d)+path('M70 -64H87L112 -46H70Z',t)+
      line('M0 -33h163L181 -8H0',a,8)+line('M37 -75L10 -91 63 -107H25',b,4)+line('M-500 -108H340',b,2)+
      rep(4,j=>group(25+[0,31,96,127][j],10,1,wheel(14,c,4)))+dot(171,-31,6,y)+path('M174 -37L299 -61V-14L174 -26Z','#fff3b342')));
  }
  function tank(width=208,level=.8,changing=false,drains=0){
    const x=width/2;
    const pipe=line(`M${-x-40} -193H-5Q19 -193 19 -167`,d,25)+line(`M${-x-40} -193H-5Q19 -193 19 -167`,fill('glass'),17)+line('M-51 -197V-214M-66 -214H-35',a,6)+rect(5,-172,28,12,'#bee9ef',3)+
      line('M19 -155V-21',c,7,'stroke-dasharray="22 6" style="animation:x3run 1s linear infinite"');
    const water=rect(-x,-124*level,width,124*level,fill('bay'))+line(`M${-x} ${-124*level}h${width}`,c,3)+
      rep(6,k=>move('puff',dot(-x*.6+k*x*.23,-19,4,'none','#c0f7ff',2),2+k*.09,-k*.5));
    return shadow(0,5,width*.64)+(drains?'':pipe)+rect(-x,-144,width,144,'#162b4cbe',7)+(changing?move('level',water,7):water)+
      line(`M${-x} -144V0H${x}V-144`,'#a4e8fc',7)+rep(6,k=>line(`M${-x} ${-19-k*21}h${k%2?20:12}`,'#fff',2))+
      rep(drains,j=>group((j+1)*width/(drains+1)-x,0,1,line('M0 -18V20','#bfdbe4',12)+line('M0 24V52',c,7,'stroke-dasharray="12 16" style="animation:x3run .8s linear infinite"')));
  }
  function fruit(cherries){
    return cherries?line('M-22 0Q-5 -14 0 -60Q6 -21 20 9','#53bb81',5)+path('M0 -57Q23 -78 48 -48Q20 -40 0 -57Z','#58df92')+
      dot(-22,0,22,fill('jewel'),d,2)+dot(20,9,23,fill('jewel'),d,2)+el(-28,-7,7,4,'#ffe0e4')+el(14,2,7,4,'#ffe0e4'):
      dot(0,0,29,fill('gold'),d,2)+el(-13,-12,7,4,'#ffeba0')+path('M1 -26Q-1 -54 30 -47Q28 -31 1 -26Z','#47da89')+line('M0 -25L-5 -36',b,4);
  }
  function fish(){
    return move('tail',path('M-67 -2L-135 -38 -118 1 -135 40Z','#41aeba',d,3),1.8)+path('M-32 -19Q-4 -57 32 -51L47 -20M0 18L31 52 47 17Z','#52b2c7',d,3)+
      path('M-85 0Q20 -74 99 -1L79 4 91 12Q30 64 -85 0Z',fill('ice'),d,3)+line('M-76 0Q-14 7 33 -3',w,2)+
      path('M-14 2Q18 -8 23 -4Q5 21 -20 25Z',t)+line('M47 -28Q27 -4 46 27',b,3)+dot(65,-9,9,w,d,2)+dot(68,-9,5,d)+dot(69,-11,1.5,w);
  }
  function waterbasin(){return sky(149)+sea(149)+group(226,223,1,tank(227,.73))+group(568,223,1,tank(267,.89))+move('come',line('M363 116H420l-10 -10m10 10 -10 10',y,4),4)}
  function cows(count,calf=false,ox=false) {
    // Solo se aprovecha el dibujo del animal de la granja, sin su contador.
    const art=contexto(11,3);
    const beast=art.match(/<defs><g id="ctbeast">[\s\S]*?<\/defs>/)?.[0]||'';
    const animation=art.match(/<style>[\s\S]*?<\/style>/)?.[0]||'';
    const cols=count===65?13:count===3?3:10,rows=Math.ceil(count/cols),scale=count===3?1.06:count===65?.465:calf?.485:.57;
    const pasture=ox?field():sky(96)+rect(0,87,800,153,fill('grass'))+rep(16,i=>group(i*54,84,1,line('M0 5V-12M0 -7H54M0 1H54','#e7ba78',2)))+rep(4,j=>rect(0,119+j*32,800,4,'#1c767477'));
    return pasture+animation+beast.replace(/ctbeast/g,'x3cow').replaceAll('#193457',ox?'#99533d':calf?'#844537':'#193457').replace(/<ellipse cx="-13"[^>]+>/,calf||ox?'':'$&')+
      rep(count,j=>group((j%cols+.5)*(count===3?394:794)/cols,229-(rows-1-Math.floor(j/cols))*scale*61,scale,`<use href="#x3cow"/>`+
        (ox?line('M24 -57Q8 -62 12 -77M43 -57Q59 -64 55 -77',y,5):'')));
  }
  function car(bus=false) {
    return shadow(0,20,bus?170:128)+move('lift',bus?
      rect(-160,-99,320,101,y,13)+rect(-158,-88,316,45,b,5)+rep(6,j=>rect(-147+j*44,-84,39,35,fill('glass'),2))+
      path('M124 -84H149L154 -49H124Z',c)+rect(-160,-31,320,15,a)+rect(72,-82,35,82,d,4)+rect(76,-78,27,64,t,1):
      path('M-122 0V-29L-91 -49 -55 -78H25L78 -47 115 -33 122 -4Z',fill('jewel'),d,3)+
      path('M-73 -45L-49 -70H-18V-45ZM-8 -70H21L60 -45H-8Z',fill('glass'),b,3)+line('M-118 -19H114',y,4),2)+
      group(bus?-100:-75,0,1,wheel(22,w))+group(bus?119:75,0,1,wheel(22,w))+dot(bus?149:110,-24,7,w);
  }
  function cans(){
    return room()+rect(0,173,800,48,fill('glass'),8)+rep(17,j=>group(j*51,198,1,wheel(17,c,4)))+
      move('ship',rep(11,j=>group(-121+92*j,167,1,el(0,0,33,9,t)+rect(-33,-70,66,69,fill('ice'))+rect(-33,-54,66,39,j%2?a:'#199c93')+
      group(0,-35,.18,fish())+el(0,-69,33,10,w)+el(0,-70,28,7,t)+el(-10,-70,10,5,'none')+line('M-12 -70H2',w,4))),3,0,'linear')+
      rect(339,0,122,34,fill('glass'),3)+move('lift',rect(373,27,54,49,t)+rect(354,71,93,13,c,4),1.5);
  }
  function mosaic(){
    const pair=path('M-91 0L-37 -27 17 0 -37 27Z','#517eea','#b0d7ff',2)+path('M13 -14L67 -41 94 13 40 40Z',y,'#fff5b4',2);
    return room()+rep(8,j=>group(97+j%4*201,83+Math.floor(j/4)*99,.92,move('tile',pair,4,-j*.33)));
  }
  const bread=(j)=>group(0,-5*j,1,path('M-100 -15L-28 -44 100 -29 25 6Z',j===0?t:w,b,1.3));
  switch(id) {
    case 10605:return show(lane()+group(311,169,1,car(true))+group(650,105,.95,clock(0,0)));
    case 10712:return show(split(room()+rep(3,j=>group(90+j*112,143,1.6,move('lift',fruit(false),3,-j*.5))),cows(3,false,true),405));
    case 10713:return show(split(sky()+sea(150)+group(201,170,1,tank(274,.76,false,3)),
     room()+group(187,121,1,rect(-113,-87,226,174,'#0c3158',1)+line('M-113 -87H113V87H-113V-87M-113 8H-4V87M-4 8H31M70 8H113',c,4)+
      line('M31 8V48Q69 47 70 8M-95 -74H95M-95 -80V-68M95 -80V-68',y,2)+move('glint',line('M-103 -4H-45M11 70H70',a,8),3)),415));
    case 10714:return show(split(run(),room()+group(187,219,1,tank(224,.71)),444));
    case 10715:{
      const road=van()+group(86,190,.93,wheel(20,y)+group(96,0,1,wheel(20,y))+path('M-15 -41H34L57 -24 77 -51 91 -39 78 -4 28 -4Z',a,d,3)+
        line('M96 0L72 -58H64M0 0L45 -16',w,5)+dot(49,-85,17,w,d,2)+line('M44 -88H64',b,7)+line('M15 -43L35 -65 50 -53 71 -55',y,12)+line('M15 -43L43 -29 35 -11',b,14));
      return show(split(road,frame(contexto(9,9),0,59,721),430));}
    case 10716:return show(waterbasin());
    case 10817:return show(room()+shadow(249,202)+shadow(532,202,123)+group(249,201,1,move('lift',box(),4))+group(532,201,1.5,move('lift',box(),4,-2)));
    case 10818:return show(split(sky(175)+rect(0,175,800,65,t)+group(-239,0,1,train()),frame(contexto(12,60).replace(/<rect x="15"[^>]+>/g,'').replace(/animation:cttravel[01] 9s/g,'animation:x3come 4s'),115,73,900),478));
    case 10819:return show(room()+group(230,193,1,rep(13,bread))+group(542,193,1,rep(20,bread))+group(528,75,.94,move('lift',bread(0).replace(t,'#fff6b8'),3)));
    case 10820:return show(field()+move('roll',group(314,182,1.08,tractor()),12)+clock(663,92,.88));
    case 10821:return show(room()+group(265,204,1,shadow()+path('M-52 -137H52L65 0H-65Z',fill('gold'),d,3)+rect(-62,-151,124,21,y,2)+rect(-54,-106,108,76,b,5)+
       rot(el(35,-55,19,30,'#ce8653')+line('M34 -78Q56 -59 34 -30',d,3),-32))+
       group(521,188,1,shadow()+dot(62,-51,32,'none',c,14)+path('M-67 -86H67Q70 0 0 0Q-70 0 -67 -86Z',fill('glass'))+el(0,-86,67,13,w)+el(0,-86,60,10,'#642f3c')+
       rep(3,k=>move('puff',line(`M${-21+k*20} -96q-12 -13 0 -27t1 -26`,w,3),3,-k))));
    case 10822:return show(cans());
    case 10823:return show(cows(65));
    case 10824:return show(rect(0,0,800,240,fill('bay'))+rep(30,j=>move('puff',dot((j*91+66)%800,(j*49+35)%240,3+j%7,'none','#a6fbee',1.8),4+j%3,-j*.68))+
      rep(11,j=>group(4+78*j,247,1,path('M0 0Q-34 -80 -5 -89Q-19 -66 6 -40Q-5 -81 26 -105Q6 -67 21 0Z','#0a445e')))+
      group(215,106,1.5,move('dart',fish(),10))+group(565,131,.93,move('dart',fish(),9,-4)));
    case 10825:{
      let art=historia(2,27).split('<g transform="translate(405.4 38)">')[0];
      art=art.split(/<g transform="translate\([\d.]+ 38\)">\s*<path d="M19 18/)[0].replace(/<g transform="translate\([\d.]+ 214\) scale\(\.85\)">[\s\S]*?(?=<g transform="translate\([\d.]+ 280\)">)/,'');
      if(!art.includes('M0 294H800'))art+='</g>';
      return frame(art.replace(/<path d="M77 214H[^>]+>/g,''),0,54,800);}
    case 10826:return show(sky(144)+sea(144)+group(408,221,1,tank(335,1,true)));
    case 10929:return show(field()+move('roll',group(179,194,.91,tractor())+group(513,194,.91,tractor()),13));
    case 10930:return show(cows(50,true));
    case 10931:return show(room()+group(451,221,1,tank(325,.81,true))+clock(151,118,1.12));
    case 10932:return show(sky()+sea(155)+group(281,220,1,tank(273,.82))+clock(623,91,1.04));
    case 10933:return show(sky(175)+rect(0,175,800,65,t)+train());
    case 10934:return show(field()+group(208,141,1,move('glint',path('M-120 6L-14 -47 127 -12 21 41Z','#48c9b9',c,3),5))+
      group(558,149,1,move('glint',path('M-182 6L-31 -69 174 -16 23 59Z','#eaab57',y,3),5,-2.5))+
      rep(4,j=>group([89,335,378,732][j],[147,129,155,133][j],1,line('M0 0V-61',w,4)+path('M1 -61L35 -51 1 -42Z',j>1?a:y))));
    case 10935:return frame(contexto(17,5).replace('translate(0 294) scale(1)','translate(0 339) scale(1)').replace(/translate\((53|130|207|284|361) 84\)/g,(_,x)=>'translate('+(+x*2+9)+' 84)'),0,23,800);
    case 10938:return show(van()+group(587,180,.92,move('lift',box(),3.4)));
    case 10827:case 10936:case 10937:return show(room()+(id===10827?
      rect(0,0,800,39,y)+rep(16,i=>rect(50*i,0,50,53,i%2?a:w,11))+clock(112,146,.92):'')+
      rep(3,j=>group((id===10827?263:191)+205*j,179,1.08,person(j)))+
      rect(0,178,800,62,'#563345')+ribbon(0,177,800,14,'#975571')+rep(3,j=>coin((id===10827?263:191)+205*j,209,1)));
    case 10828:return show(room()+group(342,181,1,shadow(0,18,159)+rect(-132,-2,298,23,t,5)+
       path('M-93 -2L-46 -110H31L48 -82H-25L-51 0Z',fill('glass'),d,3)+
       path('M-27 -80Q-18 -137 49 -137H116L141 -96 121 -91 102 -113H45L24 -82Z',y,d,3)+
       dot(63,-53,58,w,d,3)+rep(20,i=>group(63,-53,1,rot(path('M-3 -57L3 -65 6 -55Z','#94bcd9'),18*i)))+
       path('M2 -51A61 61 0 0 1 124 -51Z',fill('glass'),d,3)+dot(63,-53,12,y,b,4)+line('M-127 -7H154',c,4))+
       group(609,121,1,rect(-62,-68,124,133,w,7)+rect(-62,-68,124,32,a,7)+rep(31,i=>move('glint',rect(-53+i%7*16,-24+Math.floor(i/7)*16,11,11,i<7?b:i<22?t:'#dd9240',2),4,-i*.12))));
    case 11001:return show(mosaic());
    case 11002:{
      const block=path('M-40 -71L0 -92 40 -71V-23L0 -2 -40 -23Z',t,d,2)+path('M-40 -71L0 -92 40 -71 0 -50Z',c)+path('M-40 -71L0 -50V-2L-40 -23Z','#3eb7b7');
      return show(room()+group(112,175,1,move('lift',rect(-34,-68,68,68,y,2),3))+group(282,175,1,move('lift',rect(-68,-136,136,136,y,3),3,-1))+
        group(485,206,.92,move('lift',block,3))+group(658,206,1.84,move('lift',block,3,-1)));}
    case 11003:return frame(contexto(22,190).replace(/<rect [^>]+fill="#071931"[^>]*\/>/g,'').replace(/<g transform="translate\(\d+ 284\) scale\(1\)">[\s\S]*?<\/g>/g,''),0,33,800);
    case 11107:return show(split(run(),room()+group(169,158,1.63,move('lift',fruit(true),4))+group(273,183,.81,move('lift',fruit(true),4,-2)),449));
    case 11108:return show(split(sky()+sea(157)+group(204,222,1,tank(241,.9)),room()+group(190,176,.95,tank(307,.76,false,6)),416));
    case 11109:return show(sky(120)+sea(120)+path('M0 136H800V175H0Z',b)+line('M0 133H800M0 165H800',c,3)+move('track',rep(10,j=>rect(96*j,157,53,4,y,2)),1.6,0,'linear')+
      rep(5,j=>rect(86+158*j,166,19,59,t))+group(278,115,1,car())+group(623,132,1,path('M-54 0V-69L0 -110 54 -69V0Z','#ffe495',d,3)+
      path('M-69 -62L0 -122 69 -62 53 -62 0 -104 -53 -62Z',a,d,2)+rect(-36,-55,28,25,b)+rect(12,-54,26,54,t)));
    case 11110:return show(cows(40));
    default:return '';
  }
}



const $=id=>document.getElementById(id), Q=(s,r=document)=>r.querySelector(s), QA=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]));
const n2=i=>('0'+i).slice(-2),rep=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join(''),fmt=(x,n=2)=>Number(x).toLocaleString('es-ES',{maximumFractionDigits:n}),approx=(x,n=2)=>Math.abs(+x-Number(x.toFixed(n)))>1e-8,eq=(x,n=2)=>(approx(x,n)?'≈ ':'= ')+fmt(x,n),num=(x,n=2)=>(approx(x,n)?'≈':'')+fmt(x,n);
const iconPath={
 home:'M2 12 12 3l10 9M5 10v11h5v-6h4v6h5V10',index:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',book:'M12 6C9 4 5 4 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14',settings:'M4 7h3m4 0h9M4 17h9m4 0h3M7 4h4v6H7zM13 14h4v6h-4z',
 on:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q6 7 0 14',off:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6',
 next:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',play:'M6 4v16l13-8Z',pause:'M7 5v14M17 5v14',left:'M15 5 8 12l7 7',right:'M9 5l7 7-7 7',redo:'M3 5v6h6M3 11a9 9 0 1 1 3 8',min:'M5 12h14',plus:'M5 12h14M12 5v14',close:'M5 5l14 14M19 5 5 19',expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',school:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8',xp:'M14 2 4 14h7l-1 8 10-13h-7Z',gem:'M2 9l5-6h10l5 6-10 12Z M2 9h20M7 3l5 18 5-18',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',check:'M4 12l5 5L20 6',pic:'M3 4h18v16H3zM3 17l6-6 4 4 3-3 5 5M16 8h.1',cube:'M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',target:'M21 12a9 9 0 1 1-9-9M16 12a4 4 0 1 1-4-4M12 12 22 2m-5 1v4h4'};
function ico(k,w=20){return `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="${['play','xp'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='pause'?4:1.9}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconPath[k]}"/></svg>`}
const cols=['#ffbd73','#59f1ee','#79eb99','#ff75ad','#ffdb75','#8bb1ff','#d59aff','#ff9156'],names=['Prólogo','Razones y proporciones','Proporcionalidad directa','Proporcionalidad inversa','Proporcionalidad compuesta','Repartos proporcionales','Taller del ingenio','Autoevaluación y reto final'];
function motif(k){
 const path=(d,op=.3,stroke=1.6)=>`<path d="${d}" fill="currentColor" fill-opacity="${op}" stroke-width="${stroke}"/>`;
 const block=(x,y,h,r=13)=>`<g transform="translate(${x} ${y})">${path(`M0 0l-${r} -${r/2}v-${h}l${r} ${r/2}z`,.48)}${path(`M0 0l${r} -${r/2}v-${h}l-${r} ${r/2}z`,.2)}${path(`M0 -${h}l-${r} -${r/2} ${r} -${r/2} ${r} ${r/2}z`,.85)}</g>`;
 let art=[
 path('M17 79 56 24 72 92Z',.64)+path('M56 24 100 74 72 92Z',.16)+path('M77 64 92 44 117 78 100 82Z',.36)+path('M92 44 100 82M47 36 61 39 68 39',0)+'<circle cx="87" cy="27" r="13" fill="currentColor" opacity=".8"/>',
 block(63,68,25,24)+block(36,84,25,24)+block(90,84,25,24)+block(63,100,25,24)+block(63,70,25,24),
 block(31,83,17)+block(62,90,36)+block(93,78,56)+path('M18 49 43 29 59 34 85 10M72 10H85V23',0,3),
 path('M65 11C56 34 35 44 35 64a30 30 0 0 0 60 0C95 43 73 32 65 11Z',.21,2.4)+path('M65 12C62 38 44 55 54 77Q60 90 76 90 48 102 36 73Q31 56 45 40Z',.45,0)+path('M46 63Q45 74 55 79',0,3)+'<ellipse cx="65" cy="93" rx="43" ry="12" opacity=".5" fill="none"/>',
 path('M30 74 63 22 99 72 65 93Z M30 74 65 59 99 72M65 93V59L63 22',.14)+block(64,39,19,17)+block(30,86,19,17)+block(99,86,19,17)+block(64,103,19,17),
 path('M46 90 65 81 84 90 65 99Z M65 90V18M21 36 108 29M31 36 15 68H47L31 36M96 30 80 62H112L96 30',.15,2.5)+path('M15 68Q31 92 47 68ZM80 62Q96 86 112 62Z',.7)+'<circle cx="65" cy="33" r="5" fill="currentColor"/>',
 rep(3,r=>rep(3,c=>path(`M${62+(r-c)*18} ${18+(r+c)*14}l16 12-16 12-16-12Z`,(r+c)%2?.25:.75))),
 path('M22 51 51 18 85 24 106 60 65 99 30 82ZM22 51 66 66 106 60 51 18 30 82 66 66 85 24 22 51M66 66 65 99',.18,2)+path('M51 18 66 66 30 82ZM85 24 106 60 66 66Z',.46)
 ][k];
 return `<svg class="motif" viewBox="0 0 130 120" aria-hidden="true" color="${cols[k]}"><g stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><g opacity=".23" stroke-width=".8">${rep(6,j=>path(`M${3+j*11} ${81-j*5}l61 28M${127-j*11} ${81-j*5}l-61 28`,0,1))}</g>${art}${path('M21 22v8M17 26h8M113 36v6m-3-3h6M91 96h4m-2-2v4',0,1.3)}</g></svg>`
}
function geometry(i,v,is3=false){
 const pal=['#54f4e4','#ff76b3','#ffe281'],line=(x,y,u,w,c='#506589',n=2)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${w}" stroke="${c}" stroke-width="${n}" stroke-linecap="round"/>`;
 const tx=(x,y,t,c='#e1ecff',s=25)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Segoe UI, sans-serif" font-weight="700" font-size="${s}">${esc(t)}</text>`;
 const poly=(a,c,op=1,st='none')=>`<polygon points="${a.map(p=>p.join(',')).join(' ')}" fill="${c}" fill-opacity="${op}" stroke="${st}" stroke-width="1.6" stroke-linejoin="round"/>`;
 let o=`<defs><radialGradient id="studio" cx="50%" cy="38%"><stop stop-color="#162a4d"/><stop offset=".55" stop-color="#0b1430"/><stop offset="1" stop-color="#050913"/></radialGradient><linearGradient id="horiz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff70ae" stop-opacity="0"/><stop offset=".5" stop-color="#ff70ae" stop-opacity=".22"/><stop offset="1" stop-color="#ff70ae" stop-opacity="0"/></linearGradient></defs><rect width="800" height="360" fill="url(#studio)"/><rect y="118" width="800" height="54" fill="url(#horiz)"/><g opacity=".34">${rep(23,j=>line(400+(j-11)*43,145,400+(j-11)*107,360,'#2fd8ff',1.3))+rep(10,j=>line(0,145+2.6*j*j,800,145+2.6*j*j,'#c062ff',1.1))}</g>${line(0,145,800,145,'#ff70ae',1.6)}`;
 const yaw=orbit.yaw,tilt=orbit.tilt,cos=Math.cos,sin=Math.sin;
 function box(x,y,w,h,d,c,split=0){
  const pt=(a,b,z)=>[x+cos(yaw)*a-sin(yaw)*z,y+(sin(yaw)*a+cos(yaw)*z)*sin(tilt)-b*cos(tilt)];
  let a=w/2,b=d/2,u=sin(yaw)>0?a:-a,z=cos(yaw)>0?b:-b;
  const face=(points,t)=>poly(points.map(p=>pt(...p)),c,t);
  const [bx,by]=pt(0,0,0),big=w>50;
  let r=big?`<ellipse cx="${bx}" cy="${by+4}" rx="${w*.95}" ry="${Math.max(8,d*.44)}" fill="${c}" opacity=".08"/><ellipse cx="${bx}" cy="${by+4}" rx="${w*.66}" ry="${Math.max(6,d*.3)}" fill="${c}" opacity=".16"/>`:`<ellipse cx="${bx}" cy="${by+3}" rx="${w*.7}" ry="${Math.max(5,d*.3)}" fill="${c}" opacity=".14"/>`;
  r+=face([[u,0,b],[u,h,b],[u,h,-b],[u,0,-b]],.16)+face([[a,0,z],[a,h,z],[-a,h,z],[-a,0,z]],.3)+face([[a,h,b],[a,h,-b],[-a,h,-b],[-a,h,b]],.5);
  const C=[];for(const X of [a,-a])for(const Y of [0,h])for(const Z of [b,-b])C.push([X,Y,Z]);
  const vis=(p,q)=>(p[0]===u&&q[0]===u)||(p[2]===z&&q[2]===z)||(p[1]===h&&q[1]===h);
  let back='',front='',glow='';
  for(let m=0;m<8;m++)for(let n=m+1;n<8;n++){const p=C[m],q=C[n],diff=(p[0]!==q[0])+(p[1]!==q[1])+(p[2]!==q[2]);if(diff!==1)continue;
   const P1=pt(...p),P2=pt(...q),col=p[1]===h&&q[1]===h?'#ffe7a3':c;
   if(!vis(p,q))back+=line(...P1,...P2,col,big?2.2:1.5);else{glow+=line(...P1,...P2,col,big?7:5);front+=line(...P1,...P2,col,big?2.2:1.5)}}
  r+=`<g opacity=".32" stroke-dasharray="4 5">${back}</g><g opacity=".22">${glow}</g>${front}`;
  if(split>1){let l=(p,q)=>line(...pt(...p),...pt(...q),c,1.2);for(let n=1;n<split;n++){let xx=w*n/split-a,zz=d*n/split-b,yy=h*n/split;r+=l([u,0,zz],[u,h,zz])+l([xx,0,z],[xx,h,z])+l([u,yy,b],[u,yy,-b])+l([-a,yy,z],[a,yy,z])+l([-a,h,zz],[a,h,zz])+l([xx,h,b],[xx,h,-b])}}return r
 }
 if(is3||[18,19,26].includes(i)){
  let m=models[i],vals=m.f(v),labs=m.y,peak=Math.max(...m.f(m.min),...m.f(m.max)),mult=192/peak;
  if(vals.length===1){vals=[v/m.max,vals[0]/peak];labs=[m.x,m.y[0]];mult=190}
  return o+vals.map((val,j)=>{let x=(j+.5)*800/vals.length,hh=val*mult;return box(x,267,95,hh,70,pal[j])+tx(x,225-hh*cos(tilt),num(m.y.length===1?(j?m.f(v)[0]:v):val),pal[j],30)+tx(x,335,labs[j])}).join('')
 }
 if(i===3||i===4){
  const ns=[v*S[i].p.a,v*S[i].p.b];return o+ns.map((n,k)=>rep(n,j=>box(163+300*k+j%4*58,276-Math.floor(j/4)*30,33,26,28,pal[k]))+tx(250+k*300,332,`${k?'b':'a'} = ${n}`,pal[k],30)).join('')+tx(400,42,`${ns[0]} / ${ns[1]} = ${S[i].p.a} / ${S[i].p.b}`,pal[2],28)
 }
 if(i===5){
  const delta=(v-10)*6;
  return o+poly([[350,300],[400,120],[450,300]],'#264c6d',1,pal[0])+line(322,301,478,301,pal[0],10)+line(153,120-delta,647,120+delta,pal[0],9)+`<circle cx="400" cy="120" r="14" fill="#141f38" stroke="${pal[0]}" stroke-width="6"/>`+rep(2,j=>{let x=j?647:153,y=j?120+delta:120-delta,c=pal[2-j];return line(x,y,x-96,y+112,c,3)+line(x,y,x+96,y+112,c,3)+line(x-97,y+112,x+97,y+112,c,8)+tx(x,y-20,j?`15 × ${v}`:'6 × 25',c,28)+tx(x,y+94,j?v*15:150,c,30)})+tx(400, 60,v===10?'Equilibrio':v<10?'150 > '+v*15:'150 < '+v*15,v===10?pal[0]:pal[2],29)
 }
 if(i===20)return o+rep(v,j=>{let x=96+j%4*194,y=85+Math.floor(j/4)*90,s=16*Math.sqrt(5);return poly([[x-56,y],[x-24,y-16],[x+8,y],[x-24,y+16]],'#6097ff',1,'#a5c4ff')+`<rect x="${x+25}" y="${y-s/2}" width="${s}" height="${s}" fill="#ffdb6f" stroke="#fff1ba" stroke-width="2"/>`})+tx(400,330,`${v} × 4 = ${v*4} u²     ·     ${v} × 5 = ${v*5} u²`);
 if(i===21)return o+box(160,226,64,64,64,pal[0])+box(534,226,64*v,64*v,64*v,pal[1],Number.isInteger(v)?v:0)+tx(160,325,'Arista 1',pal[0])+tx(534,325,`Arista ${fmt(v)}  ·  Volumen ${num(v**3,6)}`,pal[1]);
 return o+models[i].f(v).map((y,j)=>{let x=180+j*440/(models[i].y.length-1);return box(x,245,96,180*y/(i===25?200:23),76,pal[j])+tx(x,325,models[i].y[j],pal[j])+tx(x,48,num(y),pal[j],30)}).join('')
}


let orbit={yaw:.58,tilt:.39,zoom:1},v=0,is3=false,timer=0,paused=false,cur=0,page='home',lastIndex=0;
const models={}, palette=['#54f4e4','#ff83b7','#ffe281'];
function model(i,x,y,f,calc,tip,pts,inv=false){
 let {min,max,step}=S[i].control;models[i]={x,y,f,calc,tip,pts,min,max,step,inv};
}
model(1,'Días',['mL/día'],x=>[10000/x],x=>`10 000 ÷ ${x} ${eq(10000/x,1)} mL/día`,'Días × ración diaria = 10 000 mL. La vasija pequeña representa un día.',[1,10,100,200,365],true);
model(2,'min',['km'],x=>[x/4],x=>`${x} min ÷ 4 min/km ${eq(x/4)} km`,'A 15 km/h, cada 4 minutos avanzas 1 km. Baena está en el km 12.',[0,20,40,48,60]);
for(let i of [3,4]){
 let {a,b}=S[i].p;
 model(i,'Factor',['a','b'],x=>[x*a,x*b],x=>`${x*a} / ${x*b} = ${a} / ${b} ${eq(a/b,3)}`,i===3?'Cuenta los cubos. Cambian las cantidades, pero su cociente se conserva.':'Multiplica en cruz. Los dos productos coinciden sea cual sea el factor.',[1,2,4,8]);
}
model(5,'x',['6 × 25','15 × x'],x=>[150,15*x],x=>`150 ${x===10?'=':x<10?'>':'<'} 15 × ${x} = ${x*15}`,x=>x===10?'La balanza está en equilibrio. Las dos razones son iguales.':'Prueba otro número hasta igualar los productos cruzados.',[1,5,10,15,20]);
for(let i of [6,7])model(i,'s',['m'],x=>[3*x],x=>`${x} s × 3 m/s = ${3*x} m`,x=>x?'La distancia dividida por el tiempo vale siempre 3 m/s.':'La recta pasa por el origen. En este punto no se divide entre cero.',[i===6?0:1,3,6,20,24]);
model(8,'Cepas',['kg'],x=>[3.5*x],x=>`${x} × 3,5 ${eq(x*3.5)} kg`,'El rendimiento medio es de 3,5 kg por cepa.',[1,4,10,15,20]);
model(9,'min',['Botellas'],x=>[x*50],x=>`${x} × 50 = ${50*x} botellas`,'Compara los minutos de producción con el número de botellas llenas.',[1,10,15,36,45]);
model(10,'Miles de hab.',['Meses'],x=>[12/x],x=>`12 000 ÷ ${fmt(x*1000)} ${eq(12/x)} meses`,'Habitantes × meses = 12 000 habitantes·mes. El rectángulo conserva su área.',[1,2,3,6,12],true);
model(11,'Vacas',['Días'],x=>[30/x],x=>`30 ÷ ${x} ${eq(30/x)} días`,'Vacas × días = 30 vaca·día. La cantidad de forraje es fija.',[1,3,5,10,15],true);
model(12,'km/h',['min'],x=>[600/x],x=>`10 × 60 ÷ ${x} ${eq(600/x)} min`,'Velocidad × tiempo en horas = 10 km. Los dos recorren la misma distancia.',[10,20,50,75,100],true);
for(let i of [13,24])model(i,'x',['2x','12/x','3 + 2x'],x=>[2*x,12/x,3+2*x],x=>`Directa ${2*x}  ·  Inversa ${num(12/x)}  ·  Afín ${3+2*x}`,x=>`En la directa, y/x = 2. En la inversa, x·y = 12. Con tarifa fija, y/x ${eq((3+2*x)/x)} y varía con x.`,[1,2,4,6,10]);
for(let i of [14,15])model(i,'Personas',['kg'],x=>[.8*x],x=>`0,2 × ${x} × 4 ${eq(x*.8)} kg`,'Se mantienen las 4 semanas. Cada persona consume 0,2 kg por semana.',[20,40,60,80,120]);
model(16,'Caballos',['Días'],x=>[150/x],x=>`150 ÷ ${x} ${eq(150/x)} días`,'Caballos × días = 150 caballo·día con 500 kg. Cada figura representa 5 caballos.',[5,10,15,25,50],true);
model(17,'Máquinas',['Prendas'],x=>[150*x],x=>`10 × ${x} × 15 = ${150*x} prendas`,'Durante 15 días, cada máquina produce 10 prendas al día.',[1,3,5,7,10]);
for(let i of [18,19,22]){
 let w=i===18?[2,5,3]:i===19?[10,5,4]:[9,6,4],sum=w.reduce((a,b)=>a+b),units=i===18?' €':i===22?' kg':'';
 let f=x=>w.map(k=>x*k/sum);
 model(i,'Total'+units,S[i].p.names,f,x=>`${f(x).join(' + ')} = ${x}${units}`,x=>i===19?`Producto constante al repartir. 2 × ${f(x)[0]} = 4 × ${f(x)[1]} = 5 × ${f(x)[2]} = ${20*x/19}.`:`Cada una de las ${sum} partes vale ${fmt(x/sum)}${units}. Los pesos son ${w.join(' : ')}.`,[sum,3*sum,6*sum,10*sum,20*sum]);
}
model(20,'Parejas',['Azul','Amarillo'],x=>[4*x,5*x],x=>`${4*x} u² / ${5*x} u² = 4 / 5`,'El rombo y el cuadrado tienen el mismo lado. Sus áreas están en razón 4 a 5.',[1,3,6,9,12]);
model(21,'λ',['Área','Volumen'],x=>[x*x,x**3],x=>`Área × ${fmt(x*x,4)}  ·  Volumen × ${fmt(x**3,6)}`,'Arrastra para girar los cubos. Con factores enteros, cuenta los cubitos de cada capa.',[1,1.5,2,2.5,3]);
model(23,'km',['Coste (€)'],x=>[10+.3*x],x=>`8 × 1,25 + ${x} × 0,30 ${eq(10+.3*x)} €`,'El envío de 8 kg cuesta 10 € por la masa más 0,30 € por kilómetro.',[0,5,12,25,50]);
model(25,'M',['20M','20/M'],x=>[20*x,20/x],x=>`Directa  N = ${20*x}  ·  Inversa  N ${eq(20/x)}`,'En la directa N/M = 20. En la inversa M × N = 20. La primera pareja coincide.',[1,2,4,5,10]);
model(26,'A',['A','B'],x=>[x,.75*x],x=>`B = 0,75 × ${x} ${eq(.75*x)}`,'B representa las tres cuartas partes de A.',[1,3,5,10,28]);
model(27,'Vacas',['kg'],x=>[18*x],x=>`1,8 × ${x} × 10 = ${18*x} kg`,'Fijamos 10 días. Cada vaca consume 1,8 kg al día.',[1,10,20,40,60]);
function graph(m){
 const {x,y,f,min,max,inv,pts}=m,x0=inv||[13,24,25].includes(cur)?min:0;
 const ymax=Math.max(...f(x0),...f(max)),w=260,h=129,X=x=>48+w*x/max,Y=y=>153-y/ymax*h;
 const line=(x,y,a,b,c='#354869',l=1,d='')=>`<path d="M${x} ${y}L${a} ${b}" stroke="${c}" stroke-width="${l}" fill="none" stroke-dasharray="${d||'none'}"/>`;
 const text=(x,y,t,anchor='middle',c='#b3c5e0')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="15" font-weight="550" fill="${c}">${t}</text>`;
 let b=rep(5,j=>line(X(j*max/4),24,X(j*max/4),153)+line(48,24+j*h/4,308,24+j*h/4));
 b+=line(48,24,48,153,'#8398be',1.5)+line(48,153,308,153,'#8398be',1.5)+text(39,29,fmt(ymax),'end')+text(39,93,fmt(ymax/2),'end')+text(39,158,0,'end')+text(48,173,0)+text(308,173,fmt(max))+text(178,173,esc(x))+text(48,15,esc(y.length>1?'Valores':y[0]),'start');
 const p=f(v);if(inv)b+=`<rect x="48" y="${Y(p[0])}" width="${X(v)-48}" height="${153-Y(p[0])}" fill="#55f4e32b" stroke="#55f4e39c"/>`;
 b+=line(X(v),24,X(v),153,'#99b6d6',1.6,'4 4');
 for(let j=0;j<y.length;j++){
  const start=[13,24].includes(cur)&&j!==1?0:x0;
  b+=`<path d="${rep(181,k=>{let xx=start*Math.pow(max/(start||1),k/180);if(!start)xx=k*max/180;return (k?'L':'M')+X(xx).toFixed(2)+','+Y(f(xx)[j]).toFixed(2)})}" fill="none" stroke="${palette[j]}" stroke-width="3"/><circle cx="${X(v)}" cy="${Y(p[j])}" r="5.6" fill="${palette[j]}" stroke="#0a1122" stroke-width="2"/>`
 }
 const legend=y.length===1?[inv?'Producto constante':cur===23?'Tarifa con término fijo':'Cociente constante']:y;
 let rows=[...new Set([...pts,v])].sort((a,b)=>a-b);
 if(rows.length>5){let far=rows.slice(1,-1).filter(t=>t!==v).sort((a,b)=>Math.abs(a-v)-Math.abs(b-v));rows.splice(rows.indexOf(far[0]),1)}
 return `<div class="graphBox"><svg viewBox="-18 0 350 183" class="graph" role="img" aria-label="${esc(x)} frente a ${esc(y.join(', '))}. ${esc(m.calc(v))}">${b}</svg><div class="legend">${legend.map((l,k)=>`<span style="color:${palette[k]}">${l}</span>`).join('')}</div></div><div class="tablebox"><table aria-label="Tabla de valores"><thead><tr>${[x,...y].map((s,j)=>`<th style="color:${palette[j-1]||'#e4edff'}">${s}</th>`).join('')}</tr></thead><tbody>${rows.map(xx=>`<tr class="${xx===v?'live':''}" data-value="${xx}">${[xx,...f(xx)].map(z=>`<td>${num(z)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
}
function drawArt(){
 const a=$('art'); if(!a)return;
 const s=cur===1||cur===2?historia(cur,v):[3,4,5,18,19,20,21,24,25,26].includes(cur)?geometry(cur,v):contexto(cur,v);
 let body=is3?geometry(cur,v,true):s;
 a.classList.toggle('rotate',canRotate());
 let zoom=orbit.zoom;
 a.innerHTML=`<svg viewBox="0 0 800 360" role="img" aria-label="${esc(S[cur].title+'. '+models[cur].calc(v))}"><g transform="translate(400 180) scale(${zoom}) translate(-400 -180)">${body}</g></svg>`;
 if(!paused&&!reduced())for(let anim of a.getAnimations({subtree:true})){if(anim.animationName?.startsWith('ct'))anim.currentTime=performance.now()%3600000}
}
function canRotate(){return is3||[3,4,18,19,21,24,25,26].includes(cur)}
function setVal(val,manual=false){
 const r=$('slider');if(!r)return;
 if(manual)stopPlay(paused);
 r.value=val;v=+r.value;const m=models[cur];
 $('cval').textContent=fmt(v);$('result').textContent=m.calc(v);
 $('remark').textContent=typeof m.tip==='function'?m.tip(v):m.tip;
 $('data').innerHTML=graph(m);
 $('minus').disabled=v<=m.min;$('plus').disabled=v>=m.max;drawArt();
}
function stopPlay(freeze=false){
 clearInterval(timer);timer=0;paused=freeze;
 if($('play')){
  $('play').innerHTML=ico('play',17)+'<span>Animar</span>';$('play').setAttribute('aria-label','Animar valores');
  $('art').classList.toggle('paused',paused);
  $('pauseArt').innerHTML=ico(paused?'play':'pause',16);$('pauseArt').title=paused?'Reanudar escena':'Pausar escena';$('pauseArt').setAttribute('aria-label',$('pauseArt').title)
 }
}
function play(){
 if(timer){stopPlay(true);return}
 stopPlay();let {min,max,step}=models[cur];if(v>=max)setVal(min);
 const count=(max-min)/step,inc=step*Math.ceil(count/65);
 $('play').innerHTML=ico('pause',17)+'<span>Pausa</span>';$('play').setAttribute('aria-label','Pausar valores');
 timer=setInterval(()=>{setVal(Math.min(max,v+inc));if(v>=max){stopPlay(true);sound('end');announce('Recorrido completo')}},reduced()?950:Math.min(1100,Math.max(150,9000/count)))
}
function controls(){
 let c=S[cur].control;
 return `<section class="panel scene" id="scene"><div class="sceneHead"><span class="eyebrow">Simulador</span><div class="row"><button id="alt" aria-pressed="false">${ico('cube',17)}<span>3D</span></button><button id="pauseArt" aria-label="Pausar escena" title="Pausar escena">${ico('pause',16)}</button><button id="bigScene" title="Ampliar simulador" aria-label="Ampliar simulador">${ico('expand',17)}</button></div></div><div id="art" class="art"></div><div class="control"><div class="result" id="result"></div><p class="remark" id="remark"></p><div class="between"><label for="slider">${esc(c.label)}</label><output id="cval" for="slider"></output></div><div class="bar"><button id="play" class="primary" aria-label="Animar valores">${ico('play',17)}<span>Animar</span></button>${iconBtn('minus','min','Disminuir')}<input id="slider" type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}" aria-describedby="result">${iconBtn('plus','plus','Aumentar')}${iconBtn('resetV','redo','Restablecer ejemplo')}</div><div id="orbitNav" class="actions" hidden><small>Girar y ampliar</small>${iconBtn('turnL','left','Girar a la izquierda')}${iconBtn('turnR','right','Girar a la derecha')}${iconBtn('zoomOut','min','Alejar')}${iconBtn('zoomIn','plus','Acercar')}</div></div></section><section id="data" aria-label="Gráfica y tabla sincronizadas" class="data panel"></section>`
}
function bindControls(){
 const c=S[cur].control;orbit={yaw:.58,tilt:.39,zoom:1};is3=false;paused=false;
 $('slider').oninput=e=>setVal(+e.target.value,true);
 $('minus').onclick=()=>setVal(v-c.step,true);$('plus').onclick=()=>setVal(v+c.step,true);
 $('play').onclick=play;$('pauseArt').onclick=()=>stopPlay(!paused);
 $('pauseArt').hidden=reduced();
 $('resetV').onclick=()=>{stopPlay();orbit={yaw:.58,tilt:.39,zoom:1};setVal(c.value,true);sound('step')};
 $('data').onclick=e=>{let t=e.target.closest('tr[data-value]');if(t)setVal(+t.dataset.value,true)};
 $('alt').onclick=()=>{is3=!is3;orbit.zoom=1;$('alt').setAttribute('aria-pressed',is3);$('alt').innerHTML=ico(is3?'pic':'cube',17)+(is3?'Escena':'3D');$('orbitNav').hidden=!is3&&!canRotate();drawArt()};
 $('orbitNav').hidden=!canRotate();
 $('bigScene').onclick=()=>zoomLesson();
 const a=$('art');let pt=null;
 a.onpointerdown=e=>{if(!canRotate())return;pt=[e.clientX,e.clientY];a.setPointerCapture(e.pointerId)};
 a.onpointermove=e=>{if(!pt)return;orbit.yaw+=(e.clientX-pt[0])*.012;orbit.tilt=Math.min(.74,Math.max(.09,orbit.tilt+(e.clientY-pt[1])*.007));pt=[e.clientX,e.clientY];drawArt()};
 a.onlostpointercapture=a.onpointercancel=a.onpointerup=()=>pt=null;
 function zoom(f){orbit.zoom=Math.min(1.6,Math.max(.7,orbit.zoom*f));drawArt()}
 a.onwheel=e=>{if(!canRotate()||e.ctrlKey)return;e.preventDefault();zoom(e.deltaY<0?1.08:1/1.08)};
 $('turnL').onclick=()=>{orbit.yaw-=.25;drawArt()};$('turnR').onclick=()=>{orbit.yaw+=.25;drawArt()};
 $('zoomOut').onclick=()=>zoom(1/1.1);$('zoomIn').onclick=()=>zoom(1.1);
 setVal(c.value);
}


const main=$('principal'),modal=$('modal'),media=matchMedia('(prefers-reduced-motion: reduce)'),key='operacion-k-2',empty=()=>({ans:{},xp:0,streak:0,best:0,bestRank:'',last:0,won:false,done:{},notes:{},sound:false});
let state=empty(),storageOK=true,ctx=null,activeSound=false,soundPending=false,toastTimer,showClass=false,globalStop=false,zooming=false,lastBook=0,skipText=null;
try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{storageOK=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{storageOK=false}}
function reduced(){return media.matches||globalStop}
function announce(t){clearTimeout(toastTimer);$('toast').textContent=t;toastTimer=setTimeout(()=>$('toast').textContent='',2500)}
function iconBtn(id,k,label){return `<button id="${id}" class="icon" title="${label}" aria-label="${label}">${ico(k)}</button>`}
function initAudio(){
 if(!state.sound)return;
 try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error();ctx=ctx||new Audio();ctx.resume().catch(()=>{activeSound=false;updateSound()});activeSound=true}catch{activeSound=false;state.sound=false;announce('Sonido no disponible en este navegador')}
 updateSound()
}
function sound(kind){
 if(!activeSound||!ctx||!state.sound)return;
 const notes={good:[523,659,784],bad:[329,247],end:[392,523,659,784],step:[587],open:[392,587]}[kind]||[500];
 notes.forEach((f,j)=>{let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+j*.079;o.frequency.value=f;o.type=kind==='bad'?'triangle':'sine';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+.21);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.22)})
}
function updateSound(){let b=$('sonido'),on=activeSound&&state.sound;b.innerHTML=ico(on?'on':'off')+`<span class="sndtxt">${on?'Sonido':'Silencio'}</span>`;b.setAttribute('aria-pressed',String(on));b.title=on?'Silenciar (S)':state.sound?'Sonido guardado. Se activará al interactuar.':'Activar sonido (S)';b.setAttribute('aria-label',b.title)}
function toggleSound(){state.sound=!(activeSound&&state.sound);if(state.sound){initAudio();sound('open')}else{activeSound=false;ctx?.suspend().catch(()=>{})}save();updateSound();if(activeSound||!state.sound)announce(activeSound?'Sonido activado':'Sonido desactivado')}
function secOK(k){return k===7?state.won:S.every((s,i)=>s.sector!==k||!s.quiz||state.ans[i]?.ok)}
function level(){return ['Novato','Aprendiz','Analista','Técnico','Ingeniero','Arquitecto','Maestro de K'][Math.min(6,Math.floor(state.xp/500))]}
function hud(){const n=SEC.slice(1).filter((s,i)=>secOK(i+1)).length;
 $('hud').innerHTML=`<span title="${level()} · Racha de ${state.streak}">${ico('xp',18)} ${fmt(state.xp)} XP</span><span title="Fragmentos de K" aria-label="${n} de 7 fragmentos">${ico('gem',19)} ${n}/7</span>`;
 document.body.classList.toggle('class',showClass);document.body.classList.toggle('stopped',globalStop);
}
function setMode(on){showClass=on;hud();announce(on?'Modo clase activado':'Modo misión activado')}
const sectorLabel=k=>k===0?'Prólogo':k===7?'Núcleo K':'Sector '+n2(k);
const slidesIn=k=>S.map((s,i)=>s.sector===k?i:-1).filter(i=>i>=0);
function home(){
 let cards=SEC.map((sec,k)=>{
  let list=slidesIn(k).filter(i=>i),qs=list.filter(i=>S[i].quiz||i===28),n=qs.filter(i=>i===28?state.won:state.ans[i]?.ok).length;
  return `<a class="sector ${state.last&&list.includes(state.last)?'active':''}" href="#${list[0]+1}" style="--c:${cols[k]}"><span class="mini">${k===0?'Prólogo':sectorLabel(k)}${n===qs.length?ico('check',16):''}</span><h3>${k===0?'Historia y ciclistas':names[k]}</h3>${motif(k)}<span class="caption">${list.length} ${k===7?'etapas':'lecciones'}</span><span class="marks" aria-label="${n} de ${qs.length} retos"><i style="${list[0]===state.last?'':''}" hidden></i>${list.map(i=>`<i class="${state.ans[i]?.ok||i===28&&state.won||!S[i].quiz&&i!==28&&state.last>i?'hit':''}"></i>`).join('')}</span></a>`}).join('');
 main.innerHTML=`<section class="hero">${rep(24,j=>`<i class="spark" style="left:${38+(j*13.535)%60}%;top:${3+(j*15.3)%46}%;width:${j%3+1}px;height:2px;animation-delay:-${j/7}s"></i>`)}<div class="kicker">Unidad 04 &nbsp;/&nbsp; 2.º ESO</div><h1>Operación <span>K</span></h1><h2>Proporcionalidad</h2><p>Recupera los siete fragmentos de la constante K y devuelve la energía a Ratiópolis.</p><div class="actions"><a class="btn primary" href="#${state.last?state.last+1:2}" id="start">${ico('play',18)}${state.last?'Continuar misión':'Iniciar misión'}</a><button id="classHome">${ico('school',22)}Modo clase</button></div></section>
 <div class="titlebar"><h2>${ico('map',25)}Mapa de sectores</h2><a href="#indice" class="textlink">Índice completo ${ico('next',18)}</a></div>
 <section class="sectors" aria-label="Sectores de Ratiópolis">${cards}</section>
 <div class="titlebar"><h2>${ico('book',24)}Cuaderno de práctica</h2><a href="#libro" class="textlink">${BOOK.length} fichas ${ico('next',18)}</a></div>
 <div class="panel between actions"><div><h3>De la página 94 a la 111</h3><p style="margin-top:5px">Busca un ejercicio por número, página o tema.</p></div><div class="actions"><a href="#libro" class="btn primary">Abrir cuaderno ${ico('next')}</a></div></div>
 <details style="margin-top:16px"><summary>La misión de Ratiópolis</summary><div class="stack"><p>${esc(S[0].story)}</p><p>${esc(S[0].lead)}</p>${steps(S[0])}<p class="note">${S[0].note}</p></div></details>${foot()}`;
 $('start').onclick=()=>{showClass=false};$('classHome').onclick=()=>{setMode(true);location.hash='indice'};
}
function foot(){return `<div class="foot"><span>Ratiópolis &nbsp; / &nbsp; Matemáticas · 2.º ESO</span><div class="actions"><a href="#indice">Índice</a> · <button class="flat" data-pref>Atajos y ajustes</button></div></div>`}
const plain=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function indexPage(){
 main.innerHTML=`<div class="introRow"><div><span class="eyebrow">Operación K &nbsp;/&nbsp; Unidad 04</span><h1>Índice de la misión</h1><p>29 pantallas · 25 retos de práctica · 1 reto final</p></div><input class="search" id="find" type="search" aria-label="Buscar una lección" placeholder="Buscar una lección o página…"></div><div class="index" id="links"></div><div class="panel between actions" style="margin-top:18px"><h3>Cuaderno del libro</h3><div class="actions"><a href="#libro" class="btn primary">Ver ${BOOK.length} fichas ${ico('next')}</a></div></div>${foot()}`;
 function filter(){let q=plain($('find').value.trim());$('links').innerHTML=SEC.map((sec,k)=>{
 let list=slidesIn(k).filter(i=>plain([sectorLabel(k),sec.name,names[k],S[i].title,S[i].ref,S[i].lead,S[i].quiz?.prompt,n2(i+1)].join(' ')).includes(q));
 if(!list.length)return '';
 return `<section class="idxBlock" style="--c:${cols[k]}"><div class="row">${motif(k)}<div><div class="mini">${sectorLabel(k)} · ${sec.name}</div><h2>${names[k]}</h2></div></div>${list.map(i=>`<a href="#${i+1}" class="entry" ${i===state.last?'aria-current="location"':''}><span class="no">${n2(i+1)}</span>${esc(i===0?'Inicio de la misión':S[i].title)}<small>${state.ans[i]?.ok||i===28&&state.won?'✓ ':''}${i===state.last?'Actual':i===28?'Test':'p. '+S[i].ref.split(' ·')[0]}</small></a>`).join('')}</section>`}).join('')||'<p>No se encontraron lecciones. Prueba con otra palabra.</p>'}
 $('find').oninput=filter;filter()
}
function steps(s){return `<ol class="steps">${s.steps.map(([l,t],j)=>`<li data-n="${j+1}"><div><b>${esc(l)}</b> ${esc(t)}</div></li>`).join('')}</ol>`}
function crumbs(i){
 const s=S[i];return `<div class="crumbs"><div class="row"><a class="textlink" href="#indice">${ico('index',17)} Índice</a><span class="meta">${sectorLabel(s.sector)} · ${SEC[s.sector].name}</span></div><div class="count"><a class="btn" href="#${i}" aria-label="Anterior">${ico('left',17)}</a>${n2(i+1)} / 29<a class="btn" href="#${i===28?'1':i+2}" aria-label="${i===28?'Inicio':'Siguiente'}">${ico(i===28?'home':'right',17)}</a></div></div>`
}
function lesson(i){
 const s=S[i],boss=i===28,items=BOOK.filter(e=>e.i===i),photo=parseInt(s.ref),auto=i>=25&&i<=27;
 main.style.setProperty('--c',cols[s.sector]);
 const example=steps(s)+(s.note?`<p class="note">${esc(s.note)}</p>`:'');
 main.innerHTML=crumbs(i)+`<div class="lesson ${boss?'battle':''}"><div class="left" id="left">
 ${boss?'<div class="core" id="core"></div>':controls()}
 <aside class="guide panel"><div class="portrait" id="portrait"></div><div><div class="eyebrow">Profe &nbsp;/&nbsp; Guía de Ratiópolis</div><p id="say">${esc(s.story)}</p></div></aside></div>
 <div class="right"><section class="lessonText"><div class="lessonTitle"><h1>${esc(s.title)}</h1><p class="lead">${esc(s.lead)}</p></div>
 <div class="formula">${esc(s.formula)}</div>${auto?`<details><summary>Ejemplos y soluciones de control</summary><div class="stack">${example}</div></details>`:example}</section>
 ${s.quiz||boss?'<section class="panel quiz" id="quiz" aria-label="Reto"></section>':''}
 <section class="related stack">${items.length?`<details><summary>Practica en el cuaderno · ${items.length} ${items.length===1?'ficha':'fichas'}</summary>${items.map(e=>`<a class="entry" href="#${slug(e)}"><span class="no">${e.p} · ${esc(e.n)}</span>${esc(e.t)}</a>`).join('')}</details>`:''}
 <div class="between actions">${Number.isFinite(photo)?'<span></span>':'<a class="textlink" href="#indice">Repasar la unidad</a>'}
 <a class="btn primary" href="#${boss?1:i+2}">${boss?'Volver al inicio':'Siguiente'} ${ico('next',18)}</a></div></section></div></div>${foot()}`;
 if(!boss)bindControls();if(s.quiz)quiz();if(boss)bossIntro();guide(s.story);
}
function guide(t){
 const el=$('say');$('portrait').append(avatarCanvas);startAvatar();
 let j=0;skipText=()=>{clearInterval(typeTimer);el.textContent=t;skipText=null};if(reduced()){skipText();return}
 el.innerHTML=`<span id="visibleText"></span><span id="hiddenText" style="opacity:0">${esc(t)}</span>`;
 typeTimer=setInterval(()=>{j+=4;if(j>=t.length){skipText?.();return}$('visibleText').textContent=t.slice(0,j);$('hiddenText').textContent=t.slice(j)},22);
 el.onclick=()=>skipText?.()
}
let typeTimer;
function dialog(title,content,cl=''){
 if(modal.open)closeModal();
 modal.className=cl;modal.innerHTML=`<div class="between dialogTop"><h2 id="modalTitle">${title}</h2><div class="row" id="dialogNav">${iconBtn('close','close','Cerrar')}</div></div><div id="dContent">${content}</div>`;
 $('close').onclick=closeModal;modal.showModal();modal.scrollTop=0;modal.style.setProperty('--c',cols[S[cur].sector]);modal.oncancel=e=>{e.preventDefault();closeModal()}
}
function closeModal(){if(zooming){$('bigScene').hidden=false;$('left').prepend($('scene'),$('data'));zooming=false}modal.close();modal.innerHTML=''}
function zoomLesson(){dialog(esc(S[cur].title),'','zoomScene');zooming=true;$('bigScene').hidden=true;$('dContent').append($('scene'),$('data'))}
function settings(){
 dialog('Ajustes y atajos',`<div class="prefs inner stack"><label><input id="classToggle" type="checkbox" ${showClass?'checked':''}> Modo clase · oculta puntos y amplía el texto</label><label><input id="motion" type="checkbox" ${reduced()?'checked':''} ${media.matches?'disabled':''}> Reducir movimiento ${media.matches?'(del dispositivo)':''}</label><div class="row"><button id="full">${ico('expand')} Pantalla completa</button><button id="restart">Nueva partida</button></div>
 <p class="game">${level()} · ${state.xp} XP · Racha de ${state.streak} · Récord de ${state.best} puntos</p>
 <p class="note">${storageOK?'Las respuestas y los borradores se guardan en este navegador.':'El navegador no permite guardar. El progreso durará mientras la página siga abierta.'}</p>
 <h3>Teclado</h3><dl><dt>← → / Espacio</dt><dd>Cambiar de pantalla</dd><dt>1 · 2 · 3</dt><dd>Responder al reto</dd><dt>M / C</dt><dd>Índice / Modo clase</dd><dt>S / F</dt><dd>Sonido / Pantalla completa</dd><dt>T / Esc</dt><dd>Completar diálogo / Cerrar</dd><dt>Inicio / Fin</dt><dd>Portada / Reto final</dd></dl>
 <p class="note">Usa Tab para moverte entre controles y las flechas para ajustar cada deslizador.</p></div>`);
 $('classToggle').onchange=e=>setMode(e.target.checked);
 $('motion').onchange=e=>{globalStop=e.target.checked;motionChanged()};
 $('full').onclick=full;$('restart').onclick=()=>{closeModal();dialog('¿Empezar una nueva partida?',`<div class="inner stack"><p>Se borrarán los puntos, las respuestas de los retos y el récord. Se conservan tus fichas y tus borradores del cuaderno.</p><div class="row"><button id="cancel">Cancelar</button><button class="primary" id="yes">Nueva partida</button></div></div>`);$('cancel').onclick=closeModal;$('yes').onclick=()=>{state={...empty(),done:state.done,notes:state.notes,sound:state.sound};save();closeModal();location.hash='1';render()}}
}
function motionChanged(){hud();if($('slider')){stopPlay();$('pauseArt').hidden=reduced()}if(reduced())skipText?.();if($('say'))startAvatar()}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{if(modal.open)closeModal();announce('Usa F11 para ampliar el navegador')}}


let pageFilter='',bookQuery='',currentList=[],photoP=94,photoScale=1,collapseList=false;
function slug(e){return 'p'+e.p+'-'+plain(e.n).replace(/[^a-z0-9]+/g,'-')}
function textTable(t){
 let lines=t.split('\n'),out='';
 for(let i=0;i<lines.length;){
  if(!lines[i].includes('|')){out+=`<p>${esc(lines[i++])}</p>`;continue}
  let cells=[];while(i<lines.length&&lines[i].includes('|'))cells.push(lines[i++].split('|').map(s=>s.trim()));
  out+=`<div class="tablebox" tabindex="0"><table><tbody>${cells.map(row=>`<tr>${row.map(z=>`<td>${esc(z)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
 }
 return out
}
function listMatches(){
 let q=plain(bookQuery.trim()),byN=q.match(/^(?:ej(?:ercicio|\.)?\s*)?(\d+)$/);
 return BOOK.filter(e=>(!pageFilter||e.p==pageFilter)&&(!q||(byN?(e.n==byN[1]||e.p==byN[1]):q.split(/\s+/).every(t=>plain([e.p,e.n,e.t,e.q,names[S[e.i].sector]].join(' ')).includes(t)))))
}
function bookPage(e){
 if(!e)e=listMatches()[0]||BOOK[0];if(!listMatches().includes(e)){pageFilter='';bookQuery=''}
 lastBook=BOOK.indexOf(e);let id=slug(e);
 const art=(e.p<100?extras1:e.p<106?extras2:extras3)(e);
 main.innerHTML=`<div class="introRow"><div><div class="eyebrow">Unidad 04 &nbsp;/&nbsp; Páginas 94–111</div><h1>Cuaderno de práctica</h1></div><div class="actions"><span id="completed" class="caption"></span></div></div>
 <div class="bookGrid"><aside class="panel filter">
 <input id="bookFind" type="search" class="search" aria-label="Buscar ficha" placeholder="Número, página o tema…" value="${esc(bookQuery)}">
 <select id="pageFilter" aria-label="Filtrar por página"><option value="">Todas las páginas</option>${rep(18,j=>`<option value="${j+94}" ${j+94==pageFilter?'selected':''}>Página ${j+94}</option>`)}</select>
 <div class="between"><span id="resultCount" class="caption" role="status"></span><button class="flat" id="toggleList">Ver lista</button></div><div class="found" id="found" aria-label="Fichas disponibles"></div></aside>
 <article class="panel task" id="task"><div class="between actions"><div class="mini">Pág. ${e.p} &nbsp; / &nbsp; ${/^\d+$/.test(e.n)?'Ejercicio ':''}${esc(e.n)}</div></div>
 <h2 tabindex="-1" id="taskTitle">${esc(e.t)}</h2>
 ${art?`<div class="taskArt"><svg viewBox="0 0 800 240" aria-hidden="true">${art}</svg></div>`:''}
 <div>${textTable(e.q)}</div>
 ${/reflejo|provisional/i.test(e.a+e.q)?'<p class="note" style="color:var(--gold);font-size:.92em">Hay reflejos en la foto. Puedes cotejar la transcripción con el original.</p>':''}
 <label for="draft"><b>Tu respuesta</b><textarea id="draft" placeholder="Anota tus cálculos y las unidades…" rows="3">${esc(state.notes[id]||'')}</textarea></label>
 <div class="between actions"><button class="primary" id="reveal" aria-expanded="false" aria-controls="solution">Ver solución</button><button id="review"></button></div>
 <div id="solution" class="solution" hidden><span class="eyebrow">Comprueba tu razonamiento</span>${textTable(e.a)}</div>
 <div class="actions"><a href="#${e.i+1}" class="textlink">${ico('play',16)} Lección relacionada · ${esc(S[e.i].title)}</a></div>
 <div class="between booknav" id="booknav"></div></article></div>${foot()}`;
 function update(){
  currentList=listMatches();let head=0,pos=currentList.indexOf(e);
  $('resultCount').textContent=currentList.length+' de '+BOOK.length+' fichas';
  $('completed').textContent=Object.values(state.done).filter(Boolean).length+' de '+BOOK.length+' revisadas';
  $('found').innerHTML=currentList.map(b=>{
   let pg=head===b.p?'':`<div class="pageLabel">Página ${b.p}</div>`;head=b.p;
   return pg+`<a class="entry" href="#${slug(b)}" ${b===e?'aria-current="page"':''}><span class="no">${esc(b.n)}</span><span>${esc(b.t)}${state.done[slug(b)]?' ✓':''}</span></a>`
  }).join('')||'<p>No hay coincidencias. Cambia la página o la búsqueda.</p>';
  let prev=currentList[pos-1],next=currentList[pos+1];
  $('booknav').innerHTML=`${prev?`<a class="btn" href="#${slug(prev)}">${ico('left',16)} Anterior</a>`:'<a href="#indice" class="textlink">Índice</a>'}${next?`<a class="btn" href="#${slug(next)}">${pos<0?'Abrir resultado':'Siguiente'} ${ico('right',16)}</a>`:'<a class="textlink" href="#libro">Volver al cuaderno</a>'}`;
  $('review').innerHTML=ico('check',16)+(state.done[id]?'Revisada':'Marcar revisada');$('review').setAttribute('aria-pressed',!!state.done[id]);$('review').classList.toggle('good',!!state.done[id]);listState();
  let active=Q('[aria-current]',$('found'));if(active&&!$('found').hidden){let found=$('found');found.scrollTop=Math.max(0,active.offsetTop-found.offsetTop-found.clientHeight/3)}
 }
 function listState(){$('found').hidden=collapseList;$('toggleList').textContent=collapseList?'Ver lista':'Ocultar lista';$('toggleList').setAttribute('aria-expanded',!collapseList)}
 $('toggleList').onclick=()=>{collapseList=!collapseList;update()};
 $('bookFind').oninput=ev=>{bookQuery=ev.target.value;collapseList=false;update()};
 $('bookFind').onkeydown=ev=>{if(ev.key==='Enter'&&currentList.length)location.hash=slug(currentList[0])};
 $('pageFilter').onchange=ev=>{pageFilter=ev.target.value;collapseList=false;update();if(currentList.length)location.hash=slug(currentList[0])};
 $('draft').oninput=ev=>{state.notes[id]=ev.target.value;save()};
 $('reveal').onclick=()=>{let b=$('solution');b.hidden=!b.hidden;$('reveal').textContent=b.hidden?'Ver solución':'Ocultar solución';$('reveal').setAttribute('aria-expanded',!b.hidden);if(!b.hidden){sound('step');b.scrollIntoView({block:'nearest'})}};
 $('review').onclick=()=>{state.done[id]=!state.done[id];window.opkEvento?.('ficha',{ficha:id,hecha:!!state.done[id]});save();update();if(state.done[id])sound('good')};update()
}


let run=null,bossTimer=0;
function choices(q){
 return `<div class="question">${esc(q.prompt)}</div><div class="options" id="opts">${q.opts.map((a,j)=>`<button data-option="${j}"><small>${j+1}</small>${esc(a)}</button>`).join('')}</div><div class="feedback" id="feedback" aria-live="polite"></div>`
}
function feedback(q,j){
 QA('#opts button').forEach((el,k)=>{el.disabled=true;if(k===q.answer){el.classList.add('good');el.prepend('✓ ')}else if(k===j){el.classList.add('bad');el.prepend('× ')}});
 $('feedback').innerHTML=`<b class="${j===q.answer?'good':'bad'}">${j===q.answer?'¡Correcto!':j<0?'Tiempo agotado.':'Revisa tu respuesta.'}</b> ${esc(q.why)}`
}
function quiz(retry=false){
 let q=S[cur].quiz,ans=state.ans[cur];
 $('quiz').innerHTML=`<div class="between"><div class="eyebrow">Reto rápido</div><small class="game" id="award">${!ans?'+100 XP':ans.ok?'Superado':'Para repasar'}</small></div>${choices(q)}`;
 function show(j){
  feedback(q,j);if(j!==q.answer){$('feedback').insertAdjacentHTML('beforeend','<br><button class="flat" id="retry">Volver a intentar</button>');$('retry').onclick=()=>{quiz(true);Q('#opts button').focus()}}
 }
 if(ans&&!retry){show(ans.choice);return}
 QA('#opts button').forEach((el,j)=>el.onclick=()=>{
  if(el.disabled)return;
  const ok=j===q.answer,k=S[cur].sector,done=secOK(k);let xp=0;
  if(ok){state.streak++;xp=100*Math.min(4,1+Math.floor(state.streak/3))-(ans?10:0)}else{state.streak=0;xp=ans?0:10}
  state.ans[cur]={ok,choice:j};window.opkEvento?.('reto',{item:cur,eleccion:j});let fragment=!done&&secOK(k)&&k>0&&k<7;
  if(fragment)xp+=250;state.xp+=xp;save();hud();show(j);
  $('award').textContent=`+${xp} XP · Racha ${state.streak}`;
  sound(fragment?'end':ok?'good':'bad');if(fragment)announce('Fragmento '+k+' recuperado · '+SEC[k].name)
 })
}
function drawCore(left=10){
 if(!$('core'))return;
 $('core').innerHTML=`<svg viewBox="0 0 360 295" role="img" aria-label="Núcleo K. ${10-left} aciertos"><style>@keyframes orbitK{to{stroke-dashoffset:-240}}@keyframes pulseK{50%{transform:translateY(-7px)}}</style><g transform="translate(180 140) scale(${.68+left*.032})">${rep(3,j=>`<ellipse rx="159" ry="78" fill="none" stroke="${palette[j]}" stroke-width="2.6" transform="rotate(${j*60})" stroke-dasharray="80 5 5 5 20 5" style="animation:orbitK ${3+j}s linear infinite"/>`)}<g style="animation:pulseK 3s ease-in-out infinite"><path d="M0 -87 76 -19 48 53 0 90 -53 52 -74 -19Z" fill="#171c44" stroke="#52f4ee" stroke-width="2"/><path d="M0 -87 36 -15 76 -19 0 90 36 -15 -74 -19 0 -87 -35 -15 0 90 -74 -19" fill="#168aae" fill-opacity=".72" stroke="#54f4e4" stroke-width="2"/><path d="M-35 -15 0 -87 36 -15 0 90Z" fill="#f54295" opacity=".8"/><text y="20" text-anchor="middle" fill="#fff" font-family="Arial" font-weight="900" font-style="italic" font-size="66">K</text></g></g></svg>`;if(!$('core').querySelector('.panorama'))$('core').prepend($('wall').content.cloneNode(true))
}
function bossIntro(){
 drawCore();$('quiz').innerHTML=`<div class="stack"><div class="eyebrow">Asalto al núcleo</div><h2>10 preguntas · 3 escudos</h2><p>Termina con al menos un escudo para ganar el fragmento. Cada error cuesta uno. Si se agotan, puedes seguir practicando.</p><label><input id="timed" type="checkbox" ${reduced()||showClass?'':'checked'}> Reloj de 25 s por pregunta</label><button class="primary" id="goBoss">${ico('xp')} Iniciar reto</button><small class="game">Récord · ${state.best} puntos ${state.bestRank?'· Rango '+state.bestRank:''}</small></div>`;
 $('goBoss').onclick=()=>{run={j:0,n:0,pts:0,lives:3,timed:$('timed').checked,wrong:[]};sound('open');askBoss()}
}
function askBoss(){
 clearInterval(bossTimer);if(!run)return;
 if(run.j===TEST.length){endBoss();return}
 let b=run,q=TEST[b.j],t=25,locked=false,then=performance.now();
 $('quiz').innerHTML=`<div class="between"><div class="eyebrow">Núcleo · ${b.j+1}/10</div><b style="color:var(--gold)" id="clock">${b.timed?'25 s':'Sin reloj'}</b></div><div class="between"><span id="shields">${b.lives?'Escudos · '+b.lives:'Práctica'}</span><small id="points">${b.pts} puntos</small></div>${choices(q)}<div id="tmr" class="timer"></div>`;
 $('quiz').scrollIntoView({block:'nearest'});Q('#opts button').focus({preventScroll:true});
 function answer(j){
  if(locked||b!==run)return;locked=true;clearInterval(bossTimer);
  feedback(q,j);let ok=j===q.answer;window.opkEvento?.('final',{item:b.j,eleccion:j,run:b});
  if(ok){b.n++;b.pts+=100+(b.timed?Math.round(t*8):0);drawCore(10-b.n)}else{b.lives=Math.max(0,b.lives-1);b.wrong.push(b.j)}
  $('shields').textContent=b.lives?'Escudos · '+b.lives:'Práctica';$('points').textContent=b.pts+' puntos';
  sound(ok?'good':'bad');b.j++;
  $('feedback').insertAdjacentHTML('beforeend',`<div style="margin-top:14px"><button id="goQ" class="primary">${b.j===10?'Ver resultado':'Siguiente pregunta'} ${ico('next',16)}</button></div>`);
  $('goQ').onclick=askBoss;$('goQ').focus({preventScroll:true});$('feedback').scrollIntoView({block:'nearest'})
 }
 QA('#opts button').forEach((el,j)=>el.onclick=()=>answer(j));
 if(b.timed)bossTimer=setInterval(()=>{
  let now=performance.now(),dt=(now-then)/1000;then=now;
  if(modal.open||document.hidden||!run||locked)return;
  t=Math.max(0,t-dt);$('clock').textContent=Math.ceil(t)+' s';$('tmr').style.width=t*4+'%';if(t<=0)answer(-1)
 },100)
}
function endBoss(){
 const {n,pts,wrong,lives}=run,rank=n===10?'S':n>=8?'A':n>=6?'B':n>=4?'C':'D';run=null;
 state.xp+=pts;if(pts>state.best){state.best=pts;state.bestRank=rank}if(lives)state.won=true;
 save();hud();sound(lives?'end':'bad');
 $('quiz').innerHTML=`<div class="stack"><div class="eyebrow">${lives?(SEC.slice(1).every((s,k)=>secOK(k+1))?'K reconstruida':'Fragmento del núcleo recuperado'):'Práctica completada'}</div><h2>${n} de 10 · Rango ${rank}</h2><p>${pts} puntos · Récord de ${state.best}</p>${wrong.length?`<details><summary>Repasa ${wrong.length===1?'la pregunta pendiente':'tus errores'}</summary>${wrong.map(x=>`<p><b>${esc(TEST[x].prompt)}</b><br>${esc(TEST[x].why)}</p>`).join('<br>')}</details>`:''}<button id="again" class="primary">Intentar de nuevo</button></div>`;$('again').onclick=bossIntro;$('again').focus()
}


// Busto de líneas tipo Tron: una malla de alambre generada en código y proyectada en un canvas 2D.
const avatarCanvas=document.createElement('canvas');
avatarCanvas.width=avatarCanvas.height=260;avatarCanvas.setAttribute('aria-hidden','true');
let raf=0,lastFrame=0,bustTalk=0;
const BUST=(()=>{
 const E=Math.exp,lines=[];
 const head=(u,v)=>{const lat=v*Math.PI/2,c=Math.cos(lat),su=Math.sin(u),cu=Math.cos(u),y=Math.sin(lat)*.86;
  let x=su*c*.6,z=cu*c*(cu<0?.8:.7);
  if(y<-.12){const k=Math.min(1,(-.12-y)/.74);x*=1-.32*k;z*=1-.1*k}
  const f=Math.max(0,cu)**3,a=Math.abs(su);
  z+=.15*E(-(((y+.02)/.15)**2))*E(-((su/.1)**2))*f;          // nariz
  z+=.05*E(-(((y-.22)/.06)**2))*f;                            // ceja
  z-=.06*E(-(((y-.12)/.07)**2))*E(-(((a-.24)/.09)**2))*f;     // cuencas
  z+=.045*E(-(((y+.4)/.07)**2))*E(-((su/.2)**2))*f;           // labios
  z+=.05*E(-(((y+.68)/.08)**2))*E(-((su/.22)**2))*f;          // barbilla
  x*=1+.06*E(-(((y-.05)/.12)**2))*E(-(((a-.98)/.05)**2));     // orejas
  return [x,y+.42,z]};
 const ring=(f,n=48)=>Array.from({length:n+1},(_,i)=>f(i/n*Math.PI*2));
 for(let i=1;i<16;i++){const v=-1+i/16*2;lines.push({p:ring(u=>head(u,v)),w:1})}
 for(let j=0;j<22;j++){const u=j/22*Math.PI*2;lines.push({p:Array.from({length:25},(_,i)=>head(u,-1+i/24*2)),w:.8})}
 for(let i=0;i<5;i++){const y=-.36-i*.13,r=.27+i*.012;lines.push({p:ring(u=>[Math.sin(u)*r,y,Math.cos(u)*r*.92],48),w:.9})}
 for(let j=0;j<10;j++){const u=j/10*Math.PI*2;lines.push({p:[[Math.sin(u)*.27,-.36,Math.cos(u)*.25],[Math.sin(u)*.32,-.88,Math.cos(u)*.29]],w:.7})}
 for(let i=0;i<7;i++){const k=i/6,y=-.88-k*.62,rx=.36+Math.sin(Math.min(1,k*1.6)*Math.PI/2)*.92,rz=.3+k*.12;
  lines.push({p:ring(u=>[Math.sin(u)*rx,y-Math.abs(Math.sin(u))*.06*k,Math.cos(u)*rz],80),w:i?1:1.2})}
 for(let j=0;j<16;j++){const u=j/16*Math.PI*2;lines.push({p:Array.from({length:8},(_,i)=>{const k=i/7,rx=.36+Math.sin(Math.min(1,k*1.6)*Math.PI/2)*.92;return[Math.sin(u)*rx,-.88-k*.62-Math.abs(Math.sin(u))*.06*k,Math.cos(u)*(.3+k*.12)]}),w:.7})}
 const eye=s=>{const u=s*.25,c=head(u,.14);return ring(a=>[c[0]+Math.cos(a)*.07,c[1]+Math.sin(a)*.026,c[2]+.012],24)};
 return {lines,mesh:lines.map(l=>l.p),rings:lines.filter(l=>l.p.length>40).map(l=>l.p),eyes:[eye(-1),eye(1)],mouth:t=>{const o=t*.05;return[-1,1].map(sg=>Array.from({length:15},(_,i)=>{const s=-.2+i/14*.4,c=head(s,-.47);return[c[0],c[1]+sg*o*Math.cos(s/.2*Math.PI/2),c[2]+.01]}))}};
})();
function drawBust(t){
 // Rendimiento: sin shadowBlur. Los segmentos se agrupan por color y profundidad en pocos trazos,
 // y el brillo se imita con un trazo ancho y tenue debajo del fino.
 const c=avatarCanvas,g=c.getContext('2d'),W=c.width,ang=Math.sin(t*.45)*.55+Math.sin(t*.13)*.2,ca=Math.cos(ang),sa=Math.sin(ang),tilt=Math.sin(t*.31)*.06,ct=Math.cos(tilt),st=Math.sin(tilt);
 const P=([x,y,z])=>{let X=x*ca+z*sa,Z=z*ca-x*sa,Y=y*ct-Z*st;Z=Z*ct+y*st;const k=W*.95/(3.1-Z);return[W/2+X*k,W*.55-Y*k,Z]};
 g.clearRect(0,0,W,W);g.lineCap=g.lineJoin='round';
 const NB=4,batch=(sets,rgb,w,glow)=>{const bk=Array.from({length:NB},()=>new Path2D());
  for(const pts of sets){const q=pts.map(P);for(let i=1;i<q.length;i++){const z=(q[i][2]+q[i-1][2])/2,b=Math.max(0,Math.min(NB-1,Math.floor((z+.75)/1.5*NB))),pa=bk[b];pa.moveTo(q[i-1][0],q[i-1][1]);pa.lineTo(q[i][0],q[i][1])}}
  for(let b=0;b<NB;b++){const a=.12+.88*b/(NB-1);g.strokeStyle=`rgba(${rgb},${(a*.22).toFixed(3)})`;g.lineWidth=w+glow;g.stroke(bk[b]);g.strokeStyle=`rgba(${rgb},${a.toFixed(3)})`;g.lineWidth=w;g.stroke(bk[b])}};
 batch(BUST.mesh,'85,244,227',1,4);
 const scan=((t*.35)%1)*1.9-1.3;batch(BUST.rings.filter(l=>Math.abs(l[0][1]-scan)<.07),'255,255,255',1.6,6);
 const blink=(t%4.3)<.12?.15:1;batch(BUST.eyes.map(e=>e.map(p=>[p[0],(p[1]-e[0][1])*blink+e[0][1],p[2]])),'255,112,174',2.2,6);
 const open=bustTalk?(.35+.65*Math.abs(Math.sin(t*13)*Math.sin(t*7.3))):0;batch(BUST.mouth(open),'255,223,131',1.8,5)
}
function startAvatar(){
 cancelAnimationFrame(raf);
 const tick=t=>{if(!avatarCanvas.isConnected)return;if(t-lastFrame>45||reduced()){drawBust(reduced()?0:t/1000);lastFrame=t}if(!reduced()||bustTalk)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)
}


function render(){
 if(modal.open)closeModal();
 clearInterval(typeTimer);clearInterval(bossTimer);skipText=null;run=null;stopPlay();cancelAnimationFrame(raf);clearTimeout(toastTimer);$('toast').textContent='';
 let hash=location.hash.slice(1).toLowerCase(),task=BOOK.find(e=>slug(e)===hash);
 main.removeAttribute('style');page=hash==='indice'?'index':hash==='fotos'?'book':hash==='libro'||task?'book':/^\d+$/.test(hash)&&+hash>=2&&+hash<=S.length?'lesson':'home';
 QA('nav a').forEach(el=>el.removeAttribute('aria-current'));$(page==='book'||page==='photos'?'bookNav':page==='index'?'idxNav':'homeNav').setAttribute('aria-current','page');
 if(page==='home'){cur=0;home()}
 if(page==='index')indexPage();
 if(page==='book'){collapseList=matchMedia('(max-width:920px)').matches&&!!task;bookPage(task)}
 if(page==='lesson'){cur=+hash-1;state.last=cur;save();lesson(cur)}
 let backdrop=Q('.hero,.core');if(backdrop&&!backdrop.querySelector(".panorama"))backdrop.prepend($('wall').content.cloneNode(true));
 hud();document.title=(page==='home'?'Proporcionalidad':task?task.t:Q('h1',main)?.textContent||'Proporcionalidad')+' · Operación K';
 window.scrollTo(0,0);main.focus({preventScroll:true})
}
function moveBy(d){
 if(page==='book'){let n=currentList.indexOf(BOOK[lastBook])+d;if(currentList[n])location.hash=slug(currentList[n]);return}
 if(page==='index'||page==='photos')return;
 let n=cur+1+d;if(n>0&&n<=S.length)location.hash=String(n)
}
$('settings').innerHTML=ico('settings');$('sonido').onclick=toggleSound;$('settings').onclick=settings;
$('homeNav').insertAdjacentHTML('afterbegin',ico('home',18));$('idxNav').insertAdjacentHTML('afterbegin',ico('index',17));$('bookNav').insertAdjacentHTML('afterbegin',ico('book',18));
updateSound();media.addEventListener?.('change',motionChanged);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)stopPlay(true)});
document.addEventListener('click',e=>{
 let target=e.target.closest('button,a');if(!target)return;
 if(target.id!=='sonido'&&state.sound&&!activeSound&&e.isTrusted)initAudio();
 if(target.hasAttribute('data-pref'))settings();
 if(target.matches('a[href^="#"]')){
  let hash=target.getAttribute('href');
  if(hash==='#principal'){e.preventDefault();main.focus();return}
  if(hash==='#libro'){pageFilter=bookQuery=''}
  if(hash===location.hash){e.preventDefault();render()}
  sound('step')
 }
},true);
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented)return;
 const k=e.key.toLowerCase(),el=e.target;
 if(modal.open)return
 if(el.closest('input,textarea,select,[contenteditable]'))return;
 if(k===' '&&el.closest('a,button,summary'))return;
 if(k==='enter'&&page==='home'&&el===main){$('start').click();return}
 if(k==='m'){location.hash=page==='index'?String(state.last+1):'indice';return}
 if(k==='s')toggleSound();if(k==='c')setMode(!showClass);if(k==='f')full();if(k==='t')skipText?.();
 if(k==='home'||k==='end'){e.preventDefault();location.hash=k==='home'?'1':'29'}
 if(['arrowright','arrowleft','pageup','pagedown',' '].includes(k)&&page!=='index'&&page!=='photos'){e.preventDefault();moveBy(['arrowleft','pageup'].includes(k)?-1:1)}
 if(/^[123]$/.test(k))Q('[data-option="'+(+k-1)+'"]')?.click()
});
window.addEventListener('hashchange',render);
render();



