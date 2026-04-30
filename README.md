# Cristobal Home - React App

App frontend en React para catalogo y compra de productos decorativos.

## Scripts

- `npm start`: levanta la app en desarrollo.
- `npm run build`: genera build de produccion en `build/`.
- `npm test`: ejecuta tests.

## Estructura principal

- `src/components/routes`: pantallas y rutas (`home`, `aboutUs`, `contact`, `help`, `detailProdPage`, `error`).
- `src/components/layout`: estructura global (`header`, `main`, `footer`, `burgerList`).
- `src/components/common`: componentes compartidos de UI (`button`, `card`, `loader`, `toastify`).
- `src/components/shop`: dominio tienda/productos (`shop`, `products`, `productFilter`, `dropdownProducts`, `ItemDetails`).
- `src/components/cart`: flujo de carrito (`Cart`, `CartItem`).
- `src/components/checkout`: confirmacion de pedido (`FormConfirmShopping`).
- `src/components/home`: secciones propias de home (`HomeCardDisplayer`, `CardCategories`, `ImagesCardCategories`, `SlideCards`).
- `src/components/ui`: piezas de UI transversales (`Modal`).
- `src/store`: estado global con Redux Toolkit (slices y configuracion de store).
- `src/util`: datos estaticos y assets auxiliares.

## Configuracion de EmailJS

El formulario de checkout usa variables de entorno:

- `REACT_APP_EMAILJS_PUBLIC_KEY`
- `REACT_APP_EMAILJS_SERVICE_ID`
- `REACT_APP_EMAILJS_TEMPLATE_ID`

Usa `.env.example` como referencia para crear tu `.env` local.
