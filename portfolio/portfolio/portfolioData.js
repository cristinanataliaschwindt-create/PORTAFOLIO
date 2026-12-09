/* ==========================================================================
   portfolioData.js — CONTENIDO EDITABLE DEL PORTFOLIO
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitás tocar para agregar, cambiar o
   borrar proyectos. El diseño y las animaciones se adaptan solos.

   · Las rutas de imágenes son relativas a index.html
     (ej.: "assets/design/acuarela-01.jpg").
   · Si una sección queda vacía ( [] ), el sitio muestra un estado
     "en preparación" integrado al escenario. No hace falta nada más.
   · Los campos opcionales se pueden omitir o dejar vacíos.
   · Cuidá las comas entre proyectos y las comillas en los textos.
   ========================================================================== */

window.PORTFOLIO_DATA = {

  /* ------------------------------------------------------------------------
     1) TECNOLOGÍA E IA  →  imágenes en assets/technology/
     Cada proyecto aparece como una "diapositiva" dentro de la computadora.
     ------------------------------------------------------------------------
     {
       title: "Nombre del proyecto",                       // obligatorio
       description: "Qué es, qué problema resuelve, tu rol.",
       image: "assets/technology/nombre-captura.webp",     // imagen principal
       technologies: ["JavaScript", "Python"],             // opcional
       year: "2025",                                       // opcional
       links: [                                            // opcional
         { label: "Ver sitio", url: "https://..." },
         { label: "Código", url: "https://github.com/..." }
       ]
     },
  ------------------------------------------------------------------------ */
  technology: [
    // Pegá tus proyectos acá, siguiendo el modelo de arriba.
  ],

  /* ------------------------------------------------------------------------
     2) DISEÑO Y ARTE  →  imágenes en assets/design/
     Cada proyecto es una fotografía pegada en la pizarra.
     ------------------------------------------------------------------------
     {
       title: "Nombre de la obra o proyecto",              // obligatorio
       cover: "assets/design/obra-portada.jpg",            // foto en la pizarra
       images: [                                           // fotos adicionales
         "assets/design/obra-detalle-1.jpg",
         "assets/design/obra-detalle-2.jpg"
       ],
       description: "Concepto, proceso, contexto.",
       techniques: ["Acuarela", "Collage", "Procreate"],   // técnicas, herramientas o materiales
       year: "2024",                                       // opcional
       links: [{ label: "Ver en Behance", url: "https://..." }]  // opcional
     },
  ------------------------------------------------------------------------ */
  design: [
    // Pegá tus trabajos acá.
  ],

  /* ------------------------------------------------------------------------
     3) NEGOCIO Y E-COMMERCE  →  imágenes en assets/business/
     Cada negocio es un producto exhibido en la tienda.
     ------------------------------------------------------------------------
     {
       name: "Nombre del negocio o proyecto",              // obligatorio
       description: "Descripción general.",
       images: [                                           // galería (la 1ª se usa en la etiqueta)
         "assets/business/negocio-01.jpg",
         "assets/business/negocio-02.jpg"
       ],
       products: ["Producto o servicio 1", "Producto o servicio 2"],
       identity: "Identidad visual y concepto de marca.",
       tools: ["Empretienda", "Canva", "Instagram"],       // herramientas o plataformas
       results: "",                // SOLO si tenés datos reales para compartir; si no, dejalo vacío
       links: [{ label: "Visitar tienda", url: "https://..." }],
       display: { shape: "box", color: "#2f5597" }         // opcional: forma en el estante
                                                           // shape: "box" | "bag" | "jar" | "bottle"
     },
  ------------------------------------------------------------------------ */
  business: [
    // Pegá tus negocios acá.
  ]
};
