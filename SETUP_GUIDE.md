# Guía de Inicio Rápido - EVIDENCIA

## 🚀 Cómo Empezar

### 1. El servidor ya está corriendo en:
```
http://localhost:5173/
```

### 2. Flujo de la Aplicación

1. **Pantalla de Inicio** (`/`)
   - Nueva Partida → Te lleva al setup
   - Continuar Partida → Reanuda juego guardado (si existe)
   - Reglas y Estadísticas (placeholder)

2. **Configuración** (`/setup`)
   - Selecciona el escenario: "La Mansión Victoriana"
   - Elige modo: Competitivo o Cooperativo
   - Número de jugadores: 3-8
   - Toggle de personajes con habilidades
   - Asigna nombres a jugadores
   - Selecciona personajes (si está habilitado)
   - Click en "Comenzar Partida"

3. **Tablero de Juego** (`/game`)
   - Vista básica del juego en progreso
   - Panel izquierdo: Lista de jugadores
   - Centro: Área del tablero (por implementar completamente)
   - Panel derecho: Cuaderno (por implementar)
   - Abajo: Log de eventos

4. **Fin del Juego** (`/end`)
   - Pantalla de victoria/derrota
   - Estadísticas de la partida
   - Opciones: Nueva partida o Menú principal

## 🎯 Características Implementadas

### ✅ Completamente Funcional
- [x] Sistema de navegación
- [x] Configuración completa de partida
- [x] Selección de escenarios
- [x] Modo competitivo/cooperativo
- [x] 3-8 jugadores configurables
- [x] 8 personajes con habilidades únicas
- [x] Creación de jugadores con colores
- [x] Persistencia en LocalStorage
- [x] Tipos TypeScript completos
- [x] 68 pistas distribuidas en 14 ubicaciones
- [x] 3 soluciones aleatorias

### 🚧 Estructura Preparada (Por Implementar UI)
- [ ] Mapa interactivo del tablero
- [ ] Sistema de movimiento visual
- [ ] Investigación de ubicaciones
- [ ] Cuaderno de detective interactivo
- [ ] Sistema de acusación con modal
- [ ] Activación de habilidades de personajes
- [ ] Reloj de complicaciones visual
- [ ] Animaciones y transiciones

## 🎮 Probando la Aplicación

### Escenario 1: Partida Competitiva Básica
```
1. Click en "Nueva Partida"
2. Mantén "La Mansión Victoriana" seleccionada
3. Selecciona "Competitivo"
4. Elige 4 jugadores
5. Mantén "Usar Personajes" activado
6. Personaliza nombres si quieres
7. Selecciona un personaje para cada jugador
8. Click en "Comenzar Partida"
9. Verás el tablero básico con los jugadores creados
```

### Escenario 2: Partida Cooperativa Sin Personajes
```
1. Click en "Nueva Partida"
2. Selecciona "Cooperativo"
3. Elige 3 jugadores
4. Desactiva "Usar Personajes"
5. Click en "Comenzar Partida"
```

## 🔧 Comandos Útiles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build
npm run preview

# Linting
npm run lint
```

## 📦 Estructura de Datos

### LocalStorage Keys
- `evidencia-game-storage`: Partida actual guardada
- `evidencia_saved_games`: Historial de partidas

### Formato de Jugador
```typescript
{
  id: "player_1",
  name: "Detective Smith",
  character: { /* Character object */ },
  currentLocation: "vestibulo",
  actions: 3,
  maxActions: 3,
  clues: [],
  notebook: [],
  keys: [],
  color: "#3b82f6",
  // ...más propiedades
}
```

## 🎨 Colores de Jugadores

Los jugadores reciben automáticamente estos colores:
1. Azul (#3b82f6)
2. Rojo (#ef4444)
3. Verde (#10b981)
4. Ámbar (#f59e0b)
5. Violeta (#8b5cf6)
6. Rosa (#ec4899)
7. Teal (#14b8a6)
8. Naranja (#f97316)

## 🐛 Solución de Problemas

### Error: "Cannot read properties of undefined"
**Solucionado** ✅ - La inicialización del juego ahora crea correctamente todos los jugadores.

### El juego no se guarda
- Verifica que LocalStorage esté habilitado en tu navegador
- Abre DevTools → Application → Local Storage → localhost:5173

### La página no carga
- Verifica que el puerto 5173 esté libre
- Revisa la consola del navegador (F12)
- Reinicia el servidor de desarrollo

## 📚 Próximos Pasos de Desarrollo

### Prioridad Alta
1. Implementar mapa visual del tablero con las 14 ubicaciones
2. Sistema de movimiento entre ubicaciones
3. Modal de investigación para recolectar pistas
4. Cuaderno interactivo con notas

### Prioridad Media
5. Sistema de acusación con validación
6. Activación de habilidades especiales
7. Sistema de llaves y puertas cerradas
8. Reloj de complicaciones

### Prioridad Baja
9. Animaciones y transiciones suaves
10. Tutorial/onboarding
11. Modo oscuro/claro
12. Más escenarios

## 💡 Tips de Desarrollo

### Añadir una nueva ubicación
1. Edita `src/features/scenarios/VictorianMansion/locations.ts`
2. Añade el objeto Location con todas las propiedades
3. Actualiza las conexiones de ubicaciones existentes

### Añadir nuevas pistas
1. Edita `src/features/scenarios/VictorianMansion/clues.ts`
2. Crea el objeto ClueCard
3. Marca `isKeyEvidence: true` si es crítica

### Crear un nuevo personaje
1. Edita `src/features/characters/characters.config.ts`
2. Define el Character con su ability
3. Implementa la lógica en `abilities.ts` si es activa

### Añadir un nuevo escenario
1. Crea carpeta en `src/features/scenarios/NuevoEscenario/`
2. Crea: locations.ts, clues.ts, solutions.ts, config.ts
3. Registra en `scenarios.registry.ts`

## 🎓 Recursos

- **React**: https://react.dev/
- **TypeScript**: https://www.typescriptlang.org/
- **Zustand**: https://zustand-demo.pmnd.rs/
- **TailwindCSS**: https://tailwindcss.com/
- **Lucide Icons**: https://lucide.dev/

---

¡Diviértete desarrollando y jugando EVIDENCIA! 🔍
