# Inversor · Global Wealth Portal

Simulador interno de servicios bancarios de un ERP en una aplicación web multipágina para una experiencia de banca privada, inversión y gestión patrimonial.

Este proyecto se usa como base de datos y contenido de fondo del proyecto ERP (https://github.com/AlejandroPico/ERP)

## Áreas

- Posición financiera consolidada
- Cuentas y tesorería con 240 movimientos
- Cartera multiactivo y órdenes de inversión
- Terminal de mercados con cotizaciones simuladas en tiempo real
- Analítica de rentabilidad, riesgo, correlaciones y escenarios
- Pagos, transferencias, tarjetas y financiación
- Documentación, seguridad y perfil inversor

## Ejecución

### Instalación en Android

Abra `https://alejandropico.github.io/Inversor/` en Chrome y seleccione **Instalar aplicación**. Se abrirá como ventana independiente. El service worker conserva localmente las páginas y recursos estáticos del simulador para volver a consultarlos sin conexión. La instalación precisa HTTPS o localhost; al abrir archivos `file://` no se activa.

No requiere compilación ni dependencias. Abra `index.html` o publique la raíz mediante GitHub Pages.

La interfaz es responsive y dispone de navegación móvil, modo privado reversible y gráficos Canvas sin librerías externas.
