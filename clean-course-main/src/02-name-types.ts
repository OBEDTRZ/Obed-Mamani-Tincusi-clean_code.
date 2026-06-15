(() => {

    // arreglo de temperaturas celsius
    const TemperaturesCelsius = [33.6, 12.34];

    // Dirección ip del servidor
    const ServerIp = '123.123.123.123';

    // Listado de usuarios
    const users = [{id: 1, email: 'obetmamani@google.com'},{ id: 2, email: 'jose@google.com' }, { id: 3, email: 'sofia@google.com' }];

    // Listado de emails de los usuarios
    const usersEmails = users.map( user => user.email );

    // Variables booleanas de un video juego
    const canJump = false;
    const canRun = true;
    const hasItems = false;
    const isLoading = true;

    // Otros ejercicios
    // tiempo inicial
    const startTime = new Date().getTime();
    //....
    // 3 doritos después
    //...
    // Tiempo al final
    const endTime = new Date().getTime() - startTime;


    // Funciones
    // Obtiene los libros
    function getBooks() {
        throw new Error('Function not implemented.');
    }

    // obtiene libros desde un URL
    function getBooksByUrl( url: string) {
        throw new Error('Function not implemented.');
    }
    
    // obtiene el área de un cuadrado basado en sus lados
    function getSquareArea( side: number ) {
        throw new Error('Function not implemented.');
    }

    // imprime el trabajo
    function printJob() {
        throw new Error('Function not implemented.');
    }

})();




