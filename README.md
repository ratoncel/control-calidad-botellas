# Control de calidad de botellas
1. Subir estos archivos a un repositorio GitHub, conservando api/predict.js.
2. Importar el repositorio en Vercel como proyecto Other (sin build command).
3. Configurar AZURE_PREDICTION_KEY con la clave regenerada y AZURE_PREDICTION_URL con la URL /image del modelo publicado.
4. Deploy y abrir la URL HTTPS. Permitir cámara y probar botellas nuevas.
No publicar claves. El endpoint de la demo no tiene autenticación ni limitación de solicitudes; proteger o desactivar el despliegue después de la demostración. Umbral orientativo de confianza: 75 %. No se ha probado contra Azure real.
