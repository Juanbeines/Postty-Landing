/** [iniciar-sesion] «Iniciar sesión» de la página y de /empezar.
 *
 *  Abre la app con `?cuenta=elegir`: sin sesión, Google muestra el selector de
 *  cuentas; con la sesión de una cuenta sin plan abierta, la app la cierra y
 *  deja elegir otra; con una cuenta con plan, entra como siempre. Antes el
 *  link era la app pelada y quien había entrado una vez con una cuenta sin
 *  plan volvía siempre a /empezar (caso Dario, 2026-12-20). */
export const INICIAR_SESION_URL = 'https://app.posttyai.com/?cuenta=elegir';
