// Solicitudes de consulta (GET)


// Solicitud 1: Realice una solicitud GETpara obtener la lista completa de usuarios disponibles en el servicio
const peticionGetUsers = async () => {
    const users = await fetch('http://localhost:3000/users');
    const data = await users.json();
    console.log("Lista completa de usuarios:");
    console.log(data);
}
// peticionGetUsers();


// Solicitud 2: Realice una solicitud GET para consultar la información de un usuario específico, utilizando su identificador.
const peticionGetUserById = async (id) => {
    const user = await fetch(`http://localhost:3000/users/${id}`);
    const data = await user.json();
    console.log("\nInformación del usuario 3:");
    console.log(data);
}
// peticionGetUserById(3);


// Solicitud 3: Realice una solicitud GET para obtener todas las publicaciones (posts) asociadas a un usuario determinado.
const peticionGetPostsByUserId = async (userId) => {
    const posts = await fetch(`http://localhost:3000/posts/${userId}`);
    const data = await posts.json();
    console.log("\nPublicaciones del usuario 6:");
    console.log(data);
}
// peticionGetPostsByUserId(6);