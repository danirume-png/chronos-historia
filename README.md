# CHRONOS — Historia de la Humanidad (1.4)

Enciclopedia de historia universal en español: 12 módulos, 85 capítulos, 316 hitos y 22 monografías y cuestionarios opcionales. HTML/CSS/JavaScript sin dependencias.

## Uso
Sirve el directorio dist/ mediante HTTPS para instalar como PWA. Para desarrollo local: python3 -m http.server 8000 --directory dist; visita http://localhost:8000. En Android abre el sitio en Chrome, usa Instalar aplicación o Añadir a pantalla de inicio. Tras la primera carga completa y activación del service worker, las lecciones funcionan sin red. Los enlaces a fuentes externas requieren conexión. El audio depende de las voces del navegador/dispositivo.

## GitHub Pages
Para publicar en un repositorio independiente, copia todo el contenido de dist/ a la raíz del repositorio (o a docs/ y configura Pages para esa carpeta). En Settings > Pages, selecciona Deploy from a branch, main y la carpeta correspondiente. Las rutas relativas soportan repositorios de proyecto. No se necesitan credenciales ni datos del usuario en el código.

La aplicación guarda lecturas, marcadores y mejores resultados exclusivamente en localStorage. No tiene servidor de datos personales, analítica ni cuentas propias. La eliminación de datos del navegador borra el progreso. La bibliografía del curso contiene enlaces de consulta generales. Los textos son síntesis didácticas originales, la ilustración de portada es una composición generada y no un documento histórico.
