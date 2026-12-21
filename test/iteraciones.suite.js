import { tests as gastos } from './gastos.suite.js';
import { tests as refinanciarRepositorio } from './refinanciar-repositorio.test.js';
import { tests as refinanciarMenu } from './refinanciar-menu.test.js';
import { tests as refinanciarCampos } from './refinanciar-campos.test.js';
import { tests as planCuotas } from './plan-cuotas.test.js';
import { tests as refinanciarForm } from './refinanciar-form.test.js';
import { tests as refinanciarModal } from './refinanciar-modal.test.js';
import { tests as refinanciarDetalle } from './refinanciar-detalle.test.js';
import { tests as refinanciaciones } from './refinanciaciones.test.js';
import { tests as refinanciarCopia } from './refinanciar-copia.test.js';
import { tests as refinanciarResto } from './refinanciar-resto.test.js';
import { tests as monedasRepositorio } from './monedas-repositorio.test.js';
import { tests as misMonedas } from './mis-monedas.test.js';
import { tests as misMonedasGuardar } from './mis-monedas-guardar.test.js';
import { tests as misMonedasPrincipal } from './mis-monedas-principal.test.js';
import { tests as misMonedasAgregar } from './mis-monedas-agregar.test.js';
import { tests as monedasFormularios } from './monedas-formularios.test.js';

export const tests = [...gastos, ...refinanciarRepositorio, ...refinanciarMenu, ...refinanciarCampos, ...planCuotas, ...refinanciarForm, ...refinanciarModal, ...refinanciarDetalle, ...refinanciaciones, ...refinanciarCopia, ...refinanciarResto, ...monedasRepositorio, ...misMonedas, ...misMonedasGuardar, ...misMonedasPrincipal, ...misMonedasAgregar, ...monedasFormularios];
