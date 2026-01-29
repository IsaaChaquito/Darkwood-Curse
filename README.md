# EVIDENCIA - Juego de Misterio e Investigación

Una aplicación web completa para un juego de mesa de misterio/investigación donde los jugadores asumen el rol de detectives para resolver un caso antes que sus oponentes.

## 📋 Descripción

EVIDENCIA es un juego de deducción y estrategia donde los jugadores exploran ubicaciones, recolectan pistas, interrogan testigos y trabajan para resolver un misterio. El juego incluye:

- **3-8 Jugadores**: Soporta partidas de 3 a 8 jugadores
- **2 Modos de Juego**: Competitivo (primer detective en resolver gana) y Cooperativo (todos vs el misterio)
- **8 Personajes Únicos**: Cada uno con habilidades especiales
- **Sistema de Pistas**: 68 cartas de evidencia distribuidas en ubicaciones
- **3 Soluciones Posibles**: Cada partida es única con una solución aleatoria

## 🚀 Instalación

### Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn

### Pasos

```bash
# Clonar el repositorio (o extraer archivos)
cd evidencia

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

La aplicación estará disponible en `http://localhost:5173`

## 🎮 Cómo Jugar

### Configuración Inicial

1. **Selecciona un Escenario**: Actualmente disponible "La Mansión Victoriana"
2. **Elige Modo de Juego**:
   - **Competitivo**: El primer detective en resolver correctamente gana
   - **Cooperativo**: Todos trabajan juntos para resolver antes del tiempo límite
3. **Configura Jugadores**: 3-8 jugadores
4. **Habilidades de Personajes** (opcional):
   - **Detective Veterano**: Empieza con 1 pista adicional
   - **Forense**: Al investigar escena del crimen, saca 2 cartas y elige 1
   - **Periodista**: Una vez por partida fuerza a otro jugador a revelar 1 pista
   - **Atleta**: 4 puntos de acción en vez de 3
   - **Conserje**: Conoce 1 pasadizo secreto
   - **Ladrón Reformado**: Puede abrir 1 puerta cerrada sin llave (una vez)
   - **Psicólogo**: Puede detectar si testimonio es mentira (una vez)
   - **Técnico**: Acertijos de combinación cuestan 1 acción menos

### Sistema de Turnos

Cada jugador tiene **3 puntos de acción** por turno (4 si es Atleta):

**Acciones Disponibles:**
- **Moverse** (1 acción): A ubicación adyacente conectada
- **Investigar** (2 acciones): Robar 1 carta del mazo de esa ubicación
- **Interrogar** (1 acción): Pedir testimonio a jugador en misma ubicación
- **Analizar** (1 acción): Compartir/comparar pistas
- **Usar llave** (1 acción): Abrir puerta cerrada
- **Forzar puerta** (3 acciones): Abrir sin llave (notifica a todos)
- **Resolver combinación** (2 acciones): Intentar código
- **Usar habilidad especial**: Costo varía
- **Hacer acusación final**: Todas las acciones + elimina si falla

### Cuaderno de Detective

Cada jugador tiene acceso a un cuaderno donde puede:
- Ver pistas recolectadas
- Tomar notas libres
- Marcar pistas importantes
- Crear teorías sobre el caso
- Conectar evidencias relacionadas

### Acusación Final

Para resolver el caso debes:
1. Tener mínimo 4 pistas documentadas
2. Gastar TODAS tus acciones del turno
3. Declarar: **Culpable + Método + Móvil**

**Importante**: Solo tienes 1 intento. Si fallas, quedas eliminado del juego.

### Reloj de Complicaciones

El reloj avanza +1 cada ronda completa. Al llegar a ciertos números, ocurren "Complicaciones" que añaden dificultad:
- Turno 3: Tormenta empeora (-1 acción próximo turno)
- Turno 5: Evidencia manipulada (descartar 1 carta al azar)
- Turno 7: Testigo cambia testimonio
- Turno 10: Tiempo agotado (cooperativo = derrota)

## 🏰 Escenario: La Mansión Victoriana

### Historia

Lord Blackwood ha sido encontrado muerto en su mansión durante una tormenta. Los investigadores deben descubrir quién lo mató, cómo y por qué.

### Ubicaciones (14)

**Planta Baja:**
- Vestíbulo (inicio)
- Comedor
- Cocina
- Estudio (cerrado - requiere Llave del Lord)
- Salón
- Biblioteca
- Despensa (cerrada - requiere Llave de la Cocina)
- Invernadero (cerrado - combinación 1847BC)

**Planta Alta:**
- Pasillo Alto
- Habitación del Lord
- Habitación de Lady Catherine
- Habitación Huésped 1
- Habitación Huésped 2
- Balcón

### Pistas (68 cartas)

Distribuidas en las ubicaciones. Algunas son evidencia clave para resolver el caso:
- Frasco de Arsénico (Habitación de Lady Catherine)
- Carta de Amor firmada "M"
- Contabilidad con fraude
- Planta Digital faltante
- Copa de vino envenenada
- Y muchas más...

### Soluciones Posibles (3)

1. **Lady Catherine**: Envenenó al Lord con arsénico por herencia + affaire con mayordomo
2. **El Mayordomo**: Ejecutó el envenenamiento como cómplice de Lady Catherine
3. **Socio de Negocios**: Usó veneno de planta para ocultar fraude contable descubierto

La solución se elige aleatoriamente al inicio de cada partida.

## 🏗️ Arquitectura Técnica

### Stack Tecnológico

- **React 18**: UI framework
- **TypeScript**: Type safety
- **Vite**: Build tool y bundler
- **TailwindCSS**: Estilos
- **Zustand**: Gestión de estado global
- **React Router**: Navegación
- **Lucide React**: Sistema de iconos

### Estructura del Proyecto

```
src/
├── components/
│   ├── game/          # Componentes del juego (Board, Cards, etc.)
│   ├── setup/         # Componentes de configuración
│   ├── ui/            # Componentes UI reutilizables
│   └── layout/        # Componentes de layout
├── features/
│   ├── game/          # Lógica del juego
│   │   ├── hooks/     # Custom hooks
│   │   ├── services/  # Servicios (GameEngine, ClueDistributor)
│   │   └── types/     # TypeScript types
│   ├── scenarios/     # Configuración de escenarios
│   │   └── VictorianMansion/
│   └── characters/    # Personajes y habilidades
├── store/             # Zustand stores
├── utils/             # Utilidades
├── pages/             # Páginas principales
└── App.tsx
```

### Principios de Diseño

**Clean Code & SOLID:**
- **Single Responsibility**: Cada componente/servicio tiene una responsabilidad
- **Open/Closed**: Fácil añadir nuevos escenarios sin modificar el core
- **Liskov Substitution**: Interfaces consistentes
- **Interface Segregation**: Interfaces específicas
- **Dependency Inversion**: Abstracciones sobre implementaciones

**Best Practices:**
- TypeScript strict mode
- Componentes funcionales con hooks
- Custom hooks para lógica compleja
- Memoization donde apropiado
- Error boundaries (preparado)
- Código comentado con JSDoc

## 💾 Persistencia

La aplicación guarda automáticamente:
- Partida en progreso (auto-save cada turno)
- Historial de partidas completadas
- Estadísticas por jugador

Los datos se almacenan en **LocalStorage** del navegador. La arquitectura está preparada para migrar a backend en el futuro.

## 🎯 Roadmap Futuro

### Phase 2 (Mejoras)
- [ ] Implementación completa del tablero interactivo
- [ ] Sistema completo de investigación y pistas
- [ ] Animaciones y transiciones
- [ ] Tutorial/onboarding interactivo
- [ ] Modo oscuro/claro

### Phase 3 (Expansión)
- [ ] Nuevos escenarios (Ciudad Noir, Orient Express, etc.)
- [ ] Más personajes con habilidades únicas
- [ ] Sistema de ranking online
- [ ] Autenticación de usuarios
- [ ] Multiplayer online en tiempo real

## 🧪 Testing

```bash
# Ejecutar tests (cuando se implementen)
npm run test

# Coverage
npm run test:coverage
```

## 📝 Licencia

Este proyecto es de código abierto para propósitos educativos.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una branch para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 👨‍💻 Autor

Desarrollado siguiendo especificaciones detalladas de diseño y arquitectura.

## 🙏 Agradecimientos

- Lucide React por el sistema de iconos
- Comunidad de React y TypeScript
- Inspirado en clásicos juegos de mesa de misterio

---

**Versión**: 1.0.0
**Estado**: MVP Funcional ✅

¡Disfruta resolviendo misterios! 🔍
