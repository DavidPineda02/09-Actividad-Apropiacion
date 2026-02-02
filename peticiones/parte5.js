// Parte 5: Análisis y verificación de respuestas


// Solicitud 9: Repita una solicitud GET sobre el recurso eliminado o modificado y analice la respuesta obtenida

const peticionGetPostDeleted = async (postId) => {
    const post = await fetch(`http://localhost:3000/posts/${postId}`);
    const data = await post.json();
    console.log(data);
}
// peticionGetPostDeleted(2);


// Solicitud 10: Realice una solicitud GET general (Users - Posts - Comments) y compare la estructura de la respuesta con las solicitudes anteriores, identificando cambios y comportamientos del servicio.

const peticionGetAll = async () => {
    const users = await fetch(`http://localhost:3000/users/`)
    const dataUsers = await users.json()

    const posts = await fetch(`http://localhost:3000/posts/`)
    const dataPosts = await posts.json()

    const comments = await fetch(`http://localhost:3000/comments/`)
    const dataComments = await comments.json()

    console.log("Estructura de datos completa:");
    for (let i = 0; i < dataUsers.length; i++) {
        console.log(`- Usuario ${dataUsers[i].id}: ${dataUsers[i].name}`);
        for (let j = 0; j < dataPosts.length; j++) {
            if (dataPosts[j].userId === dataUsers[i].id) {
                console.log(`  Post: ${dataPosts[j].title}`);
                for (let k = 0; k < dataComments.length; k++) {
                    if (dataComments[k].postId === dataPosts[j].id) {
                        console.log(`    Comentario: ${dataComments[k].body}`);
                    }
                }
            }
        }
    }
}
// peticionGetAll();