# Configurador de presupuesto de un PC

Configurador para montar un PC pieza a pieza, con precio con IVA, avisos de compatibilidad y hasta tres configuraciones guardadas.

Ejercicio TW-R2 de Diseño de Interfaces Web · Tailwind y React · Dani Satorre

## Instalación y ejecución

Hace falta Node.js en versión LTS.

```bash
npm install
npm run dev
```

Después, abre http://localhost:5173.

## Estructura de componentes

```
src/
├── main.jsx                       Monta la aplicación
├── App.jsx                        Dueño del estado y de los cálculos
├── components/
│   ├── FiltroGama.jsx             Filtro por gama de precio
│   ├── SeccionCategoria.jsx       Una categoría con sus piezas
│   ├── TarjetaPieza.jsx           Pieza seleccionable
│   ├── Resumen.jsx                Piezas elegidas y total
│   ├── AvisosCompatibilidad.jsx   Alertas verdes y rojas
│   ├── Configuraciones.jsx        Guardar, cargar y borrar
│   └── Comparador.jsx             Tabla con dos configuraciones
├── data/componentes.json          Categorías y piezas
└── utils/
    ├── almacen.js                 Lee y guarda en localStorage
    ├── compatibilidad.js          Socket, RAM y potencia
    ├── precio.js                  Formato en euros
    └── presupuesto.js             Piezas elegidas y total con IVA
```

`App` guarda solo los ids elegidos. Las piezas, el precio y los avisos se calculan a partir de ellos.

## Decisiones

- **`useMemo` en cadena:** la selección da las piezas, y las piezas dan el precio y los avisos.
- **Potencia de la fuente:** (75 W de base + consumo del procesador + consumo de la gráfica) × 1,2. Es una estimación.
- **Aviso de RAM:** no lo pide el enunciado, pero una placa DDR4 no admite memoria DDR5.
- **`sticky` solo desde `lg`:** en móvil el resumen queda debajo de las piezas.
- Los precios del JSON están sin IVA y son orientativos.

## Uso de IA y código externo

Los datos de ejemplo y parte del README se han generado con IA.

La IA tambien me ha ayudado a hacer parte del código de algunos componentes como por ejemplo en el componente `Comparador` en el cual me ha ayudado a generar la tabla y mostrar los datos de las piezas seleccionadas en cada configuración.

Documentación oficial de las herramientas:

- Tailwind CSS: https://tailwindcss.com/docs
- React: https://react.dev
