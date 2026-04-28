import './SelectorMultiple.css'; 

// Componente para seleccionar múltiples elementos entre dos listas (izquierda/derecha)
export default function SelectorMultiple(props: selectorMultipleProps){

    // Mueve un elemento de la lista de no seleccionados a la lista de seleccionados
    function seleccionar(item: selectorMultipleModel){
        // Crea nuevo array con los seleccionados actuales + el nuevo elemento
        const seleccionados = [...props.seleccionados, item];
        // Filtra el elemento de la lista de no seleccionados
        const noSeleccionados = props.noSeleccionados.filter(valor => valor !== item);
        // Notifica al componente padre del cambio
        props.onChange(seleccionados, noSeleccionados);
    }

    // Mueve un elemento de la lista de seleccionados a la lista de no seleccionados
    function deseleccionar(item: selectorMultipleModel){
        // Filtra el elemento de la lista de seleccionados
        const seleccionados = props.seleccionados.filter(valor => valor !== item);
        // Crea nuevo array con los no seleccionados actuales + el elemento removido
        const noSeleccionados = [...props.noSeleccionados, item];
        // Notifica al componente padre del cambio
        props.onChange(seleccionados, noSeleccionados);
    }

    // Mueve TODOS los elementos de no seleccionados a seleccionados
    function seleccionarTodo(){
        // Combina ambos arrays en seleccionados
        const seleccionados = [...props.seleccionados, ...props.noSeleccionados];
        // Deja vacía la lista de no seleccionados
        const noSeleccionados: selectorMultipleModel[] = [];
        props.onChange(seleccionados, noSeleccionados);
    }

    // Mueve TODOS los elementos de seleccionados a no seleccionados
    function deseleccionarTodo(){
        // Combina ambos arrays en no seleccionados
        const noSeleccionados = [...props.noSeleccionados, ...props.seleccionados];
        // Deja vacía la lista de seleccionados
        const seleccionados: selectorMultipleModel[] = [];
        props.onChange(seleccionados, noSeleccionados);
    }

    return (
        <div className="selector-multiple">
            {/* Columna izquierda: elementos NO seleccionados */}
            <ul>
                {props.noSeleccionados.map(item => 
                    <li key={item.llave} onClick={() => seleccionar(item)}>{item.valor}</li>)}
            </ul>
            
            {/* Botones centrales para mover elementos entre columnas */}
            <div className="selector-multiple-botones">
                    <button type="button" onClick={seleccionarTodo}>{'>>'}</button>  
                    <button type="button" onClick={deseleccionarTodo}>{'<<'}</button>  
            </div>
            
            {/* Columna derecha: elementos SELECCIONADOS */}
            <ul>
                {props.seleccionados.map(item => 
                    <li key={item.llave} onClick={() => deseleccionar(item)}>{item.valor}</li>)}
            </ul>
        </div>
    )
}

// Interfaz que define las propiedades del componente
interface selectorMultipleProps{
    seleccionados: selectorMultipleModel[];    // Lista de elementos seleccionados (columna derecha)
    noSeleccionados: selectorMultipleModel[];  // Lista de elementos no seleccionados (columna izquierda)
    // Callback que se ejecuta cuando cambia la selección (recibe ambos arrays actualizados)
    onChange(seleccionados: selectorMultipleModel[], 
        noSeleccionados: selectorMultipleModel[]): void
}

// Modelo de datos para cada elemento del selector
export interface selectorMultipleModel{
    llave: number;    // Identificador único del elemento (normalmente ID de base de datos)
    valor: string;    // Texto a mostrar en la interfaz (nombre, descripción, etc.)
}