# TaskManagerApp — Angular 17 (Modular / NgModule)

Taller: Gestor de Tareas con Prioridad  
Arquitectura: **Modular** usando `NgModule` (sin Standalone Components)

---

## 🚀 Instalación y arranque

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar servidor de desarrollo
ng serve

# 3. Abrir en el navegador
# http://localhost:4200
```

---

## 🗂️ Estructura del proyecto

```
src/
└── app/
    ├── models/
    │   └── task.interface.ts          ← Interfaz Task
    ├── components/
    │   ├── task-form/
    │   │   ├── task-form.component.ts   ← Hijo: formulario con EventEmitter
    │   │   ├── task-form.component.html
    │   │   └── task-form.component.css
    │   └── task-list/
    │       ├── task-list.component.ts   ← Hijo: lista con @Input / @Output
    │       ├── task-list.component.html
    │       └── task-list.component.css
    ├── app.component.ts               ← Padre: estado central
    ├── app.component.html
    ├── app.component.css
    └── app.module.ts                  ← NgModule principal
```

---

## ✅ Funcionalidades implementadas

| Requisito                        | Estado |
|----------------------------------|--------|
| Crear tarea (título, desc, prioridad) | ✅ |
| `[(ngModel)]` en formulario      | ✅ |
| `@Output() taskCreated`          | ✅ |
| `@Input() tasks` en TaskList     | ✅ |
| `@Output()` eliminar y completar | ✅ |
| Estado centralizado en AppComponent | ✅ |
| Sin servicios / Sin Reactive Forms | ✅ |
| Colores por prioridad            | ✅ |
| Filtro: Todas / Pendientes / Completadas | ✅ |
| Contador dinámico (total / completadas / pendientes) | ✅ |
| Ordenar por Prioridad            | ✅ |
| Ordenar por Estado (completadas primero) | ✅ |

---

## 🎨 Diseño

- Tema oscuro con tokens CSS en `styles.css`
- Tipografía: **Syne** (títulos) + **DM Sans** (cuerpo)
- Colores de prioridad:
  - 🔴 Alta — rojo `#ff6b6b`
  - 🟠 Media — naranja `#ffa94d`
  - 🟢 Baja — verde `#69db7c`
