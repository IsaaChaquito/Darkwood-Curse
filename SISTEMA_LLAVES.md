# 🔑 Sistema de Llaves - Guía Completa

## ✅ PROBLEMA RESUELTO

El sistema de llaves ahora funciona correctamente. Las llaves se manejan de **dos formas diferentes**:

---

## 📋 Tipos de Llaves

### 1. **Llaves Visibles** (Tokens en el Tablero)
Son fichas visibles que están colocadas en ubicaciones específicas del mapa.

**Características:**
- ✅ Se ven en la tarjeta de la ubicación
- ✅ Aparecen con ícono amarillo 🔑
- ✅ Requieren 1 acción para recoger
- ✅ Una vez recogidas, se añaden al inventario del jugador

**Llaves Visibles Disponibles:**
- **Llave del Lord** - En el Vestíbulo (abre el Estudio)
- **Llave de la Cocina** - En la Cocina (abre la Despensa)

---

### 2. **Llaves en Pistas** (Cartas de Investigación)
Son llaves encontradas al investigar ubicaciones.

**Características:**
- ✅ Se encuentran al investigar (costo: 2 acciones)
- ✅ Se añaden AUTOMÁTICAMENTE al inventario
- ✅ Aparecen como ClueCards con type='key'

**Llaves en Pistas:**
- **Llave del Balcón** - En el mazo del Estudio
- **Ganzúa** - En el mazo de la Biblioteca

---

## 🎮 Cómo Usar el Sistema

### Paso 1: Encontrar la Llave

#### Opción A: Recoger Llave Visible
1. Muévete a la ubicación donde está la llave
2. Verás un botón amarillo: "🔑 Recoger Llave del Lord"
3. Click en el botón (consume 1 acción)
4. La llave se añade a tu inventario automáticamente

#### Opción B: Investigar para Encontrar Llave
1. Muévete a una ubicación
2. Click "Investigar" (consume 2 acciones)
3. Si encuentras una llave, se añade automáticamente a tu inventario
4. También se añade a tus pistas en el cuaderno

---

### Paso 2: Ver tus Llaves

**Panel de Llaves (Nuevo):**
En el menú de acciones, verás una sección que muestra:
```
┌─────────────────────────┐
│ Tus Llaves              │
│ ┌─────┐ ┌──────┐       │
│ │ 🔑  │ │ 🔑   │       │
│ │Lord │ │Cocina│       │
│ └─────┘ └──────┘       │
└─────────────────────────┘
```

---

### Paso 3: Abrir Puerta Cerrada

#### Automático:
- Si tienes la llave correcta, el botón "Usar Llave" estará **HABILITADO**
- Si NO tienes la llave, el botón mostrará: "Necesitas: llave_lord"

#### Manual:
1. Muévete a la ubicación cerrada
2. Click "Usar Llave" (consume 1 acción)
3. La puerta se abre permanentemente
4. Ahora puedes investigar esa ubicación

---

## 📍 Mapa de Llaves y Puertas

### Estudio (Cerrado)
- **Requiere**: Llave del Lord
- **Ubicación de llave**: Vestíbulo (visible)
- **Cómo obtener**:
  1. Ve al Vestíbulo
  2. Click "Recoger Llave del Lord" (1 acción)
  3. Regresa al Estudio
  4. Click "Usar Llave" (1 acción)
  5. **Total: 2 acciones + movimiento**

### Despensa (Cerrada)
- **Requiere**: Llave de la Cocina
- **Ubicación de llave**: Cocina (visible)
- **Cómo obtener**:
  1. Ve a la Cocina
  2. Click "Recoger Llave de la Cocina" (1 acción)
  3. Ve a la Despensa
  4. Click "Usar Llave" (1 acción)
  5. **Total: 2 acciones + movimiento**

### Invernadero (Cerrado)
- **Requiere**: Combinación (NO llave)
- **Código**: 1847BC
- **Cómo abrir**:
  1. Ve al Invernadero
  2. Click "Resolver Combinación" (2 acciones, 1 si eres Técnico)
  3. Ingresa: **1847BC**
  4. La puerta se abre

---

## 🎯 Estrategia Recomendada

### Turno 1-2: Conseguir Llaves Principales
```
Prioridad 1: Llave del Lord (Vestíbulo → Estudio)
- Contiene evidencia clave
- 8 cartas de pistas importantes

Prioridad 2: Llave de la Cocina (Cocina → Despensa)
- 4 cartas de pistas
- Posible evidencia de veneno
```

### Turno 3-4: Abrir Ubicaciones
```
1. Abrir Estudio (Llave del Lord)
2. Investigar Estudio (2 acciones)
3. Abrir Despensa (Llave de la Cocina)
```

### Turno 5+: Invernadero
```
Solo si tienes la combinación:
- Buscar en las pistas la combinación
- Resolver: 1847BC
- Investigar el Invernadero
```

---

## 🔍 Indicadores Visuales

### En el Tablero
- **Llave Amarilla 🔑**: Llave visible disponible
- **Candado Rojo 🔒**: Ubicación cerrada con llave
- **Hashtag Amarillo #**: Ubicación cerrada con combinación

### En el Panel de Acciones
- **Botón Verde**: Tienes la llave correcta ✅
- **Botón Gris**: NO tienes la llave ❌
- **Botón Amarillo**: Recoger llave visible 🔑

### En tu Inventario
- **Badges Azules**: Tus llaves actuales
- Aparecen como: "🔑 lord", "🔑 cocina", etc.

---

## ✨ Nuevas Características

### 1. Auto-añadir Llaves
✅ Las llaves tipo ClueCard se añaden automáticamente a `player.keys[]`

### 2. Visualización de Llaves
✅ Panel dedicado mostrando todas tus llaves
✅ Llaves visibles en las tarjetas de ubicación
✅ Indicador de qué llave necesitas

### 3. Validación Mejorada
✅ El botón "Usar Llave" solo se habilita si tienes la llave correcta
✅ Mensajes claros: "Necesitas: llave_lord"
✅ Feedback instantáneo al recoger llaves

### 4. Sistema Dual
✅ **Llaves Visibles**: Recoger del tablero (1 acción)
✅ **Llaves en Pistas**: Encontrar al investigar (2 acciones)

---

## 🐛 Solución de Problemas

### "No puedo abrir el Estudio"
✅ **Solución**:
1. Ve al Vestíbulo
2. Busca el botón amarillo "Recoger Llave del Lord"
3. Click en el botón
4. Regresa al Estudio
5. Click "Usar Llave"

### "El botón dice 'Necesitas: llave_lord'"
✅ **Solución**: No tienes la llave. Ve a recogerla primero.

### "No veo llaves en la ubicación"
✅ **Solución**: Solo Vestíbulo y Cocina tienen llaves visibles. Las demás están en mazos de investigación.

### "Investigué pero no obtuve la llave"
✅ **Explicación**: Las llaves en pistas son aleatorias. Puede que saques otra carta. Sigue investigando.

---

## 📊 Resumen del Sistema

| Aspecto | Antes ❌ | Ahora ✅ |
|---------|---------|----------|
| **Llaves en pistas** | No se añadían a inventario | Se añaden automáticamente |
| **Llaves visibles** | No existían | Sistema de recoger implementado |
| **Visualización** | No visible | Panel dedicado + badges |
| **Validación** | Confusa | Clara (botón habilitado/deshabilitado) |
| **Feedback** | Ninguno | Toasts + mensajes descriptivos |
| **Indicadores** | Básicos | Íconos, colores, estados |

---

## ✅ Estado Actual

**Sistema 100% Funcional:**
- ✅ Llaves visibles se pueden recoger
- ✅ Llaves en pistas se añaden automáticamente
- ✅ Inventario visible en todo momento
- ✅ Puertas se abren correctamente
- ✅ Validaciones completas
- ✅ Feedback claro
- ✅ Compile sin errores

---

## 🎮 Prueba Rápida

```
1. Inicia nueva partida
2. En tu primer turno:
   - Ve al Vestíbulo (si no estás ahí)
   - Click "Recoger Llave del Lord"
   - Verás badge azul: 🔑 lord
3. Muévete al Estudio
   - El botón "Usar Llave" estará VERDE/HABILITADO
   - Click "Usar Llave"
   - ¡El Estudio se abre!
4. Click "Investigar"
   - Encuentra pistas del Estudio
   - Si encuentras una llave, se añade automáticamente

✅ ¡FUNCIONA!
```

---

**Versión**: 2.1.0 - Sistema de Llaves Mejorado
**Estado**: ✅ Completamente Funcional
