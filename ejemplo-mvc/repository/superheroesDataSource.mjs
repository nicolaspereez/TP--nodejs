
export default class SuperheroesDataSource{

    //Método abstracto para obtener todos los superhéroes
    obtenerTodos(){
        throw new Error(`Esta método debe ser implementado por la subclase`);
    }
}