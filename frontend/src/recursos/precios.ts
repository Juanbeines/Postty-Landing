/** Los precios que nombran las guías, llms.txt y los datos para Google. */
import { PRECIO, pesos } from "../lib/precios";

export const BASIC_VALOR = PRECIO.emprendedor.basic;
export const PRO_VALOR = PRECIO.emprendedor.pro;
export const BASIC = pesos(BASIC_VALOR);
export const PRO = pesos(PRO_VALOR);
export const VIGENCIA = "enero de 2027";
