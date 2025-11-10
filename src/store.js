
export const initialStore = () => {
  return {
    people: [],
    planets: [],
    vehicles: [],
    favoritos: [] 
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    
    //agregar un favorito
    case 'AGREGAR_FAVORITO':
      // Verificamos si el favorito (payload) ya existe en la lista
      const existe = store.favoritos.find(item => item.uid === action.payload.uid && item.type === action.payload.type);
      
      if (!existe) {
        // Si no existe lo agregamos
        return {
          ...store,
          favoritos: [...store.favoritos, action.payload]
        };
      }
      // Si ya existe devolvemos el estado sin cambios
      return store;

    // Accion para eliminar un favorito
    case 'ELIMINAR_FAVORITO':
      return {
        ...store,
        // Filtra todo meno lo que queremos eliminar
        favoritos: store.favoritos.filter(item => !(item.uid === action.payload.uid && item.type === action.payload.type))
      };

    // guardar los datos de la API
    case 'SET_PEOPLE':
      return { ...store, people: action.payload };
    case 'SET_PLANETS':
      return { ...store, planets: action.payload };
    case 'SET_VEHICLES':
      return { ...store, vehicles: action.payload };

    default:
      return store;
  }
}