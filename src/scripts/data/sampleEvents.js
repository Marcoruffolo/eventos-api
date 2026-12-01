const photo = (id) => `https://images.unsplash.com/photo-${id}?w=1200&q=80&auto=format&fit=crop`

const daysFromNow = (days, hour = 20) => {
    const date = new Date()
    date.setUTCDate(date.getUTCDate() + days)
    date.setUTCHours(hour, 0, 0, 0)
    return date
}

export const sampleEvents = [
    {
        title: "Noche de Rock en el Galpón",
        description: "Tres bandas del under porteño comparten escenario en una noche larga de guitarras y canciones propias.\n\nPuertas a las 20 h, la primera banda arranca 21 h. Hay barra y food trucks en el patio.",
        category: "Música",
        date: daysFromNow(6, 21),
        location: "Villa Crespo, CABA",
        capacity: 400,
        price: 12000,
        image: photo("1460723237483-7a6dc9d0b212")
    },
    {
        title: "Festival Electrónico Costanera",
        description: "Doce horas de música electrónica frente al río, con tres escenarios y DJs nacionales e internacionales.\n\nSe recomienda llegar en transporte público. Mayores de 18 años.",
        category: "Música",
        date: daysFromNow(34, 16),
        location: "Costanera Sur, CABA",
        capacity: 5000,
        price: 45000,
        image: photo("1506157786151-b8491531f063")
    },
    {
        title: "Acústico íntimo: canciones de autor",
        description: "Un formato chico, sin amplificación fuerte, para escuchar las canciones como fueron escritas. Cupo limitado a 60 personas.",
        category: "Música",
        date: daysFromNow(10, 21),
        location: "San Telmo, CABA",
        capacity: 60,
        price: 8000,
        image: photo("1493225457124-a3eb161ffa5f")
    },
    {
        title: "Ciclo de Jazz de los Jueves",
        description: "Cada jueves, un trío distinto toca standards y composiciones propias. Esta fecha: homenaje a los grandes del bebop.\n\nIncluye una copa de vino de bienvenida.",
        category: "Música",
        date: daysFromNow(4, 22),
        location: "Palermo, CABA",
        capacity: 80,
        price: 9500,
        image: photo("1507676184212-d03ab07a01bf")
    },
    {
        title: "Indie Fest Rosario",
        description: "Ocho bandas independientes de todo el país en un solo día. Feria de discos y merch entre shows.",
        category: "Música",
        date: daysFromNow(48, 15),
        location: "Rosario, Santa Fe",
        capacity: 2500,
        price: 28000,
        image: photo("1501281668745-f7f57925c3b4")
    },
    {
        title: "Fiesta de Fin de Año: Pista Abierta",
        description: "Despedimos el año con una fiesta de pop, cumbia y clásicos de los 2000. Dress code: brillos.",
        category: "Música",
        date: daysFromNow(28, 23),
        location: "Palermo Hollywood, CABA",
        capacity: 900,
        price: 15000,
        image: photo("1492684223066-81342ee5ff30")
    },
    {
        title: "Stand Up en el Sótano",
        description: "Cuatro comediantes prueban material nuevo frente a un público chico. Noche relajada, risas aseguradas (o te devolvemos la sonrisa).",
        category: "Arte",
        date: daysFromNow(8, 22),
        location: "Almagro, CABA",
        capacity: 70,
        price: 6000,
        image: photo("1475721027785-f74eccf877e2")
    },
    {
        title: "Congreso de Desarrollo Web 2026",
        description: "Dos días de charlas sobre frontend, backend y arquitectura, con speakers de la industria y espacios de networking.\n\nIncluye almuerzo y certificado de asistencia.",
        category: "Tech",
        date: daysFromNow(22, 13),
        location: "Puerto Madero, CABA",
        capacity: 600,
        price: 35000,
        image: photo("1540575467063-178a50c2df87")
    },
    {
        title: "Hackathon 48 horas: Ciudades Inteligentes",
        description: "Armá equipo y construí en un fin de semana una solución para problemas urbanos reales. Mentores, comida y premios para los tres primeros puestos.",
        category: "Tech",
        date: daysFromNow(40, 12),
        location: "Córdoba Capital",
        capacity: 150,
        price: 0,
        image: photo("1504384308090-c894fdcc538d")
    },
    {
        title: "Meetup de JavaScript",
        description: "Charlas cortas sobre lo nuevo del ecosistema: frameworks, runtimes y buenas prácticas. Después, pizza y networking.",
        category: "Tech",
        date: daysFromNow(12, 22),
        location: "Belgrano, CABA",
        capacity: 120,
        price: 0,
        image: photo("1488590528505-98d2b5aba04b")
    },
    {
        title: "Inteligencia Artificial aplicada a negocios",
        description: "Una jornada práctica para entender qué puede y qué no puede hacer la IA en una empresa, con casos reales y talleres guiados.",
        category: "Tech",
        date: daysFromNow(30, 14),
        location: "Microcentro, CABA",
        capacity: 300,
        price: 25000,
        image: photo("1677442136019-21780ecad995")
    },
    {
        title: "Data Day: análisis y visualización",
        description: "Charlas y workshops sobre análisis de datos, dashboards y storytelling con números. Traé tu notebook.",
        category: "Tech",
        date: daysFromNow(55, 13),
        location: "Mendoza Capital",
        capacity: 200,
        price: 18000,
        image: photo("1551288049-bebda4e38f71")
    },
    {
        title: "Noche de Startups: pitch abierto",
        description: "Diez emprendimientos presentan su proyecto en cinco minutos frente a inversores y público. Al final, votación y brindis.",
        category: "Tech",
        date: daysFromNow(17, 21),
        location: "Palermo Soho, CABA",
        capacity: 100,
        price: 5000,
        image: photo("1556761175-5973dc0f32e7")
    },
    {
        title: "Jornada de Bienvenida Universitaria",
        description: "Presentación de carreras, recorrido por el campus y charla con estudiantes avanzados. Abierto a ingresantes y familias.",
        category: "Institucional",
        date: daysFromNow(15, 13),
        location: "La Plata, Buenos Aires",
        capacity: 800,
        price: 0,
        image: photo("1505373877841-8d25f7d46678")
    },
    {
        title: "Foro de Innovación Pública",
        description: "Funcionarios, investigadores y organizaciones civiles debaten cómo mejorar los servicios públicos con tecnología y participación ciudadana.",
        category: "Institucional",
        date: daysFromNow(26, 12),
        location: "Recoleta, CABA",
        capacity: 350,
        price: 0,
        image: photo("1531058020387-3be344556be6")
    },
    {
        title: "Encuentro Nacional de Emprendedores",
        description: "Paneles, rondas de negocios y una feria de emprendimientos de todo el país. Ideal para conocer proveedores y socios.",
        category: "Institucional",
        date: daysFromNow(62, 11),
        location: "Tucumán Capital",
        capacity: 1200,
        price: 10000,
        image: photo("1523580494863-6f3031224c94")
    },
    {
        title: "Charla abierta: finanzas personales",
        description: "Cómo armar un presupuesto, ahorrar con inflación y empezar a invertir sin volverte loco. Charla gratuita con preguntas al final.",
        category: "Institucional",
        date: daysFromNow(9, 22),
        location: "Caballito, CABA",
        capacity: 90,
        price: 0,
        image: photo("1524178232363-1fb2b075b655")
    },
    {
        title: "Maratón de la Ciudad 21K",
        description: "Media maratón con recorrido por los puntos más lindos de la ciudad. Incluye remera, chip de tiempo y medalla finisher.\n\nTambién hay circuito de 10K.",
        category: "Deportes",
        date: daysFromNow(45, 10),
        location: "Palermo, CABA",
        capacity: 3000,
        price: 22000,
        image: photo("1452626038306-9aae5e071dd3")
    },
    {
        title: "Torneo de Fútbol 5 Nocturno",
        description: "Torneo por equipos de 5 jugadores con fase de grupos y eliminación directa. Inscripción por equipo, premio para el campeón.",
        category: "Deportes",
        date: daysFromNow(13, 23),
        location: "Vicente López, Buenos Aires",
        capacity: 160,
        price: 4000,
        image: photo("1431324155629-1a6deb1dec8d")
    },
    {
        title: "Clínica de Básquet para Jóvenes",
        description: "Una tarde de entrenamiento con ex jugadores de la Liga: fundamentos, tiro y juego en equipo. Para chicos y chicas de 12 a 17 años.",
        category: "Deportes",
        date: daysFromNow(19, 17),
        location: "Bahía Blanca, Buenos Aires",
        capacity: 60,
        price: 3000,
        image: photo("1546519638-68e109498ffc")
    },
    {
        title: "Feria de Sabores Criollos",
        description: "Asado, empanadas de todas las provincias, vinos y cervezas artesanales. Música en vivo y espacio para chicos.",
        category: "Gastronomía",
        date: daysFromNow(20, 15),
        location: "Mataderos, CABA",
        capacity: 2000,
        price: 0,
        image: photo("1555939594-58d7cb561ad1")
    },
    {
        title: "Cata de Vinos de Altura",
        description: "Un sommelier guía la degustación de seis etiquetas de bodegas del norte argentino, con maridaje de quesos y fiambres.",
        category: "Gastronomía",
        date: daysFromNow(16, 22),
        location: "Chacarita, CABA",
        capacity: 30,
        price: 30000,
        image: photo("1510812431401-41d2bd2722f3")
    },
    {
        title: "Cena de Pasos con Chef Invitado",
        description: "Menú de siete pasos con productos de estación. Cupos muy limitados. Avisá restricciones alimentarias al inscribirte.",
        category: "Gastronomía",
        date: daysFromNow(24, 22),
        location: "Recoleta, CABA",
        capacity: 24,
        price: 65000,
        image: photo("1414235077428-338989a2e8c0")
    },
    {
        title: "Taller de Pizza a la Piedra",
        description: "Aprendé a hacer masa madre, estirar y hornear en horno de barro. Te llevás la receta y lo que cocines.",
        category: "Gastronomía",
        date: daysFromNow(11, 18),
        location: "Tigre, Buenos Aires",
        capacity: 20,
        price: 18000,
        image: photo("1565299624946-b28f40a0ae38")
    },
    {
        title: "Taller de Pintura Abstracta",
        description: "Una tarde para soltar la mano con acrílicos y grandes formatos. No hace falta experiencia; todos los materiales están incluidos.",
        category: "Arte",
        date: daysFromNow(7, 17),
        location: "Colegiales, CABA",
        capacity: 25,
        price: 14000,
        image: photo("1513364776144-60967b0f800f")
    },
    {
        title: "Muestra Colectiva: Color y Materia",
        description: "Quince artistas emergentes exponen pintura y técnica mixta. Inauguración con charla de los artistas.",
        category: "Arte",
        date: daysFromNow(14, 19),
        location: "La Boca, CABA",
        capacity: 300,
        price: 0,
        image: photo("1541961017774-22349e4a1262")
    },
    {
        title: "Obra de Teatro: Sombras del Puerto",
        description: "Un drama en tres actos sobre una familia de inmigrantes en el puerto de Buenos Aires a principios del siglo XX.",
        category: "Arte",
        date: daysFromNow(18, 21),
        location: "Avenida Corrientes, CABA",
        capacity: 250,
        price: 20000,
        image: photo("1503095396549-807759245b35")
    },
    {
        title: "Danza Contemporánea al Aire Libre",
        description: "Una compañía independiente presenta su nueva obra en una plaza, al atardecer. Traé reposera.",
        category: "Arte",
        date: daysFromNow(27, 19),
        location: "Parque Centenario, CABA",
        capacity: 400,
        price: 0,
        image: photo("1547153760-18fc86324498")
    },
    {
        title: "Yoga al Amanecer en la Playa",
        description: "Clase de yoga para todos los niveles mirando el mar, seguida de un desayuno saludable.",
        category: "Bienestar",
        date: daysFromNow(36, 9),
        location: "Mar del Plata, Buenos Aires",
        capacity: 50,
        price: 7000,
        image: photo("1544367567-0f2fcb009e0b")
    },
    {
        title: "Entrenamiento Funcional en el Parque",
        description: "Circuito de entrenamiento funcional al aire libre con profes certificados. Traé agua y una colchoneta.",
        category: "Bienestar",
        date: daysFromNow(5, 11),
        location: "Parque Tres de Febrero, CABA",
        capacity: 40,
        price: 0,
        image: photo("1571019613454-1cb2f99b2d8b")
    }
].map((event) => ({ ...event, status: "published" }))
