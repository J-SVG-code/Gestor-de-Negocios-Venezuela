GESTOR PRO — PAQUETE ACTUALIZADO (SIN QUITAR FUNCIONES)
====================================================

1. ¿Qué incluye este ZIP?
- index.html: Aplicación GestorPro completa y actualizada.
- firestore.rules: Reglas de Firestore listas para copiar y publicar en Firebase Console -> Firestore Database -> Reglas (compatibles con Gestor Pro y Control de Cobros).
- manifest.json, styles.css, sw.js: Archivos PWA actualizados.

2. Cambios clave aplicados sin quitar funciones:
- Respuesta automática en vivo desde Control de Cobros:
  Al cambiar un plan, agregar empleados extra (+$2/mes), inhabilitar/bloquear, reactivar o actualizar fechas en `stores/{storeId}` o `lock_schedules/{storeId}`, el listener `onSnapshot` de GestorPro reacciona de inmediato cuando hay internet (bloquea, desbloquea, actualiza plan/cupo o refresca la vista).
- Permisos individuales por cada empleado, encargado o socio:
  En Ajustes -> Dispositivos Vinculados a este Negocio, cada miembro tiene su botón "🎛️ Permisos" para controlar qué ve y qué hace (ver dinero/caja en Inicio, Inventario, Ventas/Fiados, Caja/Nómina/Dañados, Sincronizar QR, PDF y Suscripción).
- Por defecto, el rol `empleado` no ve dinero/caja en Inicio ni secciones restringidas, y si el negocio está activo no se le muestra la pestaña de Suscripción a menos que se le active explícitamente o el negocio esté bloqueado/vencido.
- Estabilidad de conexión y vinculación QR:
  Al aprobar una solicitud QR, se sincronizan `equipo` y `memberUids` y se reintenta la suscripción en vivo.

3. Recuerda publicar `firestore.rules` en tu proyecto Firebase (`gestor-pro-venezuela`).
